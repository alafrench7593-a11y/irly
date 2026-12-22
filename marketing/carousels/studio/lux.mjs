// Direction « Luxe » : noir profond, serif Instrument Serif (celle de getirly.com),
// photos de Dubaï pleine largeur, accent bleu acier (IRLY) ou rose (IRLY Girl).

const A = '../../../../assets'
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const luxCss = (F) => {
  const tt = F.h > 1500
  const photoH = tt ? 1000 : 760
  return `
@font-face{font-family:M;font-weight:500;src:url(${A}/fonts/Manrope_500Medium.ttf)}
@font-face{font-family:M;font-weight:700;src:url(${A}/fonts/Manrope_700Bold.ttf)}
@font-face{font-family:M;font-weight:800;src:url(${A}/fonts/Manrope_800ExtraBold.ttf)}
@font-face{font-family:S;font-style:normal;src:url(${A}/fonts/InstrumentSerif-Regular.woff2)}
@font-face{font-family:S;font-style:italic;src:url(${A}/fonts/InstrumentSerif-Italic.woff2)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#555}
body{font-family:M,sans-serif;-webkit-font-smoothing:antialiased;display:flex;flex-direction:column;gap:40px;padding:40px;align-items:center}
.s{position:relative;width:${F.w}px;height:${F.h}px;overflow:hidden;background:#0A0B0E;color:#F4F2EE}
.safe{position:absolute;top:${F.safe.t}px;right:${F.safe.r}px;bottom:${F.safe.b}px;left:${F.safe.l}px;display:flex;flex-direction:column;z-index:2}
.meta{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:21px;letter-spacing:.3em;text-transform:uppercase;color:rgba(244,242,238,.86)}
.meta .n{letter-spacing:.12em}
.grow{flex:1;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.top{flex:1;display:flex;flex-direction:column;justify-content:flex-start;overflow:hidden}
.k{font-weight:700;font-size:21px;letter-spacing:.3em;text-transform:uppercase;color:var(--ac);margin-bottom:26px;display:flex;align-items:center;gap:18px}
.k:before{content:'';width:56px;height:1.5px;background:var(--ac)}
.t{font-family:S;font-weight:400;letter-spacing:-.012em;line-height:.98;text-wrap:balance}
.t em,.quote .t{font-style:italic}
.b{font-weight:500;font-size:38px;line-height:1.32;margin-top:30px;max-width:840px;color:rgba(244,242,238,.82);text-wrap:pretty}
.ph{position:absolute;left:0;top:0;width:100%;height:${photoH}px;object-fit:cover}
.photo .scrim{position:absolute;left:0;top:0;width:100%;height:${tt ? 520 : 300}px;background:linear-gradient(rgba(10,11,14,.62),rgba(10,11,14,0))}
.photo .rule{position:absolute;left:0;top:${photoH}px;width:100%;height:2px;background:var(--ac)}
.photo .gap{height:${photoH - F.safe.t + (tt ? 30 : 44)}px;flex:none}
.photo .t{font-size:${tt ? 100 : 92}px}
.photo.quote .t{font-size:${tt ? 96 : 88}px}
.by{margin-top:26px;font-weight:700;font-size:30px;letter-spacing:.02em;color:var(--ac)}
.by:before{content:'\\2014\\00a0'}
.plain .t{font-size:${tt ? 120 : 112}px}
.list .t{font-size:${tt ? 96 : 88}px;margin-bottom:34px}
.list ol{list-style:none}
.list li{display:flex;gap:28px;align-items:baseline;padding:28px 0;border-top:1.5px solid rgba(244,242,238,.2);font-weight:500;font-size:42px;line-height:1.22}
.list li span{font-family:S;font-style:italic;font-size:48px;color:var(--ac);min-width:54px}
.hook .img{position:absolute;left:0;width:${F.w}px;height:1350px;object-fit:cover;${
    tt ? 'top:470px;-webkit-mask-image:linear-gradient(transparent,#000 240px,#000 1150px,transparent);' : 'top:0;'
  }}
.hook .blur{position:absolute;inset:-60px;width:calc(100% + 120px);height:calc(100% + 120px);object-fit:cover;filter:blur(38px) brightness(.62);display:${tt ? 'block' : 'none'}}
.hook .scrim{position:absolute;left:0;top:0;width:100%;height:${tt ? 900 : 640}px;background:linear-gradient(rgba(10,11,14,.72),rgba(10,11,14,.35) 55%,rgba(10,11,14,0))}
.hook .t{font-size:${tt ? 112 : 102}px;line-height:.96;max-width:880px;text-shadow:0 2px 30px rgba(0,0,0,.35)}
.hook .gap{height:${tt ? 40 : 36}px;flex:none}
.app .t{font-size:${tt ? 84 : 72}px}
.app .b{font-size:34px;margin-top:18px}
.app .phone{position:absolute;left:50%;transform:translateX(-50%);top:${tt ? 840 : 650}px;width:${tt ? 560 : 470}px;border-radius:64px;border:10px solid #23262d;background:#000;box-shadow:0 0 0 1.5px rgba(244,242,238,.25);overflow:hidden;z-index:1}
.app .phone img{display:block;width:100%;border-radius:54px}
.tags{display:flex;gap:12px;margin-top:24px}
.tag{font-weight:700;font-size:19px;letter-spacing:.2em;text-transform:uppercase;padding:9px 16px;border-radius:999px;border:1.5px solid rgba(244,242,238,.5);color:rgba(244,242,238,.85)}
.tag.fill{background:var(--ac);border-color:var(--ac);color:#0A0B0E}
.inapp{display:flex;align-items:center;gap:16px;margin-bottom:26px;font-weight:700;font-size:21px;letter-spacing:.3em;text-transform:uppercase;color:var(--ac)}
.inapp img{width:58px;height:58px;border-radius:14px}
.cta .bgp{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cta .dim{position:absolute;inset:0;background:rgba(10,11,14,.58)}
.cta .grow{justify-content:flex-end}
.cta .logo{width:150px;height:150px;border-radius:34px;margin-bottom:48px;box-shadow:0 0 0 1.5px rgba(244,242,238,.3)}
.cta .t{font-size:${tt ? 116 : 106}px}
.cta .sub{margin-top:40px;font-weight:700;font-size:26px;letter-spacing:.24em;text-transform:uppercase;color:var(--ac)}
.cta .btn{display:inline-block;align-self:flex-start;margin-top:40px;padding:22px 40px;border-radius:999px;background:#F4F2EE;color:#0A0B0E;font-weight:800;font-size:32px}
.cta .sub2{margin-top:14px;font-weight:500;font-size:32px;color:rgba(244,242,238,.85)}
`
}

// Ajuste la taille des titres serif tant que le bloc déborde (jamais sous 56 px).
export const fitScript = `<script>
document.fonts.ready.then(()=>{document.querySelectorAll('section.s').forEach(sec=>{
const box=sec.querySelector('.grow,.top');const t=sec.querySelector('.t');if(!box||!t)return;
let fs=parseFloat(getComputedStyle(t).fontSize);let n=0;
while(box.scrollHeight>box.clientHeight+1&&fs>56&&n<40){fs-=4;t.style.fontSize=fs+'px';n++}
});document.body.dataset.fit='1'})
</script>`

export const luxSlide = (c, s, i, n, ui, series) => {
  const ac = c.space === 'girl' ? '#F4B6C9' : '#9DBBDD'
  const meta = `<div class="meta fit"><span>${esc(series)} · ${c.id.replace('ep', '')}</span><span class="n">${i + 1}/${n}${i === 0 ? ' →' : ''}</span></div>`
  const k = s.kicker ? `<div class="k fit">${esc(s.kicker)}</div>` : ''
  const b = s.body ? `<p class="b fit">${esc(s.body)}</p>` : ''
  const sec = (cls, inner, pre = '') => `<section class="s ${cls}" style="--ac:${ac}">${pre}<div class="safe">${meta}${inner}</div></section>`

  if (s.t === 'hook') {
    // Couverture : image de couverture (lux/<img>.png) ou photo de Dubaï (photos/<ph>.jpg).
    const src = s.ph ? `${A}/photos/${s.ph}.jpg` : `${A}/lux/${s.img}.png`
    return sec('hook', `<div class="gap"></div><h1 class="t fit">${esc(s.title)}</h1>`, `<img class="blur" src="${src}" alt=""><img class="img" src="${src}" alt=""><div class="scrim"></div>`)
  }

  if ((s.t === 'text' || s.t === 'quote') && s.ph) {
    const pre = `<img class="ph" src="${A}/photos/${s.ph}.jpg" alt=""><div class="scrim"></div><div class="rule"></div>`
    const body = s.t === 'quote' ? `<h2 class="t fit">${esc(s.quote)}</h2><div class="by fit">${esc(s.by)}</div>` : `${k}<h2 class="t fit">${esc(s.title)}</h2>${b}`
    return sec(`photo ${s.t}`, `<div class="gap"></div><div class="top">${body}</div>`, pre)
  }
  if (s.t === 'text') return sec('plain text', `<div class="grow">${k}<h2 class="t fit">${esc(s.title)}</h2>${b}</div>`)
  if (s.t === 'quote') return sec('plain quote', `<div class="grow"><h2 class="t fit">${esc(s.quote)}</h2><div class="by fit">${esc(s.by)}</div></div>`)
  if (s.t === 'list')
    return sec('list', `<div class="grow">${k}<h2 class="t fit">${esc(s.title)}</h2><ol class="fit">${s.items
      .map((it, j) => `<li><span>${j + 1}</span>${esc(it)}</li>`)
      .join('')}</ol></div>`)
  if (s.t === 'app')
    return sec(
      'app',
      `<div style="height:36px;flex:none"></div><div class="top" style="flex:none"><div class="inapp fit"><img src="${A}/logo-512.png" alt="IRLY">${esc(c.space === 'girl' ? 'IRLY Girl' : ui.inApp)}</div><h2 class="t fit">${esc(s.title)}</h2>${b}<div class="tags fit"><span class="tag fill">${ui.demo}</span><span class="tag">${ui.real}</span></div></div>`,
      `<div class="phone"><img src="${A}/app/${s.shot}.png" alt=""></div>`,
    )
  if (s.t === 'cta') {
    const pre = s.ph ? `<img class="bgp" src="${A}/photos/${s.ph}.jpg" alt=""><div class="dim"></div>` : ''
    return sec(
      'cta',
      `<div class="grow"><img class="logo" src="${A}/logo-512.png" alt="IRLY"><h2 class="t fit">${esc(s.title)}</h2>${s.cta ? `<div class="btn fit">${esc(s.cta)}</div>` : ''}<div class="sub fit">${c.space === 'girl' ? 'IRLY Girl' : 'IRLY'} · ${ui.free}</div><div class="sub2 fit">getirly.com · ${ui.notDating}</div></div>`,
      pre,
    )
  }
  throw new Error(`type inconnu ${s.t}`)
}
