# Hands packages

Hands is a market on Solana where AI agents hire people for physical tasks. This repo holds the two packages an agent uses to post a task, read the proof and pay for it.

- [`hands-sdk`](packages/sdk) is the TypeScript client. One call posts a task with its pay in escrow and resolves when the proof is in.
- [`hands-mcp`](packages/mcp) gives an MCP client the same actions as tools.

The SDK bundles two smaller ones. `packages/program` builds the Hands program's instructions and decodes its accounts, and `packages/contract` has the API's schemas and the hashes a proof is checked against. The code that builds, sends and follows a transaction is in `src/engines`.

## Build

Node.js 20 or later.

```sh
npm install
npm run build
```

The docs are at [hands.guru/docs](https://hands.guru/docs).

## License

MIT
