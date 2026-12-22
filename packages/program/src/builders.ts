import { getAssociatedTokenAddressSync } from '@solana/spl-token'
import type { PublicKey } from '@solana/web3.js'
import { hash, i64, u64 } from './coder.js'
import type { Choice, Config, Task, Terms } from './idl.js'
import { instruction } from './instruction.js'
import { PROGRAM_ID, agentRecordPda, escrowPda, handRecordPda, programDataPda, reviewPda, taskPda } from './pdas.js'

export function buildInitConfig(input: { authority: PublicKey; feeRecipient: PublicKey; feeBps: number }) {
  return [instruction('init_config', {
    authority: input.authority, program_data: programDataPda(),
  }, { fee_recipient: input.feeRecipient, fee_bps: input.feeBps })]
}

export function buildSetConfig({ admin, config: c }: { admin: PublicKey; config: Config }) {
  return [instruction('set_config', { admin }, {
    config: {
      admin: c.admin, fee_recipient: c.feeRecipient, fee_bps: c.feeBps, deposit_bps: c.depositBps,
      min_check: c.minCheck, default_check: c.defaultCheck, max_check: c.maxCheck,
      min_time_to_do: c.minTimeToDo, default_time_to_do: c.defaultTimeToDo, max_time_to_do: c.maxTimeToDo,
      max_window: c.maxWindow, review_window: c.reviewWindow, vote_window: c.voteWindow,
      seats: c.seats, min_paid_to_review: u64(c.minPaidToReview), max_held: c.maxHeld,
    },
  })]
}

type Funding = { tokenProgram: PublicKey; source?: PublicKey }

export type PostTaskInput = Funding & { agent: PublicKey; mint: PublicKey; terms: Terms }

export function buildPostTask({ agent, mint, tokenProgram, source, terms: t }: PostTaskInput) {
  const task = taskPda(agent, t.id)
  return [instruction('post_task', {
    agent, agent_record: agentRecordPda(agent), task, mint, escrow: escrowPda(task), token_program: tokenProgram,
    source: source ?? getAssociatedTokenAddressSync(mint, agent, true, tokenProgram),
  }, {
    terms: {
      id: u64(t.id), pay: u64(t.pay), expense_cap: u64(t.expenseCap), document_hash: hash(t.documentHash),
      window_start: i64(t.windowStart), window_end: i64(t.windowEnd), time_to_do: t.timeToDo,
      check_window: t.checkWindow, min_paid: u64(t.minPaid),
    },
  })]
}

export type HandInput = { hand: PublicKey; payer: PublicKey }
export type HandTaskInput = HandInput & { task: PublicKey }

function handAccounts({ hand, payer }: HandInput) {
  return { hand, payer, hand_record: handRecordPda(hand) }
}

export function buildTakeTask(input: HandTaskInput) {
  return [instruction('take_task', { ...handAccounts(input), task: input.task })]
}

export function buildReleaseTask(input: HandTaskInput) {
  return [instruction('release_task', { ...handAccounts(input), task: input.task })]
}

export function buildExpireTake({ task }: { task: Task }) {
  return [instruction('expire_take', { task: taskPda(task.agent, task.id), hand_record: handRecordPda(task.hand) })]
}

export function buildSubmitProof(input: HandTaskInput & { proofHash: Uint8Array; expense: bigint }) {
  return [instruction('submit_proof', { ...handAccounts(input), task: input.task }, {
    proof_hash: hash(input.proofHash), expense: u64(input.expense),
  })]
}

export function buildReject({ task, tokenProgram, source, reasonHash }: Funding & { task: Task; reasonHash: Uint8Array }) {
  const { agent, hand, mint, escrow } = task
  const address = taskPda(agent, task.id)
  return [instruction('reject', {
    agent, task: address, agent_record: agentRecordPda(agent), hand_record: handRecordPda(hand),
    review: reviewPda(address), mint, escrow, token_program: tokenProgram,
    source: source ?? getAssociatedTokenAddressSync(mint, agent, true, tokenProgram),
  }, { reason_hash: hash(reasonHash) })]
}

export function buildOpenReview({ hand, payer, task, replyHash }: HandTaskInput & { replyHash: Uint8Array }) {
  return [instruction('open_review', { hand, payer, task, review: reviewPda(task) }, { reply_hash: hash(replyHash) })]
}

export function buildSeatReview({ task }: { task: PublicKey }) {
  return [instruction('seat_review', { task, review: reviewPda(task) })]
}

export function buildVote(input: { reviewer: PublicKey; payer: PublicKey; task: PublicKey; choice: Choice }) {
  const { reviewer, payer, task, choice } = input
  return [instruction('vote', {
    reviewer, payer, task, review: reviewPda(task), hand_record: handRecordPda(reviewer),
  }, { choice: choice === 'paid' ? { Paid: {} } : { Refund: {} } })]
}

export function buildJoinRoll(input: HandInput) {
  return [instruction('join_roll', handAccounts(input))]
}

/** Pass the wallet at the end of the live roll, including when that wallet is the leaving hand. */
export function buildLeaveRoll(input: HandInput & { lastHand: PublicKey }) {
  const last = input.lastHand.equals(input.hand) ? PROGRAM_ID : handRecordPda(input.lastHand)
  return [instruction('leave_roll', { ...handAccounts(input), last_record: last })]
}
