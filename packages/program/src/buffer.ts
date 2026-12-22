import { Buffer } from 'buffer'

// Anchor's integer encoders and SPL's ATA instructions use the global in browsers.
globalThis.Buffer ??= Buffer
