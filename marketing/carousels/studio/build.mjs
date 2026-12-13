// IRLY Carousel Studio — génère les slides HTML et les rend en PNG/JPG avec Playwright.
// Usage :
//   node marketing/carousels/studio/build.mjs <collection> [--lang fr|en] [--fmt ig|tt|all]
//        [--only ep01,ep02] [--png] [--storyboard]
// --png        : export final, PNG plein format, dans <collection>/<ep>/png/<lang>-<fmt>/NN.png
// --storyboard : aperçu JPG léger dans marketing/carousels/storyboard/<collection>/
// Sans option de sortie : écrit seulement les sources HTML et lance les contrôles.

import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { luxCss, luxSlide, fitScript } from './lux.mjs'

const require = createRequire(import.meta.url)
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const args = process.argv.slice(2)
const opt = (k, d) => {
  const i = args.indexOf(k)
  return i >= 0 ? args[i + 1] : d
}
const collection = args[0] && !args[0].startsWith('--') ? args[0] : 's01'
const lang = opt('--lang', 'fr')
const fmtArg = opt('--fmt', 'all')
const only = opt('--only', '')
const wantPng = args.includes('--png')
const wantStory = args.includes('--storyboard')
// Style : lux (défaut, photo et serif) ou flat (illustrations sur fonds pleins).
const style = opt('--style', 'lux')

const FORMATS = {
  ig: { w: 1080, h: 1350, safe: { t: 96, r: 88, b: 96, l: 88 } },
  // TikTok Photo Mode : marge haute (onglets), marge basse (légende, son), marge droite (boutons).
  tt: { w: 1080, h: 1920, safe: { t: 210, r: 150, b: 470, l: 88 } },
}
const fmts = fmtArg === 'all' ? ['ig', 'tt'] : [fmtArg]

const THEMES = {
  ink: { bg: '#0E1116', fg: '#F2F1EC', ac: '#9DBBDD', line: 'rgba(242,241,236,.18)' },
  paper: { bg: '#F2F1EC', fg: '#0E1116', ac: '#2F5378', line: 'rgba(14,17,22,.16)' },
  steel: { bg: '#5B7FA6', fg: '#0E1116', ac: '#F2F1EC', line: 'rgba(14,17,22,.22)' },
  pink: { bg: '#F4B6C9', fg: '#0E1116', ac: '#A11D48', line: 'rgba(14,17,22,.18)' },
  rose: { bg: '#C72A5F', fg: '#FFFFFF', ac: '#FFE3EC', line: 'rgba(255,255,255,.28)' },
}

const UI = {
  fr: {
    demo: 'Démonstration', real: 'Capture réelle de l’app', free: 'Gratuit sur iPhone',
    notDating: 'Pas une appli de rencontre.', girlIn: 'IRLY Girl, dans l’app IRLY', inApp: 'Dans IRLY',
  },
  en: {
    demo: 'Demo', real: 'Real app screenshot', free: 'Free on iPhone',
    notDating: 'Not a dating app.', girlIn: 'IRLY Girl, inside the IRLY app', inApp: 'On IRLY',
  },
}

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const words = (s = '') => String(s).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length

const lum = (hex) => {
  const c = hex.replace('#', '').match(/../g).map((x) => {
    const v = parseInt(x, 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const colDir = path.join(root, 'collections', collection)
const mod = await import(pathToFileURL(path.join(colDir, `carousels.${lang}.mjs`)).href)
const illusColors = JSON.parse(fs.readFileSync(path.join(root, 'assets/illus/colors.json'), 'utf8'))
const ui = UI[lang]

const slideText = (s) => [s.kicker, s.title, s.body, s.quote, s.by, ...(s.items || [])].filter(Boolean).join(' ')

const css = (F) => `
@font-face{font-family:M;font-weight:500;src:url(../../../../assets/fonts/Manrope_500Medium.ttf)}
@font-face{font-family:M;font-weight:700;src:url(../../../../assets/fonts/Manrope_700Bold.ttf)}
@font-face{font-family:M;font-weight:800;src:url(../../../../assets/fonts/Manrope_800ExtraBold.ttf)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#777}
body{font-family:M,sans-serif;-webkit-font-smoothing:antialiased;display:flex;flex-direction:column;gap:40px;padding:40px;align-items:center}
.s{position:relative;width:${F.w}px;height:${F.h}px;overflow:hidden;background:var(--bg);color:var(--fg)}
.safe{position:absolute;top:${F.safe.t}px;right:${F.safe.r}px;bottom:${F.safe.b}px;left:${F.safe.l}px;display:flex;flex-direction:column}
.meta{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:24px;letter-spacing:.14em;text-transform:uppercase;opacity:.82}
.meta .n{letter-spacing:.06em}
.grow{flex:1;display:flex;flex-direction:column;justify-content:center}
.k{font-weight:800;font-size:28px;letter-spacing:.16em;text-transform:uppercase;color:var(--ac);margin-bottom:34px}
.t{font-weight:800;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.b{font-weight:500;font-size:46px;line-height:1.25;letter-spacing:-.01em;margin-top:44px;max-width:860px;text-wrap:pretty}
.text .t{font-size:${F.h > 1500 ? 116 : 108}px}
.list .t{font-size:76px;margin-bottom:40px}
.list ol{list-style:none}
.list li{display:flex;gap:30px;align-items:baseline;padding:30px 0;border-top:3px solid var(--line);font-weight:700;font-size:46px;line-height:1.2;letter-spacing:-.015em}
.list li span{font-weight:800;font-size:30px;color:var(--ac);min-width:52px;letter-spacing:.04em}
.quote .t{font-size:${F.h > 1500 ? 104 : 96}px;font-style:normal}
.quote .by{margin-top:50px;font-weight:700;font-size:40px;color:var(--ac)}
.quote .by:before{content:'\\2014\\00a0'}
.hook .img{position:absolute;left:0;bottom:0;width:${F.w}px;height:1350px;object-fit:cover}
.hook .t{font-size:${F.h > 1500 ? 100 : 92}px;line-height:1.0;max-width:900px;position:relative}
.hook .t.box{background:#0E1116;color:#F2F1EC;padding:34px 40px 40px;display:inline-block;box-decoration-break:clone}
.hook .meta{position:relative}
.app .t{font-size:${F.h > 1500 ? 78 : 66}px}
.app .b{font-size:38px;margin-top:22px}
.app .phone{position:absolute;left:50%;transform:translateX(-50%);top:${F.h > 1500 ? 820 : 640}px;width:${F.h > 1500 ? 560 : 480}px;border-radius:64px;border:12px solid #0E1116;background:#0E1116;box-shadow:0 30px 80px rgba(0,0,0,.28);overflow:hidden}
.app .phone img{display:block;width:100%;border-radius:52px}
.tags{display:flex;gap:14px;margin-top:28px}
.tag{font-weight:800;font-size:22px;letter-spacing:.12em;text-transform:uppercase;padding:10px 16px;border-radius:999px;border:2.5px solid currentColor}
.tag.fill{background:var(--fg);color:var(--bg);border-color:var(--fg)}
.logo{width:88px;height:88px;border-radius:22px;display:block}
.inapp{display:flex;align-items:center;gap:18px;margin-bottom:30px;font-weight:800;font-size:28px;letter-spacing:.16em;text-transform:uppercase;color:var(--ac)}
.inapp .logo{width:64px;height:64px;border-radius:16px}
.cta .logo{width:200px;height:200px;border-radius:46px;margin-bottom:60px}
.cta .t{font-size:${F.h > 1500 ? 104 : 96}px}
.cta .sub{margin-top:56px;font-weight:800;font-size:40px}
.cta .sub2{margin-top:14px;font-weight:500;font-size:34px;opacity:.85}
`

const metaRow = (c, i, n, onImg) =>
  `<div class="meta fit"><span>${esc(mod.series)} · ${c.id.replace('ep', '')}</span><span class="n">${i + 1}/${n}${i === 0 ? ' →' : ''}</span></div>`

const logoSrc = '../../../../assets/logo-512.png'

let fmtNow = 'ig'
const slideHtml = (c, s, i, n) => {
  if (s.t === 'hook') {
    const bg = illusColors[s.img]
    const fg = lum(bg) > 0.4 ? '#0E1116' : '#F2F1EC'
    // En 4:5, l'illustration remplit la slide : dy la descend (le bas est rogné) et tw
    // resserre le titre quand le sujet monte haut. En 9:16 elle est posée en bas, sans réglage.
    const dy = s.dy && fmtNow === 'ig' ? s.dy : 0
    const tw = s.tw && fmtNow === 'ig' ? `style="max-width:${s.tw}px"` : ''
    return `<section class="s hook" style="--bg:${bg};--fg:${fg}">
<img class="img" src="../../../../assets/illus/${s.img}.png" alt="" style="bottom:${-dy}px">
<div class="safe">${metaRow(c, i, n)}<div style="height:44px"></div><h1 class="t fit${s.box ? ' box' : ''}" ${tw}>${esc(s.title)}</h1></div></section>`
  }
  const T = THEMES[s.th]
  const vars = `--bg:${T.bg};--fg:${T.fg};--ac:${T.ac};--line:${T.line}`
  const k = s.kicker ? `<div class="k fit">${esc(s.kicker)}</div>` : ''
  const b = s.body ? `<p class="b fit">${esc(s.body)}</p>` : ''
  if (s.t === 'text')
    return `<section class="s text" style="${vars}"><div class="safe">${metaRow(c, i, n)}<div class="grow">${k}<h2 class="t fit">${esc(s.title)}</h2>${b}</div></div></section>`
  if (s.t === 'list')
    return `<section class="s list" style="${vars}"><div class="safe">${metaRow(c, i, n)}<div class="grow">${k}<h2 class="t fit">${esc(s.title)}</h2><ol class="fit">${s.items
      .map((it, j) => `<li><span>${String(j + 1).padStart(2, '0')}</span>${esc(it)}</li>`)
      .join('')}</ol></div></div></section>`
  if (s.t === 'quote')
    return `<section class="s quote" style="${vars}"><div class="safe">${metaRow(c, i, n)}<div class="grow"><h2 class="t fit">${esc(s.quote)}</h2><div class="by fit">${esc(s.by)}</div></div></div></section>`
  if (s.t === 'app')
    return `<section class="s app" style="${vars}"><div class="phone"><img src="../../../../assets/app/${s.shot}.png" alt=""></div>
<div class="safe">${metaRow(c, i, n)}<div style="height:40px"></div><div class="inapp fit"><img class="logo" src="${logoSrc}" alt="IRLY">${esc(c.space === 'girl' ? 'IRLY Girl' : ui.inApp)}</div><h2 class="t fit">${esc(s.title)}</h2>${b}<div class="tags fit"><span class="tag fill">${ui.demo}</span><span class="tag">${ui.real}</span></div></div></section>`
  if (s.t === 'cta')
    return `<section class="s cta" style="${vars}"><div class="safe">${metaRow(c, i, n)}<div class="grow"><img class="logo" src="${logoSrc}" alt="IRLY"><h2 class="t fit">${esc(s.title)}</h2><div class="sub fit">${c.space === 'girl' ? ui.girlIn : 'IRLY'} · ${ui.free}</div><div class="sub2 fit">getirly.com · ${ui.notDating}</div></div></div></section>`
  throw new Error(`type inconnu ${s.t}`)
}

// Contrôles statiques : mots par slide, contraste des thèmes.
const problems = []
for (const [name, T] of Object.entries(THEMES)) {
  const r = contrast(T.fg, T.bg)
  const ra = contrast(T.ac, T.bg)
  if (r < 4.5) problems.push(`contraste ${name} texte ${r.toFixed(2)} < 4.5 (OK seulement en grand texte)`)
  if (ra < 3) problems.push(`contraste ${name} accent ${ra.toFixed(2)} < 3`)
}

const list = mod.carousels.filter((c) => !only || only.split(',').includes(c.id))
const written = []
for (const c of list) {
  c.slides.forEach((s, i) => {
    const w = words(slideText(s))
    if (w > 25) problems.push(`${c.id} slide ${i + 1} : ${w} mots (> 25)`)
  })
  for (const f of fmts) {
    const F = FORMATS[f]
    fmtNow = f
    const dir = path.join(colDir, c.id, 'src')
    fs.mkdirSync(dir, { recursive: true })
    const file = path.join(dir, `${lang}-${f}${style === 'flat' ? '-flat' : ''}.html`)
    const lux = style === 'lux'
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>IRLY ${c.id} ${lang} ${f}</title><style>${lux ? luxCss(F) : css(F)}</style></head><body>
${c.slides.map((s, i) => (lux ? luxSlide(c, s, i, c.slides.length, ui, mod.series) : slideHtml(c, s, i, c.slides.length))).join('\n')}
${lux ? fitScript : ''}</body></html>`
    fs.writeFileSync(file, html)
    written.push({ c, f, file })
  }
}

// Rendu et contrôles dans le navigateur : débordements hors zone sûre.
const { chromium } = require('playwright')
const browser = await chromium.launch()
const storyDir = path.join(root, 'storyboard', collection + (style === 'flat' ? '-flat' : ''))
for (const { c, f, file } of written) {
  const F = FORMATS[f]
  const page = await browser.newPage({ viewport: { width: F.w + 80, height: F.h + 80 }, deviceScaleFactor: 1 })
  await page.goto(pathToFileURL(file).href)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle')
  if (style === 'lux') await page.waitForFunction(() => document.body.dataset.fit === '1')
  const issues = await page.evaluate(() => {
    const out = []
    document.querySelectorAll('section.s').forEach((sec, i) => {
      const safe = sec.querySelector('.safe').getBoundingClientRect()
      sec.querySelectorAll('.fit').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.left < safe.left - 1 || r.right > safe.right + 1 || r.top < safe.top - 1 || r.bottom > safe.bottom + 1)
          out.push(`slide ${i + 1} : « ${el.textContent.slice(0, 40)} » sort de la zone sûre`)
        if (el.scrollWidth > el.clientWidth + 1) out.push(`slide ${i + 1} : débordement horizontal`)
      })
      const ph = sec.querySelector('.phone')
      const tags = sec.querySelector('.tags')
      if (ph && tags && tags.getBoundingClientRect().bottom > ph.getBoundingClientRect().top - 10)
        out.push(`slide ${i + 1} : le téléphone touche le texte`)
    })
    return out
  })
  issues.forEach((m) => problems.push(`${c.id} ${lang}-${f} ${m}`))
  if (wantPng || wantStory) {
    const secs = await page.$$('section.s')
    for (let i = 0; i < secs.length; i++) {
      const n = String(i + 1).padStart(2, '0')
      if (wantPng) {
        const d = path.join(colDir, c.id, 'png', `${lang}-${f}${style === 'flat' ? '-flat' : ''}`)
        fs.mkdirSync(d, { recursive: true })
        await secs[i].screenshot({ path: path.join(d, `${n}.png`) })
      }
      if (wantStory) {
        const d = path.join(storyDir, c.id)
        fs.mkdirSync(d, { recursive: true })
        await secs[i].screenshot({ path: path.join(d, `${lang}-${f}-${n}.jpg`), type: 'jpeg', quality: 78 })
      }
    }
  }
  await page.close()
}
await browser.close()

console.log(`${written.length} fichiers HTML (${list.length} carrousels, ${fmts.join('+')}, ${lang})`)
if (problems.length) {
  console.log(`\n${problems.length} point(s) à revoir :`)
  problems.forEach((p) => console.log(' - ' + p))
  process.exitCode = 1
} else console.log('Contrôles : aucun problème.')
