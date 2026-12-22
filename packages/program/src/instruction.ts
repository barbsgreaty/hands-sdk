import { SYSVAR_SLOT_HASHES_PUBKEY, SystemProgram, TransactionInstruction, type PublicKey } from '@solana/web3.js'
import { coder } from './coder.js'
import { IDL, type InstructionAccounts } from './idl.js'
import { PROGRAM_ID, configPda, eventAuthorityPda, rollPda } from './pdas.js'

const fixed = {
  config: configPda(),
  roll: rollPda(),
  system_program: SystemProgram.programId,
  slot_hashes: SYSVAR_SLOT_HASHES_PUBKEY,
  event_authority: eventAuthorityPda(),
  program: PROGRAM_ID,
}

type Account = { name: string; signer?: boolean; writable?: boolean; optional?: boolean; accounts?: Account[] }
const flatten = (items: Account[]): Account[] => items.flatMap(item => item.accounts ? flatten(item.accounts) : [item])
const accountsByName = new Map(IDL.instructions.map(ix => [ix.name, flatten(ix.accounts)]))

/** The IDL supplies all fixed account positions and flags, including nested funds and payout groups. */
export function instruction<Name extends keyof InstructionAccounts>(
  name: Name,
  accounts: Record<Exclude<InstructionAccounts[Name], keyof typeof fixed>, PublicKey>,
  args: object = {},
  remaining: PublicKey[] = [],
): TransactionInstruction {
  const addresses: Record<string, PublicKey> = { ...fixed, ...accounts }
  const keys = accountsByName.get(name)!.map(item => {
    const pubkey = addresses[item.name]
    const omitted = item.optional && pubkey.equals(PROGRAM_ID)
    return { pubkey, isSigner: !!item.signer && !omitted, isWritable: !!item.writable && !omitted }
  })
  for (const pubkey of remaining) keys.push({ pubkey, isSigner: false, isWritable: true })
  return new TransactionInstruction({ programId: PROGRAM_ID, keys, data: coder.instruction.encode(name, args) })
}
