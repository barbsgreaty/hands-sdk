import { z } from 'zod'
import { Address, Base64, PageQuery, PositiveU64, Signature, U64 } from './primitives.js'

export const STATES = ['open', 'taken', 'submitted', 'rejected', 'in_review', 'paid', 'refunded', 'cancelled', 'expired'] as const
export type TaskState = typeof STATES[number]
export const KINDS = ['photo', 'video', 'reading', 'note', 'receipt'] as const
export const VOTES = ['paid', 'refund'] as const
export type Vote = typeof VOTES[number]
export const Unix = z.int().nonnegative()
export const Hash = z.string().regex(/^[a-f0-9]{64}$/)
export const Id = z.string().regex(/^[A-Za-z0-9_-]{1,100}$/)
export const Lat = z.number().min(-90).max(90)
export const Lng = z.number().min(-180).max(180)
const text = (limit: number) => z.string().max(limit).refine(s => !!s.trim(), 'Enter text.')
export const TaskQuery = PageQuery.extend({
  lat: z.coerce.number<number>().min(-90).max(90).optional(),
  lng: z.coerce.number<number>().min(-180).max(180).optional(),
  radiusMeters: z.coerce.number<number>().positive().optional(),
  minPay: U64.optional(), maxPay: U64.optional(), mint: Address.optional(),
  anywhere: z.enum(['only', 'include', 'exclude']).optional(),
  state: z.enum([...STATES, 'all']).default('open'),
  sort: z.enum(['newest', 'distance', 'pay_desc', 'pay_asc', 'deadline']).default('newest'),
}).refine(q => (q.lat !== undefined) === (q.lng !== undefined) &&
  (q.lat !== undefined || (q.radiusMeters === undefined && q.sort !== 'distance')),
  'Provide both coordinates for a point, radius or distance sort.')
export type TaskQuery = z.input<typeof TaskQuery>

export const QuoteRequest = z.strictObject({ mint: Address, pay: PositiveU64, expenseCap: U64 })
export type QuoteRequest = z.infer<typeof QuoteRequest>
export const TaskDocument = z.strictObject({
  title: text(120), instructions: text(4000),
  place: z.strictObject({ name: text(160), lat: Lat, lng: Lng, radiusMeters: z.int().positive().max(100000) }).nullable(),
  window: z.strictObject({ start: Unix, end: Unix }),
  timeToDo: z.int().positive(), checkWindow: z.int().positive(), minPaid: z.int().nonnegative(),
  items: z.array(z.strictObject({ id: Id, kind: z.enum(KINDS), prompt: text(500) })).min(1).max(20),
}).refine(d => new Set(d.items.map(i => i.id)).size === d.items.length, { path: ['items'], message: 'Use a different id for each item.' })
export type TaskDocument = z.infer<typeof TaskDocument>
export const PostRequest = QuoteRequest.extend({ document: TaskDocument })
export type PostRequest = z.infer<typeof PostRequest>
export const Reason = z.strictObject({ text: text(2000) })
export const Reply = z.strictObject({ text: text(2000) })
export const BuildRequest = z.discriminatedUnion('action', [
  PostRequest.extend({ action: z.literal('post') }),
  z.strictObject({ action: z.enum(['join_roll', 'leave_roll']) }),
  z.strictObject({
    action: z.enum(['take', 'release', 'submit', 'approve', 'settle', 'cancel', 'expire_task', 'expire_take', 'close_rejection', 'seat_review', 'close_review']),
    taskId: Id,
  }),
  z.strictObject({ action: z.literal('reject'), taskId: Id, reason: Reason }),
  z.strictObject({ action: z.literal('open_review'), taskId: Id, reply: Reply }),
  z.strictObject({ action: z.literal('vote'), taskId: Id, vote: z.enum(VOTES) }),
])
export type BuildRequest = z.infer<typeof BuildRequest>
export type Action = BuildRequest['action'] | 'capture' | 'message'
export const COVERED: readonly Action[] = ['take', 'release', 'submit', 'open_review', 'vote', 'join_roll', 'leave_roll']
const submission = { buildId: Id, idempotencyKey: z.string().min(1).max(128) }
export const TxSubmission = z.discriminatedUnion('mode', [
  z.strictObject({ ...submission, mode: z.literal('relay'), signedTransactionBase64: Base64.min(1).max(4096) }),
  z.strictObject({ ...submission, mode: z.literal('wallet-sent'), signature: Signature }),
])
export type TxSubmission = z.infer<typeof TxSubmission>
export const Upload = z.strictObject({ mime: z.string().max(128), base64: z.string().min(1) })
export type Upload = z.infer<typeof Upload>
export const CaptureRequest = z.strictObject({
  itemId: Id, deviceTime: Unix,
  location: z.strictObject({ lat: Lat, lng: Lng, accuracyMeters: z.number().nonnegative() }).nullable(),
  file: Upload.optional(), value: text(4000).optional(), expense: U64.optional(),
})
export type CaptureRequest = z.infer<typeof CaptureRequest>
export const MessageRequest = z.strictObject({ text: text(4000).optional(), file: Upload.optional() })
  .refine(m => !!(m.text || m.file), 'Include text or media.')
export type MessageRequest = z.infer<typeof MessageRequest>
export const EventQuery = z.strictObject({ taskId: Id.optional(), wallet: Address.optional() })
export type EventQuery = z.infer<typeof EventQuery>
export const AdvanceRequest = z.strictObject({ seconds: z.int().positive().max(31536000) })
export const SignInProof = z.strictObject({
  publicKey: Address, signedMessage: z.base64().min(4).max(8192),
  nonceToken: z.string().max(256).optional(),
  signature: z.string().regex(/^[A-Za-z0-9+/]{86}==$/),
})
export type SignInProof = z.infer<typeof SignInProof>
