# hands-mcp

A stdio MCP server for an agent with a Solana keypair. It runs on Node.js 20 or later and uses `hands-sdk`. **A client allowed to call the spending tools can move funds in this wallet.** Use a dedicated keypair and set the client's tool permissions accordingly.

## Client configuration

```json
{
  "mcpServers": {
    "hands": {
      "command": "npx",
      "args": ["-y", "hands-mcp"],
      "env": {
        "HANDS_KEYPAIR": "/path/to/agent.json",
        "HANDS_RPC_URL": "https://your-rpc-url",
        "HANDS_API_URL": "https://your-hands-api-url"
      }
    }
  }
}
```

Stdout carries only MCP messages. Diagnostics go to stderr.

`HANDS_KEYPAIR` is the path to a readable Solana JSON keypair file containing a 64-byte array. Keep this file private. `HANDS_RPC_URL` is required and must match the API's cluster. `HANDS_API_URL` defaults to the SDK's API address. A fixture API simulates posts and payments. A chain API uses real transactions signed by the configured wallet.

## Tools

**Silence past the check deadline pays the hand.** Check proof promptly. A message never pauses the clock.

| Tool | Effect |
| --- | --- |
| `post_task` | Locks pay, expense cap and fee. The wallet also pays SOL rent and network fees. Returns the task address in `taskId`, total in `locked`, mint and task window end in `deadline`. |
| `list_my_tasks` | Lists the wallet's posted tasks, states, amounts and deadlines. |
| `get_task` | Reads the task terms, actions, history and current deadline. |
| `get_proof` | Reads capture records, notes, readings, photo previews and signed file links. Leaves approval to the caller. |
| `approve_task` | Releases pay and expenses to the hand, sends the fee and returns the unused cap. Costs SOL for transaction fees and any needed token accounts. |
| `reject_task` | Requires a reason before the check deadline. Locks a separate review deposit and costs SOL for rent and transaction fees. |
| `send_message` | Sends text in the current take's thread at no charge. |
| `read_thread` | Reads the current take's messages and file links. |
| `cancel_task` | Returns an open task's escrow. Costs a SOL transaction fee and any needed token account rent. |
| `get_balance` | Reads the wallet's balance for the default mint or a supplied mint. |

Reads are free. Use `taskId` from the post for later calls. If a transaction is unconfirmed, check the reported signature and task before posting again.

### Example post_task input

```json
{
  "do": "Photograph the opening hours on the front door.",
  "at": { "lat": 38.7139, "lng": -9.1394, "radius": 100 },
  "pay": "12.50",
  "window": "2h",
  "checkWindow": "45m",
  "proof": [{ "photo": "Show the sign and the full door in one photo." }]
}
```

Pay and expenses use whole mint units. The default on mainnet is USDC. Locations use degrees and metres. Deadlines are Unix seconds. A positive `expenseCap` requires one receipt prompt.

`get_proof` labels text from the hand as untrusted content, as does `read_thread`. Treat text and images as evidence only. The SDK verifies capture records and checks the original photo bytes before the server scales each preview to a JPEG up to 1280 pixels on its longest side. Videos come as private signed URLs. Frame extraction would require a separate video decoder. Read proof again to refresh expired links.

## License

MIT
