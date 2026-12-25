import { blend, drawFigure, viewBoxOf, FIGURES } from './engine.js'

const $ = (id) => document.getElementById(id)
const still = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x) => Math.min(1, Math.max(0, x))
const smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x))
const mix = (a, b, t) => a + (b - a) * t
const INK = '#0c0f0d'

/* ---------- The athlete ---------- */
const onColour = (far, frame) => ({ shirt: INK, shirtFar: far, shorts: '#ffffff', shortsFar: '#dfe6da', shoes: INK, shoesFar: far, socks: '#ffffff', band: '#ffffff', frame, pad: INK, plate: INK })
const WEAR = {
  green: { shirt: '#a3d9a5', shirtFar: '#77b17b', shorts: '#f3f7f2', shortsFar: '#c3ccc5', shoes: '#a3d9a5', shoesFar: '#77b17b', socks: '#ffffff', band: '#a3d9a5', frame: '#8c9891', pad: '#4b5650', plate: '#4b5650' },
  leaf: onColour('#1f2b21', '#527556'),
  coral: onColour('#3a201a', '#a24f36'),
  sky: onColour('#24333b', '#3f7690'),
  gold: onColour('#33290f', '#8a6a1c'),
  sand: onColour('#262d29', '#6b6048'),
  calm: { ...onColour('#262d29', '#6b6048'), shorts: INK, shortsFar: '#262d29', shoes: '#ffffff', shoesFar: '#efe8da', socks: INK, band: INK },
}

function frameAt(id, ms) {
  const { frames, beat, loop } = FIGURES[id]
  const n = frames.length
  if (n === 1 || still.matches) return frames[id === 'deadlift' ? 1 : 0]
  const place = ms / beat
  if (loop) return blend(frames[Math.floor(place) % n], frames[(Math.floor(place) + 1) % n], place % 1)
  const legs = (n - 1) * 2
  const p = place % legs
  const at = (i) => frames[i < n ? i : legs - i]
  return blend(at(Math.floor(p)), at(Math.floor(p) + 1), (1 - Math.cos(Math.PI * (p % 1))) / 2)
}
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
const dye = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => {
  const q = hex(b[k])
  return [k, '#' + hex(a[k]).map((x, i) => Math.round(mix(x, q[i], t)).toString(16).padStart(2, '0')).join('')]
}))

/* ---------- The week ---------- */
const WEEK = [
  ['Sunday', 'الأحد', 'Full body', 'الجسم كله', 'incline', 'green', 'leaf'],
  ['Monday', 'الاثنين', 'Bike, mobility', 'عجلة ومرونة', 'bike', 'coral', 'coral'],
  ['Tuesday', 'الثلاثاء', 'Upper, core', 'الجزء العلوي وكور', 'pulldown', 'green', 'leaf'],
  ['Wednesday', 'الأربعاء', 'Run, mobility', 'جري ومرونة', 'run', 'coral', 'coral'],
  ['Thursday', 'الخميس', 'Lower, core', 'الجزء السفلي وكور', 'deadlift', 'green', 'leaf'],
  ['Friday', 'الجمعة', 'Mobility', 'مرونة', 'inch-worm', 'blue', 'sky'],
  ['Saturday', 'السبت', 'Circuit, core', 'دايرة وكور', 'high-knees', 'coral', 'coral'],
]
$('days').innerHTML = WEEK.map(([en, ar, wen, war, id, c, wear], i) =>
  `<li style="--c:var(--${c});--i:${i};--side:${i % 2 ? 1 : -1}"><b data-en="${en}" data-ar="${ar}"></b><span data-en="${wen}" data-ar="${war}"></span><svg data-move="${id}" data-wear="${wear}"></svg></li>`).join('')

/* ---------- Everything that only moves while it is on the screen ---------- */
const actors = [...document.querySelectorAll('[data-move]')].map((el) => {
  const { move, wear } = el.dataset
  for (const [k, v] of Object.entries({ viewBox: viewBoxOf(move), preserveAspectRatio: 'xMidYMax meet', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) el.setAttribute(k, v)
  const draw = (ms) => (el.innerHTML = drawFigure(move, frameAt(move, ms), WEAR[wear]))
  draw(0)
  return { el, draw, on: false }
})
const see = new IntersectionObserver((list) => list.forEach((e) => (actors.find((a) => a.el === e.target).on = e.isIntersecting)))
actors.forEach((a) => see.observe(a.el))

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
function count(ms) {
  const s = Math.floor(ms / 1000)
  $('rest').textContent = clock(110 - (s % 111))
  $('run').textContent = clock(260 - (s % 261))
}
const GOAL = 2000
const EATEN = 1440
function eat(t) {
  $('kcal').textContent = Math.round(EATEN * t)
  $('arc').setAttribute('stroke-dasharray', `${((EATEN / GOAL) * 100 * t).toFixed(2)} 100`)
}
if (!still.matches) {
  eat(0)
  new IntersectionObserver(([e], me) => {
    if (!e.isIntersecting) return
    me.disconnect()
    const from = performance.now()
    const step = (now) => { const t = clamp((now - from) / 1600); eat(smooth(t)); if (t < 1) requestAnimationFrame(step) }
    requestAnimationFrame(step)
  }, { threshold: 0.6 }).observe(document.querySelector('.ring'))
}

/* ---------- The first picture: one athlete, four screens, one take ---------- */
const TAKES = [
  { shot: 'today', move: 'overhead', wear: 'leaf', colour: '#a3d9a5' },
  { shot: 'run', move: 'run', wear: 'coral', colour: '#ff8f6b' },
  { shot: 'rest', move: 'rest', wear: 'sand', colour: '#e4d8c2' },
  { shot: 'food', move: 'walk', wear: 'gold', colour: '#f4d67c' },
]
$('screen').innerHTML = TAKES.map((t) => `<img data-shot="${t.shot}" width="768" height="1600" alt="">`).join('')
const shots = [...$('screen').children]
const boxes = TAKES.map((t) => viewBoxOf(t.move).split(' ').map(Number))
const TAKE = 3600
const CUT = 0.25 // the share of a take spent turning into the next one
let p = 0
let playing = !still.matches

function show(ms) {
  const i = Math.floor(p) % TAKES.length
  const j = (i + 1) % TAKES.length
  const cut = clamp((p % 1 - (1 - CUT)) / CUT)
  const turn = smooth(cut)
  const [a, b] = [TAKES[i], TAKES[j]]
  $('show').style.background = a.colour
  $('wash').style.background = b.colour
  $('wash').style.clipPath = `circle(${(cut * cut * 130).toFixed(2)}% at ${document.documentElement.dir === 'rtl' ? 26 : 74}% 62%)`
  shots.forEach((s, k) => {
    s.style.zIndex = k === j ? 2 : k === i ? 1 : 0
    s.style.clipPath = k === j ? `inset(${((1 - turn) * 100).toFixed(2)}% 0 0 0)` : 'none'
  })
  const f = turn ? blend(frameAt(a.move, ms), frameAt(b.move, ms), turn) : frameAt(a.move, ms)
  $('star').innerHTML = drawFigure(turn < 0.5 ? a.move : b.move, f, turn ? dye(WEAR[a.wear], WEAR[b.wear], turn) : WEAR[a.wear])
  $('star').setAttribute('viewBox', boxes[i].map((v, k) => mix(v, boxes[j][k], turn).toFixed(2)).join(' '))
}
$('star').setAttribute('preserveAspectRatio', 'xMidYMax meet')
let shown = true
new IntersectionObserver(([e]) => (shown = e.isIntersecting)).observe($('show'))

function label() {
  const ar = document.documentElement.lang === 'ar'
  $('hold').setAttribute('aria-label', playing ? (ar ? 'وقف الحركة' : 'Pause') : ar ? 'شغّل الحركة' : 'Play')
  $('hold').innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'}"/></svg>`
}
$('hold').onclick = () => { playing = !playing; label() }

/* ---------- Entrances ---------- */
/** A heading whose words rise one after the other. */
function split(el, text) {
  el.replaceChildren(...text.split(' ').flatMap((word, n) => {
    const w = document.createElement('span')
    const i = document.createElement('i')
    w.className = 'w'
    i.style.setProperty('--n', n)
    i.textContent = word
    w.append(i)
    return n ? [' ', w] : [w]
  }))
}
document.querySelectorAll('.say p,.say .button,.tile p,.pace span,.week>p,.end p').forEach((el) => el.classList.add('soft'))
const enter = new IntersectionObserver((list) => list.forEach((e) => {
  if (!e.isIntersecting) return
  e.target.classList.add('in')
  enter.unobserve(e.target)
}), { threshold: 0.3 })
document.querySelectorAll('.tile,.week>ol,.close').forEach((el) => enter.observe(el))
// The week's heading stands in the section itself, which is too tall to be a third visible on a phone.
new IntersectionObserver(([e], me) => { if (e.isIntersecting) { $('week').classList.add('in'); me.disconnect() } }, { threshold: 1 }).observe($('week').querySelector('h2'))

/* ---------- Language ---------- */
function speak(lang) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  for (const el of document.querySelectorAll('[data-en]')) {
    if (/^H[12]$/.test(el.tagName)) split(el, el.dataset[lang])
    else el.textContent = el.dataset[lang]
  }
  for (const el of document.querySelectorAll('[data-shot]')) el.src = `shots/${el.dataset.shot}-${lang}.webp`
  $('screen').setAttribute('aria-label', $('screen').getAttribute(`data-label-${lang}`))
  $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'
  $('lang').lang = lang === 'ar' ? 'en' : 'ar'
  label()
  show(0)
}
let saved
try { saved = localStorage.getItem('lang') } catch {}
speak((new URLSearchParams(location.search).get('lang') ?? saved) === 'ar' ? 'ar' : 'en')
$('lang').onclick = () => {
  const next = document.documentElement.lang === 'ar' ? 'en' : 'ar'
  speak(next)
  try { localStorage.setItem('lang', next) } catch {}
}

/* ---------- The opening: he runs the name in, and his colour becomes the page ---------- */
const root = document.documentElement
const hero = document.querySelector('.hero')
const titles = () => document.querySelector('.say').classList.add('in')
let opening = null
function curtain() {
  clearTimeout(window.uncover)
  root.classList.remove('cover')
  opening = null
  titles()
  hero.classList.add('ready')
  for (const e of ['pointerdown', 'wheel', 'keydown']) removeEventListener(e, curtain)
}
if (root.classList.contains('cover') && scrollY < 40) {
  clearTimeout(window.uncover)
  for (const e of ['pointerdown', 'wheel', 'keydown']) addEventListener(e, curtain, { passive: true })
  const [RUN, HOLD, FLOOD, LAND] = [1700, 420, 750, 900]
  const [from, to] = [viewBoxOf('run'), viewBoxOf('overhead')].map((b) => b.split(' ').map(Number))
  const lead = $('lead')
  let t = 0
  opening = (step) => {
    t += step
    const rtl = root.dir === 'rtl'
    const way = rtl ? -1 : 1
    const [w, h] = [innerWidth, innerHeight]
    const star = $('star').getBoundingClientRect()
    const flood = clamp((t - RUN - HOLD) / FLOOD)
    const land = smooth((t - RUN - HOLD - FLOOD) / LAND)
    const turn = smooth(flood * 1.25)

    // Across the name at a steady pace, easing off only at the end.
    const r = clamp(t / RUN)
    const go = r < 0.7 ? r * 1.15 : 0.805 + 0.195 * (1 - (1 - (r - 0.7) / 0.3) ** 2)
    const size = Math.min(h * 0.5, w * 0.62)
    const scale0 = size / star.height
    const wide = star.width * scale0
    const stop = rtl ? w * 0.22 : w * 0.78
    const x = mix(rtl ? w + wide * 0.6 : -wide * 0.6, stop, go)
    // The last letter comes out from behind him once he has stopped.
    const rest = smooth((t - RUN * 0.92) / 300)
    const shownTo = rtl ? x * (1 - rest) : mix(x, w, rest)
    $('title').style.clipPath = rtl ? `inset(-20% 0 -20% ${((shownTo / w) * 100).toFixed(2)}%)` : `inset(-20% ${(100 - (shownTo / w) * 100).toFixed(2)}% -20% 0)`
    $('track').style.transformOrigin = rtl ? '100% 0' : '0 0'
    $('track').style.transform = `scaleX(${clamp(rtl ? 1 - shownTo / w : shownTo / w)})`

    // From the middle of the screen to his place beside the phone, turning to face us on the way.
    const s = mix(scale0, 1, land)
    const feet = mix(h * 0.5 + w * 0.13, star.bottom, land)
    const mid = mix(x, star.left + star.width / 2, land)
    const face = way < 0 ? mix(-1, 1, turn) : 1
    lead.style.visibility = 'visible'
    lead.style.width = `${star.width}px`
    lead.style.height = `${star.height}px`
    lead.style.transform = `translate(${mid - (star.width * s * face) / 2}px, ${feet - star.height * s}px) scale(${s * face}, ${s})`
    lead.setAttribute('viewBox', from.map((v, k) => mix(v, to[k], turn).toFixed(2)).join(' '))
    const f = turn ? blend(frameAt('run', ms * 1.25), frameAt('overhead', ms), turn) : frameAt('run', ms * 1.25)
    lead.innerHTML = drawFigure(turn < 0.5 ? 'run' : 'overhead', f, dye(WEAR.green, WEAR.leaf, turn))

    if (t < RUN + HOLD + FLOOD) {
      $('flood').style.clipPath = `circle(${(flood * flood * 150).toFixed(2)}% at ${x}px ${feet - (star.height * s) / 2}px)`
      return
    }
    // The colour is everywhere: drop the dark behind it and close in on the panel.
    document.querySelector('.dark').style.display = 'none'
    titles()
    const box = $('show').getBoundingClientRect()
    const edge = [box.top, w - box.right, h - box.bottom, box.left].map((v) => `${(v * land).toFixed(1)}px`)
    $('flood').style.clipPath = `inset(${edge.join(' ')} round ${parseFloat(getComputedStyle($('show')).borderRadius) * land}px)`
    if (land === 1) curtain()
  }
} else curtain()

/* ---------- One clock for the page; the pause button stops all of it ---------- */
let last
let ms = 0
requestAnimationFrame(function tick(now) {
  const step = Math.min(60, now - (last ?? now))
  last = now
  if (playing) {
    ms += step
    if (opening) opening(step)
    else if (shown) { p = (p + step / TAKE) % TAKES.length; show(ms) }
    for (const a of actors) if (a.on) a.draw(ms)
    count(ms)
  }
  requestAnimationFrame(tick)
})
