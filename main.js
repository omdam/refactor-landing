import { blend, drawFigure, viewBoxOf, FIGURES } from './engine.js'
import { setup, show } from './story.js'

setup()

const $ = (id) => document.getElementById(id)
const still = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x) => Math.min(1, Math.max(0, x))
const smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x))
const mix = (a, b, t) => a + (b - a) * t
const INK = '#0c0f0d'

/* ---------- The cartoon athlete, for browsers without 3D ---------- */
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
  `<li style="--c:var(--${c});--i:${i};--side:${i % 2 ? 1 : -1}"><b data-en="${en}" data-ar="${ar}"></b><span data-en="${wen}" data-ar="${war}"></span><canvas data-move="${id}" data-wear="${wear}"${i % 2 ? ' data-who="woman"' : ''}></canvas></li>`).join('')

/** The time of the page, which stops while it is hidden. */
let ms = 0

/* ---------- Everything that only moves while it is on the screen ---------- */
const actors = [...document.querySelectorAll('[data-move]')].map((el) => ({ el, on: false, draw() {} }))
const see = new IntersectionObserver((list) => list.forEach((e) => {
  const a = actors.find((a) => a.el === e.target)
  a.on = e.isIntersecting
  if (a.on) a.draw(still.matches ? null : ms)
}))
actors.forEach((a) => { a.el.setAttribute('aria-hidden', 'true'); see.observe(a.el) })
const redraw = () => actors.forEach((a) => a.on && a.draw(still.matches ? null : ms))

/** Where 3D is not possible, the cartoon man of the film takes the robot's place. */
function cartoon(a) {
  const { move, wear } = a.el.dataset
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  Object.assign(el.dataset, { move, wear })
  for (const [k, v] of Object.entries({ viewBox: viewBoxOf(move), preserveAspectRatio: 'xMidYMax meet', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) el.setAttribute(k, v)
  a.el.replaceWith(el)
  see.observe(el)
  a.el = el
  a.draw = (ms) => (el.innerHTML = drawFigure(move, frameAt(move, ms ?? 0), WEAR[wear]))
  a.draw(null)
}
// The robots are the ones of the app. They come when the reader is about to need them.
new IntersectionObserver(([e], me) => {
  if (!e.isIntersecting) return
  me.disconnect()
  import('./robot.js').then(({ start }) => {
    const draw = start(redraw)
    for (const a of actors) a.draw = (ms) => { const { move, wear, who = 'man' } = a.el.dataset; draw(a.el, move, who, wear, ms) }
    redraw()
    new ResizeObserver(redraw).observe(document.body)
  }).catch((e) => { console.info('The cartoon is shown instead of the robot:', e.message); actors.forEach(cartoon) })
}, { rootMargin: '150% 0px' }).observe(document.querySelector('.how'))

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
document.querySelectorAll('.tile p,.pace span,.week>p,.end p').forEach((el) => el.classList.add('soft'))
const enter = new IntersectionObserver((list) => list.forEach((e) => {
  if (!e.isIntersecting) return
  e.target.classList.add('in')
  enter.unobserve(e.target)
}), { threshold: 0.3 })
document.querySelectorAll('.tile,.week>ol,.close,.how').forEach((el) => enter.observe(el))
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
  $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'
  $('lang').lang = lang === 'ar' ? 'en' : 'ar'
}
let saved
try { saved = localStorage.getItem('lang') } catch {}
speak((new URLSearchParams(location.search).get('lang') ?? saved) === 'ar' ? 'ar' : 'en')
$('lang').onclick = () => {
  const next = document.documentElement.lang === 'ar' ? 'en' : 'ar'
  speak(next)
  try { localStorage.setItem('lang', next) } catch {}
}

/* ---------- One clock for the page ---------- */
const film = $('film')
let last
let drawn = 0
let p = 0
requestAnimationFrame(function tick(now) {
  const step = Math.min(60, now - (last ?? now))
  last = now
  if (!still.matches) ms += step
  const box = film.getBoundingClientRect()
  if (box.bottom > 0) {
    // The camera has a little weight, so a flick of the thumb lands softly.
    const to = clamp(-box.top / (box.height - $('stage').offsetHeight))
    p = still.matches || Math.abs(to - p) > 0.12 ? to : p + (to - p) * (1 - Math.exp(-step / 90))
    show(p, ms, still.matches)
  }
  if (!still.matches) {
    // 60 pictures a second are enough on faster screens.
    if (now - drawn > 14) { drawn = now; for (const a of actors) if (a.on) a.draw(ms) }
    count(ms)
  }
  requestAnimationFrame(tick)
})
