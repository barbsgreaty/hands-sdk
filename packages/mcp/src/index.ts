#!/usr/bin/env node
import { readFile } from 'node:fs/promises'
import { createHands } from '@hands/sdk'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { Keypair } from '@solana/web3.js'
import { createServer } from './tools.js'

async function main() {
  const { HANDS_KEYPAIR, HANDS_RPC_URL, HANDS_API_URL } = process.env
  if (!HANDS_KEYPAIR || !HANDS_RPC_URL) throw new Error('Set HANDS_KEYPAIR and HANDS_RPC_URL.')
  let keypair: Keypair
  try {
    const bytes: unknown = JSON.parse(await readFile(HANDS_KEYPAIR, 'utf8'))
    if (!Array.isArray(bytes) || bytes.length !== 64 || !bytes.every(b => Number.isInteger(b) && b >= 0 && b <= 255)) {
      throw new Error()
    }
    keypair = Keypair.fromSecretKey(Uint8Array.from(bytes))
  } catch {
    throw new Error('HANDS_KEYPAIR must point to a readable Solana JSON keypair file.')
  }
  const hands = createHands({ keypair, rpcUrl: HANDS_RPC_URL, apiUrl: HANDS_API_URL })
  await createServer(hands).connect(new StdioServerTransport())
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
