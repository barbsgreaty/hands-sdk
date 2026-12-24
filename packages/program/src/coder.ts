import './buffer.js'
import * as anchor from '@coral-xyz/anchor'
import { Buffer } from 'buffer'
import { PublicKey } from '@solana/web3.js'
import { IDL, type ProgramAccounts, type ProgramEvent } from './idl.js'

// Anchor is CommonJS on Node, whose older releases find no named exports in it, and ESM in a bundle.
const { BN, BorshCoder } = (anchor as unknown as { default?: typeof anchor }).default ?? anchor

export const coder = new BorshCoder(IDL)

export function u64(value: bigint) {
  if (BigInt.asUintN(64, value) !== value) throw new RangeError('Expected an unsigned 64-bit integer.')
  return new BN(value.toString())
}

export function i64(value: bigint) {
  if (BigInt.asIntN(64, value) !== value) throw new RangeError('Expected a signed 64-bit timestamp.')
  return new BN(value.toString())
}

export function hash(bytes: Uint8Array) {
  if (bytes.length !== 32) throw new RangeError('Expected a 32-byte hash.')
  return Array.from(bytes)
}

// Anchor returns the IDL's snake_case fields and single-key objects for enum variants.
function fromAnchor(value: unknown): unknown {
  if (value === null || typeof value !== 'object' || value instanceof PublicKey) return value
  if (BN.isBN(value)) return BigInt(value.toString())
  if (Array.isArray(value)) return value.map(fromAnchor)
  const entries = Object.entries(value)
  const first = entries[0]?.[0]
  if (first && /^[A-Z]/.test(first)) {
    return first.replace(/(?!^)[A-Z]/g, letter => '_' + letter).toLowerCase()
  }
  return Object.fromEntries(entries.map(([field, item]) => [
    field.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase()),
    field.endsWith('_hash') ? Uint8Array.from(item) : fromAnchor(item),
  ]))
}

export function decodeAccount<Name extends keyof ProgramAccounts>(name: Name, data: Uint8Array): ProgramAccounts[Name] {
  return fromAnchor(coder.accounts.decode(name, Buffer.from(data))) as ProgramAccounts[Name]
}

export const decodeConfig = (data: Uint8Array) => decodeAccount('Config', data)
export const decodeTask = (data: Uint8Array) => decodeAccount('Task', data)
export const decodeReview = (data: Uint8Array) => decodeAccount('Review', data)
export const decodeAgentRecord = (data: Uint8Array) => decodeAccount('AgentRecord', data)
export const decodeHandRecord = (data: Uint8Array) => decodeAccount('HandRecord', data)
export const decodeRoll = (data: Uint8Array) => decodeAccount('Roll', data)

const eventTag = Buffer.from('e445a52e51cb9a1d', 'hex')

/** Accept the full emit_cpi instruction or the event bytes after the indexer strips its tag. */
export function decodeEvent(data: Uint8Array): ProgramEvent | null {
  const bytes = Buffer.from(data)
  const offset = bytes.subarray(0, eventTag.length).equals(eventTag) ? eventTag.length : 0
  const event = coder.events.decode(bytes.toString('base64', offset))
  return event && { name: event.name, data: fromAnchor(event.data) } as ProgramEvent
}
