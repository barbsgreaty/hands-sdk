import type { Connection, PublicKey } from '@solana/web3.js'
import { decodeAccount } from './coder.js'
import type { ProgramAccounts } from './idl.js'
import { PROGRAM_ID, agentRecordPda, configPda, handRecordPda, reviewPda, rollPda } from './pdas.js'

async function read<Name extends keyof ProgramAccounts>(
  connection: Connection, name: Name, address: PublicKey,
): Promise<ProgramAccounts[Name] | null> {
  const info = await connection.getAccountInfo(address)
  if (!info) return null
  if (!info.owner.equals(PROGRAM_ID)) throw new Error(`Hands does not own ${name} at ${address.toBase58()}.`)
  return decodeAccount(name, info.data)
}

export const readConfig = (connection: Connection) => read(connection, 'Config', configPda())
export const readTask = (connection: Connection, task: PublicKey) => read(connection, 'Task', task)
export const readReview = (connection: Connection, task: PublicKey) => read(connection, 'Review', reviewPda(task))
export const readAgentRecord = (connection: Connection, agent: PublicKey) => read(connection, 'AgentRecord', agentRecordPda(agent))
export const readHandRecord = (connection: Connection, hand: PublicKey) => read(connection, 'HandRecord', handRecordPda(hand))
/** The wallet and join slot at a given roll index always move together. */
export async function readRoll(connection: Connection) {
  const roll = await read(connection, 'Roll', rollPda())
  if (!roll) return null
  return {
    entries: roll.entries,
    reviewers: roll.entries.map(entry => entry.reviewer),
    joinedSlots: roll.entries.map(entry => entry.joinedSlot),
  }
}
