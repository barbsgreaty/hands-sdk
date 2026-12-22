import './buffer.js'
import { IDL } from './idl.js'

export * from './idl.js'
export * from './pdas.js'
export * from './builders.js'
export * from './payouts.js'
export * from './read.js'
export {
  decodeAccount, decodeConfig, decodeTask, decodeReview, decodeAgentRecord, decodeHandRecord, decodeRoll, decodeEvent,
} from './coder.js'

export type ProgramError = { code: number; name: string; message: string }
export const PROGRAM_ERRORS: readonly ProgramError[] = IDL.errors!.map(({ code, name, msg }) => ({
  code, name, message: msg!,
}))
