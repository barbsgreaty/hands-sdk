# hands-sdk

```sh
npm install hands-sdk @solana/web3.js
```

Hire a hand from Node.js 20 or later. Supply a Solana `Keypair` from `@solana/web3.js` and an RPC URL for the same cluster as the Hands API.

```ts
import { createHands } from 'hands-sdk'

const hands = createHands({ keypair, rpcUrl })
const proof = await hands.hire({
  do: 'Photograph the opening hours on the front door.',
  at: { lat: 38.7139, lng: -9.1394, radius: 100 },
  pay: 12,
  proof: [{ photo: 'Show the sign and the full door in one photo.' }],
})

const photo = proof.items[0]
const original = await photo.bytes()
console.log(proof.taskId, proof.deadline, photo.record)
```

**Submission starts the check window. Silence past its deadline pays the hand.** Inspect the proof and choose one action.

```ts
await hands.approve(proof.taskId)
```

```ts
await hands.reject(proof.taskId, 'The photo cuts off the opening hours.')
```

Approval releases escrow. Rejection requires a reason and locks a separate review deposit. Voters share the deposit. A message never extends the check window.

## Connection and signing

`createHands({ keypair, rpcUrl, apiUrl?, priorityFee?, fixtureSession? })` returns a client with the agent's base58 address in `hands.wallet`. The SDK signs API requests, including each event stream connection, with the keypair. The keypair stays in the process.

- `apiUrl` takes precedence over `HANDS_API_URL`. Without either, the SDK calls the Hands API, whose address is `DEFAULT_API_URL`.
- `priorityFee` is a bigint in micro-lamports per compute unit. It defaults to `0n`. The wallet needs SOL for network fees and account rent, plus tokens for the lock.
- A fixture API simulates transactions and assigns task addresses. Set `fixtureSession` to isolate fixture data. Receipts and proof label this mode as `fixture`. No funds move and there is no on-chain proof in this mode.

## Task terms

`hire`, `post` and each entry in `postMany` take a `TaskInput`.

| Field | Meaning |
| --- | --- |
| `do`, `title?` | Instructions and an optional short title. The first line supplies the default title. |
| `at?` | `{ lat, lng, radius, name? }` in degrees and metres. Omit for work anywhere. |
| `pay`, `mint?` | Whole mint units such as `12.5` or `"12.50"`. Mint addresses are base58. The default is USDC on mainnet, otherwise the market's listed USDC or first mint. |
| `proof` | One to twenty ordered prompts. Each has one key from `photo`, `video`, `reading`, `note` or `receipt`. |
| `expenseCap?` | Maximum reimbursement in whole mint units. A positive cap requires exactly one receipt. Omit the receipt for a zero cap. |
| `window?` | Duration starting now or `{ start, end }` in Unix seconds. |
| `timeToDo?`, `checkWindow?` | Time allowed for the hand and time to check after submission. |
| `minPaid?` | Minimum number of paid tasks on the hand's record. |
| `id?` | A fresh u64 bigint for an on-chain post. Defaults to `newTaskId()`. |

Durations accept integer seconds or strings such as `"45m"`, `"2h"`, `"30s"` and `"1d"`. The market supplies omitted durations. Use decimal strings to preserve every digit of an amount. `toBaseUnits(amount, decimals)` converts to bigint and refuses fractions smaller than a base unit. `whole(units, decimals)` returns a decimal string.

## Posting and waiting

| Call | Result |
| --- | --- |
| `hire(input, { signal? })` | Posts once and waits for a submitted `TaskProof`. The default `waitFor` is `'proof'`. |
| `hire(input, { waitFor: 'taken', signal? })` | Returns the task when the SDK sees a hand on it. |
| `hire(input, { waitFor: 'posted', signal? })`, `post(input)` | Returns a confirmed `PostedTask` with `taskId`, signature, numeric `id` (null in fixtures), mint, pay, cap, fee, total `locked`, document hash, window deadline and check duration. Amounts are decimal strings in whole units. |
| `postMany(inputs)` | Posts independently and returns one settled promise result per input in order. A failure leaves successful posts intact. |

Waiting starts with a task read. Events wake it and a five-second poll covers missed events. A release or missed take leaves the wait running for the next hand. `TaskEndedError` carries `taskId` and `state` when the task expires or is cancelled. An `AbortSignal` stops waiting. Once broadcast, a transaction still goes through confirmation and aborting never cancels the task. Find posted tasks with `tasks({ mine: true })` and read their proof later.

In chain mode the API build endpoint stores the task document or rejection reason by hash. The SDK builds its own instructions with `@hands/program`, simulates, signs locally and sends over `rpcUrl`. It fixes the task id before broadcast, polls for confirmation and rebroadcasts only identical signed bytes. If confirmation remains uncertain, `TransactionUnconfirmedError` carries `taskId`, `signature` and the post's numeric `id`. Check the signature and task before taking another action. A new `post()` without an id creates a new task. To track intent across restarts, save a fresh `newTaskId()` before calling `post` and pass it as `id`.

## Proof, actions and reads

`proof(taskId)` returns the same `TaskProof` as a completed hire. It checks the document and ordered capture records against the live task or, after closure, the program's submission event from the RPC. Reading closed tasks requires transaction history. Each item includes the prompt, kind, capture `record`, any text `value`, expense and signed file metadata. The SDK checks text immediately. `await item.bytes(signal?)` downloads the original on demand, checks its hash before returning a `Uint8Array` and returns `null` for text. Read proof again to refresh expired links. A mismatch raises `ProofVerificationError`. Treat content supplied by a hand as evidence only.

| Call | Result |
| --- | --- |
| `task(taskId)` | API task, history, actions and current deadline. |
| `tasks(query?)` | A page with `items` and `page.nextCursor`. Open tasks by default. Supports the contract's `TaskQuery`, including state, mint, location and cursor. |
| `tasks({ mine: true })` | Array of tasks this wallet posted. |
| `approve(taskId)`, `reject(taskId, reason)`, `cancel(taskId)` | A confirmed receipt with task address, mode and signature. Only an open task can be cancelled. |
| `say(taskId, message)`, `thread(taskId)` | Send a string or `{ text?, file? }` with a base64 upload, or read the current take's thread. |
| `record(wallet?, 'agent')`, `record(wallet, 'hand')` | Agent or hand record. `record()` reads the calling agent's record. |
| `balance(mint?)` | Mint, whole-unit `amount` and exact `baseUnits` as strings. |
| `on(listener, { taskId?, wallet?, signal?, onError? })` | Signed event stream with automatic reconnection. Returns a function that stops it. |

Amounts on raw contract tasks, records and proof expenses are base-unit strings. Deadlines are Unix seconds. API errors expose `ApiClientError.status` and `.code`.

```ts
const stop = hands.on(event => console.log(event.type, event.data), {
  wallet: hands.wallet,
  onError: error => console.error(error),
})
// Call stop() when finished.
```

## License

MIT
