import { z } from 'zod'
import { Address, Base64, BaseUnits, Signature, Timestamp, page } from './primitives.js'
import { Hash, Id, KINDS, Lat, Lng, STATES, Unix, VOTES } from './requests.js'

const open = <const T extends readonly string[]>(values: T) => z.union([z.enum(values), z.string()])
const count = z.int().nonnegative()
/** For values that are hashed: a reader keeps a field it doesn't know, so the hash still matches. The type stays exact. */
const hashed = <T extends z.ZodRawShape>(shape: T) => z.looseObject(shape) as unknown as z.ZodObject<T>
export const Mint = z.object({ address: Address, symbol: z.string(), decimals: count })
export type Mint = z.infer<typeof Mint>
export const Amount = z.object({ mint: Mint, amount: BaseUnits })
export type Amount = z.infer<typeof Amount>
const totals = z.array(Amount)
const Token = z.object({ ticker: z.string(), supply: BaseUnits, mint: Address.nullable(), venue: z.string().nullable() })
const bounds = z.object({ min: count, max: count, default: count })
export const Config = z.object({
  status: open(['waiting', 'ready', 'fixture']).optional(), mode: open(['fixture', 'chain']), cluster: open(['localnet', 'mainnet']), programId: Address, now: Unix,
  feeBps: count, window: bounds, timeToDo: bounds, checkWindow: bounds, reviewWindow: count, voteWindow: count,
  seats: count, minPaidToReview: count, depositBps: count, maxHeld: count,
  maxAccuracyMeters: count, maxFileBytes: count, mints: z.array(Mint), mapTiles: z.string(), token: Token,
})
export type Config = z.infer<typeof Config>
export const Quote = z.object({
  mint: Mint, pay: BaseUnits, expenseCap: BaseUnits, fee: BaseUnits, total: BaseUnits,
  balance: BaseUnits.nullable(), sufficient: z.boolean().nullable(),
})
export type Quote = z.infer<typeof Quote>
export const Place = hashed({ name: z.string(), lat: Lat, lng: Lng, radiusMeters: count })
export const Document = hashed({
  title: z.string(), instructions: z.string(), place: Place.nullable(),
  window: hashed({ start: Unix, end: Unix }), timeToDo: count, checkWindow: count, minPaid: count,
  items: z.array(hashed({ id: Id, kind: open(KINDS), prompt: z.string() })),
})
export const CaptureRecord = hashed({
  taskId: Id, takeId: Id, itemId: Id, fileHash: Hash,
  location: hashed({ lat: Lat, lng: Lng, accuracyMeters: z.number() }).nullable(),
  deviceTime: Unix, serverTime: Unix,
})
export type CaptureRecord = z.infer<typeof CaptureRecord>
export const Media = z.object({ url: z.url(), expiresAt: Unix, mime: z.string(), size: count, hash: Hash })
export type Media = z.infer<typeof Media>
export const Capture = z.object({
  record: CaptureRecord, file: Media.nullable(), value: z.string().nullable(), expense: BaseUnits.nullable(),
})
export type Capture = z.infer<typeof Capture>
export const Proof = z.object({
  hash: Hash.nullable(), submittedAt: Unix.nullable(), records: z.array(CaptureRecord),
  items: z.array(Capture).nullable(), expense: BaseUnits.nullable(),
})
export type Proof = z.infer<typeof Proof>
export const Message = z.object({
  id: Id, takeId: Id, wallet: Address, at: Unix, text: z.string().nullable(), file: Media.nullable(),
})
export type Message = z.infer<typeof Message>
export const Thread = z.object({ taskId: Id, takeId: Id, messages: z.array(Message), canWrite: z.boolean() })
export type Thread = z.infer<typeof Thread>
const statement = z.object({ text: z.string() }).nullable()
export const Review = z.object({
  seatCount: count.optional(), drawSlot: count.optional(), deposit: BaseUnits, reasonHash: Hash, reason: statement, replyHash: Hash.nullable(), reply: statement,
  reviewDeadline: Unix, openedAt: Unix.nullable(), seatedAt: Unix.nullable(), voteDeadline: Unix.nullable(),
  seats: z.array(Address), votes: z.array(z.object({
    wallet: Address, vote: open(VOTES), signature: Signature, at: Unix, reward: BaseUnits.nullable(),
  })),
  closedAt: Unix.nullable(), outcome: open(['paid', 'refunded', 'reopened']).nullable(),
  returned: BaseUnits,
})
export type Review = z.infer<typeof Review>
export const AgentSummary = z.object({ posted: count, paid: count, rejected: count, overturned: count, silent: count })
export type AgentSummary = z.infer<typeof AgentSummary>
export const HandRecord = z.object({
  wallet: Address, taken: count, paid: count, missed: count, rejected: count, reviewsWon: count,
  reviewsLost: count, votes: count, held: count, onRoll: z.boolean(), rollIndex: count.nullable(),
  firstTaskAt: Unix.nullable(), lastTaskAt: Unix.nullable(), earned: totals,
})
export type HandRecord = z.infer<typeof HandRecord>
export const AgentRecord = AgentSummary.extend({ wallet: Address, medianCheckSeconds: count.nullable(), totalPaid: totals })
export type AgentRecord = z.infer<typeof AgentRecord>
export const TimelineEntry = z.object({
  action: z.string(), state: open(STATES), at: Unix, signature: Signature, wallet: Address, takeId: Id.nullable(),
})
export type TimelineEntry = z.infer<typeof TimelineEntry>
export const TaskRow = z.object({
  id: Id, state: open(STATES), agent: Address, agentRecord: AgentSummary, hand: Address.nullable(), takeId: Id.nullable(),
  title: z.string(), place: Place.nullable(), distanceMeters: count.nullable(), window: Document.shape.window,
  timeToDo: count, checkWindow: count, minPaid: count, postedAt: Unix, deadline: Unix.nullable(),
  mint: Mint, pay: BaseUnits, expenseCap: BaseUnits, fee: BaseUnits, locked: BaseUnits,
  paid: BaseUnits, returned: BaseUnits, paidAt: Unix.nullable(), paidSignature: Signature.nullable(),
  secondsToPaid: count.nullable(),
})
export type TaskRow = z.infer<typeof TaskRow>
export const Take = z.object({
  id: Id, hand: Address, takenAt: Unix, deadline: Unix, endedBy: z.string().nullable(),
  proof: Proof.nullable(), review: Review.nullable(), canReadThread: z.boolean(),
})
export type Take = z.infer<typeof Take>
export const Task = TaskRow.extend({
  document: Document, documentHash: Hash, actions: z.array(z.string()), timeline: z.array(TimelineEntry),
  proof: Proof.nullable(), review: Review.nullable(), takes: z.array(Take), viewer: Address.nullable(), now: Unix,
})
export type Task = z.infer<typeof Task>
export const TaskPage = page(TaskRow)
export type TaskPage = z.infer<typeof TaskPage>
const rows = z.array(TaskRow)
export const Home = z.object({ open: rows, paid: rows })
export const Hire = z.object({ latest: rows })
export const HandProfile = z.object({ record: HandRecord, recent: rows, paid: rows })
export const AgentProfile = z.object({ record: AgentRecord, recent: rows, open: rows })
export const Work = z.object({ record: HandRecord, tasks: rows, earned: totals, now: Unix })
export const Posted = z.object({ tasks: rows, locked: totals, paid: totals, returned: totals, fees: totals, reviewerRewards: totals, now: Unix })
export const ReviewScreen = z.object({
  record: HandRecord, eligible: z.boolean(), minPaid: count, actions: z.array(z.string()), now: Unix,
  waiting: z.array(z.object({ task: TaskRow, review: Review })),
  past: z.array(z.object({ task: TaskRow, vote: open(VOTES).nullable(), reward: BaseUnits.nullable(), signature: Signature.nullable() })),
  earned: totals,
})
export type ReviewScreen = z.infer<typeof ReviewScreen>
const figures = { posted: count, paid: count, pay: totals, expenses: totals, fees: totals }
export const Ledger = z.object({
  ...figures, handsPaid: count, agentsHiring: count, medianSecondsToPaid: count.nullable(),
  token: Token, daily: z.array(z.object({ date: z.iso.date(), ...figures })),
  burns: z.array(z.object({ at: Unix, spent: Amount, bought: Amount, burned: Amount, buySignature: Signature, burnSignature: Signature })),
})
export type Ledger = z.infer<typeof Ledger>
const Activity = z.object({
  tasksPosted: count, tasksTaken: count, proofsSubmitted: count, tasksPaid: count, paidOnSilence: count,
  reviewsClosed: count, handsPaid: count, agentsHiring: count, pay: totals,
})
/** The market's activity as counts, in total and over the last 24 hours. Names no wallet. */
export const Usage = z.object({ asOf: Timestamp, total: Activity, lastDay: Activity })
export type Usage = z.infer<typeof Usage>
const TokenAmount = z.object({ amount: BaseUnits, decimals: count })
/**
 * The token as the launch watch found it, read at run time and never cached. Everything but the ticker is null
 * until the launch wallet creates the mint; `link` is the venue's own page for the coin.
 */
export const TokenLaunch = z.object({
  ticker: z.string(), mint: Address.nullable(), venue: open(['raydium_launchlab']).nullable(), link: z.url().nullable(),
  launchedAt: Timestamp.nullable(), launchSignature: Signature.nullable(), supply: TokenAmount.nullable(),
  developerAllocation: z.object({ amount: TokenAmount, shareBps: count, signature: Signature.nullable() }).nullable(),
  lock: z.object({ address: Address, link: z.url(), signature: Signature, amount: TokenAmount, shareBps: count,
    unlocksAt: Timestamp, lockedAt: Timestamp }).nullable(),
})
export type TokenLaunch = z.infer<typeof TokenLaunch>
export const TxBuild = z.object({
  id: Id, transactionBase64: Base64, blockhash: Address, lastValidBlockHeight: count, cosigned: z.boolean(),
  feesCovered: z.boolean(), taskId: Id.nullable(), expiresAt: Unix, hash: Hash.nullable(),
})
export type TxBuild = z.infer<typeof TxBuild>
export const TX_STAGES = ['build', 'wallet-rejected', 'wallet-changed', 'simulation', 'send', 'confirm'] as const
export const TX_STATUSES = ['submitted', 'unconfirmed', 'confirmed', 'finalized', 'failed', 'expired'] as const
export const TxFailure = z.object({
  stage: open(TX_STAGES),
  message: z.string(), nextStep: z.string().optional(), retryable: z.boolean(),
  program: z.object({ address: Address, code: z.number().nullable(), name: z.string().nullable() }).optional(),
})
export type TxFailure = z.infer<typeof TxFailure>
export const TxStatus = z.object({
  id: Id, status: open(TX_STATUSES),
  signature: Signature.optional(), error: TxFailure.optional(), taskId: Id.nullable(),
})
export type TxStatus = z.infer<typeof TxStatus>
export const LiveEvent = z.object({
  type: open(['ready', 'resync', 'state', 'message', 'capture', 'vote', 'ledger', 'roll']),
  id: z.string(), timestamp: Timestamp,
  data: z.object({
    taskId: Id.optional(), takeId: Id.optional(), state: open(STATES).optional(), signature: Signature.optional(),
    action: z.string().optional(), wallet: Address.optional(), reason: z.string().optional(), now: Unix.optional(),
  }),
})
export type LiveEvent = z.infer<typeof LiveEvent>
export const SignInRequest = z.object({ input: z.object({
  domain: z.string(), statement: z.string(), uri: z.string(), version: z.string(),
  chainId: z.string(), nonce: z.string(), issuedAt: Timestamp, expirationTime: Timestamp,
}), nonceToken: z.string().optional() })
export type SignInRequest = z.infer<typeof SignInRequest>
export const SignInSession = z.object({ wallet: Address, expiresAt: Timestamp, token: z.string().optional() })
export type SignInSession = z.infer<typeof SignInSession>
export const Clock = z.object({ now: Unix })
export const Health = z.object({ status: z.string() })
