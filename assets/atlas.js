import {setupStrip} from './strip.js'
import {t, categories, category, localize, remember, resolveLanguage} from './i18n.js?v=star1'
import {chart} from './charts.js'

const $ = selector => document.querySelector(selector)
const panel = $('#panel')
const body = $('.panel-body')
const query = $('#query')
const sort = $('#sort')
const filters = Array.from(document.querySelectorAll('[data-filter]'))
const grid = $('.masonry')
const rows = $('.rows')
const state = $('#state')
let lang, translations = {}, refreshStrip, currentPost
const summary = p => translations[p.id]?.[lang] || p.summary_zh || ''
const localTime = value => value?.replace('香港時間', t('time')) || t('missing')
const number = new Intl.NumberFormat('en-US')
const count = n => Number.isFinite(n) ? number.format(n) : t('missing')
const entities = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}
const html = value => String(value ?? '').replace(/[&<>"']/g, c => entities[c])
const field = value => html(value || t('missing'))
const author = p => p.handle ? '@' + html(p.handle) : t('missing')
const icon = (name, more = '') => `<svg class="icon ${more}" aria-hidden="true"><use href="#i-${name}"/></svg>`
const views = p => `<span class="views">${icon('eye')}<span class="sr-only">${t('viewCount')} </span>${count(p.metrics?.views)}</span>`
const url = p => /^https:\/\/x\.com\//.test(p.url) ? html(p.url) : ''
const metrics = ['views', 'likes', 'bookmarks', 'retweets', 'quotes', 'replies']
const byViews = (a,b) => (b.metrics?.views ?? -1) - (a.metrics?.views ?? -1)
const byTime = (a,b) => (b.time_hkt || '').localeCompare(a.time_hkt || '')
let posts = [], meta, active = 'all'
let galleryPosts = [], listPosts = []

function badges(p) {
  return `<span class="badges"><span class="tag${p.ui_category === categories.compare ? ' comparison' : ''}">${category(p)}</span>
    ${p.prelaunch_claim ? `<span class="tag early">${t('early')}</span>` : ''}</span>`
}
function art(p) {
  const src = p.cover || p.illustration
  return src
    ? `<img class="media" src="${html(src)}" alt="" draggable="false" loading="lazy" width="830" height="464">`
    : chart(p.id)
}
function detailsLink(className, p) {
  const link = document.createElement('a')
  link.className = className
  link.href = url(p) || '#'
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.draggable = false
  return link
}
function frame(p, rank) {
  const button = detailsLink('frame', p)
  button.innerHTML = `<span class="art"${p.cover ? '' : ` data-caption="${t('illustration')}"`}>${art(p)}<span class="rank">${rank}</span></span>
    <span class="frame-body">
      <span class="under">${author(p)}</span>${views(p)}
      <span class="frame-summary" dir="auto">${field(summary(p))}</span>
    </span>`
  if (p.prelaunch_claim) button.querySelector('.art').insertAdjacentHTML('beforeend', `<span class="tag early">${t('early')}</span>`)
  return button
}

function showPanel() {
  panel.showModal()
  panel.scrollTop = 0
  $('.panel-bar button').focus({preventScroll:true})
}
function openPost(p) {
  currentPost = p
  const link = url(p)
  body.innerHTML = `
    <div class="panel-info">${badges(p)}<span>${t(p.post_kind)}</span></div>
    <h2 id="panel-title">${author(p)}</h2>
    <p class="post-time">${field(localTime(p.time_hkt))}</p>
    ${p.illustration ? `<div class="panel-art">${art(p)}<span>${t('illustration')}</span></div>` : ''}
    <p class="summary" dir="auto">${field(summary(p))}</p>
    <div class="prompt">${t('prompt')} <strong>${t(p.public_prompt)}</strong></div>
    <dl>${metrics.map(key =>
      `<div><dt>${t(key)}</dt><dd>${count(p.metrics?.[key])}</dd></div>`).join('')}</dl>
    <div class="source">
      ${link ? `<a href="${link}" rel="noopener noreferrer" target="_blank">${t('source')} ${icon('external')}<span>${link}</span></a>` : t('noLink')}
    </div>`
  showPanel()
}
$('#about').onclick = () => {
  currentPost = null
  body.replaceChildren($('#about-content').content.cloneNode(true))
  $('#about-snapshot').textContent = meta ? t('captured', {
    n:count(posts.length), date:localTime(meta.snapshot_copied_at_hkt)
  }) : ''
  showPanel()
}
$('.panel-bar button').onclick = () => panel.close()
panel.addEventListener('click', e => {
  if (e.target === panel && e.clientX < panel.getBoundingClientRect().left) panel.close()
})

function card(p, i) {
  const button = detailsLink('case-card enter', p)
  const ratios = [1.4,1.38,1.07,1.62,1.19,1.5,1.23,1.56,1.2,1.55]
  button.style.setProperty('--ratio', ratios[i % ratios.length])
  button.innerHTML = `
    <span class="art">${art(p)}${badges(p)}${!p.cover && p.illustration ? `<small>${t('illustration')}</small>` : ''}</span>
    <span class="card-copy">
      <span class="card-meta"><span class="under">${author(p)}</span><span>${t(p.post_kind)}</span></span>
      <span class="excerpt" dir="auto">${field(summary(p))}</span>
      <span class="card-bottom">${views(p)}${icon('arrow')}</span>
    </span>`
  return button
}
function row(p) {
  const article = document.createElement('article')
  article.className = 'entry enter'
  const time = p.time_hkt?.match(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d)/)
  const button = detailsLink('row-open', p)
  button.innerHTML = `
    <span class="date mono">${time ? `${time[1]} <span>${time[2]} HKT</span>` : field(localTime(p.time_hkt))}</span>
    <span class="row-author"><span class="under">${author(p)}</span>${badges(p)}</span>
    <span class="row-copy"><span dir="auto">${field(summary(p))}</span>
      <span class="row-meta">${t(p.post_kind)}<span>${t('prompt')} ${t(p.public_prompt)}</span></span>
    </span>${views(p)}`
  article.append(button)
  if (url(p)) {
    const link = document.createElement('a')
    link.href = p.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.setAttribute('aria-label', t('original', {author:p.handle ? '@' + p.handle : t('missing')}))
    link.innerHTML = icon('external')
    article.append(link)
  }
  return article
}

// The cards share one grid row with individual offsets, avoiding browser
// limits on the number of grid tracks as more batches are appended.
function arrange() {
  if (!grid.clientWidth) return
  const style = getComputedStyle(grid)
  const lanes = Number(style.getPropertyValue('--lanes'))
  const gap = parseFloat(style.columnGap)
  const heights = Array(lanes).fill(0)
  const cards = Array.from(grid.children)
  const unit = 12 / lanes
  // Measure each width in a single layout pass. Only join columns that
  // already end near the same height, so no large empty slots are left.
  function measure(wide) {
    for (const el of cards) {
      el.classList.toggle('wide', wide)
      el.style.gridColumn = '1 / span ' + unit * (wide ? 2 : 1)
    }
    return cards.map(el => Math.ceil(el.getBoundingClientRect().height))
  }
  const large = lanes >= 3 ? measure(true) : null
  const small = measure(false)
  let lastWide = -5
  cards.forEach((el, i) => {
    let y = Math.min(...heights)
    let start = heights.indexOf(y)
    let span = 1
    if (large && i - lastWide >= 5) {
      const other = [start - 1, start + 1].find(n => heights[n] - y <= 2 * gap)
      if (other !== undefined) {
        span = 2
        y = heights[other]
        start = Math.min(start, other)
        lastWide = i
        el.classList.add('wide')
      }
    }
    const height = span === 2 ? large[i] : small[i]
    heights.fill(y + height + Math.ceil(gap), start, start + span)
    el.style.gridColumn = `${1 + start * unit} / span ${span * unit}`
    el.style.marginTop = y + 'px'
  })
}
let lastWidth = 0
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width !== lastWidth) {
    lastWidth = entry.contentRect.width
    arrange()
  }
}).observe(grid)
document.fonts.addEventListener('loadingdone', arrange)

const appear = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.remove('enter')
    appear.unobserve(entry.target)
  }
})
function append(target, items, make, size, focus = false) {
  const at = target.childElementCount
  const batch = items.slice(at, at + size).map((p, i) => make(p, i + at))
  target.append(...batch)
  if (target === grid) arrange()
  batch.forEach(el => appear.observe(el))
  target.nextElementSibling.hidden = target.childElementCount >= items.length
  if (focus && batch.length) (batch[0].querySelector('button') || batch[0]).focus({preventScroll:true})
}
function moreCards(focus) { append(grid, galleryPosts, card, 12, focus) }
function moreRows(focus) { append(rows, listPosts, row, 16, focus) }
$('#gallery .more').onclick = e => moreCards(e.detail === 0)
$('#records .more').onclick = e => moreRows(e.detail === 0)

function message(title, text, action, callback) {
  state.hidden = false
  $('#state h3').textContent = title
  $('#state p').textContent = text
  const button = $('#state button')
  button.hidden = false
  button.textContent = action
  button.onclick = callback
}
function reset() {
  query.value = ''
  active = 'all'
  update()
  filters[0].focus()
}
function render() {
  const selected = filters.find(button => button.dataset.filter === active)
  filters.forEach(button => button.setAttribute('aria-pressed', String(button === selected)))
  $('#clear').hidden = !query.value
  const term = query.value.trim().toLowerCase()
  const found = posts.filter(p => {
    if (active !== 'all' && p.ui_category !== categories[active]) return false
    return !term || ('@' + (p.handle || '')).toLowerCase().includes(term) ||
      summary(p).toLowerCase().includes(term) || (p.summary_zh || '').toLowerCase().includes(term)
  })
  found.sort(sort.value === 'views' ? byViews : byTime)
  galleryPosts = found.filter(p => p.partition === 'gallery')
  listPosts = found.filter(p => p.partition !== 'gallery')
  appear.disconnect()
  grid.replaceChildren()
  rows.replaceChildren()
  $('#gallery').hidden = !galleryPosts.length
  $('#records').hidden = !listPosts.length
  $('#to-list').hidden = !(listPosts.length && galleryPosts.length)
  $('.result-head').hidden = !found.length
  const heading = t(term ? 'results' : active === 'all' ? 'snapshot' : 'matches')
  const unit = lang === 'en' && found.length === 1 ? 'post' : t('unit')
  $('#result-count').innerHTML = `${heading} <b>${count(found.length)}</b> ${unit}<span>${t('status')}</span>`
  $('.rule-title .mono').textContent = count(listPosts.length)
  state.hidden = true
  if (!found.length) {
    message(t('empty'), t('tryAgain'), t('reset'), reset)
    return
  }
  if (galleryPosts.length) moreCards()
  if (listPosts.length) moreRows()
}
let lastSearch, loadFailed = false
function restore() {
  if (lastSearch === location.search) return
  lastSearch = location.search
  const params = new URLSearchParams(location.search)
  if (lang !== resolveLanguage(params.get('lang'))) {
    lang = localize(params.get('lang'))
    refreshStrip?.()
  }
  if (panel.open) $('#about').click()
  if (loadFailed) {
    $('.strip-loading')?.replaceChildren(t('galleryError'))
    message(t('error'), t('tryLater'), t('reload'), () => location.reload())
    return
  }
  active = filters.find(el => el.dataset.filter === params.get('filter'))?.dataset.filter || 'all'
  sort.value = params.get('sort') === 'time' ? 'time' : 'views'
  query.value = params.get('q') || ''
  if (meta) renderIndex()
}
function renderIndex() {
  render()
  const pressed = $('.filters [aria-pressed="true"]')
  $('.filters').scrollLeft = pressed.offsetLeft - $('.filters').offsetLeft - 20
}
function update() {
  const params = new URLSearchParams()
  if (new URLSearchParams(location.search).has('lang')) params.set('lang', lang)
  if (active !== 'all') params.set('filter', active)
  if (query.value) params.set('q', query.value)
  if (sort.value !== 'views') params.set('sort', sort.value)
  const page = location.pathname.split('/').at(-1) || './'
  history.replaceState(null, '', (params.size ? '?' + params : page) + '#atlas')
  lastSearch = location.search
  render()
  if ($('#atlas').getBoundingClientRect().top < -2) $('#atlas').scrollIntoView({behavior:'instant'})
}
function find() {
  $('#atlas').scrollIntoView()
  query.focus({preventScroll:true})
}
$('#find').onclick = find
document.addEventListener('keydown', e => {
  if (e.key === '/' && !panel.open && !e.metaKey && !e.ctrlKey && !e.altKey && document.activeElement !== query) {
    e.preventDefault()
    find()
  }
})
function goHome(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  query.value = ''
  active = 'all'
  sort.value = 'views'
  const params = new URLSearchParams()
  if (new URLSearchParams(location.search).has('lang')) params.set('lang', lang)
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''))
  lastSearch = location.search
  if (meta) renderIndex()
  const row = $('.filters')
  if (row) row.scrollLeft = 0
  window.scrollTo({top: 0, behavior: 'instant'})
}
function listen() {
  $('.wordmark').addEventListener('click', goHome)
  filters.forEach(button => {
    button.onclick = () => { active = button.dataset.filter; update() }
  })
  query.oninput = e => { if (!e.isComposing) update() }
  query.oncompositionend = update
  sort.onchange = update
  $('#clear').onclick = () => { query.value = ''; update(); query.focus() }
}

async function json(file) {
  const response = await fetch(file)
  if (!response.ok) throw new Error('Failed to load ' + file)
  return response.json()
}
async function start() {
  document.querySelectorAll('.languages button').forEach(button => {
    button.onclick = () => {
      const params = new URLSearchParams(location.search)
      remember(button.lang)
      if (params.get('lang') === button.lang) return
      params.set('lang', button.lang)
      history.pushState(null, '', '?' + params + location.hash)
      restore()
    }
  })
  window.addEventListener('popstate', restore)
  restore()
  try {
    ;[posts, meta, translations] = await Promise.all([
      json('data/cases.json'), json('data/snapshot-meta.json'),
      json('data/i18n/summaries.json').catch(() => ({}))
    ])
    if (posts.length !== meta.total) throw new Error('Snapshot mismatch')
    const time = meta.snapshot_copied_at_hkt
    if (time) {
      $('#snapshot').dateTime = time.slice(0,19).replace(' ','T') + '+08:00'
      $('#snapshot').textContent = time.slice(0,10).replaceAll('-','.') + '  /  ' + time.slice(11,16) + ' HKT'
    }
    $('#count strong').textContent = count(posts.length)
    $('#count').hidden = false
    const popular = posts.filter(p => p.partition === 'gallery').sort(byViews).slice(0,8)
    refreshStrip = setupStrip(popular, frame)
    renderIndex()
    if (panel.open) $('#about').click()
    listen()
    const params = new URLSearchParams(location.search)
    if (!location.hash && ['filter', 'sort', 'q'].some(key => params.has(key))) $('#atlas').scrollIntoView({behavior:'instant'})
    if (location.hash === '#records') $('#records').scrollIntoView({behavior:'instant'})
  } catch (error) {
    console.error(error)
    loadFailed = true
    lastSearch = null
    restore()
  }
}
start()
