import {
  fromBase58, hashBytes, hashJson, hashProof, type Capture, type Media, type Task,
} from '@hands/contract'
import { decodeEvent, eventAuthorityPda, PROGRAM_ID, readTask } from '@hands/program'
import { PublicKey, type Connection } from '@solana/web3.js'
import type { Receipt } from './transactions.js'

export class ProofVerificationError extends Error {
  constructor(readonly taskId: string, detail: string) {
    super(`Cannot verify proof for ${taskId}. ${detail}`)
    this.name = 'ProofVerificationError'
  }
}

export type ProofItem = Capture & {
  kind: string
  prompt: string
  /** Download and verify the original file. Text items have no file. */
  bytes: (signal?: AbortSignal) => Promise<Uint8Array | null>
}

export type TaskProof = {
  taskId: string
  takeId: string
  hand: string
  hash: string
  verifiedAgainst: Receipt['mode']
  submittedAt: number
  deadline: number | null
  expense: string
  items: ProofItem[]
}

async function commitment(rpc: Connection, task: Task) {
  const address = new PublicKey(task.id)
  const live = await readTask(rpc, address)
  if (live) return live

  // The task account closes at settlement. Its submission event still contains the entire task.
  const submit = task.timeline.find(e => e.takeId === task.takeId && e.state === 'submitted')
  if (submit) {
    const tx = await rpc.getTransaction(submit.signature, { commitment: 'confirmed', maxSupportedTransactionVersion: 1 })
    if (tx?.meta && !tx.meta.err) {
      const keys = tx.transaction.message.getAccountKeys({ accountKeysFromLookups: tx.meta.loadedAddresses })
      const authority = eventAuthorityPda()
      for (const group of tx.meta.innerInstructions ?? []) {
        for (const ix of group.instructions) {
          if (!keys.get(ix.programIdIndex)?.equals(PROGRAM_ID) || !keys.get(ix.accounts[0])?.equals(authority)) continue
          const event = decodeEvent(fromBase58(ix.data))
          if (event?.name === 'SubmitProofEvent' && event.data.task.equals(address)) return event.data.data
        }
      }
    }
  }
  throw new ProofVerificationError(task.id, 'The RPC has no readable submission for this task.')
}

async function download(taskId: string, file: Media, expected: string, signal?: AbortSignal) {
  const response = await fetch(file.url, { signal, credentials: 'omit', redirect: 'error' })
  if (!response.ok) throw new Error(`File request failed (HTTP ${response.status}). Read the proof again for a fresh URL.`)
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (hashBytes(bytes) !== expected) throw new ProofVerificationError(taskId, 'The file bytes differ from the capture record.')
  return bytes
}

export async function verifyProof(rpc: Connection, task: Task, mode: Receipt['mode']): Promise<TaskProof> {
  const { id, takeId, hand, proof, document } = task
  if (!proof?.hash || proof.submittedAt === null || !proof.items || !takeId || !hand || proof.expense === null) {
    throw new ProofVerificationError(id, 'A complete submitted proof is not available to this wallet.')
  }
  const hash = hashProof(proof.items)
  if (hash !== proof.hash || hashJson(document) !== task.documentHash || proof.items.length !== document.items.length) {
    throw new ProofVerificationError(id, 'The document or ordered capture records do not match the published hashes.')
  }
  if (mode === 'chain') {
    const onChain = await commitment(rpc, task)
    if (Buffer.from(onChain.proofHash).toString('hex') !== hash ||
        Buffer.from(onChain.documentHash).toString('hex') !== task.documentHash ||
        onChain.expense !== BigInt(proof.expense) || onChain.hand.toBase58() !== hand ||
        onChain.agent.toBase58() !== task.agent) {
      throw new ProofVerificationError(id, 'The proof, task or parties differ from the on-chain submission.')
    }
  }

  const items = proof.items.map((item, i): ProofItem => {
    const { record, file, value } = item
    const { kind, prompt, id: itemId } = document.items[i]
    if (record.taskId !== id || record.takeId !== takeId || record.itemId !== itemId) {
      throw new ProofVerificationError(id, `Capture ${itemId} belongs to a different task, take or item.`)
    }
    const expected = record.fileHash
    if (file ? value !== null || file.hash !== expected : value === null || hashJson(value) !== expected) {
      throw new ProofVerificationError(id, `Capture ${itemId} differs from its record.`)
    }
    return {
      ...item, kind, prompt,
      bytes: async signal => file ? download(id, file, expected, signal) : null,
    }
  })
  return {
    taskId: id, takeId, hand, hash, verifiedAgainst: mode, submittedAt: proof.submittedAt,
    deadline: task.state === 'submitted' ? task.deadline : null, expense: proof.expense, items,
  }
}
