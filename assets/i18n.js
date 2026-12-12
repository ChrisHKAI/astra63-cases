// Columns are Traditional Chinese, Simplified Chinese and English.
const locales = ['zh-Hant', 'zh-Hans', 'en']
const messages = {
  title: ['Astra 6.3 案例 · Case Atlas', 'Astra 6.3 案例图谱', 'Astra 6.3 Case Atlas'],
  description: [
    'Astra 6.3 案例圖譜。按作品與用途瀏覽遊戲、影片、音樂、3D、介面、圖像、模型對比、能力測試、額度成本、榜單與官方帖。資料狀態：整理中。',
    'Astra 6.3 案例图谱。按作品与用途浏览游戏、影片、音乐、3D、界面、图像、模型对比、能力测试、额度成本、榜单与官方帖。数据状态：整理中。',
    'Explore Astra 6.3 cases by work and use: games, video, music, 3D, UI, images, model comparisons, capability tests, limits and cost, leaderboards and official posts. Data curation is in progress.'
  ],
  skip: ['跳至案例索引', '跳至案例索引', 'Skip to the case index'],
  home: ['Astra 6.3 案例圖譜首頁', 'Astra 6.3 案例图谱首页', 'Astra 6.3 Case Atlas home'],
  language: ['語言', '语言', 'Language'],
  nav: ['網站導覽', '网站导航', 'Site navigation'],
  about: ['關於圖譜', '关于图谱', 'About the atlas'],
  find: ['搜尋案例', '搜索案例', 'Search cases'],
  starRepo: ['在 GitHub 為這個倉庫加星', '在 GitHub 为这个仓库加星', 'Star this repository on GitHub'],
  starShort: ['加星', '加星', 'Star'],
  atlas: ['案例圖譜', '案例图谱', 'CASE ATLAS'],
  cases: ['案例', '案例', 'Cases'],
  dataStatus: ['資料狀態：', '数据状态：', 'Status'],
  status: ['整理中', '整理中', 'In progress'],
  snapshot: ['目前快照', '当前快照', 'Snapshot'],
  unit: ['則', '条', 'posts'],
  carousel: ['輪播', '轮播', 'carousel'],
  popular: ['熱門案例', '热门案例', 'Top cases'],
  ranking: ['前 {n} 則', '前 {n} 条', 'TOP {n}'],
  prev: ['上一則熱門案例', '上一个热门案例', 'Previous top case'],
  next: ['下一則熱門案例', '下一个热门案例', 'Next top case'],
  pause: ['暫停自動捲動', '暂停自动滚动', 'Pause auto-scroll'],
  resume: ['繼續自動捲動', '继续自动滚动', 'Resume auto-scroll'],
  go: ['移至第 {n} 則熱門案例', '转到第 {n} 个热门案例', 'Go to top case {n}'],
  covers: ['封面為原帖圖片或影片預覽', '封面为原帖图片或视频预览', 'Covers are original post images or video previews'],
  browse: ['瀏覽全部案例', '浏览全部案例', 'All cases'],
  index: ['案例索引', '案例索引', 'Case index'],
  filter: ['篩選案例分類', '筛选案例分类', 'Filter cases by category'],
  all: ['全部', '全部', 'All'],
  game: ['遊戲', '游戏', 'Games'],
  video: ['影片與動畫', '影片与动画', 'Video & animation'],
  music: ['音樂與聲音', '音乐与声音', 'Music & audio'],
  sim3d: ['3D、建模與模擬', '3D、建模与模拟', '3D, modeling & sim'],
  webui: ['網站與介面', '网站与界面', 'Sites & UI'],
  image: ['圖像、SVG 與插畫', '图像、SVG 与插画', 'Images, SVG & art'],
  compare: ['模型對比', '模型对比', 'Model comparisons'],
  skilltest: ['能力測試', '能力测试', 'Capability tests'],
  cost: ['額度、速度與成本', '额度、速度与成本', 'Limits, speed & cost'],
  bench: ['榜單與基準', '榜单与基准', 'Leaderboards & benches'],
  official: ['官方', '官方', 'Official'],
  discussion: ['使用心得與其他討論', '使用心得与其他讨论', 'Notes & discussion'],
  search: ['搜尋帳號或摘要', '搜索账号或摘要', 'Handle or summary'],
  clear: ['清除搜尋', '清除搜索', 'Clear search'],
  sort: ['排序方式', '排序方式', 'Sort by'],
  mostViewed: ['最多瀏覽', '最多浏览', 'Most views'],
  latest: ['最新發佈', '最新发布', 'Newest'],
  results: ['搜尋結果', '搜索结果', 'Results'],
  matches: ['符合條件', '符合条件', 'Matches'],
  jump: ['前往帖文列表', '前往帖子列表', 'Go to posts'],
  caseGallery: ['案例畫廊', '案例画廊', 'Case gallery'],
  moreCases: ['載入更多案例', '加载更多案例', 'Load more cases'],
  posts: ['帖文列表', '帖子列表', 'Posts'],
  morePosts: ['載入更多帖文', '加载更多帖子', 'Load more posts'],
  top: ['回到頂部', '回到顶部', 'Back to top'],
  close: ['關閉側欄', '关闭侧栏', 'Close panel'],
  missing: ['未取得', '未获取', 'Unavailable'],
  early: ['官宣前', '官宣前', 'Pre-announcement'],
  illustration: ['示意圖', '示意图', 'Illustration'],
  原帖: ['原帖', '原帖', 'Original post'],
  引用: ['引用', '引用', 'Quote'],
  回覆: ['回覆', '回复', 'Reply'],
  prompt: ['提示詞', '提示词', 'Prompt'],
  公開: ['公開', '公开', 'Public'],
  未公開: ['未公開', '未公开', 'Not public'],
  部分公開: ['部分公開', '部分公开', 'Partly public'],
  viewCount: ['瀏覽次數', '浏览次数', 'Views'],
  views: ['瀏覽', '浏览', 'Views'],
  likes: ['喜歡', '喜欢', 'Likes'],
  bookmarks: ['書籤', '书签', 'Bookmarks'],
  retweets: ['轉發', '转发', 'Reposts'],
  quotes: ['引用', '引用', 'Quotes'],
  replies: ['回覆', '回复', 'Replies'],
  time: ['香港時間', '香港时间', 'Hong Kong time'],
  source: ['在 X 查看原帖', '在 X 查看原帖', 'View original post on X'],
  original: ['開啟 {author} 的 X 原帖', '打开 {author} 的 X 原帖', 'Open the original post by {author} on X'],
  noLink: ['原帖連結 · 未取得', '原帖链接 · 未获取', 'Original post link unavailable'],
  loading: ['正在讀取快照', '正在读取快照', 'Loading snapshot…'],
  loadingGallery: ['載入畫廊中…', '正在加载画廊…', 'Loading gallery…'],
  noGallery: ['此快照未取得畫廊案例', '此快照没有画廊案例', 'No gallery cases in this snapshot'],
  galleryError: ['暫時無法讀取畫廊', '暂时无法读取画廊', 'Gallery temporarily unavailable'],
  error: ['未能讀取快照', '无法读取快照', 'Could not load the snapshot'],
  tryLater: ['資料載入失敗，請稍後重試。', '数据加载失败，请稍后重试。', 'Please try again later.'],
  reload: ['重新載入', '重新加载', 'Reload'],
  empty: ['找不到相符的案例', '找不到匹配的案例', 'No matching cases'],
  tryAgain: ['試試其他帳號、摘要關鍵字或分類。', '试试其他账号、摘要关键词或分类。', 'Try another handle, keyword or category.'],
  reset: ['清除搜尋與篩選', '清除搜索与筛选', 'Clear search and filters'],
  intro: [
    '這裡收錄 X 上與 Astra 6.3 有關的作品、討論與官方帖文。點選案例可查看快照中的摘要、互動數據及原帖連結。',
    '这里收录 X 上与 Astra 6.3 有关的作品、讨论与官方帖子。点击案例可查看快照中的摘要、互动数据及原帖链接。',
    'This atlas collects projects, discussions and official posts about Astra 6.3 on X. Open a case to see its summary, engagement metrics and a link to the original post.'
  ],
  aboutStatus: ['資料狀態：整理中', '数据状态：整理中', 'Data curation in progress'],
  captured: ['目前快照 {n} 則，擷取於 {date}。', '当前快照 {n} 条，采集于 {date}。', 'This snapshot contains {n} posts, captured at {date}.'],
  snapshotInfo: [
    '資料仍在去重。所有時間均為香港時間，數據來自快照，可能與原帖的即時數字不同。',
    '数据仍在去重。所有时间均为香港时间，数据来自快照，可能与原帖的实时数字不同。',
    'We are still removing duplicates. All times are in Hong Kong time. Figures come from the snapshot and may differ from live counts on X.'
  ],
  classification: ['分類與排序', '分类与排序', 'Categories and sorting'],
  rules: [
    '官方帖獨立成類。其餘每則只歸一個主分類：模型對比、榜單與基準、額度、速度與成本優先於作品類型；作品再按遊戲、影片與動畫、音樂與聲音、3D／建模／模擬、網站與介面、圖像／SVG／插畫區分；其餘歸能力測試或使用心得與其他討論。',
    '官方帖独立成类。其余每则只归一个主分类：模型对比、榜单与基准、额度、速度与成本优先于作品类型；作品再按游戏、影片与动画、音乐与声音、3D／建模／模拟、网站与界面、图像／SVG／插画区分；其余归能力测试或使用心得与其他讨论。',
    'Official posts form their own category. Every other case gets one primary label: model comparisons, leaderboards and limits/cost take priority over work type; showcases are filed as games, video and animation, music and audio, 3D/modeling/sim, sites and UI, or images/SVG/art; the rest go to capability tests or notes and discussion.'
  ],
  ordering: [
    '熱門案例按原畫廊帖文的瀏覽次數選出。案例索引中的圖卡和帖文列表各自排序。搜尋範圍包括帳號及摘要。',
    '热门案例按原画廊帖子的浏览次数选出。案例索引中的图卡和帖子列表各自排序。搜索范围包括账号及摘要。',
    'Top cases are the most viewed posts in the original gallery. The index sorts cards and list entries separately. Search covers handles and summaries.'
  ],
  images: ['圖像與提示詞', '图像与提示词', 'Images and prompts'],
  coversInfo: [
    '封面優先使用原帖的圖片或影片預覽。沒有媒體的帖仍用星圖。「官宣前」標記沿用快照資料。',
    '封面优先使用原帖的图片或视频预览。没有媒体的帖仍用星图。「官宣前」标记沿用快照数据。',
    'Covers use the original post image or video preview when one is available. Posts without media still use a star chart. The pre-announcement label comes from the snapshot.'
  ]
}

let column = 0
export function t(key, values = {}) {
  const text = messages[key]?.[column]
  return text?.replace(/\{(\w+)\}/g, (_, name) => values[name]) ?? messages.missing[column]
}

// The snapshot's categories are stable, independent of the language of the buttons.
export const categories = {
  game:'遊戲', video:'影片與動畫', music:'音樂與聲音', sim3d:'3D、建模與模擬',
  webui:'網站與介面', image:'圖像、SVG 與插畫', compare:'模型對比', skilltest:'能力測試',
  cost:'額度、速度與成本', bench:'榜單與基準', official:'官方', discussion:'使用心得與其他討論'
}
const categoryKeys = Object.fromEntries(Object.entries(categories).map(([key, value]) => [value, key]))
export const category = p => t(categoryKeys[p.ui_category])

const STORE = 'astra63-lang'
export const DEFAULT_LANG = 'en'
function remembered() {
  try {
    const value = localStorage.getItem(STORE)
    return locales.includes(value) ? value : null
  } catch { return null }
}
export function remember(lang) {
  try { localStorage.setItem(STORE, lang) } catch {}
}
// URL language wins. Otherwise use the language the visitor chose earlier.
// A first visit with no choice shows English.
export function resolveLanguage(requested) {
  if (locales.includes(requested)) return requested
  return remembered() || DEFAULT_LANG
}

export function localize(requested) {
  column = locales.indexOf(resolveLanguage(requested))
  const lang = locales[column]
  document.documentElement.lang = lang
  document.title = t('title')
  document.querySelector('meta[name=description]').content = t('description')
  for (const root of [document, document.querySelector('#about-content').content]) {
    root.querySelectorAll('[data-text]').forEach(el => el.textContent = t(el.dataset.text))
    root.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.label)))
  }
  document.querySelectorAll('.languages button').forEach(el => el.setAttribute('aria-pressed', String(el.lang === lang)))
  document.querySelectorAll('[data-filter]').forEach(el => el.textContent = t(el.dataset.filter))
  document.querySelector('#query').placeholder = t('search')
  document.querySelector('.highlights').setAttribute('aria-roledescription', t('carousel'))
  document.querySelector('#motion').setAttribute('aria-label', t('pause'))
  return lang
}
