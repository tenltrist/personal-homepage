import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { releaseAssets } from './scripts/release-assets.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react(), {
    name: 'public-release-allowlist',
    apply: 'build',
    async closeBundle() {
      for (const asset of releaseAssets) {
        const destination = resolve(root, 'dist', asset)
        await mkdir(dirname(destination), { recursive: true })
        await copyFile(resolve(root, 'public', asset), destination)
      }
    },
  }],
  base: './',
  // Local art-direction boards, portraits and retired imagery are not public assets.
  build: { copyPublicDir: false },
})
