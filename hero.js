// The athlete, with a body that can change: belly, bent back, tired face, everyday clothes.
const SKIN = '#b0734e'
const FAR = '#8a5237'
const HAIR = '#231714'
const GREY = '#b9b4ae'
const n = (v) => Math.round(v * 10) / 10
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const line = (pts, w, c) => `<path d="M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}" stroke="${c}" stroke-width="${n(w)}"/>`

function reach(from, to, l1, l2, bend) {
  let [dx, dy] = [to[0] - from[0], to[1] - from[1]]
  let d = Math.hypot(dx, dy) || 1
  const max = l1 + l2 - 0.5
  let end = to
  if (d > max) { end = mix(from, to, max / d); dx = end[0] - from[0]; dy = end[1] - from[1]; d = max }
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d)
  const out = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * bend
  return [[from[0] + (dx / d) * along - (dy / d) * out, from[1] + (dy / d) * along + (dx / d) * out], end]
}

/** Leans an upright pose into a bent back and a hanging head. */
export const slump = (f, h) => {
  const by = (p, x, y) => p && [p[0] + x * h, p[1] + y * h]
  return { ...f, shoulder: by(f.shoulder, 13, 8), head: by(f.head, 27, 17), tilt: f.tilt + 24 * h, nearHand: by(f.nearHand, 14, 10), farHand: by(f.farHand, 14, 10), nearElbow: by(f.nearElbow, 13, 9), farElbow: by(f.farElbow, 13, 9) }
}

/**
 * wear: a vest or a tank, so the arms are bare. `trousers` cover the whole leg, and shorts end above the knee.
 * look: { belly, hunch, mood, grey } where mood runs from -1 (worn out) to 1 (smiling), and grey from 0 to 1 is in his hair
 * held: 'phone' | 'plate' | 'barbell' | undefined
 */
export function drawHero(f, wear, look, held) {
  const { belly, hunch, mood, grey } = look
  const arm = (hand, elbow, bend, skin) => {
    const [e, h] = elbow ? [elbow, hand] : reach(f.shoulder, hand, 30, 28, bend)
    return [line([f.shoulder, e, h], 11, skin) + (wear.wrist ? line([mix(e, h, 0.68), mix(e, h, 0.8)], 13, wear.wrist) : '') + `<circle cx="${n(h[0])}" cy="${n(h[1])}" r="6.5" fill="${skin}"/>`, h]
  }
  const leg = (foot, knee, bend, toe, skin, shorts, shoe) => {
    const [k, a] = knee ? [knee, foot] : reach(f.hip, foot, 41, 41, bend)
    const m = Math.hypot(...toe) || 1
    const [ux, uy] = [toe[0] / m, toe[1] / m]
    return line([f.hip, k, a], 14, skin) + line([mix(k, a, 0.72), a], 13, wear.socks) +
      (wear.trousers ? line([f.hip, k, mix(k, a, 0.86)], 19, shorts) + line([f.hip, k, mix(k, a, 0.9)], 2.5, wear.trousers) : line([f.hip, mix(f.hip, k, 0.72)], 21, shorts)) +
      (wear.sole ? line([[a[0] - ux * 3 - uy * 2, a[1] - uy * 3 + ux * 2], [a[0] + ux * 15 - uy * 2, a[1] + uy * 15 + ux * 2]], 12, wear.sole) : '') +
      line([[a[0] - ux * 3, a[1] - uy * 3], [a[0] + ux * 15, a[1] + uy * 15]], 12, shoe)
  }
  const [s, h] = [f.shoulder, f.hip]
  const d = Math.hypot(s[0] - h[0], s[1] - h[1]) || 1
  const [ux, uy] = [(s[0] - h[0]) / d, (s[1] - h[1]) / d]
  // A point on the trunk: how far up from the hip, and how far to the front.
  const at = (up, front) => `${n(h[0] + ux * d * up - uy * front)} ${n(h[1] + uy * d * up + ux * front)}`
  const chest = 12 + 2.5 * (1 - belly)
  const waist = 8.5 + 3 * belly
  const trunk = `<path d="M${at(1.03, -chest)}C${at(0.75, -chest - 9 * hunch)} ${at(0.35, -waist - 7 * hunch)} ${at(0, -waist)}L${at(0, waist)}C${at(0.02, waist + 21 * belly)} ${at(0.5, waist + 19 * belly)} ${at(0.72, chest)}L${at(1.03, chest)}Z" fill="${wear.shirt}" stroke="${wear.shirt}" stroke-width="9"/>`
  const [farArm, farHand] = arm(f.farHand, f.farElbow, f.bend.farArm, FAR)
  const [nearArm, nearHand] = arm(f.nearHand, f.nearElbow, f.bend.nearArm, SKIN)
  const lid = Math.max(0, -mood)
  const mouth = 1.6 * mood
  const face = `<g transform="translate(${n(f.head[0])} ${n(f.head[1])}) rotate(${n(f.tilt)})">
<path d="M-18 2C-18-12-8-19 2-19C13-19 19-11 19-1L22.5 5C23 7 21 8 19 8C18 15 12 20 3 20C-9 20-18 14-18 2Z" fill="${SKIN}"/>
<path d="M-10 5C-8 10-2 9.500 4 9.500C9 8 14 8 18.500 9.500C18 18 12 23 3 23C-10 23-18.500 16-18.500 3L-11-3Z" fill="${HAIR}"/>
<path d="M9 ${n(15 - mouth * 0.3)}C12 ${n(15 + mouth)} 14.5 ${n(14.8 + mouth)} 16 ${n(14.8 - mouth * 0.5)}" stroke="#fff" stroke-width="${n(1.7 + 0.5 * Math.max(0, mood))}"/>
<path d="M-19 4C-23-8-19-20-9-22C-5-27 6-27 10-23C17-23 21-17 19-10C12-13 4-13-4-12C-7-7-8-2-10 3C-13 1-16 1-19 4Z" fill="${HAIR}"/>
${grey > 0.01 ? `${line([[-16, -13], [-16 - 4 * grey, -13 - 4 * grey]], 6, HAIR)}${line([[-6, -20], [-6 - 2 * grey, -20 - 5 * grey]], 7, HAIR)}${line([[5, -22], [5 + 3 * grey, -22 - 4 * grey]], 7, HAIR)}${line([[14, -18], [14 + 5 * grey, -18 - 2 * grey]], 6, HAIR)}<path d="M-16-5L-15-12M-11-15L-6-19M-2-17L4-20M9-17L14-18M-13 11L-9 16M-3 17L0 20" stroke="${GREY}" stroke-width="1.800" opacity="${Math.round(grey * 100) / 100}"/>` : ''}
<circle cx="-9" cy="3" r="4.5" fill="${FAR}"/><circle cx="11" cy="0" r="2.5" fill="#1a1a22"/>
${lid > 0.05 ? `<path d="M7.500 ${n(-3.2 + lid * 2.6)}H14.500" stroke="${SKIN}" stroke-width="4.200" stroke-linecap="butt"/><path d="M8 3.800C10 5 12.500 5 14 4" stroke="${FAR}" stroke-width="1.500" opacity="${n(lid)}"/>` : ''}
<path d="M7 ${n(-5.5 - lid * 1.5)}L15 ${n(-5 + lid * 1.8)}" stroke="${HAIR}" stroke-width="2.6"/></g>`

  let over = ''
  if (held === 'phone') over = `<rect x="${n(nearHand[0] - 3)}" y="${n(nearHand[1] - 19)}" width="13" height="24" rx="3" fill="#050606"/><rect x="${n(nearHand[0] - 1.5)}" y="${n(nearHand[1] - 17.500)}" width="10" height="21" rx="1.800" fill="#c9f2ca"/>`
  const plate = ([x, y]) => `<circle cx="${n(x)}" cy="${n(y)}" r="23" fill="${wear.plate}"/><circle cx="${n(x)}" cy="${n(y)}" r="14" stroke="${wear.frame}" stroke-width="3"/><circle cx="${n(x)}" cy="${n(y)}" r="5" fill="${wear.frame}"/>`
  if (held === 'plate') over = plate(nearHand)
  if (held === 'barbell') {
    const [x, y] = [(nearHand[0] + farHand[0]) / 2, nearHand[1] - 5]
    over = line([[x - 72, y], [x + 72, y]], 5, wear.frame) + plate([x - 60, y]) + plate([x + 60, y])
  }
  return farArm + leg(f.farFoot, f.farKnee, f.bend.farLeg, f.farToe ?? [1, 0], FAR, wear.shortsFar, wear.shoesFar) +
    line([s, mix(s, f.head, 0.55)], 11, FAR) + trunk +
    leg(f.nearFoot, f.nearKnee, f.bend.nearLeg, f.nearToe ?? [1, 0], SKIN, wear.shorts, wear.shoes) + face +
    (held === 'phone' ? over + nearArm : nearArm + over)
}
