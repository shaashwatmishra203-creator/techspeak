import { chromium } from 'playwright-core'
import fs from 'fs'
const [,, rec, firstRow, lastRow, dir] = process.argv
const r = JSON.parse(fs.readFileSync(rec+'.json')); fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir)
const b = await chromium.launch({ executablePath: 'CHROMIUM_PATH' })
const p = await b.newPage({ deviceScaleFactor: 1.25, viewport: { width: 1000, height: 1900 } })
await p.setContent(`<style>${fs.readFileSync('node_modules/@xterm/xterm/css/xterm.css')}body{margin:0;background:#16181d}#t{padding:18px 22px;display:inline-block}</style><div id=t></div>`)
await p.addScriptTag({ path: 'node_modules/@xterm/xterm/lib/xterm.js' })
await p.evaluate(r => { window.term = new Terminal({ cols: r.cols, rows: r.rows, fontFamily: 'Menlo, monospace', fontSize: 14, lineHeight: 1.25, scrollback: 2000, theme: { background: '#16181d', foreground: '#e6e6e6' } }); term.open(document.getElementById('t')) }, r)
const box = await p.evaluate(() => { const s = document.querySelector('.xterm-screen').getBoundingClientRect(); return { x: s.x, y: s.y, w: s.width, h: s.height } }), h = box.h / r.rows
const clip = { x: 0, y: box.y + firstRow*h - 14, width: box.w+44, height: (lastRow-firstRow+1)*h + 8 }
const feed = es => p.evaluate(async es => { for (const d of es) await new Promise(f => term.write(Uint8Array.from(atob(d), c => c.charCodeAt(0)), f)); await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))) }, es)
let i = r.marks.start[0], n = 0; const list = []
const snap = async s => { const f = `${dir}/${String(n++).padStart(4,'0')}.png`; await p.screenshot({ path: f, clip }); list.push(`file '${f}'\nduration ${s}`) }
await feed(r.events.slice(0, i).map(e => e[1])); await snap(.6)
const upto = async (k, step) => { const [end] = r.marks[k]; while (i < end) { const t = r.events[i][0]; let j = i; while (j < end && r.events[j][0] - t < step) j++; await feed(r.events.slice(i, j).map(e => e[1])); i = j; await snap(Math.min(1.2, Math.max(.06, (r.events[Math.min(j, r.events.length-1)][0] - t) * .8))) } }
await upto('typed', .11); await snap(.3); await upto('card', .11); await snap(5); if (r.marks.picked) { await upto('picked', .11); await snap(3) } await upto('accepted', .11); await snap(4)
const f = `${dir}/${String(n-1).padStart(4,'0')}.png`; list.push(`file '${f}'`)
fs.writeFileSync(dir+'.txt', list.join('\n')); console.log(n, 'frames', clip); await b.close()
