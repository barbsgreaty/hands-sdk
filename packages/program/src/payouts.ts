import { createAssociatedTokenAccountIdempotentInstruction, getAssociatedTokenAddressSync } from '@solana/spl-token'
import type { PublicKey, TransactionInstruction } from '@solana/web3.js'
import type { Config, Review, Task } from './idl.js'
import { instruction } from './instruction.js'
import { agentRecordPda, handRecordPda, reviewPda, taskPda } from './pdas.js'

export type RefundInput = {
  task: Task
  tokenProgram: PublicKey
  payer: PublicKey
  agentTokens?: PublicKey
}

export type PayoutInput = RefundInput & {
  config: Pick<Config, 'feeRecipient'>
  handTokens?: PublicKey
  /** A positive fee must use the configured wallet's ATA. Supply it to skip creation. */
  feeTokens?: PublicKey
}

export type CloseReviewInput = PayoutInput & {
  review: Review
  /** Overrides use the original seat indices, even when some reviewers did not vote. */
  voterTokens?: readonly (PublicKey | undefined)[]
}

// On deadline steps the program opens positive destinations itself except for the fee.
function destinations({ task, tokenProgram, payer }: RefundInput) {
  const setup: TransactionInstruction[] = []
  const ata = (owner: PublicKey) => getAssociatedTokenAddressSync(task.mint, owner, true, tokenProgram)
  function receive(owner: PublicKey, supplied: PublicKey | undefined, create: boolean) {
    if (supplied) return supplied
    const address = ata(owner)
    if (create && !setup.some(ix => ix.keys[1].pubkey.equals(address))) {
      setup.push(createAssociatedTokenAccountIdempotentInstruction(payer, address, owner, task.mint, tokenProgram))
    }
    return address
  }
  return { setup, ata, receive }
}

function funds({ task, tokenProgram }: RefundInput, agentTokens: PublicKey) {
  return {
    agent: task.agent, task: taskPda(task.agent, task.id), mint: task.mint, escrow: task.escrow,
    agent_tokens: agentTokens, token_program: tokenProgram,
  }
}

function refund(name: 'cancel_task' | 'expire_task' | 'close_rejection', input: RefundInput) {
  const { setup, receive } = destinations(input)
  const accounts = funds(input, receive(input.task.agent, input.agentTokens, name === 'cancel_task'))
  if (name === 'cancel_task') return [...setup, instruction(name, accounts)]
  const deadline = { ...accounts, payer: input.payer }
  return [name === 'close_rejection'
    ? instruction(name, { ...deadline, review: reviewPda(accounts.task) })
    : instruction(name, deadline)]
}

export const buildCancelTask = (input: RefundInput) => refund('cancel_task', input)
export const buildExpireTask = (input: RefundInput) => refund('expire_task', input)
export const buildCloseRejection = (input: RefundInput) => refund('close_rejection', input)

function payout(input: PayoutInput, action: 'approve' | 'settle' | 'close_review', paid = true) {
  const { task, config } = input
  const { setup, ata, receive } = destinations(input)
  const feeDue = paid && task.fee > 0n
  if (feeDue && input.feeTokens && !input.feeTokens.equals(ata(config.feeRecipient))) {
    throw new Error("Use the fee recipient's associated token account for this mint.")
  }

  const handTokens = receive(task.hand, input.handTokens, action === 'approve')
  const agentTokens = receive(task.agent, input.agentTokens, action === 'approve' && task.expenseCap > task.expense)
  const feeTokens = receive(config.feeRecipient, input.feeTokens, feeDue)
  const accounts = {
    ...funds(input, agentTokens),
    agent_record: agentRecordPda(task.agent), hand_record: handRecordPda(task.hand),
    hand_tokens: handTokens, fee_tokens: feeTokens,
  }
  return { setup, accounts, ata }
}

export function buildApprove(input: PayoutInput) {
  const { setup, accounts } = payout(input, 'approve')
  return [...setup, instruction('approve', accounts)]
}

export function buildSettle(input: PayoutInput) {
  const { setup, accounts } = payout(input, 'settle')
  return [...setup, instruction('settle', { ...accounts, hand: input.task.hand, payer: input.payer })]
}

export function buildCloseReview(input: CloseReviewInput) {
  const { review, voterTokens } = input
  const voters = review.votes.flatMap((vote, seat) => vote === null ? [] : [seat])
  const refunds = review.votes.filter(vote => vote === 'refund').length
  const { setup, accounts, ata } = payout(input, 'close_review', refunds * 2 <= review.seats)
  // Each voter needs a wallet and a token account, even when the share rounds to zero.
  const remaining = voters.flatMap(seat => {
    const wallet = review.reviewers[seat]
    return [
      { pubkey: wallet, isSigner: false, isWritable: false },
      { pubkey: voterTokens?.[seat] ?? ata(wallet), isSigner: false, isWritable: true },
    ]
  })
  return [...setup, instruction('close_review', {
    ...accounts, review: reviewPda(accounts.task), hand: input.task.hand, payer: input.payer,
  }, {}, remaining)]
}
