import { hashJson, U64_MAX, type Client, type Config, type Mint, type TxBuild } from '@hands/contract'
import {
  buildApprove, buildCancelTask, buildPostTask, buildReject, IDL, PROGRAM_ID,
  readConfig, readTask, taskPda,
} from '@hands/program'
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID, unpackMint } from '@solana/spl-token'
import { Connection, PublicKey, type Keypair, type TransactionInstruction } from '@solana/web3.js'
import { buildUnsignedV0 } from '../../../src/engines/tx/server/build.js'
import { registryFromIdls, TOKEN_ERRORS } from '../../../src/engines/tx/server/failure.js'
import { sendSigned, TxSendError } from '../../../src/engines/tx/server/send.js'
import { newTaskId, terms, whole, type TaskInput } from './terms.js'

export const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
const registry = registryFromIdls(IDL)
for (const program of [TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID]) registry.set(program.toBase58(), TOKEN_ERRORS)

export type Receipt = { mode: 'chain' | 'fixture'; taskId: string; signature: string }
export type PostedTask = Receipt & {
  id: bigint | null
  mint: Mint
  pay: string
  expenseCap: string
  fee: string
  locked: string
  deadline: number
  checkWindow: number
  documentHash: string
}

export class TransactionUnconfirmedError extends Error {
  constructor(readonly taskId: string, readonly signature: string, readonly id?: bigint) {
    super(`Unconfirmed transaction ${signature} for task ${taskId}. Check the signature before sending another transaction.`)
    this.name = 'TransactionUnconfirmedError'
  }
}

function defaultMint(config: Config) {
  if (config.cluster === 'mainnet') return USDC_MINT
  const mint = config.mints.find(m => m.symbol === 'USDC') ?? config.mints[0]
  if (!mint) throw new Error('Specify a mint for this market.')
  return mint.address
}

async function mintInfo(connection: Connection, address: PublicKey) {
  const info = await connection.getAccountInfo(address)
  if (!info || !(info.owner.equals(TOKEN_PROGRAM_ID) || info.owner.equals(TOKEN_2022_PROGRAM_ID))) {
    throw new Error('Choose an SPL Token or Token-2022 mint.')
  }
  return { tokenProgram: info.owner, decimals: unpackMint(address, info, info.owner).decimals }
}

async function fixture(api: Client, build: TxBuild): Promise<Receipt> {
  const result = await api.submitFixture(build)
  const taskId = result.taskId ?? build.taskId
  if (result.status === 'failed') throw new Error(result.error?.message ?? 'Fixture transaction failed.')
  if (!taskId || !result.signature || !['confirmed', 'finalized'].includes(result.status)) {
    throw new Error('The fixture did not confirm the transaction.')
  }
  return { mode: 'fixture', taskId, signature: result.signature }
}

function checkProgram(config: Config) {
  if (config.mode !== 'chain' || config.programId !== PROGRAM_ID.toBase58()) {
    throw new Error('The API does not serve this Hands program.')
  }
}

export function transactions(api: Client, rpc: Connection, keypair: Keypair, microLamports: bigint) {
  const agent = keypair.publicKey
  if (microLamports < 0n || microLamports > U64_MAX) throw new RangeError('Use a u64 compute-unit price.')

  async function send(taskId: string, instructions: TransactionInstruction[], id?: bigint, signal?: AbortSignal): Promise<Receipt> {
    const build = await buildUnsignedV0({
      connection: rpc, payer: agent, instructions, walletSigned: false, microLamports, registry,
    })
    signal?.throwIfAborted()
    build.transaction.sign([keypair])
    // Every broadcast uses the same signed bytes. An ambiguous outcome never triggers a rebuild.
    try {
      const { signature } = await sendSigned(rpc, {
        bytes: build.transaction.serialize(), blockhash: build.blockhash, lastValidBlockHeight: build.lastValidBlockHeight,
        contextSlot: build.contextSlot, registry,
      })
      return { taskId, signature, mode: 'chain' }
    } catch (error) {
      if (error instanceof TxSendError && error.outcome !== 'failed') {
        throw new TransactionUnconfirmedError(taskId, error.signature, id)
      }
      throw error
    }
  }

  async function post(input: TaskInput, signal?: AbortSignal): Promise<PostedTask> {
    signal?.throwIfAborted()
    const config = await api.config()
    const address = input.mint ?? defaultMint(config)
    const listed = config.mints.find(m => m.address === address)
    const simulated = config.mode === 'fixture'
    if (!simulated) checkProgram(config)
    const mintKey = new PublicKey(address)
    const info = simulated ? null : await mintInfo(rpc, mintKey)
    const mint = info ? { address, decimals: info.decimals, symbol: listed?.symbol ?? address } : listed
    if (!mint) throw new Error('Choose one of the mints in the fixture market.')
    const request = terms(input, mint, config)
    const { document } = request
    const documentHash = hashJson(document)
    const id = simulated ? null : input.id ?? newTaskId()
    const pay = BigInt(request.pay)
    const expenseCap = BigInt(request.expenseCap)
    const feeBps = simulated ? config.feeBps : (await currentConfig()).feeBps
    const fee = pay * BigInt(feeBps) / 10_000n
    const locked = pay + expenseCap + fee
    if (locked > U64_MAX) throw new RangeError('The total lock exceeds the escrow limit.')

    // The API stores the document by hash during build. Only the fixture uses its transaction bytes.
    const staged = await api.build({ action: 'post', ...request })
    if (staged.hash && staged.hash !== documentHash) throw new Error('The stored task document hash differs from the request.')
    signal?.throwIfAborted()
    let receipt: Receipt
    if (id === null) {
      receipt = await fixture(api, staged)
    } else {
      const taskId = taskPda(agent, id).toBase58()
      const instructions = buildPostTask({
        agent, mint: mintKey, tokenProgram: info!.tokenProgram,
        terms: {
          id, pay, expenseCap, documentHash: Buffer.from(documentHash, 'hex'),
          windowStart: BigInt(document.window.start), windowEnd: BigInt(document.window.end),
          timeToDo: document.timeToDo, checkWindow: document.checkWindow, minPaid: BigInt(document.minPaid),
        },
      })
      receipt = await send(taskId, instructions, id, signal)
    }
    return {
      ...receipt, id, mint, documentHash, deadline: document.window.end, checkWindow: document.checkWindow,
      pay: whole(pay, mint.decimals), expenseCap: whole(expenseCap, mint.decimals),
      fee: whole(fee, mint.decimals), locked: whole(locked, mint.decimals),
    }
  }

  async function currentConfig() {
    const config = await readConfig(rpc)
    if (!config) throw new Error('The Hands program is waiting for configuration.')
    return config
  }

  async function act(action: 'approve' | 'reject' | 'cancel', taskId: string, reason?: { text: string }): Promise<Receipt> {
    const config = await api.config()
    if (config.mode === 'fixture') {
      const build = await api.build(action === 'reject' ? { action, taskId, reason: reason! } : { action, taskId })
      return fixture(api, build)
    }
    checkProgram(config)
    const task = await readTask(rpc, new PublicKey(taskId))
    if (!task || !task.agent.equals(agent) || taskPda(agent, task.id).toBase58() !== taskId) {
      throw new Error('Use a live task posted by this wallet.')
    }
    const { tokenProgram } = await mintInfo(rpc, task.mint)
    const input = { task, tokenProgram, payer: agent }
    if (action === 'cancel') return send(taskId, buildCancelTask(input))
    if (action === 'approve') return send(taskId, buildApprove({ ...input, config: await currentConfig() }))
    const hash = hashJson(reason)
    const staged = await api.build({ action, taskId, reason: reason! })
    if (staged.hash && staged.hash !== hash) throw new Error('The stored rejection reason differs from the request.')
    return send(taskId, buildReject({ task, tokenProgram, reasonHash: Buffer.from(hash, 'hex') }))
  }

  async function balance(mint?: string) {
    const { mint: token, amount } = await api.balance(mint ?? defaultMint(await api.config()))
    return { mint: token, amount: whole(BigInt(amount), token.decimals), baseUnits: amount }
  }

  return { post, act, balance }
}
