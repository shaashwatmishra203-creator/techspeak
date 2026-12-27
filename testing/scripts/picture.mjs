import { chromium } from 'playwright-core'
import fs from 'fs'
const [,, rec, markName, out, from='card'] = process.argv
const r = JSON.parse(fs.readFileSync(rec+'.json'))
const b = await chromium.launch({ executablePath: 'CHROMIUM_PATH' })
const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1200, height: 1900 } })
await p.setContent(`<style>${fs.readFileSync('node_modules/@xterm/xterm/css/xterm.css')}body{margin:0;background:#16181d}#t{padding:18px 22px;display:inline-block}</style><div id=t></div>`)
await p.addScriptTag({ path: 'node_modules/@xterm/xterm/lib/xterm.js' })
const rows = await p.evaluate(async ({ r, n }) => {
  const t = window.term = new Terminal({ cols: r.cols, rows: r.rows, fontFamily: 'Menlo, monospace', fontSize: 14, lineHeight: 1.25, allowProposedApi: true, scrollback: 2000, cursorBlink: false, theme: { background: '#16181d', foreground: '#e6e6e6' } })
  t.open(document.getElementById('t'))
  for (const [, d] of r.events.slice(0, n)) await new Promise(f => t.write(Uint8Array.from(atob(d), c => c.charCodeAt(0)), f))
  await new Promise(f => setTimeout(f, 300))
  const a = t.buffer.active; return Array.from({ length: t.rows }, (_, i) => a.getLine(a.viewportY + i)?.translateToString(true) ?? '')
}, { r, n: r.marks[markName][0] })
fs.writeFileSync(out+'.txt', rows.map((x,i)=>i+': '+x).join('\n'))
const first = Math.max(0, rows.findIndex(x => /TechSpeak( suggestion|: the rewrite|: what do)/.test(x)) - 0)
let last = rows.length - 1; const rules = rows.map((x,i)=>/^─{20,}/.test(x.trim())?i:-1).filter(i=>i>=0); if (rules.length) last = rules[rules.length-1]
const box = await p.evaluate(() => { const s = document.querySelector('.xterm-screen').getBoundingClientRect(); return { x: s.x, y: s.y, w: s.width, h: s.height } })
const h = box.h / rows.length
await p.screenshot({ path: out+'.png', clip: { x: Math.max(0, box.x-22), y: Math.max(0, box.y + first*h - 14), width: box.w+44, height: (last-first+1)*h + 8 } })
console.log(out, 'rows', first, last); await b.close()
