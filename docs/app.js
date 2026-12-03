'use strict';

const { categories, topics, noteSections } = window.ATLAS;
const categoryById = new Map(categories.map(category => [category.id, category]));
const topicById = new Map(topics.map(topic => [topic.id, topic]));
const topicsByCategory = new Map(categories.map(category => [category.id, topics.filter(topic => topic.category === category.id)]));
const searchIndex = topics.map(topic => ({
  topic,
  name: normalizeSearch(topic.name),
  id: normalizeSearch(topic.id),
  codes: topic.problems.flatMap(problem => problem.code ? [normalizeSearch(problem.code)] : []),
  text: normalizeSearch([topic.name, topic.keywords, topic.id, categoryById.get(topic.category).name, topic.group,
    ...topic.problems.flatMap(problem => [problem.title, problem.code])].join(' ')),
}));
const markedCount = topics.filter(topic => topic.marked).length;
const storageSuffix = '-atlas:v1';
const storageKey = 'algorithm' + storageSuffix;
// Earlier app tabs rewrite the original key with only notes and states.
const reviewStorageKey = storageKey + ':reviews';
const stateNames = { todo: '未开始', learning: '学习中', done: '已掌握' };
const reviewIntervals = [1, 3, 7, 14, 30];
const dayInMilliseconds = 24 * 60 * 60 * 1000;
const reviewDateFormat = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric' });
const sharedFields = ['notes', 'state'];
const backupFields = [...sharedFields, 'reviews'];
const palette = {
  code: ['#6545bd', '#f1ebff'], basic: ['#3159af', '#ebf1ff'], sorting: ['#08716c', '#e7f7f2'],
  search: ['#9f5225', '#fff0e5'], dp: ['#7645b0', '#f6ebff'], ds: ['#1d699d', '#e9f5ff'],
  graph: ['#464eac', '#eef0ff'], strings: ['#a33669', '#fbeaf4'], geometry: ['#207057', '#e8f6ef'],
  combi: ['#8d571c', '#fff3e3'], math: ['#5d4cba', '#f2efff'], games: ['#9f3b53', '#fdecf0'],
};
const iconPaths = {
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  tree: '<path d="M12 22V8m0 8c0-5-3-7-7-7 0 4 2 7 7 7Zm0-3c0-4 3-6 7-6 0 4-2 6-7 6Zm0-5c-2-2-2-4 0-6 2 2 2 4 0 6Z"/>',
  terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  sort: '<path d="M5 5h14M5 10h10M5 15h7M5 20h4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  branch: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M6 16.5V8m12 0c-1 6-12 1-12 8"/>',
  box: '<path d="M12 3 3 8v8l9 5 9-5V8l-9-5Zm-9 5 9 5 9-5m-9 5v8M8 5l9 5"/>',
  type: '<path d="M4 6V4h16v2M12 4v15m-4 0h8"/>',
  shape: '<path d="m12 3 8 5v9l-8 4-8-4V8l8-5Zm0 0v18M4 8l16 9m0-9L4 17"/>',
  grid: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/>',
  sigma: '<path d="M18 5H6l7 7-7 7h12"/>',
  game: '<path d="M7 7h10c2 0 3.5 2 4 4.5l.6 3.5c.4 2.5-1.8 3.6-3.7 2l-2-1.6H8l-2 1.6c-1.9 1.6-4.1.5-3.7-2l.6-3.5C3.5 9 5 7 7 7Zm0 3v4m-2-2h4m7-1h.01m2 2h.01"/>',
  home: '<path d="m3 11 9-8 9 8m-16-1v10h14V10m-9 10v-6h4v6"/>',
  list: '<path d="M8 5h12M8 12h12M8 19h12M3 5h.01M3 12h.01M3 19h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8m-9 5h4"/>',
  review: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a4 4 0 0 0-3-2H4V4Zm16 0h-6a2 2 0 0 0-2 2v14a4 4 0 0 1 3-2h5V4Z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
  link: '<path d="m10 14 4-4m-5 6-2 2a3 3 0 1 1-4-4l4-4a3 3 0 0 1 4 0m2 4a3 3 0 0 0 4 0l4-4a3 3 0 1 0-4-4l-2 2"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  upload: '<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  child: '<path d="M5 4v10a3 3 0 0 0 3 3h10"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (iconPaths[name] || iconPaths.file) + '</svg>';
const encode = value => String(value).replace(/[&<>"']/g, letter => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[letter]);
const byId = id => document.getElementById(id);
const main = byId('main');
const search = byId('search-input');
const navigation = byId('navigation');
const backupDialog = byId('backup-dialog');
const routeFor = (type, id) => '#' + type + (id ? '/' + id : '');
const currentStatus = topic => study.state[topic.id] || 'todo';
const countText = number => number + ' 个知识点';
const formatTint = id => '--tint:' + palette[id][0] + ';--tint-bg:' + palette[id][1];
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
let searchText = '';
let markedOnly = false;
let statusFilter = 'all';
const expandedCatalog = new Set();
const legacyNoteSections = ['我的笔记', '我的代码', '易错点与复盘', '参考资料', '经典练习'];
let noteMode = 'preview';
let lastRoute = '';
let toastTimer;
let pendingFileExport;
let resizeWatcher;
let markdownImportTarget;
let pendingBackup;
let previewConflicts;
let backupRead = 0;
let activeReviewId;
let reviewTimer;
let nextReviewDue;

function newStudy() {
  return { notes: Object.create(null), state: Object.create(null), reviews: Object.create(null) };
}

const pendingChanges = newStudy();

function reorderLegacyNote(note) {
  if (!window.marked || !legacyNoteSections.every(title => note.includes('\n## ' + title))) return note;
  const headings = [];
  let offset = 0;
  let source = '';
  try {
    for (const token of window.marked.lexer(note)) {
      if (token.type === 'heading' && token.depth === 2) headings.push({ title: token.text, offset });
      source += token.raw;
      offset += token.raw.length;
    }
  } catch {
    return note;
  }
  if (source !== note || headings.length !== legacyNoteSections.length ||
      headings.some((heading, index) => heading.title !== legacyNoteSections[index])) return note;

  const sections = new Map(headings.map((heading, index) => [heading.title, note.slice(heading.offset, headings[index + 1]?.offset)]));
  return note.slice(0, headings[0].offset) + noteSections.map((title, index) => {
    const section = sections.get(title);
    if (index === noteSections.length - 1 || section.endsWith('\n\n')) return section;
    return section + (section.endsWith('\n') ? '\n' : '\n\n');
  }).join('');
}

function isRecord(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function validateStudy(value, strict = false) {
  if (!isRecord(value) || !isRecord(value.notes) || !isRecord(value.state) ||
      (strict && own(value, 'reviews') && !isRecord(value.reviews))) {
    throw new Error('备份文件格式不匹配');
  }
  const result = newStudy();
  for (const [id, note] of Object.entries(value.notes)) {
    if (!topicById.has(id)) continue;
    if (typeof note === 'string') result.notes[id] = reorderLegacyNote(note);
    else if (strict) throw new Error('笔记内容格式不匹配');
  }
  for (const [id, status] of Object.entries(value.state)) {
    if (!topicById.has(id)) continue;
    if (typeof status === 'string' && own(stateNames, status)) {
      if (status !== 'todo') result.state[id] = status;
    } else if (strict) throw new Error('学习状态格式不匹配');
  }
  result.reviews = validateReviews(value.reviews, strict);
  return result;
}

function validateReviews(value, strict = false) {
  const result = Object.create(null);
  for (const [id, record] of Object.entries(isRecord(value) ? value : {})) {
    if (!topicById.has(id)) continue;
    if (isRecord(record) && Number.isInteger(record.step) && record.step >= 0 && record.step < reviewIntervals.length &&
        Number.isSafeInteger(record.due) && record.due > 0 && record.due <= 8.64e15) {
      result[id] = { step: record.step, due: record.due };
    } else if (strict) throw new Error('复习计划格式不匹配');
  }
  return result;
}

function loadNotesAndState() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) return validateStudy(JSON.parse(stored));
    for (const key of Object.keys(localStorage)) {
      if (!key.endsWith(storageSuffix)) continue;
      try {
        const previous = validateStudy(JSON.parse(localStorage.getItem(key)));
        if (Object.keys(previous.notes).length || Object.keys(previous.state).length) return previous;
      } catch {
        continue;
      }
    }
    return newStudy();
  } catch {
    return newStudy();
  }
}

function loadStudy() {
  const result = loadNotesAndState();
  try {
    const stored = localStorage.getItem(reviewStorageKey);
    if (stored !== null) result.reviews = validateReviews(JSON.parse(stored));
  } catch {
    // A blocked or damaged review store must not hide the notes.
  }
  for (const field of backupFields) {
    for (const [id, value] of Object.entries(pendingChanges[field])) {
      if (value === undefined) delete result[field][id];
      else result[field][id] = value;
    }
  }
  return result;
}

let study = loadStudy();

function saveStudy(value = study) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ notes: value.notes, state: value.state }));
    return true;
  } catch {
    return false;
  }
}

function saveReviews() {
  try {
    localStorage.setItem(reviewStorageKey, JSON.stringify(study.reviews));
    return true;
  } catch {
    return false;
  }
}

function saveImportedStudy(value, changed) {
  if (!changed.has('reviews')) return saveStudy(value);
  try {
    const previous = localStorage.getItem(reviewStorageKey);
    localStorage.setItem(reviewStorageKey, JSON.stringify(value.reviews));
    if (changed.size === 1 || saveStudy(value)) return true;
    if (previous === null) localStorage.removeItem(reviewStorageKey);
    else localStorage.setItem(reviewStorageKey, previous);
  } catch {
    return false;
  }
  return false;
}

function warnUnsaved(event) {
  event.preventDefault();
  event.returnValue = '';
}

function updateUnsavedWarning() {
  if (backupFields.some(field => Object.keys(pendingChanges[field]).length)) {
    window.addEventListener('beforeunload', warnUnsaved);
  } else {
    window.removeEventListener('beforeunload', warnUnsaved);
  }
}

function saveChange(field, id, value) {
  pendingChanges[field][id] = value;
  study = loadStudy();
  const saved = field === 'reviews' ? saveReviews() : saveStudy();
  if (saved) {
    for (const savedField of field === 'reviews' ? ['reviews'] : sharedFields) {
      pendingChanges[savedField] = Object.create(null);
    }
  }
  updateUnsavedWarning();
  return saved;
}

function showToast(message) {
  const toast = byId('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}

function download(name, content, type) {
  const android = window.DivConAndroid;
  const windows = window.chrome?.webview;
  if (android || windows) {
    if (pendingFileExport) return Promise.resolve('busy');
    return new Promise(resolve => {
      pendingFileExport = resolve;
      try {
        if (android) android.saveFile(name, type, content);
        else windows.postMessage({ action: 'save', name, content });
      } catch {
        completeFileExport('error');
      }
    });
  }
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return Promise.resolve('download');
}

function completeFileExport(result) {
  const settle = pendingFileExport;
  pendingFileExport = undefined;
  settle?.(result);
}

function exportMessage(result) {
  return {
    saved: '文件已保存。',
    cancelled: '已取消保存。',
    error: '无法保存文件，请重试。',
    busy: '请先完成正在进行的保存。',
  }[result];
}

window.addEventListener('divcon-save-result', event => completeFileExport(event.detail));

function readRoute() {
  const [type, id] = window.location.hash.slice(1).split('/');
  if (type === 'category' && categoryById.has(id)) return { type, id };
  if (type === 'topic' && topicById.has(id)) return { type, id };
  if (type === 'catalog') return { type };
  if (type === 'review') return { type };
  if (type === 'tree') {
    const topic = topicById.get(id);
    return { type, topic, branch: topic?.category || (categoryById.has(id) ? id : '') };
  }
  return { type: 'map' };
}

function buildNavigation(route) {
  const selectedCategory = route.type === 'topic' ? topicById.get(route.id).category : route.id;
  const reviewLink = byId('review-button');
  if (route.type === 'review' && !searchText) reviewLink.setAttribute('aria-current', 'page');
  else reviewLink.removeAttribute('aria-current');
  navigation.innerHTML =
    '<a class="nav-item" href="#"' + (route.type === 'map' && !searchText ? ' aria-current="page"' : '') + '>' + icon('home') + '图谱总览</a>' +
    '<a class="nav-item" href="#tree"' + (route.type === 'tree' && !searchText ? ' aria-current="page"' : '') + '>' + icon('tree') + '学习树</a>' +
    '<a class="nav-item" href="#catalog"' + (route.type === 'catalog' && !searchText ? ' aria-current="page"' : '') + '>' + icon('list') + '全部知识点</a>' +
    '<div class="nav-heading">知识分类</div>' +
    categories.map(category =>
      '<a class="nav-item" href="' + routeFor('category', category.id) + '"' + (selectedCategory === category.id && !searchText ? ' aria-current="page"' : '') + '>' +
      icon(category.icon) + '<span>' + category.name + '</span><span class="count">' + topicsByCategory.get(category.id).length + '</span></a>'
    ).join('');
  updateProgress();
}

function updateProgress() {
  const done = Object.values(study.state).filter(value => value === 'done').length;
  const progress = byId('progress');
  progress.innerHTML =
    '<div class="progress-label"><span>已掌握</span><span>' + done + ' / ' + topics.length + '</span></div>' +
    '<div class="progress-track" role="progressbar" aria-label="已掌握知识点" aria-valuemin="0" aria-valuemax="' + topics.length +
    '" aria-valuenow="' + done + '"><div class="progress-fill" style="width:' + (100 * done / topics.length) + '%"></div></div>';
}

function viewTabs(current) {
  return '<div class="view-tabs" aria-label="总览显示方式">' +
    '<a href="#"' + (current === 'map' ? ' aria-current="page"' : '') + '>' + icon('network') + ' 图谱</a>' +
    '<a href="#tree"' + (current === 'tree' ? ' aria-current="page"' : '') + '>' + icon('tree') + ' 学习树</a>' +
    '<a href="#catalog"' + (current === 'catalog' ? ' aria-current="page"' : '') + '>' + icon('list') + ' 目录</a></div>';
}

function mapCard(id) {
  const category = categoryById.get(id);
  return '<a class="map-card" href="' + routeFor('category', id) + '" data-category="' + id + '" style="' + formatTint(id) + '">' +
    '<span class="card-icon">' + icon(category.icon) + '</span><span>' + category.name +
    '</span><small>' + topicsByCategory.get(id).length + ' 项</small></a>';
}

function buildMap() {
  const west = ['games', 'math', 'combi', 'geometry', 'strings', 'graph'];
  const east = ['code', 'basic', 'sorting', 'search', 'dp', 'ds'];
  return '<section class="hero"><canvas aria-hidden="true"></canvas>' +
    '<h1>DivCon</h1>' +
    '<p class="intro">查算法、练经典题，用 Markdown 记录，再按计划复习。</p>' +
    '<div class="hero-totals"><div><strong>' + categories.length + '</strong><span>个分支</span></div><div><strong>' +
    topics.length + '</strong><span>个知识点</span></div><div><strong>' + markedCount + '</strong><span>个红标知识点</span></div></div></section>' +
    '<div class="page-heading"><div><h2>知识地图</h2><p>选择一个分支，展开下属知识点。</p></div>' +
    '<div class="home-actions">' + viewTabs('map') +
    '<button class="button plain client-download" id="download-clients" type="button" aria-haspopup="dialog">' + icon('download') + ' 下载客户端</button></div></div>' +
    '<section class="map" aria-label="十二个知识分支"><canvas aria-hidden="true"></canvas><div class="map-side">' + west.map(mapCard).join('') +
    '</div><a class="map-core" href="#catalog">' + icon('network') + '<strong>算法知识</strong><small>查看全部</small></a>' +
    '<div class="map-side">' + east.map(mapCard).join('') + '</div></section>' +
    '<div class="map-footer"><span class="chip marked">红标</span><span>可在目录中单独筛选</span></div>';
}

function canvasContext(canvas) {
  if (!canvas) return null;
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return null;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(ratio, ratio);
  return { ctx, width, height };
}

function drawHero() {
  const settings = canvasContext(main.querySelector('.hero canvas'));
  if (!settings) return;
  const { ctx, width, height } = settings;
  const x = width * .75;
  const y = height * .57;
  const size = Math.min(width * .27, height * .66);
  ctx.strokeStyle = '#c9b1ff2b';
  ctx.lineWidth = 1;
  for (let scale = .47; scale <= 1.36; scale += .22) {
    ctx.beginPath();
    ctx.arc(x, y, size * scale, 0, 2 * Math.PI);
    ctx.stroke();
  }
  const coords = [[.18, .55], [.3, .28], [.43, .66], [.55, .18], [.54, .49], [.62, .86],
    [.73, .34], [.75, .57], [.88, .19], [.91, .69], [.8, .88], [.97, .44]];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[5,10],[6,7],[6,8],[7,9],[7,10],[8,11],[9,11],[9,10]];
  ctx.strokeStyle = '#c0aaff62';
  for (const [from, to] of edges) {
    ctx.beginPath();
    ctx.moveTo(coords[from][0] * width, coords[from][1] * height);
    ctx.lineTo(coords[to][0] * width, coords[to][1] * height);
    ctx.stroke();
  }
  coords.forEach(([px, py], index) => {
    const radius = index === 7 ? 6.5 : index % 3 === 0 ? 3.7 : 2.5;
    ctx.beginPath();
    ctx.fillStyle = index === 7 ? '#e5d5ff' : '#c7afff';
    ctx.shadowColor = '#c6a0ff';
    ctx.shadowBlur = index === 7 ? 17 : 6;
    ctx.arc(px * width, py * height, radius, 0, 2 * Math.PI);
    ctx.fill();
  });
}

function drawMap(highlight) {
  const map = main.querySelector('.map');
  const canvas = map?.querySelector('canvas');
  const settings = canvasContext(canvas);
  if (!settings) return;
  const { ctx } = settings;
  const frame = canvas.getBoundingClientRect();
  const center = map.querySelector('.map-core').getBoundingClientRect();
  const rootY = center.top + center.height / 2 - frame.top;
  for (const card of map.querySelectorAll('.map-card')) {
    const rect = card.getBoundingClientRect();
    const onLeft = rect.left < center.left;
    const x = (onLeft ? rect.right : rect.left) - frame.left;
    const y = rect.top + rect.height / 2 - frame.top;
    const rootX = (onLeft ? center.left : center.right) - frame.left;
    const dx = (x - rootX) * .61;
    const active = card === highlight;
    ctx.strokeStyle = active ? palette[card.dataset.category][0] : '#a193d0a8';
    ctx.lineWidth = active ? 2.4 : 1.45;
    ctx.beginPath();
    ctx.moveTo(rootX, rootY);
    ctx.bezierCurveTo(rootX + dx, rootY, x - dx, y, x, y);
    ctx.stroke();
    ctx.fillStyle = active ? palette[card.dataset.category][0] : '#a597d2';
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function activateMap() {
  const hero = main.querySelector('.hero');
  const map = main.querySelector('.map');
  const repaint = () => { drawHero(); drawMap(map.querySelector('.map-card:hover, .map-card:focus-visible')); };
  for (const event of ['pointerover', 'pointerout', 'focusin', 'focusout']) map.addEventListener(event, () => requestAnimationFrame(repaint));
  if (typeof ResizeObserver === 'function') {
    resizeWatcher = new ResizeObserver(repaint);
    resizeWatcher.observe(hero);
    resizeWatcher.observe(map);
  }
  repaint();
}

function breadcrumb(parts) {
  return '<nav class="breadcrumb" aria-label="当前位置"><a href="#">知识地图</a>' +
    parts.map(part => icon('chevron') + (part.href ? '<a href="' + part.href + '">' + encode(part.text) + '</a>' : '<span aria-current="page">' + encode(part.text) + '</span>')).join('') + '</nav>';
}

function stateSelect(id, selected, options, label) {
  return '<select class="state-select" id="' + id + '" aria-label="' + label + '">' +
    Object.entries(options).map(([key, value]) => '<option value="' + key + '"' + (key === selected ? ' selected' : '') + '>' + value + '</option>').join('') + '</select>';
}

function filterControls(count) {
  return '<div class="filter-bar"><label class="filter"><input type="checkbox" id="marked-filter"' +
    (markedOnly ? ' checked' : '') + '> 只看红标</label>' + stateSelect('state-filter', statusFilter, { all: '全部状态', ...stateNames }, '筛选学习状态') +
    '<span class="filter-count">' + countText(count) + '</span></div>';
}

function filterTopics(list) {
  return list.filter(topic => (!markedOnly || topic.marked) && (statusFilter === 'all' || currentStatus(topic) === statusFilter));
}

function topicRow(topic, includePath = false, destination = 'topic') {
  const status = currentStatus(topic);
  return '<a class="topic-row' + (topic.parent ? ' child' : '') + '" href="' + routeFor(destination, topic.id) + '"><span class="row-icon">' +
    icon(topic.parent ? 'child' : 'file') + '</span><span class="item-name">' + encode(topic.name) + '</span>' +
    (includePath ? '<span class="item-path">' + categoryById.get(topic.category).name + (topic.group ? ' / ' + topic.group : '') + '</span>' : '') +
    '<span class="row-status"></span>' +
    (topic.marked ? '<span class="chip marked">红标</span>' : '') +
    (status !== 'todo' ? '<span class="chip ' + status + '">' + stateNames[status] + '</span>' : '') + '</a>';
}

function groupListing(list) {
  const groups = new Map();
  for (const topic of list) {
    if (!groups.has(topic.group)) groups.set(topic.group, []);
    groups.get(topic.group).push(topic);
  }
  return Array.from(groups, ([name, items]) =>
    '<section class="topic-group">' + (name ? '<h3>' + encode(name) + '</h3>' : '') +
    '<div class="topic-list">' + items.map(item => topicRow(item)).join('') + '</div></section>'
  ).join('');
}

function empty(message) {
  return '<div class="empty">' + encode(message) + '</div>';
}

function buildCatalog() {
  const filtered = markedOnly || statusFilter !== 'all';
  return '<div class="page-heading"><div><h1>全部知识点</h1><p>按知识分类查看笔记与练习。</p></div>' + viewTabs('catalog') + '</div>' +
    filterControls(filterTopics(topics).length) +
    (categories.map(category => {
      const list = filterTopics(topicsByCategory.get(category.id));
      if (!list.length) return '';
      const remember = filtered ? '' : ' data-catalog-category="' + category.id + '"';
      const open = filtered || expandedCatalog.has(category.id) ? ' open' : '';
      return '<details class="section-card"' + remember + open + '><summary>' +
        icon('chevron') + icon(category.icon) + category.name + '<span class="count">' + countText(list.length) +
        '</span></summary><div class="group-content">' + groupListing(list) + '</div></details>';
    }).join('') || empty('没有符合筛选条件的知识点。'));
}

function buildCategory(id) {
  const category = categoryById.get(id);
  const all = topicsByCategory.get(id);
  const list = filterTopics(all);
  return breadcrumb([{ text: category.name }]) + '<header class="section-card category-banner" style="' + formatTint(id) + '">' +
    '<span class="title-icon">' + icon(category.icon) + '</span><div><h1>' + category.name + '</h1><p>' +
    countText(all.length) + ' · ' + all.filter(item => item.marked).length + ' 个红标</p></div></header>' +
    filterControls(list.length) + (list.length ? '<div class="section-card"><div>' + groupListing(list) + '</div></div>' : empty('没有符合筛选条件的知识点。'));
}

function normalizeSearch(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−]/g, '-').replace(/\s+/g, ' ').trim();
}

function lookup(query) {
  const key = normalizeSearch(query);
  const terms = key.split(' ');
  const rank = item => {
    if (item.name === key || item.id === key) return 3;
    if (item.codes.includes(key)) return 2;
    return Number(item.name.startsWith(terms[0]));
  };
  return searchIndex.filter(item => terms.every(term => item.text.includes(term)))
    .sort((one, two) => rank(two) - rank(one))
    .map(item => item.topic);
}

function buildResults(route) {
  const matches = lookup(searchText);
  const list = filterTopics(matches);
  const destination = route.type === 'tree' ? 'tree' : 'topic';
  return '<div class="page-heading"><div><h1>搜索结果</h1><p>“' + encode(searchText) + '” 匹配 ' + countText(matches.length) + '</p></div>' +
    '<button class="button plain" type="button" id="clear-search">' + icon('x') + ' 清除搜索</button></div>' + filterControls(list.length) +
    (list.length ? '<div class="topic-list">' + list.map(topic => topicRow(topic, true, destination)).join('') + '</div>' : empty('没有找到匹配的知识点。可以试试算法简称或题号。'));
}

function noteText(topic) {
  return study.notes[topic.id] ?? topic.template;
}

function reviewQueues() {
  const now = Date.now();
  const eligible = topics.filter(topic => study.notes[topic.id]?.trim() || study.state[topic.id] || study.reviews[topic.id]);
  const scheduled = eligible.filter(topic => study.reviews[topic.id]).sort((a, b) => study.reviews[a.id].due - study.reviews[b.id].due);
  return {
    due: [...scheduled.filter(topic => study.reviews[topic.id].due <= now), ...eligible.filter(topic => !study.reviews[topic.id])],
    later: scheduled.filter(topic => study.reviews[topic.id].due > now),
  };
}

function buildReview() {
  const { due, later } = reviewQueues();
  const topic = due.find(item => item.id === activeReviewId) || due[0];
  activeReviewId = topic?.id;
  nextReviewDue = later.length ? study.reviews[later[0].id].due : undefined;
  scheduleReviewRefresh();
  const card = topic ? buildReviewCard(topic) : '<div class="section-card review-empty"><span class="review-symbol">' + icon('review') +
    '</span><h2>' + (later.length ? '已完成当前复习' : '还没有复习内容') + '</h2><p>' +
    (later.length ? '下次复习 ' + reviewDateFormat.format(study.reviews[later[0].id].due) : '写过笔记或标记为学习中、已掌握的知识点会自动加入。') +
    '</p><a class="button plain" href="#catalog">浏览知识目录</a></div>';
  const more = due.length > 1 ? '<details class="review-list section-card"><summary>' + icon('chevron') + '其他待复习</summary><ul>' +
    due.filter(item => item !== topic).map(item => '<li><button type="button" data-review-select="' + item.id + '">' +
      encode(item.name) + icon('chevron') + '</button></li>').join('') + '</ul></details>' : '';
  const laterList = later.length ? '<details class="review-list section-card"><summary>' + icon('chevron') + '已排期</summary><ul>' +
    later.map(item => '<li><a href="' + routeFor('topic', item.id) + '"><span>' + encode(item.name) + '</span><span>' +
      reviewDateFormat.format(study.reviews[item.id].due) + '</span></a></li>').join('') + '</ul></details>' : '';
  return '<section class="review-view" aria-labelledby="review-title"><header class="review-header"><div><h1 id="review-title" tabindex="-1">复习</h1>' +
    '<p>先回想思路，再翻开笔记对照。</p></div><div class="review-totals"><span><strong>' + due.length +
    '</strong> 待复习</span><span><strong>' + later.length + '</strong> 已排期</span></div></header>' + card + more + laterList + '</section>';
}

function scheduleReviewRefresh() {
  if (nextReviewDue === undefined) return;
  reviewTimer = setTimeout(refreshDueReviews, Math.min(2147483647, Math.max(0, nextReviewDue - Date.now())));
}

function refreshDueReviews() {
  clearTimeout(reviewTimer);
  if (nextReviewDue === undefined) return;
  if (nextReviewDue > Date.now()) {
    scheduleReviewRefresh();
    return;
  }
  const focused = document.activeElement;
  const previousId = activeReviewId;
  const noteOpen = main.querySelector('.review-note')?.open;
  render();
  const note = main.querySelector('.review-note');
  if (noteOpen && previousId === activeReviewId && note) note.open = true;
  if (focused && !focused.isConnected && document.activeElement === document.body) {
    let selector;
    if (focused.dataset.reviewGrade) selector = '[data-review-grade="' + focused.dataset.reviewGrade + '"]';
    else if (focused.matches('.review-note summary')) selector = '.review-note summary';
    else if (focused.matches('.review-topic-link')) selector = '.review-topic-link';
    const target = (selector && main.querySelector(selector)) || byId('review-topic') || byId('review-title');
    target?.focus({ preventScroll: true });
  }
}

function buildReviewCard(topic) {
  const category = categoryById.get(topic.category);
  const expectedStep = nextReviewStep(study.reviews[topic.id]);
  return '<article class="review-card section-card"><p class="review-category">' + icon(category.icon) + ' ' + category.name + '</p>' +
    '<h2 id="review-topic" tabindex="-1">' + encode(topic.name) + '</h2><details class="review-note"><summary>' + icon('chevron') +
    '查看我的笔记</summary><div id="review-note-content" class="note-preview"></div></details>' +
    '<div class="review-actions"><button class="button plain" type="button" data-review-grade="again" data-topic="' + topic.id + '">再看一次 <small>1 天后</small></button>' +
    '<button class="button primary" type="button" data-review-grade="remembered" data-topic="' + topic.id +
    '">记住了 <small>' + reviewIntervals[expectedStep] + ' 天后</small></button></div>' +
    '<a class="review-topic-link" href="' + routeFor('topic', topic.id) + '">查看完整知识点 ' + icon('chevron') +
    '</a></article>';
}

function nextReviewStep(previous) {
  return Math.min((previous?.step ?? 0) + 1, reviewIntervals.length - 1);
}

function resourceCard(title, iconName, list, isProblem) {
  return '<section class="resource-card"><div class="resource-heading"><h2>' + icon(iconName) + encode(title) +
    '</h2>' + (isProblem ? '<span class="resource-label">' + list.length + ' 道</span>' : '') + '</div><ul class="resource-list">' +
    list.map(item => '<li><a class="resource-link" href="' + encode(item.url) + '" target="_blank" rel="noopener noreferrer"><span><span class="resource-source">' +
      encode(item.source + (item.code ? ' · ' + item.code : '')) + '</span><strong>' + encode(item.title) + '</strong></span>' + icon('link') + '</a></li>').join('') +
    '</ul></section>';
}

function buildTopic(topic) {
  const category = categoryById.get(topic.category);
  const parent = topicById.get(topic.parent);
  const children = topics.filter(item => item.parent === topic.id);
  const path = [{ text: category.name, href: routeFor('category', category.id) }];
  if (parent) path.push({ text: parent.name, href: routeFor('topic', parent.id) });
  path.push({ text: topic.name });
  return breadcrumb(path) + '<header class="topic-heading"><div><div class="topic-title"><h1>' + encode(topic.name) + '</h1>' +
    (topic.marked ? '<span class="chip marked">红标</span>' : '') + '</div><p>' +
    encode([category.name, topic.group].filter(Boolean).join(' · ')) + '</p></div>' +
    '<div class="topic-controls"><a class="button plain" href="' + routeFor('tree', topic.id) + '">' + icon('tree') +
    ' 在学习树中查看</a><label class="filter">学习状态 ' + stateSelect('topic-state', currentStatus(topic), stateNames, '学习状态') + '</label></div></header>' +
    '<div class="topic-area"><section class="paper"><div class="paper-head"><h2>' + icon('file') +
    'Markdown 笔记</h2><div class="editor-tabs" aria-label="笔记视图"><button type="button" id="edit-note">编辑</button>' +
    '<button type="button" id="preview-note">预览</button></div></div><textarea class="note-field" id="note-field" aria-label="' +
    encode(topic.name) + '的 Markdown 笔记" spellcheck="false"></textarea><div class="note-preview" id="note-preview" hidden></div>' +
    '<div class="paper-footer"><button class="button plain" id="download-md" type="button">' + icon('download') + ' 下载 .md</button>' +
    '<button class="button plain" id="import-md" type="button">' + icon('upload') + ' 导入 .md</button><span class="saved" id="save-feedback" aria-live="polite">自动保存到此浏览器</span></div></section>' +
    '<aside class="resource-stack" id="topic-resources" aria-label="参考资料与经典练习" hidden></aside></div>' +
    (children.length ? '<section class="topic-links"><h2>下属知识点</h2><div class="topic-list">' + children.map(item => topicRow(item)).join('') + '</div></section>' : '');
}

function safeMarkdown(value) {
  if (!window.marked) return '<pre>' + encode(value) + '</pre>';
  const renderer = new window.marked.Renderer();
  const safeUrl = href => /^(?:https?:\/\/|mailto:|#)/i.test(href);
  renderer.html = token => encode(token.text);
  renderer.link = function (token) {
    const label = this.parser.parseInline(token.tokens);
    if (!safeUrl(token.href)) return label;
    return '<a href="' + encode(token.href) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  };
  renderer.image = token => encode(token.text || '图片');
  return window.marked.parse(value, { renderer });
}

function renderNotePreview(preview, topic, value) {
  preview.innerHTML = safeMarkdown(value);
  const title = preview.firstElementChild;
  if (title?.matches('h1') && title.textContent === topic.name) title.hidden = true;
}

function wireReview() {
  const panel = byId('review-note-content');
  if (!panel) return;
  const topic = topicById.get(main.querySelector('[data-review-grade]').dataset.topic);
  panel.parentElement.addEventListener('toggle', () => {
    if (!panel.parentElement.open || panel.hasChildNodes()) return;
    const note = study.notes[topic.id];
    if (note?.trim()) renderNotePreview(panel, topic, note);
    else panel.textContent = '这个知识点还没有个人笔记。';
  });
}

function showTopicResources(topic, preview) {
  const resources = byId('topic-resources');
  const shown = new Set(preview.hidden ? [] : Array.from(preview.querySelectorAll('a[href]'), link => link.href));
  const references = topic.references.filter(item => !shown.has(new URL(item.url).href));
  const problems = topic.problems.filter(item => !shown.has(new URL(item.url).href));
  resources.innerHTML = (references.length ? resourceCard('参考资料', 'book', references, false) : '') +
    (problems.length ? resourceCard('经典练习', 'target', problems, true) : '');
  resources.hidden = !references.length && !problems.length;
  resources.parentElement.classList.toggle('topic-area--reading', resources.hidden);
}

function showNoteMode(topic) {
  const isPreview = noteMode === 'preview';
  byId('edit-note').setAttribute('aria-pressed', String(!isPreview));
  byId('preview-note').setAttribute('aria-pressed', String(isPreview));
  byId('note-field').hidden = isPreview;
  const preview = byId('note-preview');
  preview.hidden = !isPreview;
  if (isPreview) renderNotePreview(preview, topic, noteText(topic));
  showTopicResources(topic, preview);
}

function saveTopicText(topic, value) {
  const saved = saveChange('notes', topic.id, value === topic.template ? undefined : value);
  byId('save-feedback').textContent = saved ? '已保存到此浏览器' : '草稿尚未保存，请下载 .md';
  return saved;
}

function wireTopic(topic) {
  const field = byId('note-field');
  field.value = noteText(topic);
  if (own(pendingChanges.notes, topic.id)) byId('save-feedback').textContent = '草稿尚未保存，请下载 .md';
  field.addEventListener('input', () => saveTopicText(topic, field.value));
  byId('topic-state').addEventListener('change', event => {
    const status = event.target.value;
    if (!saveChange('state', topic.id, status === 'todo' ? undefined : status)) showToast('无法自动保存，请导出备份。');
    updateProgress();
  });
  byId('edit-note').addEventListener('click', () => {
    noteMode = 'edit';
    showNoteMode(topic);
    field.focus({ preventScroll: true });
  });
  byId('preview-note').addEventListener('click', () => { noteMode = 'preview'; showNoteMode(topic); });
  byId('download-md').addEventListener('click', async () => {
    const result = await download(topic.file.split('/').pop(), noteText(topic), 'text/markdown;charset=utf-8');
    if (result !== 'download') showToast(exportMessage(result));
  });
  byId('import-md').addEventListener('click', () => {
    markdownImportTarget = topic.id;
    byId('markdown-file').click();
  });
  showNoteMode(topic);
}

function closeMobileNav() {
  byId('sidebar').classList.remove('open');
  byId('mobile-nav').setAttribute('aria-expanded', 'false');
}

function render(options = {}) {
  clearTimeout(reviewTimer);
  nextReviewDue = undefined;
  for (const section of main.querySelectorAll('details[data-catalog-category]')) {
    if (section.open) expandedCatalog.add(section.dataset.catalogCategory);
    else expandedCatalog.delete(section.dataset.catalogCategory);
  }
  const route = readRoute();
  const routeKey = route.type + (route.id || '');
  if (routeKey !== lastRoute) {
    noteMode = 'preview';
    lastRoute = routeKey;
  }
  resizeWatcher?.disconnect();
  buildNavigation(route);
  if (searchText) {
    main.innerHTML = buildResults(route);
  } else if (route.type === 'topic') {
    const topic = topicById.get(route.id);
    main.innerHTML = buildTopic(topic);
    wireTopic(topic);
  } else if (route.type === 'category') {
    main.innerHTML = buildCategory(route.id);
  } else if (route.type === 'catalog') {
    main.innerHTML = buildCatalog();
  } else if (route.type === 'tree') {
    main.innerHTML = buildTree(route);
    wireTree(route);
  } else if (route.type === 'review') {
    main.innerHTML = buildReview();
    wireReview();
  } else {
    main.innerHTML = buildMap();
    activateMap();
  }
  const title = searchText ? '搜索' : route.type === 'topic' ? topicById.get(route.id).name :
    route.type === 'category' ? categoryById.get(route.id).name : route.type === 'review' ? '复习' :
    route.type === 'tree' ? '学习树' : '';
  document.title = title ? title + ' · DivCon' : 'DivCon';
  if (options.top) window.scrollTo(0, 0);
  if (options.focus) main.focus({ preventScroll: true });
  if (options.control) byId(options.control)?.focus();
}

function clearSearch() {
  search.value = '';
  searchText = '';
}

document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
byId('backup-button').setAttribute('aria-label', '笔记备份');
byId('mobile-nav').addEventListener('click', () => {
  const open = byId('sidebar').classList.toggle('open');
  byId('mobile-nav').setAttribute('aria-expanded', String(open));
});

search.addEventListener('input', () => {
  searchText = search.value.trim();
  closeMobileNav();
  render({ top: true });
});
search.form.addEventListener('submit', event => {
  event.preventDefault();
  if (!searchText) return;
  const first = main.querySelector('.topic-row');
  if (first) first.click();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !backupDialog.open && !byId('download-dialog').open &&
      !event.target.closest('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape' && document.activeElement === search) {
    clearSearch();
    render();
  }
});
document.addEventListener('click', event => {
  if (event.defaultPrevented) return;
  if (event.target.closest('#download-clients')) {
    byId('download-dialog').showModal();
    return;
  }
  if (event.target.closest('#clear-search')) {
    clearSearch();
    render({ top: true });
    search.focus();
    return;
  }
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  clearSearch();
  closeMobileNav();
  if ((link.getAttribute('href') === '#' ? '' : link.getAttribute('href')) === window.location.hash) {
    event.preventDefault();
    render({ top: true, focus: true });
  }
});
window.addEventListener('hashchange', () => {
  const control = treeFocusControl;
  treeFocusControl = undefined;
  clearSearch();
  closeMobileNav();
  render({ top: !control, focus: !control, control });
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshDueReviews();
});
main.addEventListener('change', event => {
  if (event.target.id === 'marked-filter') {
    markedOnly = event.target.checked;
  } else if (event.target.id === 'state-filter') {
    statusFilter = event.target.value;
  } else {
    return;
  }
  render({ control: event.target.id });
});
main.addEventListener('click', event => {
  const choose = event.target.closest('[data-review-select]');
  if (choose) {
    activeReviewId = choose.dataset.reviewSelect;
    render({ top: true, control: 'review-topic' });
    return;
  }
  const grade = event.target.closest('[data-review-grade]');
  if (!grade) return;
  const id = grade.dataset.topic;
  study = loadStudy();
  const previous = study.reviews[id];
  if (previous?.due > Date.now()) {
    render();
    return;
  }
  const step = grade.dataset.reviewGrade === 'again' ? 0 : nextReviewStep(previous);
  const days = reviewIntervals[step];
  const saved = saveChange('reviews', id, { step, due: Date.now() + days * dayInMilliseconds });
  activeReviewId = undefined;
  render({ top: true, control: reviewQueues().due.length ? 'review-topic' : 'review-title' });
  showToast(saved ? '复习已记录，下次在 ' + days + ' 天后。' : '无法保存复习记录，请导出备份。');
});

const backupFeedback = byId('backup-feedback');
const backupText = byId('backup-text');
const backupCopyPanel = byId('backup-copy-panel');
const backupCopyText = byId('backup-copy-text');
const backupPreview = byId('backup-preview');
const backupOverwrite = byId('backup-overwrite');

function backupJSON() {
  return JSON.stringify({ version: 1, ...loadStudy() }, null, 2);
}

function resetBackupPreview() {
  backupRead += 1;
  pendingBackup = undefined;
  previewConflicts = undefined;
  backupPreview.hidden = true;
  backupOverwrite.checked = false;
  backupFeedback.textContent = '';
}

function hasBackupConflict(field, id, incoming, current) {
  if (!own(current[field], id)) return own(pendingChanges[field], id);
  const local = current[field][id];
  return field === 'reviews' ? local.due !== incoming.due || local.step !== incoming.step : local !== incoming;
}

function backupConflicts(current) {
  return backupFields.flatMap(field => Object.entries(pendingBackup[field])
    .filter(([id, value]) => hasBackupConflict(field, id, value, current))
    .map(([id]) => [field, id, current[field][id]]));
}

function showBackupPreview(current) {
  const conflicts = backupConflicts(current);
  const signature = JSON.stringify(conflicts);
  if (signature !== previewConflicts) backupOverwrite.checked = false;
  previewConflicts = signature;
  const counts = backupFields.map(field => Object.keys(pendingBackup[field]).length);
  byId('backup-summary').textContent = counts[0] + ' 篇笔记、' + counts[1] + ' 项学习状态、' + counts[2] + ' 项复习计划。' +
    (conflicts.length ? '其中 ' + conflicts.length + ' 项与本机记录冲突，默认保留本机记录。' : '');
  byId('backup-conflict').hidden = !conflicts.length;
  backupPreview.hidden = false;
}

function stageBackup(raw) {
  try {
    const value = JSON.parse(raw.replace(/^\uFEFF/, ''));
    if (value?.version !== 1) throw new Error('备份版本不匹配');
    const incoming = validateStudy(value, true);
    if (!backupFields.some(field => Object.keys(incoming[field]).length)) {
      backupFeedback.textContent = '这份备份没有可导入的记录。';
      return;
    }
    pendingBackup = incoming;
    backupText.closest('details').open = false;
    showBackupPreview(loadStudy());
    byId('backup-preview-title').focus();
  } catch {
    backupFeedback.textContent = '无法读取备份。请使用 DivCon 或旧版图谱导出的完整 JSON。';
  }
}

byId('backup-button').addEventListener('click', () => backupDialog.showModal());
backupDialog.addEventListener('close', () => {
  resetBackupPreview();
  backupText.value = '';
  backupCopyText.value = '';
  backupCopyPanel.hidden = true;
  backupText.closest('details').open = false;
});
byId('export-backup').addEventListener('click', async () => {
  const result = await download('DivCon-笔记备份.json', backupJSON(), 'application/json');
  const message = result === 'download' ? '已生成 JSON 备份。请在下载中查找。' : exportMessage(result);
  if (backupDialog.open) backupFeedback.textContent = message;
  else showToast(message);
});
byId('copy-backup').addEventListener('click', async () => {
  const read = backupRead;
  const content = backupJSON();
  backupCopyPanel.hidden = true;
  backupCopyText.value = '';
  try {
    await navigator.clipboard.writeText(content);
    if (backupDialog.open && read === backupRead) backupFeedback.textContent = '备份文本已复制。';
  } catch {
    if (!backupDialog.open || read !== backupRead) return;
    backupCopyText.value = content;
    backupCopyPanel.hidden = false;
    backupCopyText.focus();
    backupCopyText.select();
    backupFeedback.textContent = '请使用系统的复制功能复制已选中的文本。';
  }
});
byId('preview-backup-text').addEventListener('click', () => {
  resetBackupPreview();
  stageBackup(backupText.value);
});
byId('import-backup').addEventListener('click', () => byId('backup-file').click());
byId('backup-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  resetBackupPreview();
  const read = backupRead;
  try {
    const raw = await file.text();
    if (backupDialog.open && read === backupRead) stageBackup(raw);
  } catch {
    if (backupDialog.open && read === backupRead) backupFeedback.textContent = '无法打开文件，可以试试粘贴备份文本。';
  }
});
byId('cancel-backup').addEventListener('click', () => {
  resetBackupPreview();
  byId('import-backup').focus();
});
byId('apply-backup').addEventListener('click', () => {
  if (!pendingBackup) return;
  study = loadStudy();
  if (backupOverwrite.checked && JSON.stringify(backupConflicts(study)) !== previewConflicts) {
    showBackupPreview(study);
    backupFeedback.textContent = '本机记录在确认前发生了变化，请重新检查冲突。';
    byId('backup-preview-title').focus();
    return;
  }
  const merged = newStudy();
  const changed = new Set();
  let retained = 0;
  let added = 0;
  for (const field of backupFields) {
    Object.assign(merged[field], study[field]);
    for (const [id, value] of Object.entries(pendingBackup[field])) {
      const conflict = hasBackupConflict(field, id, value, study);
      if (conflict && !backupOverwrite.checked) retained += 1;
      else {
        if (conflict || !own(study[field], id)) {
          changed.add(field);
          added += 1;
        }
        merged[field][id] = value;
      }
    }
  }
  if (added && !saveImportedStudy(merged, changed)) {
    backupFeedback.textContent = '本机无法保存这份备份。请保留备份原文件。';
    return;
  }
  if (changed.has('reviews')) pendingChanges.reviews = Object.create(null);
  if (sharedFields.some(field => changed.has(field))) {
    for (const field of sharedFields) pendingChanges[field] = Object.create(null);
  }
  updateUnsavedWarning();
  study = merged;
  resetBackupPreview();
  render();
  byId('import-backup').focus();
  backupFeedback.textContent = (added ? '已导入 ' + added + ' 项记录。' : '没有需要更新的记录。') +
    (retained ? '保留了 ' + retained + ' 项有冲突的本机记录。' : '');
});
byId('markdown-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  const topic = topicById.get(markdownImportTarget);
  if (!file || !topic) return;
  try {
    const value = reorderLegacyNote(await file.text());
    const route = readRoute();
    if (route.type !== 'topic' || route.id !== topic.id || searchText) return;
    study = loadStudy();
    if (hasBackupConflict('notes', topic.id, value, study) && !confirm('用导入的 Markdown 覆盖这篇笔记？')) return;
    byId('note-field').value = value;
    const saved = saveTopicText(topic, value);
    showNoteMode(topic);
    showToast(saved ? '已导入 Markdown' : 'Markdown 已打开，请下载以保留草稿。');
  } catch {
    showToast('无法读取 Markdown 文件。');
  }
});
window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== reviewStorageKey) return;
  const field = byId('note-field');
  const activeTopic = field && document.activeElement === field ? topicById.get(readRoute().id) : null;
  const previousText = activeTopic ? noteText(activeTopic) : null;
  study = loadStudy();
  if (pendingBackup) showBackupPreview(study);
  if (activeTopic && noteText(activeTopic) === previousText) {
    byId('topic-state').value = currentStatus(activeTopic);
    updateProgress();
    return;
  }
  render();
});

render();
