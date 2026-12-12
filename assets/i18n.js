// Columns are Traditional Chinese, Simplified Chinese and English.
const locales = ['zh-Hant', 'zh-Hans', 'en']
const messages = {
  title: ['Astra 6.3 案例 · Case Atlas', 'Astra 6.3 案例图谱', 'Astra 6.3 Case Atlas'],
  description: [
    'Astra 6.3 案例圖譜。按主題、瀏覽次數或時間探索畫廊、模型對照、實測與官方帖文。資料狀態：整理中。',
    'Astra 6.3 案例图谱。按主题、浏览次数或时间探索画廊、模型对比、实测与官方帖子。数据状态：整理中。',
    'Explore the Astra 6.3 gallery, model comparisons, hands-on tests and official posts by topic, views or date. Data curation is in progress.'
  ],
  skip: ['跳至案例索引', '跳至案例索引', 'Skip to the case index'],
  home: ['Astra 6.3 案例圖譜首頁', 'Astra 6.3 案例图谱首页', 'Astra 6.3 Case Atlas home'],
  language: ['語言', '语言', 'Language'],
  nav: ['網站導覽', '网站导航', 'Site navigation'],
  about: ['關於圖譜', '关于图谱', 'About the atlas'],
  find: ['搜尋案例', '搜索案例', 'Search cases'],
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
  gallery: ['畫廊', '画廊', 'Gallery'],
  compare: ['對照', '对照', 'Comparisons'],
  test: ['實測', '实测', 'Tests'],
  cost: ['額度速度成本', '额度速度成本', 'Limits, speed & cost'],
  official: ['官方', '官方', 'Official'],
  context: ['脈絡', '脉络', 'Context'],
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
    '官方帖文獨立分類。其餘案例按摘要辨識模型對照、實測及額度速度成本。線索不足的作品保留在「畫廊」，其他討論標為「脈絡」，只在「全部」中顯示。',
    '官方帖子单独分类。其余案例按摘要识别模型对照、实测及额度速度成本。线索不足的作品保留在「画廊」，其他讨论标为「脉络」，只在「全部」中显示。',
    'Official posts have their own category. We use summaries to identify comparisons, tests and posts about limits, speed and cost. When the topic is unclear, projects stay in Gallery. Other discussions appear as Context under All.'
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
export const categories = {gallery:'畫廊', compare:'對照', test:'實測', cost:'額度速度成本', official:'官方', context:'脈絡'}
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
