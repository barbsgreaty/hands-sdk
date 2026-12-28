import { readFileSync } from 'node:fs'
import { defineConfig } from 'tsup'

const { apex } = JSON.parse(readFileSync(new URL('../domain.json', import.meta.url), 'utf8')) as { apex: string | null }

// The workspace's own packages go inside, types included: only hands-sdk is published.
const own = [/^@hands\//]
export default defineConfig({
  entry: ['src/index.ts'], format: 'esm', target: 'node20', clean: true,
  define: { __HANDS_API_URL__: JSON.stringify(apex ? `https://api.${apex}` : 'http://127.0.0.1:3610') },
  noExternal: own, dts: { resolve: own, compilerOptions: { paths: {
    '@hands/contract': ['../contract/dist/index.d.ts'], '@hands/program': ['../program/dist/index.d.ts'],
  } } },
})
