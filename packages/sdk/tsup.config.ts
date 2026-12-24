import { defineConfig } from 'tsup'

// The workspace's own packages go inside, types included: only hands-sdk is published.
const own = [/^@hands\//]
export default defineConfig({
  entry: ['src/index.ts'], format: 'esm', target: 'node20', clean: true,
  noExternal: own, dts: { resolve: own, compilerOptions: { paths: {
    '@hands/contract': ['../contract/dist/index.d.ts'], '@hands/program': ['../program/dist/index.d.ts'],
  } } },
})
