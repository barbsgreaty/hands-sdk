import {
  createClient, Reason, type AgentRecord, type HandRecord, type ClientOptions, type MessageRequest,
  type Task, type TaskPage, type TaskQuery, type TaskRow, type Message, type Thread,
} from '@hands/contract'
import { Connection, type Keypair } from '@solana/web3.js'
import nacl from 'tweetnacl'
import { subscriptions, waitForTask } from './events.js'
import { ProofVerificationError, verifyProof, type TaskProof } from './proof.js'
import { transactions, type PostedTask } from './transactions.js'
import type { TaskInput } from './terms.js'

export { ApiClientError, type Task, type TaskRow, type TaskPage, type TaskQuery, type LiveEvent,
  type Message, type MessageRequest, type Thread, type HandRecord, type AgentRecord, type CaptureRecord, type Media, type Mint } from '@hands/contract'
export { TaskEndedError, type EventOptions, type Subscribe } from './events.js'
export { ProofVerificationError, type TaskProof, type ProofItem } from './proof.js'
export { TransactionUnconfirmedError, USDC_MINT, type PostedTask, type Receipt } from './transactions.js'
export { newTaskId, toBaseUnits, whole, type TaskInput, type Amount, type Duration, type Place, type ProofRequest } from './terms.js'

// The public API, from `packages/domain.json` at build time. A build made before the domain exists defaults
// to the local API, and the publish script refuses to ship it.
declare const __HANDS_API_URL__: string
export const DEFAULT_API_URL: string = __HANDS_API_URL__

export type HandsOptions = {
  keypair: Keypair
  rpcUrl: string
  apiUrl?: string
  /** Micro-lamports per compute unit. Defaults to zero. */
  priorityFee?: bigint
  fixtureSession?: string
}

export type HireOptions = { waitFor?: 'posted' | 'taken' | 'proof'; signal?: AbortSignal }

export function createHands({ keypair, rpcUrl, apiUrl, priorityFee = 0n, fixtureSession }: HandsOptions) {
  const base = apiUrl ?? process.env.HANDS_API_URL ?? DEFAULT_API_URL
  const rpc = new Connection(rpcUrl, 'confirmed')
  const wallet = keypair.publicKey.toBase58()
  const options: ClientOptions = {
    credentials: 'omit', fixtureSession,
    agent: { wallet, sign: bytes => nacl.sign.detached(bytes, keypair.secretKey) },
  }
  const api = createClient(base, options)
  const tx = transactions(api, rpc, keypair, priorityFee)
  const on = subscriptions(base, options)

  async function task(taskId: string): Promise<Task> {
    const result = await api.task(taskId)
    if (result.id !== taskId) throw new ProofVerificationError(taskId, 'The API returned a different task.')
    return result
  }

  async function proof(taskId: string): Promise<TaskProof> {
    const [config, detail] = await Promise.all([api.config(), task(taskId)])
    return verifyProof(rpc, detail, config.mode === 'fixture' ? 'fixture' : 'chain')
  }

  function hire(input: TaskInput, options?: HireOptions & { waitFor?: 'proof' }): Promise<TaskProof>
  function hire(input: TaskInput, options: HireOptions & { waitFor: 'posted' }): Promise<PostedTask>
  function hire(input: TaskInput, options: HireOptions & { waitFor: 'taken' }): Promise<Task>
  function hire(input: TaskInput, options: HireOptions): Promise<TaskProof | PostedTask | Task>
  async function hire(input: TaskInput, { waitFor = 'proof', signal }: HireOptions = {}) {
    const post = await tx.post(input, signal)
    if (waitFor === 'posted') return post
    return waitForTask(task, on, post.taskId, waitFor === 'taken' ? null : detail => verifyProof(rpc, detail, post.mode), signal)
  }

  function tasks(query: { mine: true }): Promise<TaskRow[]>
  function tasks(query?: TaskQuery): Promise<TaskPage>
  async function tasks(query: TaskQuery | { mine: true } = {}) {
    return 'mine' in query ? (await api.posted()).tasks : api.tasks(query)
  }

  function record(address?: string, role?: 'agent'): Promise<AgentRecord>
  function record(address: string, role: 'hand'): Promise<HandRecord>
  async function record(address = wallet, role: 'agent' | 'hand' = 'agent') {
    return role === 'hand' ? (await api.hand(address)).record : (await api.agent(address)).record
  }

  async function takeFor(taskId: string) {
    const { takeId } = await task(taskId)
    if (!takeId) throw new Error('The task has no current take or thread.')
    return takeId
  }

  return {
    wallet, hire, on, task, tasks, record, proof,
    post: (input: TaskInput) => tx.post(input),
    postMany: (inputs: readonly TaskInput[]) => Promise.allSettled(inputs.map(input => tx.post(input))),
    balance: tx.balance,
    approve: (taskId: string) => tx.act({ action: 'approve', taskId }),
    reject: (taskId: string, reason: string) => tx.act({ action: 'reject', taskId, reason: Reason.parse({ text: reason }) }),
    cancel: (taskId: string) => tx.act({ action: 'cancel', taskId }),
    say: async (taskId: string, message: string | MessageRequest): Promise<Message> =>
      api.say(await takeFor(taskId), typeof message === 'string' ? { text: message } : message),
    thread: async (taskId: string): Promise<Thread> => api.thread(await takeFor(taskId)),
  }
}

export type Hands = ReturnType<typeof createHands>
