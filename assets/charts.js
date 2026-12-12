// Decorative copperplate studies, not plots of post metrics. A post's ID
// selects the same composition and linework on every visit.
export function chart(id) {
  let seed = Array.from(String(id)).reduce((s, c) => Math.imul(s, 31) + c.charCodeAt(0) | 0, 0)
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) >>> 0) / 4294967296
  const mode = Number(String(id).slice(-12)) % 6
  const angle = Math.round(random() * 50) - 25
  const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('')
  const path = (points, opacity = 1) => `<path d="M${points}" opacity="${opacity}"/>`
  const ellipse = (x, y, tilt = 0) => `<ellipse rx="${x}" ry="${y}" transform="rotate(${tilt})"/>`
  const planet = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c1017" stroke-width=".85"/>`
  const star = (x, y, size) => `<path d="M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11Z" transform="translate(${x} ${y}) scale(${size})" fill="currentColor"/>`
  const round = n => n.toFixed(1)
  const wave = (y, f) => repeat(81, i => `${i * 8 - 320},${round(y + f((i - 40) / 10))} `)
  const finish = repeat(9, () => star(round(random() * 400 - 200), round(random() * 240 - 120), round(random() * .45 + .1)))
  const sine = Math.sin
  const freq = random() * 3 + 2
  let motif
  switch (mode) {
    case 0:
      motif = repeat(36, i => ellipse(102, 31 + angle * .4, i * 5)) + star(0, 0, 2)
      break
    case 1:
      motif = repeat(35, i => path(wave(i * 4 - 56, x =>
        (sine(x * freq + i / 9) * 57 + 42 * sine(x * 2)) * Math.exp(-x * x / 4)), .74))
      break
    case 2:
      motif = planet(0, 0, 74) + repeat(36, i => ellipse(Math.round(74 * sine(i / 23)), 74)) +
        repeat(7, i => ellipse(105 + i * 9, 28 + i * 2, -21)) + planet(119, -5, 7)
      break
    case 3:
      motif = repeat(16, i => ellipse(28 + i * 12, 19 + i * 6, i * 5)) +
        planet(0, 0, 23) + star(0, 0, 1.25) + planet(28, -76, 6) + star(-87, 67, .75)
      break
    case 4:
      motif = repeat(44, i => {
        const a = i * Math.PI / 22
        const x = round(115 * Math.cos(a))
        const y = round(115 * sine(a))
        return path(`${x} ${y}Q${round(105 * sine(a))} ${round(105 * Math.cos(a))} ${-x} ${-y}`, .75)
      }) + ellipse(115,115) + planet(0,0,18) + star(0,0,1.25)
      break
    default:
      motif = repeat(40, i => ellipse(92 + angle * .45, 36, i * 2.25)) +
        repeat(8, i => ellipse(94 + i * 4, 94 + i * 4)) + star(0,0,2)
  }
  return `<svg class="media chart v${mode}" aria-hidden="true" viewBox="-200 -140 400 280" fill="none" stroke="currentColor" stroke-width=".52">
    <g opacity=".55" stroke-dasharray="1.5 5">${ellipse(134,134)}${path('-295 0H295M0 -190V190')}</g>
    ${finish}<g transform="rotate(${angle})">${motif}</g></svg>`
}
