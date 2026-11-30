// Render the `?print` handout to dist/pdf/RotexAI-pitch-deck-{en,vi}.pdf with headless Chrome (run after `vite build`).
// Usage: node scripts/pdf.mjs [--chrome <path>]   (or CHROME_PATH=...). Needs Node 22 for the global WebSocket.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, normalize } from 'node:path'

const DIST = new URL('../dist/', import.meta.url).pathname
const LANGS = ['en', 'vi']
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const arg = process.argv.indexOf('--chrome')
const chrome =
  (arg > 0 && process.argv[arg + 1]) ||
  process.env.CHROME_PATH ||
  [
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  ].find(existsSync)
if (!chrome) throw new Error('pdf: no Chrome found; pass --chrome <path> or set CHROME_PATH')
if (!existsSync(join(DIST, 'index.html'))) throw new Error('pdf: dist/index.html missing; run `npm run build` first')

// A static server for dist/: files as they are, anything else gets index.html (the deck reads ?print itself).
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json',
  '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ico': 'image/x-icon' }
const server = createServer((req, res) => {
  let file = join(DIST, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)))
  if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, 'index.html')
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = `http://127.0.0.1:${server.address().port}`

// Headless Chrome over the DevTools protocol; muted so a local run never plays the deck's audio.
const profile = mkdtempSync(join(tmpdir(), 'deck-pdf-'))
const proc = spawn(chrome, ['--headless=new', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--disable-gpu',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  // GitHub's Ubuntu runners block Chrome's sandbox (AppArmor user namespaces); local runs keep it.
  ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
const wsUrl = await new Promise((resolve, reject) => {
  let buf = ''
  proc.stderr.on('data', (d) => {
    buf += d
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
    if (m) resolve(m[1])
  })
  proc.on('exit', (code) => reject(new Error(`pdf: Chrome exited (${code})\n${buf}`)))
})

const ws = new WebSocket(wsUrl)
await new Promise((r) => ws.addEventListener('open', r, { once: true }))
let seq = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data)
  if (!m.id || !pending.has(m.id)) return
  const { res, rej } = pending.get(m.id)
  pending.delete(m.id)
  if (m.error) rej(new Error(JSON.stringify(m.error)))
  else res(m.result)
})
const send = (method, params = {}, sessionId) =>
  new Promise((res, rej) => {
    const id = ++seq
    pending.set(id, { res, rej })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })

let failed = false
try {
  mkdirSync(join(DIST, 'pdf'), { recursive: true })
  for (const lang of LANGS) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
    const s = (m, p) => send(m, p, sessionId)
    await s('Page.enable')
    await s('Runtime.enable')
    await s('Page.navigate', { url: `${origin}/?print${lang === 'vi' ? '&lang=vi' : ''}` })
    // Wait for the 13 pages, the fonts and the images, then a beat for layout.
    const ready = `(async () => {
      for (let i = 0; i < 100 && document.querySelectorAll('.print .page').length < 13; i++) await new Promise((r) => setTimeout(r, 100))
      await document.fonts.ready
      await Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r })))
      return document.querySelectorAll('.print .page').length
    })()`
    const { result } = await s('Runtime.evaluate', { expression: ready, awaitPromise: true, returnByValue: true })
    if (result.value !== 13) throw new Error(`pdf: ${lang} rendered ${result.value} pages, expected 13`)
    await sleep(800)
    const { data } = await s('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false })
    const out = join(DIST, 'pdf', `RotexAI-pitch-deck-${lang}.pdf`)
    writeFileSync(out, Buffer.from(data, 'base64'))
    console.log(`pdf: ${lang} -> dist/pdf/RotexAI-pitch-deck-${lang}.pdf (${Math.round(statSync(out).size / 1024)} KB)`)
    await send('Target.closeTarget', { targetId })
  }
} catch (e) {
  failed = true
  console.error(e.message)
} finally {
  ws.close()
  proc.kill()
  server.close()
  await sleep(300)
  rmSync(profile, { recursive: true, force: true })
}
process.exit(failed ? 1 : 0)
