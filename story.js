// The film. One man, one take: the scroll moves him, and he changes on the way.
import { blend, FIGURES } from './engine.js'
import { drawHero, slump } from './hero.js'

const $ = (id) => document.getElementById(id)
const clamp = (x) => Math.min(1, Math.max(0, x))
const smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x))
const lerp = (a, b, t) => a + (b - a) * t
const span = (t, a, b) => smooth((t - a) / (b - a))
/** A value that follows [time, value] marks. */
const along = (marks, t, ease = (x) => x) => {
  let i = marks.findIndex(([at]) => at > t)
  if (i < 0) return marks.at(-1)[1]
  if (!i) return marks[0][1]
  const [[a, x], [b, y]] = [marks[i - 1], marks[i]]
  return lerp(x, y, ease((t - a) / (b - a)))
}

/* ---------- Clothes and poses ---------- */
const OLD = { shirt: '#f1ede4', trousers: '#dbe6f1', shorts: '#5a86b8', shortsFar: '#41658f', shoes: '#8f5c3a', shoesFar: '#6d432a', socks: '#8a5237', frame: '#8c9891', plate: '#4b5650' }
const NEW = { shirt: '#17a2a5', shorts: '#2b303a', shortsFar: '#1d2129', shoes: '#ffffff', shoesFar: '#dfe5e6', socks: '#e9eeee', sole: '#17a2a5', wrist: '#f4743a', frame: '#527556', plate: '#0c0f0d' }
const bend = { nearArm: 1, farArm: 1, nearLeg: -1, farLeg: -1 }
const sit = { hip: [120, 146], nearFoot: [164, 190], farFoot: [173, 190], bend }
const TYPE = [
  { ...sit, shoulder: [139, 103], head: [165, 84], tilt: 20, nearHand: [186, 117], farHand: [193, 115] },
  { ...sit, shoulder: [140, 105], head: [167, 87], tilt: 23, nearHand: [189, 115], farHand: [190, 117] },
]
const ACHE = [
  { ...sit, shoulder: [131, 97], head: [140, 66], tilt: -12, nearHand: [110, 131], nearElbow: [100, 112], farHand: [176, 118] },
  { ...sit, shoulder: [128, 98], head: [135, 67], tilt: -20, nearHand: [109, 133], nearElbow: [98, 114], farHand: [174, 118] },
]
// Typing has no elbow given, so the aching arm is handed over by its joint, not its hand.
const EDGE = [
  { ...sit, shoulder: [142, 106], head: [167, 92], tilt: 38, nearHand: [164, 142], farHand: [170, 143] },
  { ...sit, shoulder: [142, 104], head: [166, 89], tilt: 35, nearHand: [164, 142], farHand: [170, 143] },
]
const PHONE = [
  { ...sit, shoulder: [136, 99], head: [156, 74], tilt: 20, nearHand: [174, 112], farHand: [178, 114] },
  { ...sit, shoulder: [135, 97], head: [155, 72], tilt: 18, nearHand: [174, 111], farHand: [178, 113] },
]
const PANT = [
  { hip: [126, 128], shoulder: [163, 101], head: [193, 96], tilt: 26, nearHand: [163, 150], farHand: [171, 150], nearFoot: [142, 190], farFoot: [154, 190], bend },
  { hip: [126, 127], shoulder: [161, 94], head: [190, 86], tilt: 16, nearHand: [163, 150], farHand: [171, 150], nearFoot: [142, 190], farFoot: [154, 190], bend },
]
const upright = { ...FIGURES.walk.frames[0], nearFoot: [142, 188], farFoot: [162, 188], farHand: [180, 104] }
const EAT = [{ ...upright, nearHand: [190, 100] }, { ...upright, nearHand: [181, 53], tilt: 4 }]
const swing = (frames, beat, ms) => blend(frames[0], frames[1], (1 - Math.cos((Math.PI * ms) / beat)) / 2)
const figure = (id, ms) => { const f = FIGURES[id].frames; return swing([f[0], f.at(-1)], FIGURES[id].beat, ms) }
/**
 * A step, paced by the ground he covers. While a foot is down it moves back exactly as fast as he moves
 * forward, so it stays planted, and one foot is always down.
 * step: how far the body travels over a planted foot. down: the share of the time a foot is down.
 */
const GAIT = {
  run: { step: 62, down: 0.5, lift: 40, hip: 119, lean: 15, head: [27, 7], arm: [-0.25, 0.85, 1.5], bob: 2.5 },
  walk: { step: 48, down: 0.58, lift: 14, hip: 112, lean: 1, head: [3, -5], arm: [-0.05, 0.42, 0.35], bob: 1.5 },
  trudge: { step: 34, down: 0.64, lift: 8, hip: 114, lean: 3, head: [5, -3], arm: [0, 0.14, 0.2], bob: 1.5 },
}
const SOLE = 189 // where the ankle is when the shoe is on the floor
function stride(id, x) {
  const g = GAIT[id]
  const at = (((x * g.down) / g.step) % 1 + 1) % 1
  const foot = (phase) => {
    if (phase < g.down) {
      const u = phase / g.down
      const off = smooth((u - 0.78) / 0.22) // the heel comes up last
      return [[146 + g.step * (0.5 - u), SOLE - 5 * off], [1, 0.55 * off]]
    }
    const v = (phase - g.down) / (1 - g.down)
    const up = Math.sin(Math.PI * v ** 0.85)
    return [[146 + g.step * (smooth(v) - 0.5), SOLE - 5 * (1 - v) - g.lift * up], [1 - 0.6 * up * (g.lift / 40), 0.55 * (1 - v) + up * (g.lift / 40)]]
  }
  const hip = [146, g.hip + g.bob * Math.cos(4 * Math.PI * (at - g.down / 2))]
  const shoulder = [hip[0] + g.lean, hip[1] - 55]
  const arm = (phase) => {
    const a = g.arm[0] - g.arm[1] * Math.cos(2 * Math.PI * phase)
    const elbow = [shoulder[0] + 29 * Math.sin(a), shoulder[1] + 29 * Math.cos(a)]
    return [elbow, [elbow[0] + 27 * Math.sin(a + g.arm[2]), elbow[1] + 27 * Math.cos(a + g.arm[2])]]
  }
  const [near, far] = [foot(at), foot((at + 0.5) % 1)]
  const [nearArm, farArm] = [arm(at), arm(at + 0.5)]
  return { hip, shoulder, head: [hip[0] + g.head[0], shoulder[1] - 31], tilt: g.head[1], nearFoot: near[0], nearToe: near[1], farFoot: far[0], farToe: far[1], nearElbow: nearArm[0], nearHand: nearArm[1], farElbow: farArm[0], farHand: farArm[1], bend }
}
const POSE = {
  type: (ms) => swing(TYPE, 420, ms),
  ache: (ms) => swing(ACHE, 700, ms),
  trudge: (ms, x) => slump(stride('trudge', x), 1),
  pant: (ms) => swing(PANT, 560, ms),
  edge: (ms) => swing(EDGE, 1900, ms),
  phone: (ms) => swing(PHONE, 2200, ms),
  bench: (ms) => figure('bench', ms),
  run: (ms, x, look) => slump(stride('run', x), look.hunch * 0.6),
  worm: (ms) => figure('inch-worm', ms * 0.8),
  walk: (ms, x, look) => slump(stride('walk', x), look.hunch * 0.6),
  cook: (ms) => swing(EAT, 1100, ms),
  press: (ms) => figure('overhead', ms),
  proud: (ms) => { const f = FIGURES.walk.frames[0]; const b = Math.sin(ms / 900); return { ...f, nearFoot: [142, 188], farFoot: [160, 188], nearHand: [126, 100 + b], farHand: [174, 100 + b], nearElbow: [112, 82 + b], farElbow: [188, 82 + b], shoulder: [f.shoulder[0] - 1, f.shoulder[1] + b], head: [f.head[0] - 2, f.head[1] + b], tilt: -6 } },
}
const HOLDS = { phone: 'phone', bench: 'plate', press: 'barbell' }

/* ---------- The script, in units of scroll ---------- */
const END = 20
const ACTS = [
  // from, to, pose. The gaps between them are where one pose turns into the next.
  [0, 1.15, 'type'], [1.35, 2.2, 'ache'], [2.5, 3.95, 'trudge'], [4.1, 4.65, 'pant'],
  [4.65, 5.95, 'edge'], [6.2, 9.35, 'phone'],
  [9.35, 10.6, 'bench'], [10.8, 12.35, 'run'], [12.55, 13.6, 'worm'], [13.8, 14.1, 'walk'], [14.2, 15, 'cook'],
  [15.15, 15.35, 'walk'], [15.5, 16.3, 'press'], [16.45, 17.65, 'run'], [17.7, 18.15, 'walk'], [18.35, 99, 'proud'],
]
const WHERE = [[2.35, 0], [3.1, 330], [4, 466], [4.65, 466], [4.6501, 1000], [9.35, 1000], [9.3501, 1600], [10.6, 1600], [11.2, 2050], [12.1, 2420], [12.55, 2800], [13.6, 2800], [14.2, 3400], [15, 3400], [15.45, 4000], [16.3, 4000], [16.7, 4440], [17.55, 4678], [18.3, 4950]]
const BELLY = [[9.35, 1], [10.6, 0.94], [12.1, 0.66], [13.6, 0.46], [15, 0.28], [16.3, 0.1], [17.4, 0]]
const HUNCH = [[9.35, 1], [10.6, 0.8], [12.1, 0.5], [13.6, 0.18], [15, 0.08], [16.3, 0]]
const MOOD = [[1.1, -0.5], [1.5, -1], [6, -1], [7, -0.3], [9.4, -0.2], [10.6, -0.3], [12, 0.1], [13.6, 0.4], [16.3, 1]]
const ZOOM = [[0, 430], [1.15, 430], [1.75, 335], [2.3, 335], [2.75, 440], [3.9, 440], [4.3, 390], [4.65, 390], [4.6501, 430], [6, 400], [6.9, 290], [9.35, 290], [9.3501, 470], [16.3, 460], [17.6, 480], [18.4, 470], [20, 500]]
const LEAD = [[0, 34], [2.3, 34], [2.7, 20], [3.9, 10], [4.65, 14], [4.6501, 6], [9.35, 14], [9.3501, 0], [10.6, 0], [10.9, 14], [12.2, 14], [12.6, -4], [13.7, 10], [14.3, 24], [15, 24], [15.5, 0], [16.4, 0], [16.8, 16], [17.6, 16], [18.3, 56]]

const TELL = [
  [-1, 1.1, 'This is a body running on old code.', 'ده جسم شغال بكود قديم.'],
  [1.25, 2.3, 'His back complains before lunch.', 'ضهره بيوجعه من أول اليوم.'],
  [2.55, 4.4, 'One floor feels like ten.', 'الدور الواحد كأنه عشرة.'],
  [4.85, 5.95, 'He sleeps tired and wakes up tired.', 'بينام تعبان ويصحى تعبان.'],
  [6.1, 6.95, 'One night, he opens an app.', 'وفي ليلة، فتح أبليكيشن.'],
  [7.3, 8.2, 'Tomorrow is already planned.', 'لقى بكره متخطط.'],
  [9.6, 10.6, 'Day 1. Everything is heavy.', 'يوم 1. كل حاجة تقيلة.'],
  [10.95, 12.2, 'Day 20. He runs to the corner, then past it.', 'يوم 20. جري لآخر الشارع، وكمّل.'],
  [12.6, 13.6, 'Day 41. Ten minutes a day, just for the back.', 'يوم 41. عشر دقايق في اليوم للضهر.'],
  [14.2, 15.05, 'Day 58. Food stops being a guess.', 'يوم 58. الأكل بقى بحساب.'],
  [15.5, 16.35, 'Day 75. The bar goes up.', 'يوم 75. البار بيطلع.'],
  [16.6, 17.7, 'Day 90. The same stairs.', 'يوم 90. نفس السلم.'],
  [18.4, 99, 'Same person. Cleaner code.', 'نفس البني آدم. كود أنضف.'],
]
// The list he starts with, and when each line opens and closes.
const BUGS = [['Back hurts', 'ضهره بيوجعه', 1.35, 13.2], ['Out of breath', 'نفسه بيتقطع', 4.05, 17.3], ['Always tired', 'تعبان على طول', 5, 14.8]]
// What the app is showing him at that moment.
const SHOWS = [
  [9.7, 10.6, 'Bench press, 3 × 8', 'بنش، 3 × 8'], [11, 12.2, 'Zone 2, 124 bpm', 'منطقة 2، نبض 124'],
  [12.7, 13.6, 'Next move in 0:20', 'الحركة الجاية بعد 0:20'], [14.3, 15, 'Lunch, 610 kcal', 'الغدا، 610 سعرة'],
  [15.6, 16.35, 'Last time 30 kg, today 32.5', 'آخر مرة 30 كجم، النهارده 32.5'],
]

/* ---------- The world: rooms side by side, like a doll's house cut open ---------- */
const FLOOR = 196
const box = (x, y, w, h, c, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`
const disc = (x, y, r, c, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`
const draw = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" ${more}/>`
const shape = (d, c, more = '') => `<path d="${d}" fill="${c}" ${more}/>`
const room = (x0, x1, wall, floor, inside, up = 0) => ({ x0, x1, html: `<g transform="translate(0 ${-up})">${box(x0, -900, x1 - x0, 900 + FLOOR, wall)}${inside}${box(x0, FLOOR, x1 - x0, 1400, floor)}</g>` })
const between = (x, c, up = 0) => box(x - 7, -1400, 14, 3000, c)
function steps(x, count, wall, face, edge) {
  let d = `M${x} ${FLOOR}`
  for (let i = 0; i < count; i++) d += `V${FLOOR - 20 * (i + 1)}H${x + 34 * (i + 1)}`
  return shape(`${d}H${x + 34 * count + 900}V1600H${x}Z`, face) + draw(d, edge, 4, 'fill="none" stroke-linejoin="miter" stroke-linecap="butt"') +
    draw(`M${x - 6} ${FLOOR - 92}L${x + 34 * count} ${FLOOR - 92 - 20 * count}`, edge, 5) + [0, 2, 4, 6].filter((i) => i <= count).map((i) => draw(`M${x + 34 * i - 4} ${FLOOR - 94 - 20 * i}V${FLOOR - 20 * i}`, edge, 4)).join('')
}
// The desk stands where his hands land when he sits at x.
const desk = (x, top, leg, lit) => box(x + 20, 121, 86, 7, top, 3) + box(x + 92, 126, 6, 70, leg) + box(x + 30, 126, 6, 70, leg) +
  shape(`M${x + 46} 121L${x + 59} 91H${x + 62}L${x + 50} 121Z`, '#10181a') + (lit ? disc(x + 44, 102, 34, '#bfe6e2', 'opacity=".1"') + disc(x + 48, 104, 18, '#bfe6e2', 'opacity=".16"') + draw(`M${x + 57} 93L${x + 47} 118`, '#d9f3ef', 3) : '') + box(x + 26, 118.500, 24, 3, '#10181a', 1)
const chair = (x, c) => box(x - 48, 156, 42, 8, c, 4) + draw(`M${x - 46} 156L${x - 54} 102`, c, 7) + draw(`M${x - 28} 162V186M${x - 42} 194L${x - 28} 184L${x - 14} 194`, c, 5, 'fill="none"')

const NIGHT = '#1c2c2f'
const WORLD = [
  room(-520, 270, NIGHT, '#0e1719',
    box(-104, -44, 84, 96, '#2b4247', 6) + box(-98, -38, 72, 84, '#0f1a24', 3) + disc(-52, -14, 9, '#e8ecdc') + draw('M-62-38V46M-98 4H-26', '#2b4247', 4) +
    disc(64, 6, 17, '#2b4247') + disc(64, 6, 13, '#d5ddd6') + '<g id="hands" stroke="#10181a" stroke-width="2.2"><path d="M64 6V-3"/><path d="M64 6H71"/></g>' +
    box(130, 60, 74, 136, '#26393c', 4) + box(136, 68, 62, 36, '#1a282b', 2) + box(136, 110, 62, 36, '#1a282b', 2) + box(142, 78, 7, 26, '#4a6165') + box(152, 74, 9, 30, '#39515a') + box(164, 82, 7, 22, '#5a7276') +
    chair(0, '#33494d') + desk(0, '#4a5f61', '#33494d', true) + box(82, 109, 9, 12, '#cf6644', 2) + shape('M-92 196H-52L-56 188H-88Z', '#5b4a38') + shape('M-88 188H-56L-60 181H-84Z', '#6d5a45')),
  room(270, 720, '#22343a', '#0e1719', draw('M300-60H700', '#2b4247', 6) + box(300, 20, 36, 52, '#2b4247', 3) + steps(330, 7, '', '#142226', '#3f585e')),
  room(720, 1900, '#121c22', '#0a1114',
    box(1060, -30, 66, 82, '#1d2c34', 5) + box(1065, -25, 56, 72, '#0b131b', 3) + disc(1102, -4, 7, '#cdd6cf') +
    box(886, 156, 118, 22, '#2d434d', 8) + box(884, 172, 124, 14, '#1d2c34', 4) + box(886, 104, 10, 90, '#1d2c34', 4) + box(1000, 180, 8, 16, '#1d2c34') + box(898, 142, 34, 17, '#6f8286', 8) +
    box(842, 146, 34, 50, '#1d2c34', 4) + draw('M859 146V122', '#2d434d', 4) + shape('M845 124L851 102H867L873 124Z', '#2d434d')),
  room(900, 1920, '#a3d9a5', '#527556',
    box(1420, -40, 360, 128, '#c4eac5', 8) + draw('M1540-40V88M1660-40V88', '#a3d9a5', 6) +
    draw('M1400 196V60M1470 196V60M1400 96H1470M1400 140H1470', '#3f5f43', 7) + [96, 140].map((y) => disc(1416, y - 12, 12, '#1f2b21') + disc(1436, y - 10, 10, '#3f5f43') + disc(1455, y - 9, 9, '#1f2b21')).join('') +
    box(1530, 150, 118, 11, '#0c0f0d', 5) + draw('M1546 160V196M1632 160V196', '#3f5f43', 8) +
    draw('M1748 196V90M1820 196V90M1738 96H1830', '#3f5f43', 7) + disc(1748, 96, 20, '#1f2b21') + disc(1820, 96, 20, '#1f2b21')),
  { x0: 1920, x1: 2560, far: 0.45, mid: 2240, html: box(1920, -900, 640, 1100, '#ffb08f') + `<g data-far>${disc(2250, 70, 74, '#f4d67c')}${[[1800, 90, 120], [1905, 70, 170], [1990, 96, 96], [2100, 60, 150], [2300, 84, 130], [2400, 66, 190], [2480, 110, 104], [2600, 80, 160]].map(([x, w, h], i) => box(x, FLOOR - h, w, h, i % 2 ? '#f3805d' : '#e2724f', 4) + [0, 1, 2].map((r) => [0, 1].map((c) => box(x + 14 + c * 26, FLOOR - h + 16 + r * 26, 12, 14, '#ffc7ae', 2)).join('')).join('')).join('')}</g>` +
    box(1920, FLOOR, 640, 1400, '#6e3322') + box(1920, FLOOR, 640, 9, '#8d4630') + [0, 1, 2, 3, 4, 5, 6].map((i) => box(1950 + i * 92, 224, 44, 5, '#ffc7ae', 2)).join('') + draw('M2090 196V40H2116', '#6e3322', 6) + box(2108, 38, 26, 9, '#f4d67c', 4) + draw('M2480 196V40H2454', '#6e3322', 6) + box(2436, 38, 26, 9, '#f4d67c', 4) },
  { x0: 2560, x1: 3110, far: 0.3, mid: 2830, html: box(2560, -900, 550, 1100, '#9adffd') + `<g data-far>${disc(2920, -10, 26, '#fff6d8')}${[[2690, 10], [2960, 60]].map(([x, y]) => `${disc(x, y, 16, '#fff')}${disc(x + 20, y - 7, 20, '#fff')}${disc(x + 42, y, 15, '#fff')}${box(x, y, 42, 16, '#fff', 8)}`).join('')}${shape('M2380 220C2480 90 2640 90 2760 170C2840 100 2990 80 3120 180C3200 140 3260 160 3320 220Z', '#8fcf92')}</g>` +
    draw('M2664 196V120', '#5b4a38', 10) + disc(2664, 92, 36, '#4d7a52') + disc(2640, 112, 24, '#5c8c61') + disc(2690, 114, 24, '#5c8c61') + box(2560, FLOOR, 550, 1400, '#4d7a52') + box(2700, FLOOR - 4, 190, 8, '#ff8f6b', 4) },
  room(3110, 3700, '#f4d67c', '#8a6a1c',
    box(3300, -34, 250, 46, '#fbe9b4', 6) + draw('M3383-34V12M3466-34V12', '#f4d67c', 5) + box(3426, 118, 150, 78, '#fbe9b4', 6) + box(3418, 110, 166, 11, '#33290f', 4) +
    shape('M3446 110A26 26 0 0 0 3498 110Z', '#fff') + disc(3462, 104, 9, '#5c8c61') + disc(3476, 100, 10, '#ff8f6b') + disc(3487, 105, 7, '#e4d8c2') + box(3520, 78, 14, 32, '#7fd6ff', 5) + box(3522, 70, 10, 10, '#4fa9d4', 3) + disc(3556, 102, 9, '#ff8f6b') +
    box(3190, 20, 84, 176, '#fff6dc', 10) + draw('M3190 92H3274M3202 62V80M3202 104V132', '#d9ba60', 5)),
  room(3700, 4390, '#e4d8c2', '#6b6048',
    box(3850, -44, 300, 130, '#f1e9da', 8) + draw('M3950-44V86M4050-44V86', '#e4d8c2', 6) + draw('M3790 196V96M3860 196V96M3778 102H3872', '#6b6048', 7) + disc(3790, 102, 21, '#2b2820') + disc(3860, 102, 21, '#2b2820') +
    draw('M4160 196V130H4290V196M4160 164H4290', '#6b6048', 7, 'fill="none"') + [4182, 4214, 4246, 4274].map((x) => box(x - 12, 118, 24, 10, '#2b2820', 4) + box(x - 12, 152, 24, 10, '#2b2820', 4)).join('') + box(3920, FLOOR - 3, 160, 6, '#8a7f66', 3)),
  room(4390, 4740, '#d4ecd5', '#6f9c74', draw('M4400-60H4730', '#b5dcb7', 6) + box(4400, 20, 26, 52, '#b5dcb7', 3) + steps(4440, 7, '', '#8fc593', '#4d7a52')),
  room(4740, 5700, '#eef2ec', '#a3d9a5',
    box(4888, -50, 100, 104, '#cfe3d1', 6) + box(4895, -43, 86, 90, '#9adffd', 3) + disc(4950, -8, 14, '#f4d67c') + draw('M4938-43V47M4895 2H4981', '#cfe3d1', 4) +
    shape('M4895 47L4981 47L5060 196H4950Z', '#fff', 'opacity=".55"') + disc(5094, 6, 17, '#cfe3d1') + disc(5094, 6, 13, '#fff') + draw('M5094 6V-3M5094 6H5088', '#26302a', 2.2) +
    chair(5030, '#77b17b') + desk(5030, '#527556', '#77b17b', false) + box(5112, 103, 8, 18, '#7fd6ff', 2) + draw('M5180 196V150', '#8a6a1c', 5) + disc(5180, 132, 22, '#5c8c61') + disc(5168, 146, 14, '#4d7a52') + box(5166, 176, 28, 20, '#ff8f6b', 4) +
    box(5230, 60, 74, 136, '#dfe8dd', 4), 140),
]
// Dark walls at night; by day they are the white gaps between the pictures.
const WALLS = [[270, '#0a1114'], [720, '#0a1114'], [1920, '#f7faf6'], [2560, '#f7faf6'], [3110, '#f7faf6'], [3700, '#f7faf6'], [4390, '#f7faf6'], [4740, '#f7faf6']]

const stairs = (x, base, count) => (x < base ? 0 : 20 * Math.min(count, Math.floor((x - base) / 34) + 1))
const ground = (x) => (x < 700 ? stairs(x, 330, 7) : stairs(x, 4440, 7))
/** How high the body rides: a ramp over the steps. */
const rise = (x) => (x < 700 ? 20 * Math.min(7, Math.max(0, (x - 316) / 34)) : 20 * Math.min(7, Math.max(0, (x - 4426) / 34)))

/* ---------- Building it once ---------- */
export function setup() {
  $('world').innerHTML = `<defs>${WORLD.map((s, i) => `<clipPath id="cut${i}"><rect x="${s.x0}" y="-1200" width="${s.x1 - s.x0}" height="2800"/></clipPath>`).join('')}</defs>` + WORLD.map((s, i) => `<g clip-path="url(#cut${i})">${s.html}</g>`).join('') + `<g>${WALLS.map(([x, c]) => between(x, c)).join('')}</g><g id="ghost" opacity="0"></g><g id="aura"></g><g id="he"></g>`
  WORLD.forEach((s, i) => { s.el = $('world').children[i + 1]; s.farEl = s.el.querySelector('[data-far]') })
  $('tell').innerHTML = TELL.map(([, , en, ar]) => `<p data-en="${en}" data-ar="${ar}"></p>`).join('')
  $('bugs').innerHTML = BUGS.map(([en, ar]) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="no" d="M12 6v7M12 17.500v.1"/><path class="yes" d="M5 12.500l4.500 4.500L19 7.500"/></svg><span data-en="${en}" data-ar="${ar}"></span></li>`).join('')
  $('shows').innerHTML = SHOWS.map(([, , en, ar]) => `<span data-en="${en}" data-ar="${ar}"></span>`).join('')
}

/* ---------- One moment of it ---------- */
let seen = 0
let then = 0
const memo = new Map()
/** Sets a style only when it has changed. */
const css = (el, key, value) => { const k = memo.get(el) ?? {}; if (k[key] !== value) { el.style[key] = value; k[key] = value; memo.set(el, k) } }
const line = (el, on, up = 14) => { css(el, 'opacity', on.toFixed(3)); css(el, 'transform', `translateY(${((1 - on) * up).toFixed(1)}px)`); css(el, 'visibility', on < 0.01 ? 'hidden' : 'visible') }
const during = (t, a, b, soft = 0.13) => Math.min(a < 0 ? 1 : span(t, a, a + soft), b > END ? 1 : 1 - span(t, b - soft, b))

export function show(progress, ms, still) {
  let t = progress * END
  if (still) t = [0.5, 1.8, 4.3, 5.4, 6.5, 7.8, 8.9, 10.2, 11.6, 13.1, 14.6, 15.9, 17.2, 19].reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a))
  const stage = $('stage')
  const [w, tall] = [stage.clientWidth, stage.clientHeight]
  // The browser's bar comes and goes on a phone. The drawing keeps the size it has with the bar showing,
  // and everything that stands at the bottom glides to wherever the screen now ends.
  const least = Math.min(tall, $('film').offsetHeight / 15)
  const open = Math.min(tall, Math.max(least, innerHeight))
  const passed = Math.min(60, Math.abs(ms - then))
  then = ms
  seen = !seen || still || Math.abs(open - seen) < 0.5 ? open : seen + (open - seen) * (1 - Math.exp(-passed / 110))
  const h = seen
  const under = `${(tall - h).toFixed(1)}px`
  if (memo.get('under') !== under) { memo.set('under', under); stage.style.setProperty('--under', under) }
  const X = along(WHERE, t, t > 9.4 && t < 16.4 && !(t > 10.6 && t < 12.55) ? smooth : undefined)
  const look = { belly: along(BELLY, t), hunch: along(HUNCH, t), mood: along(MOOD, t) }
  look.grey = look.belly // it goes as the belly does
  const lift = rise(X)

  /* the camera */
  const zoom = w > h ? Math.max(along(ZOOM, t, smooth) * 0.94, t < 5.9 ? 400 : 0) : along(ZOOM, t, smooth)
  const s = least / zoom
  const cx = X + along(LEAD, t, smooth)
  const base = h - least * 0.165
  const breath = still ? 0 : Math.sin(ms / 2600) * 1.2
  $('world').setAttribute('transform', `translate(${(w / 2 - cx * s).toFixed(2)} ${(base - (FLOOR - lift) * s + breath).toFixed(2)}) scale(${s.toFixed(4)})`)
  const [left, right] = [cx - w / 2 / s, cx + w / 2 / s]
  for (const [k, r] of WORLD.entries()) {
    // The first three rooms are his nights, the rest his days.
    const inView = r.x1 > left && r.x0 < right && k < 3 === t < 9.35
    css(r.el, 'display', inView ? '' : 'none')
    if (inView && r.farEl) r.farEl.setAttribute('transform', `translate(${((cx - r.mid) * r.far).toFixed(1)} 0)`)
  }
  if (t < 3) $('hands').setAttribute('transform', `rotate(${(t * 260 + ms / 400).toFixed(1)} 64 6)`)

  /* the man */
  let i = ACTS.findIndex(([, b]) => t < b)
  const [a, , pose] = ACTS[i]
  let f = POSE[pose](ms, X, look)
  let name = pose
  if (t < a) {
    const [, z, was] = ACTS[i - 1]
    const k = smooth((t - z) / (a - z))
    const from = POSE[was](ms, X, look)
    // One arm gives its elbow and the other works it out: blend the hands, and let the joint follow.
    f = blend({ ...from, ...(f.nearElbow ? {} : { nearElbow: undefined }) }, { ...f, ...(from.nearElbow ? {} : { nearElbow: undefined }) }, k)
    if (k < 0.5) name = was
  }
  // On the stairs each foot finds its own step.
  if (lift > 0 && lift < 140.5) {
    const foot = ([x, y]) => [x, y - (ground(X - 150 + x + 6) - lift)]
    f = { ...f, nearFoot: foot(f.nearFoot), farFoot: foot(f.farFoot) }
    if (name === 'pant') { f.nearHand = [163, 146]; f.farHand = [171, 144] }
  } else if (lift) f = { ...f }
  const wear = t < 9.35 ? OLD : NEW
  $('he').setAttribute('transform', `translate(${(X - 150).toFixed(2)} ${(-lift).toFixed(2)})`)
  $('he').innerHTML = drawHero(f, wear, look, HOLDS[name])

  /* what hurts, and what lights him up */
  const ache = during(t, 1.3, 2.35)
  const puff = during(t, 4.05, 4.7)
  const glow = t < 9.35 ? span(t, 6.05, 6.7) : 0
  let aura = ''
  const spot = [X - 150 + f.hip[0] - 7, f.hip[1] - 18 - lift]
  if (ache > 0.02) for (const k of [0, 1, 2]) { const r = (ms / 1300 + k / 3) % 1; aura += `<circle cx="${spot[0]}" cy="${spot[1]}" r="${(6 + r * 40).toFixed(1)}" stroke="#ff6a45" stroke-width="${(5 * (1 - r)).toFixed(1)}" opacity="${((1 - r) * ache).toFixed(2)}"/>` }
  if (puff > 0.02) for (const k of [0, 1, 2]) { const r = (ms / 1100 + k / 3) % 1; aura += `<circle cx="${X - 150 + f.head[0] + 26 + r * 26}" cy="${f.head[1] + 10 - lift - r * 12}" r="${(3 + r * 9).toFixed(1)}" fill="#cfd9d6" opacity="${((1 - r) * 0.7 * puff).toFixed(2)}"/>` }
  if (glow > 0.02) { const [px, py] = [X - 150 + f.nearHand[0] + 3, f.nearHand[1] - 8]; aura += `<circle cx="${px}" cy="${py}" r="${150 * glow}" fill="#a3d9a5" opacity=".1"/><circle cx="${px}" cy="${py}" r="${92 * glow}" fill="#a3d9a5" opacity=".16"/><circle cx="${px}" cy="${py}" r="${46 * glow}" fill="#c9f2ca" opacity=".25"/>` }
  $('aura').innerHTML = aura
  const ghost = during(t, 18.5, 99, 0.5) * 0.34
  $('ghost').setAttribute('opacity', ghost.toFixed(2))
  if (ghost) { $('ghost').setAttribute('transform', 'translate(4880 -140)'); $('ghost').innerHTML = drawHero(POSE.type(ms), OLD, { belly: 1, hunch: 1, mood: -1, grey: 1 }) }

  /* the phone comes out of his hand and fills the picture */
  const grow = span(t, 6.75, 7.4)
  const phone = $('big')
  css(phone, 'visibility', grow > 0 && t < 8.75 ? 'visible' : 'hidden')
  if (grow > 0 && t < 8.75) {
    const full = Math.min(least * 0.3, w * 0.62)
    const hand = [w / 2 + (X - 150 + f.nearHand[0] + 3.5 - cx) * s, base + (f.nearHand[1] - 7 - FLOOR) * s]
    const size = lerp(12 * s, full, grow) / full
    css(phone, 'width', `${full}px`)
    css(phone, 'padding', `${(full * 0.028).toFixed(1)}px`)
    css(phone, 'transform', `translate(${lerp(hand[0], w / 2, grow).toFixed(1)}px, ${lerp(hand[1], h * 0.61, grow).toFixed(1)}px) translate(-50%, -50%) rotate(${lerp(8, 0, grow).toFixed(1)}deg) scale(${size.toFixed(4)})`)
    css($('roll'), 'transform', `translateY(${(-50 * span(t, 7.75, 8.15)).toFixed(2)}%)`)
  }
  css($('dim'), 'opacity', (0.86 * span(t, 6.85, 7.4) * (t < 9.35 ? 1 : 0)).toFixed(3))

  /* the title, in the middle of the film, in his colour */
  const flood = span(t, 8.25, 8.7)
  const reveal = span(t, 9.35, 9.7)
  const far = Math.hypot(w, h)
  css($('flood'), 'visibility', flood > 0 && reveal < 1 ? 'visible' : 'hidden')
  if (reveal === 0) { css($('flood'), 'clipPath', `circle(${(flood * flood * far).toFixed(0)}px at 50% 61%)`); css($('flood'), 'mask', 'none') }
  else { css($('flood'), 'clipPath', 'none'); const r = reveal * reveal * far; css($('flood'), 'mask', `radial-gradient(circle at 50% 68%, transparent ${r.toFixed(0)}px, #000 ${(r + 1).toFixed(0)}px)`) }
  const title = span(t, 8.45, 8.8) * (1 - span(t, 9.28, 9.42))
  css($('name'), 'opacity', title.toFixed(3))
  css($('name'), 'transform', `scale(${(1.25 - 0.25 * span(t, 8.4, 9)).toFixed(4)})`)

  /* night closes on him like an old film, and opens again by his bed */
  const shut = span(t, 4.4, 4.64)
  const wake = span(t, 4.66, 4.95)
  const lid = t < 4.65 ? shut : 1 - wake
  css($('iris'), 'visibility', lid > 0.001 && t > 4.3 && t < 5 ? 'visible' : 'hidden')
  if (lid > 0.001 && t > 4.3 && t < 5) { const r = (1 - lid) ** 1.4 * far; css($('iris'), 'mask', `radial-gradient(circle at 50% 62%, transparent ${Math.max(0, r - 1).toFixed(0)}px, #000 ${r.toFixed(0)}px)`) }

  /* the words */
  ;[...$('tell').children].forEach((el, k) => line(el, during(t, TELL[k][0], TELL[k][1])))
  ;[...$('shows').children].forEach((el, k) => line(el, during(t, SHOWS[k][0], SHOWS[k][1]), -10))
  const top = base + (Math.min(f.head[1], name === 'press' ? f.nearHand[1] - 6 : 999, name === 'bench' ? 92 : 999) - 34 - FLOOR) * s
  css($('shows'), 'transform', `translate(${(w / 2 + (X + (name === 'run' ? 26 : 0) - cx) * s).toFixed(1)}px, ${top.toFixed(1)}px)`)
  ;[...$('bugs').children].forEach((el, k) => {
    const [, , from, to] = BUGS[k]
    el.classList.toggle('open', t >= from)
    el.classList.toggle('done', t >= to)
  })
  css($('bugs'), 'opacity', (1 - span(t, 6.8, 7.1) * (1 - span(t, 9.6, 9.8))).toFixed(2))
  stage.classList.toggle('bright', t > 8.5)
  css($('cue'), 'opacity', (1 - span(t, 0.1, 0.4)).toFixed(2))
}
