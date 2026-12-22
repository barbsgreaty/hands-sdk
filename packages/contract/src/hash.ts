import { sha256 } from '@noble/hashes/sha2.js'
import { bytesToHex } from '@noble/hashes/utils.js'
import type { Capture } from './responses.js'
import { toBase64 } from './encoding.js'

const utf8 = new TextEncoder()
export const hashBytes = (value: string | Uint8Array) =>
  bytesToHex(sha256(typeof value === 'string' ? utf8.encode(value) : value))

/** JSON values only. Sort recursively, including object keys that look like array indices. */
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return '[' + Array.from(value, canonicalJson).join(',') + ']'
  if (value !== null && typeof value === 'object') {
    const fields = value as Record<string, unknown>
    return '{' + Object.keys(fields).sort().map(key =>
      JSON.stringify(key) + ':' + canonicalJson(fields[key])
    ).join(',') + '}'
  }
  if (value === null || typeof value === 'boolean' || typeof value === 'string' || Number.isFinite(value))
    return JSON.stringify(value)
  throw new TypeError('Expected a JSON value.')
}

export const hashJson = (value: unknown) => hashBytes(canonicalJson(value))

/** Supply the captures in document item order. File URLs and raw values stay outside the commitment. */
export function hashProof(items: readonly Pick<Capture, 'record' | 'expense'>[]) {
  return hashJson(items.map(({ record, expense }) => ({ record, expense })))
}

export const AGENT_HEADERS = ['X-Hands-Wallet', 'X-Hands-Timestamp', 'X-Hands-Signature'] as const
export const SIGNATURE_TTL_SECONDS = 60
export type AgentSigner = { wallet: string; sign: (message: Uint8Array) => Uint8Array | Promise<Uint8Array> }
export type AgentRequest = { method: string; path: string; body?: string | Uint8Array }

export function agentMessage(request: AgentRequest, timestamp: number) {
  return utf8.encode(['Hands v1', request.method.toUpperCase(), request.path, timestamp, hashBytes(request.body ?? '')].join('\n'))
}

/** path includes the exact query string. body is the bytes to send, including any whitespace. */
export async function agentHeaders(signer: AgentSigner, request: AgentRequest, timestamp = Math.floor(Date.now() / 1000)) {
  const signature = await signer.sign(agentMessage(request, timestamp))
  return {
    'X-Hands-Wallet': signer.wallet,
    'X-Hands-Timestamp': String(timestamp),
    'X-Hands-Signature': toBase64(signature),
  }
}
