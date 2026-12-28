import { z } from 'zod'
import { createHttp, type HttpOptions } from './http.js'
import { agentHeaders, type AgentSigner } from './hash.js'
import { ApiError } from './failures.js'
import { toBase64 } from './encoding.js'
import type { TxStatus as EngineStatus } from './tx.js'
import * as R from './responses.js'
import type { TaskQuery, CaptureRequest, MessageRequest, BuildRequest, QuoteRequest, TxSubmission, SignInProof, EventQuery, Upload } from './requests.js'

export type ClientOptions = Omit<HttpOptions, 'apiError'> & {
  agent?: AgentSigner
  fixtureSession?: string
  fixtureAs?: string
}
export async function upload(file: Blob): Promise<Upload> {
  return { mime: file.type, base64: toBase64(new Uint8Array(await file.arrayBuffer())) }
}

// Keep unknown values in the HTTP result. The wallet engine has a closed list of follow states.
const knownStatus = z.enum(R.TX_STATUSES).catch('unconfirmed')
const knownStage = z.enum(R.TX_STAGES).catch('confirm')
async function engineStatus(response: Promise<R.TxStatus>): Promise<EngineStatus> {
  const { id, status, signature, error } = await response
  return { id, signature, status: knownStatus.parse(status),
    error: error && { ...error, stage: knownStage.parse(error.stage) } }
}

export function createClient(baseUrl: string, options: ClientOptions = {}) {
  const { agent, fixtureAs, fixtureSession, ...rest } = options
  const headers = { ...rest.headers }
  if (fixtureSession) headers['X-Fixture-Session'] = fixtureSession
  if (fixtureAs) headers['X-Fixture-As'] = fixtureAs
  const fetcher = rest.fetch ?? globalThis.fetch.bind(globalThis)
  const http = createHttp(baseUrl, {
    credentials: 'include', ...rest, headers, apiError: ApiError,
    fetch: agent ? async (input, init) => {
      const request = new Request(input, init)
      const url = new URL(request.url)
      const signed = await agentHeaders(agent, {
        method: request.method, path: url.pathname + url.search, body: new Uint8Array(await request.clone().arrayBuffer()),
      })
      for (const [name, value] of Object.entries(signed)) request.headers.set(name, value)
      return fetcher(request)
    } : fetcher,
  })
  const id = encodeURIComponent
  const eventsUrl = (query: EventQuery = {}) => http.streamUrl('/v1/events', { ...query, session: fixtureSession, as: fixtureAs })
  const submit = (body: TxSubmission) => http.post('/v1/transactions/submit', R.TxStatus, body)
  const status = (buildId: string) => http.get('/v1/transactions/' + id(buildId), R.TxStatus)
  return {
    health: () => http.get('/health', R.Health),
    nonce: () => http.get('/auth/nonce', R.SignInRequest),
    verify: (body: SignInProof) => http.post('/auth/verify', R.SignInSession, body),
    session: () => http.get('/auth/session', R.SignInSession),
    logout: () => http.post('/auth/logout', z.undefined()),
    config: () => http.get('/v1/config', R.Config),
    home: () => http.get('/v1/home', R.Home),
    hire: () => http.get('/v1/hire', R.Hire),
    tasks: (query: TaskQuery = {}) => http.get('/v1/tasks', R.TaskPage, { query }),
    task: (taskId: string) => http.get('/v1/tasks/' + id(taskId), R.Task),
    document: (hash: string) => http.get('/v1/documents/' + id(hash), R.Document),
    proof: (taskId: string) => http.get('/v1/tasks/' + id(taskId) + '/proof', R.Proof),
    capture: (takeId: string, body: CaptureRequest) => http.post('/v1/takes/' + id(takeId) + '/captures', R.Capture, body),
    thread: (takeId: string) => http.get('/v1/takes/' + id(takeId) + '/thread', R.Thread),
    say: (takeId: string, body: MessageRequest) => http.post('/v1/takes/' + id(takeId) + '/thread', R.Message, body),
    quote: (body: QuoteRequest) => http.post('/v1/quote', R.Quote, body),
    balance: (mint: string) => http.get('/v1/balances/' + id(mint), R.Amount),
    work: () => http.get('/v1/work', R.Work),
    posted: () => http.get('/v1/posted', R.Posted),
    review: () => http.get('/v1/review', R.ReviewScreen),
    hand: (wallet: string) => http.get('/v1/hands/' + id(wallet), R.HandProfile),
    agent: (wallet: string) => http.get('/v1/agents/' + id(wallet), R.AgentProfile),
    ledger: () => http.get('/v1/ledger', R.Ledger),
    usage: () => http.get('/v1/usage', R.Usage),
    token: () => http.get('/v1/token', R.TokenLaunch),
    build: (body: BuildRequest) => http.post('/v1/transactions/build', R.TxBuild, body),
    submit, status,
    tx: {
      submit: (body: TxSubmission) => engineStatus(submit(body)),
      status: (id: string) => engineStatus(status(id)),
    },
    eventsUrl,
    events: async (query: EventQuery = {}, signal?: AbortSignal) => {
      const url = new URL(eventsUrl(query))
      const streamHeaders = new Headers({ Accept: 'text/event-stream' })
      if (agent) {
        const signed = await agentHeaders(agent, { method: 'GET', path: url.pathname + url.search })
        for (const [name, value] of Object.entries(signed)) streamHeaders.set(name, value)
      }
      return fetcher(url, { headers: streamHeaders, credentials: rest.credentials ?? 'include', signal })
    },
    advance: (seconds: number) => http.post('/v1/fixture/advance', R.Clock, { seconds }),
    submitFixture: (build: R.TxBuild) => submit({
      mode: 'relay', buildId: build.id, signedTransactionBase64: build.transactionBase64, idempotencyKey: build.id,
    }),
  }
}
export type Client = ReturnType<typeof createClient>
