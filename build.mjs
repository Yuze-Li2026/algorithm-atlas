import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const catalog = readFileSync('catalog.txt', 'utf8');
const categories = [];
const topics = [];
const referenceBase = 'https://oi-wiki.org/';
const seen = new Set();
let category;
let group = '';

function splitLink(value) {
  const separator = value.indexOf('~');
  if (separator < 1 || !value.slice(separator + 1)) throw new Error('Missing link label: ' + value);
  return [value.slice(0, separator), value.slice(separator + 1)];
}

function reference(value) {
  const [path, title] = splitLink(value);
  const [page, section] = path.split('#');
  const url = path.startsWith('https:') ? path : referenceBase + page + '/' + (section ? '#' + section : '');
  return { title, url, source: path.startsWith('https:') ? new URL(url).hostname : 'OI Wiki' };
}

function problem(value) {
  const [key, title] = splitLink(value);
  const [provider, first, second] = key.split(':');
  const destinations = {
    CSES: ['CSES', 'https://cses.fi/problemset/task/' + first, first],
    AOJ: ['Aizu OJ', 'https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=' + first, first],
    AT: ['AtCoder', 'https://atcoder.jp/contests/' + first + '/tasks/' + second, second],
    CF: ['Codeforces', 'https://codeforces.com/problemset/problem/' + first + '/' + second, first + second],
    LC: ['LeetCode', 'https://leetcode.cn/problems/' + first + '/', title.split('.')[0]],
    LOJ: ['LibreOJ', 'https://loj.ac/p/' + first, first],
    YC: ['Library Checker', 'https://judge.yosupo.jp/problem/' + first, ''],
    HDU: ['HDU · VJudge', 'https://vjudge.net/problem/HDU-' + first, first],
  };
  const result = /^P\d+$/.test(key) ? ['洛谷', 'https://www.luogu.com.cn/problem/' + key, key] : destinations[provider];
  if (!result) throw new Error('Unknown judge: ' + key);
  return { title, source: result[0], url: result[1], code: result[2] };
}

function parseTopic(line) {
  const [id, rawName, keywords, references, problems, extra] = line.split('|');
  if (!/^[a-z][a-z0-9-]+$/.test(id) || seen.has(id) || !category || !problems || extra) {
    throw new Error('Invalid knowledge point: ' + line);
  }
  seen.add(id);
  const name = rawName.replace(/\*$/, '');
  const safeName = name.replace(/[\\/:*?"<>|]/g, ' ');
  const file = category.number + ' ' + category.name + '/' + safeName + '.md';
  topics.push({
    id, category: category.id, group, name, keywords, file,
    marked: rawName.endsWith('*'),
    references: references.split(';').map(reference),
    problems: problems.split(';').map(problem),
  });
}

for (const raw of catalog.split(/\r?\n/)) {
  const line = raw.trim();
  if (!line) continue;
  if (line.startsWith('@')) {
    const [id, name, number, icon] = line.slice(1).split('|');
    category = { id, name, number, icon };
    categories.push(category);
    group = '';
  } else if (line.startsWith('%')) {
    group = line.slice(1);
  } else {
    parseTopic(line);
  }
}

const parentGroups = {
  knapsack: ['knapsack-01', 'knapsack-complete', 'knapsack-multiple', 'knapsack-mixed', 'knapsack-group'],
  'shortest-path': ['dijkstra', 'spfa', 'floyd'],
  mst: ['kruskal', 'prim'],
  bipartite: ['bipartite-match', 'bipartite-weight'],
};
for (const [parent, children] of Object.entries(parentGroups)) {
  if (!seen.has(parent)) throw new Error('Missing parent: ' + parent);
  for (const child of children) {
    const topic = topics.find(item => item.id === child);
    if (!topic) throw new Error('Missing child: ' + child);
    topic.parent = parent;
  }
}

const noteSections = ['参考资料', '我的笔记', '我的代码', '经典练习', '易错点与复盘'];

function markdown(topic) {
  const links = items => items.map(item => '- [' + item.title.replace(/[\[\]]/g, '\\$&') + '](' + item.url + ')').join('\n');
  const contents = { '参考资料': links(topic.references), '经典练习': links(topic.problems) };
  const sections = noteSections.map(title => '## ' + title + (contents[title] ? '\n\n' + contents[title] : ''));
  return ['# ' + topic.name, ...sections, ''].join('\n\n');
}

mkdirSync('docs', { recursive: true });
for (const topic of topics) {
  topic.template = markdown(topic);
  const target = join('notes', topic.file);
  mkdirSync(join('notes', topic.file.split('/')[0]), { recursive: true });
  if (!existsSync(target) || process.argv.includes('--refresh-templates')) writeFileSync(target, topic.template);
}
const tree = JSON.parse(readFileSync('tree-layout.json', 'utf8'));
const anchors = new Set();
if (Object.keys(tree).length !== topics.length) throw new Error('学习树的位置数量与知识点数量不符');
for (const { id } of topics) {
  const point = tree[id];
  if (!Array.isArray(point) || point.length !== 3 || !point.every(Number.isInteger) ||
      point[0] <= 0 || point[0] >= 768 || point[1] <= 0 || point[1] >= 1024 || Math.abs(point[2]) > 90) {
    throw new Error('学习树位置无效：' + id);
  }
  const anchor = point.slice(0, 2).join(',');
  if (anchors.has(anchor)) throw new Error('学习树位置重复：' + id);
  anchors.add(anchor);
}
writeFileSync('docs/data.js', 'window.ATLAS = ' + JSON.stringify({ categories, topics, noteSections, tree }, null, 2) + ';\n');

const manifest = JSON.parse(readFileSync('docs/manifest.webmanifest', 'utf8'));
const shellFiles = [
  'index.html', 'styles.css', 'app.js', 'data.js', 'tree.js', 'learning-tree.png', 'marked.js', 'pwa.js', 'icon.svg', 'manifest.webmanifest',
  ...manifest.icons.map(icon => icon.src),
];
const worker = readFileSync('pwa-worker.js', 'utf8');
const hash = createHash('sha256').update(worker.replace(/\r\n/g, '\n'));
const shellIntegrity = Object.fromEntries(shellFiles.map(file => {
  const content = readFileSync(join('docs', file));
  const bytes = file.endsWith('.png') ? content : content.toString('utf8').replace(/\r\n/g, '\n');
  return [file, 'sha256-' + createHash('sha256').update(bytes).digest('base64')];
}));
hash.update(JSON.stringify(shellIntegrity));
const cacheVersion = hash.digest('hex').slice(0, 16);
writeFileSync('docs/sw.js', worker.replace(/\r\n/g, '\n')
  .replace('__ATLAS_CACHE_VERSION__', cacheVersion)
  .replace('__ATLAS_SHELL_INTEGRITY__', JSON.stringify(shellIntegrity)));
console.log(JSON.stringify({ categories: categories.map(c => [c.name, topics.filter(t => t.category === c.id).length]), topics: topics.length, marked: topics.filter(t => t.marked).length, references: topics.reduce((sum, t) => sum + t.references.length, 0), problems: topics.reduce((sum, t) => sum + t.problems.length, 0) }));
