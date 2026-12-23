import { KINDS, PostRequest, U64_MAX, type Config, type Mint, type TaskDocument } from '@hands/contract'

export type Amount = string | number
export type Duration = number | `${number}${'s' | 'm' | 'h' | 'd'}`
export type Place = { name?: string; lat: number; lng: number; radius: number }
type Kind = typeof KINDS[number]
export type ProofRequest = { [K in Kind]: Record<K, string> }[Kind]

export type TaskInput = {
  do: string
  title?: string
  at?: Place | null
  pay: Amount
  proof: readonly ProofRequest[]
  mint?: string
  expenseCap?: Amount
  /** Duration from now or an explicit window in Unix seconds. */
  window?: Duration | { start: number; end: number }
  timeToDo?: Duration
  checkWindow?: Duration
  minPaid?: number
  /** A new random u64 by default. Reserve it before sending to persist the task address. */
  id?: bigint
}

export function newTaskId(): bigint {
  return crypto.getRandomValues(new BigUint64Array(1))[0]
}

export function toBaseUnits(amount: Amount, decimals: number): bigint {
  if (typeof amount === 'number' && amount > Number.MAX_SAFE_INTEGER) {
    throw new RangeError('Use a decimal string for this amount.')
  }
  const text = String(amount)
  const match = /^(\d+)(?:\.(\d+))?(?:e-(\d+))?$/.exec(text)
  if (!match || (match[3] && typeof amount !== 'number')) throw new RangeError('Use a nonnegative decimal amount.')
  const fraction = match[2] ?? ''
  const digits = (match[1] + fraction).replace(/^0+/, '')
  if (!digits) return 0n
  const shift = decimals - fraction.length - Number(match[3] ?? 0)
  if (shift < 0 && /[1-9]/.test(digits.slice(shift))) throw new RangeError(`This mint allows ${decimals} decimal places.`)
  if (digits.length + shift > 20) throw new RangeError('Amount exceeds the mint base-unit range.')
  const units = BigInt(shift < 0 ? digits.slice(0, shift) : digits + '0'.repeat(shift))
  if (units > U64_MAX) throw new RangeError('Amount exceeds the mint base-unit range.')
  return units
}

export function whole(units: bigint, decimals: number): string {
  if (!decimals) return String(units)
  const digits = String(units).padStart(decimals + 1, '0')
  return (digits.slice(0, -decimals) + '.' + digits.slice(-decimals)).replace(/\.?0+$/, '')
}

function seconds(value: Duration): number {
  if (typeof value === 'number') return value
  const parts = /^(\d+)([smhd])$/.exec(value)
  if (!parts) throw new RangeError('Use whole seconds or a duration like 45m or 2h.')
  const scale = { s: 1, m: 60, h: 3600, d: 86400 }
  return Number(parts[1]) * scale[parts[2] as keyof typeof scale]
}

function item(request: ProofRequest, i: number): TaskDocument['items'][number] {
  const kind = KINDS.find(k => k in request)
  if (!kind || Object.keys(request).length !== 1) throw new Error('Give each proof item exactly one kind and prompt.')
  return { id: `item-${i + 1}`, kind, prompt: (request as Record<string, string>)[kind] }
}

export function terms(input: TaskInput, mint: Mint, config: Config): PostRequest {
  const window = typeof input.window === 'object' ? input.window : {
    start: config.now, end: config.now + seconds(input.window ?? config.window.default),
  }
  const place = input.at
  const request = PostRequest.parse({
    mint: mint.address,
    pay: String(toBaseUnits(input.pay, mint.decimals)),
    expenseCap: String(toBaseUnits(input.expenseCap ?? 0, mint.decimals)),
    document: {
      title: input.title ?? input.do.trim().split('\n')[0].slice(0, 120),
      instructions: input.do,
      place: place ? {
        name: place.name ?? `${place.lat}, ${place.lng}`, lat: place.lat, lng: place.lng, radiusMeters: place.radius,
      } : null,
      window, timeToDo: seconds(input.timeToDo ?? config.timeToDo.default),
      checkWindow: seconds(input.checkWindow ?? config.checkWindow.default), minPaid: input.minPaid ?? 0,
      items: input.proof.map(item),
    },
  })
  const receipts = request.document.items.filter(i => i.kind === 'receipt').length
  if (receipts !== (request.expenseCap === '0' ? 0 : 1)) {
    throw new Error('Include exactly one receipt for a positive expense cap and none otherwise.')
  }
  return request
}
