import { Buffer } from 'buffer'
import { PublicKey } from '@solana/web3.js'
import { IDL } from './idl.js'

export const PROGRAM_ID = new PublicKey(IDL.address)
const upgradeableLoader = new PublicKey('BPFLoaderUpgradeab1e11111111111111111111111')

const pda = (name: string, ...seeds: Uint8Array[]) =>
  PublicKey.findProgramAddressSync([Buffer.from(name), ...seeds], PROGRAM_ID)[0]

export const configPda = () => pda('config')
export const rollPda = () => pda('roll')
export const agentRecordPda = (agent: PublicKey) => pda('agent', agent.toBytes())
export const handRecordPda = (hand: PublicKey) => pda('hand', hand.toBytes())
export const reviewPda = (task: PublicKey) => pda('review', task.toBytes())
export const escrowPda = (task: PublicKey) => pda('escrow', task.toBytes())
export const eventAuthorityPda = () => pda('__event_authority')
export const programDataPda = () => PublicKey.findProgramAddressSync([PROGRAM_ID.toBytes()], upgradeableLoader)[0]

export function taskPda(agent: PublicKey, id: bigint): PublicKey {
  const seed = Buffer.alloc(8)
  seed.writeBigUInt64LE(id)
  return pda('task', agent.toBytes(), seed)
}
