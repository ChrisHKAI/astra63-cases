import {t} from './i18n.js'

// Only the middle copy participates in keyboard navigation. The copies on
// either side let a pointer drag past the first and last frame seamlessly.
export function setupStrip(items, frame, open) {
  const strip = document.querySelector('#strip')
  const track = strip.querySelector('.track')
  const motion = document.querySelector('#motion')
  const ticks = document.querySelector('.ticks')
  const position = document.querySelector('#position')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const count = items.length
  const pad = n => String(n).padStart(2, '0')
  if (!count) {
    track.firstChild.dataset.text = 'noGallery'
    track.firstChild.textContent = t('noGallery')
    return
  }
  document.querySelector('#out-of').textContent = pad(count)
  const copies = Math.ceil(6 / count)
  function renderFrames() {
    const frames = document.createDocumentFragment()
    for (let copy = -copies; copy <= copies; copy++) {
      for (const [i, post] of items.entries()) {
        const card = frame(post, pad(i + 1))
        card.dataset.index = i
        if (copy !== 0) {
          card.tabIndex = -1
          card.setAttribute('aria-hidden', 'true')
        }
        frames.append(card)
      }
    }
    track.replaceChildren(frames)
  }

  let index = 0, pitch = 0, active = -1
  let pointer, animation, raf, lastTime = 0, resume = 0, dragged = false
  let hovering = false, keyFocus = false, paused = false, visible = true
  const wrap = n => (n % count + count) % count
  function paint(value) {
    index = value
    track.style.transform = `translate3d(${-(wrap(index) + count * copies) * pitch}px,0,0)`
    const current = wrap(Math.round(index))
    if (active !== current) {
      active = current
      position.textContent = pad(active + 1)
      Array.from(ticks.children).forEach((tick, i) => {
        tick.classList.toggle('active', i === active)
        tick.setAttribute('aria-current', String(i === active))
      })
    }
  }
  function measure() {
    const a = track.children[0].getBoundingClientRect()
    const b = track.children[1].getBoundingClientRect()
    pitch = b.left - a.left
    paint(index)
  }
  function canRun() {
    return !reduced.matches && visible && !document.hidden && !document.querySelector('dialog[open]') &&
      (animation || !(hovering || keyFocus || pointer || paused))
  }
  function schedule() {
    if (!raf && canRun()) raf = requestAnimationFrame(step)
  }
  function step(now) {
    raf = null
    if (!canRun()) return
    if (animation) {
      const t = Math.min(1, (now - animation.time) / 350)
      paint(animation.from + (animation.to - animation.from) * (1 - (1 - t) ** 3))
      if (t >= 1) animation = null
    } else if (now > resume && lastTime) {
      paint(index + Math.min(50, now - lastTime) / 31000)
    }
    lastTime = now
    schedule()
  }
  function go(to) {
    resume = performance.now() + 3500
    if (reduced.matches) return paint(to)
    animation = { from:index, to, time:performance.now() }
    schedule()
  }
  function choose(i) {
    const base = Math.round(index)
    const delta = wrap(i - base)
    go(base + (delta > count / 2 ? delta - count : delta))
  }
  function change(direction) {
    go(Math.round(animation?.to ?? index) + direction)
  }
  for (let i = 0; i < count; i++) {
    const tick = document.createElement('button')
    tick.className = 'tick'
    tick.onclick = () => choose(i)
    ticks.append(tick)
  }
  document.querySelectorAll('.strip-buttons button').forEach(el => el.disabled = false)
  document.querySelector('#prev').onclick = () => change(-1)
  document.querySelector('#next').onclick = () => change(1)
  motion.onclick = () => {
    paused = !paused
    motion.setAttribute('aria-label', t(paused ? 'resume' : 'pause'))
    motion.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause')
    schedule()
  }

  strip.addEventListener('pointerenter', e => { hovering = e.pointerType === 'mouse' })
  strip.addEventListener('pointerleave', () => { hovering = false; schedule() })
  strip.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return
    keyFocus = true
    animation = null
    paint(Number(e.target.dataset.index))
  })
  strip.addEventListener('focusout', () => { keyFocus = false; schedule() })
  strip.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const i = wrap(Number(e.target.dataset.index) + (e.key === 'ArrowRight' ? 1 : -1))
    track.children[copies * count + i].focus({preventScroll:true})
  })
  strip.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    dragged = false
    animation = null
    pointer = {id:e.pointerId, start:e.clientX, from:index}
  })
  window.addEventListener('pointermove', e => {
    if (pointer?.id !== e.pointerId) return
    const dx = e.clientX - pointer.start
    if (!pointer.dragging) {
      if (Math.abs(dx) < 6) return
      pointer.dragging = true
      strip.setPointerCapture(e.pointerId)
      strip.classList.add('dragging')
    }
    paint(pointer.from - dx / pitch)
  })
  function end(e) {
    if (pointer?.id !== e.pointerId) return
    const {dragging, from} = pointer
    pointer = null
    strip.classList.remove('dragging')
    if (dragging) {
      dragged = true
      const delta = index - from
      const goal = Math.abs(delta) > .16 && Math.abs(delta) < .5
        ? Math.round(from) + Math.sign(delta) : Math.round(index)
      go(goal)
    } else schedule()
  }
  window.addEventListener('pointerup', end)
  window.addEventListener('pointercancel', end)
  strip.addEventListener('click', e => {
    if (dragged && e.detail > 0) return
    const card = e.target.closest('.frame')
    if (card) open(items[Number(card.dataset.index)])
  })
  new ResizeObserver(measure).observe(strip)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }).observe(strip)
  reduced.addEventListener('change', () => { animation = null; paint(Math.round(index)); schedule() })
  document.addEventListener('visibilitychange', schedule)
  document.querySelector('dialog').addEventListener('close', schedule)
  // Keep the position, pause state and all listeners when switching language.
  function translate() {
    document.querySelector('#top-n').textContent = t('ranking', {n:pad(count)})
    motion.setAttribute('aria-label', t(paused ? 'resume' : 'pause'))
    Array.from(ticks.children).forEach((tick, i) => tick.setAttribute('aria-label', t('go', {n:i + 1})))
    renderFrames()
    measure()
  }
  translate()
  resume = performance.now() + 3000
  schedule()
  return translate
}
