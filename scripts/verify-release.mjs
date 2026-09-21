import assert from 'node:assert/strict'
import { readdir, readFile, stat } from 'node:fs/promises'
import { resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { releaseAssets } from './release-assets.mjs'

const root = new URL('../dist/', import.meta.url)
const rootPath = fileURLToPath(root)
const html = await readFile(new URL('index.html', root), 'utf8')
const files = []
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name)
    if (entry.isDirectory()) await walk(path)
    else files.push(path)
  }
}
await walk(rootPath)
const paths = files.map(file => relative(rootPath, file))
for (const asset of releaseAssets) assert(paths.includes(asset), `Missing release asset: ${asset}`)
for (const path of paths) {
  assert(path === 'index.html' || releaseAssets.includes(path) || /^assets\/[\w-]+\.(js|css)$/.test(path), `Unexpected public file: ${path}`)
  assert(!/(?:legacy|observatory|OrbitalInstrument|design-board|reference|portrait|archive)/i.test(path), `Non-release asset: ${path}`)
}
for (const [, path] of html.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)) {
  assert(paths.includes(path.slice(2)), `Missing HTML resource: ${path}`)
}
assert(html.includes('boot-status'), 'Readable HTML fallback')
assert(!html.includes('fonts.googleapis.com'), 'No blocking third-party fonts')
assert((await readFile(new URL('resume.pdf', root))).subarray(0, 5).toString() === '%PDF-', 'Valid résumé PDF header')
let bytes = 0
for (const file of files) bytes += (await stat(file)).size
console.log(`PASS public release: ${files.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MiB; explicit assets only, no research board or portrait.`)
