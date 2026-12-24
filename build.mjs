import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const CATEGORY_EN = {
  code: 'Programming Basics',
  basic: 'Core Algorithms',
  sorting: 'Sorting',
  search: 'Search',
  dp: 'Dynamic Programming',
  ds: 'Data Structures',
  graph: 'Graph Theory',
  strings: 'Strings',
  geometry: 'Computational Geometry',
  combi: 'Combinatorics',
  math: 'Mathematics',
  games: 'Game Theory',
};

const GROUP_EN = {
  '': '',
  '基础': 'Fundamentals',
  '提高': 'Intermediate',
  '进阶': 'Advanced',
  '背包问题': 'Knapsack',
};

const TOPIC_EN = {
  units: 'Unit Conversion',
  dates: 'Date & Calendar Problems',
  syntax: 'Programming Syntax',
  enumerate: 'Brute-Force Enumeration',
  simulate: 'Simulation',
  prefix: 'Prefix Sums',
  difference: 'Difference Arrays',
  'binary-search': 'Binary Search',
  'radix-convert': 'Base Conversion',
  greedy: 'Greedy Algorithms',
  bitwise: 'Bit Manipulation',
  'two-pointer': 'Two Pointers & Sliding Window',
  'bubble-sort': 'Bubble Sort',
  'selection-sort': 'Selection Sort',
  'merge-sort': 'Merge Sort',
  'quick-sort': 'Quicksort',
  'bucket-sort': 'Bucket Sort',
  dfs: 'Depth-First Search (DFS)',
  bfs: 'Breadth-First Search (BFS)',
  pruning: 'Search Pruning',
  knapsack: 'Knapsack Problem',
  'knapsack-01': '0-1 Knapsack',
  'knapsack-complete': 'Unbounded Knapsack',
  'knapsack-multiple': 'Bounded Knapsack',
  'knapsack-mixed': 'Mixed Knapsack',
  'knapsack-group': 'Grouped Knapsack',
  recurrence: 'Recurrence & Linear DP',
  memo: 'Memoized DFS',
  lcs: 'Longest Common Subsequence (LCS)',
  lis: 'Longest Increasing Subsequence (LIS)',
  'tree-dp': 'Tree DP',
  reroot: 'Rerooting Tree DP',
  'tree-knapsack': 'Tree Knapsack DP',
  'interval-dp': 'Interval DP',
  'state-dp': 'Bitmask / State-Compression DP',
  'digit-dp': 'Digit DP',
  'linked-list': 'Linked List',
  stack: 'Stack',
  queue: 'Queue',
  tree: 'Trees & Traversals',
  heap: 'Binary Heap & Priority Queue',
  'hash-table': 'Hash Table',
  mo: "Mo's Algorithm",
  blocks: 'Square-Root Decomposition',
  'monotonic-stack': 'Monotonic Stack',
  'monotonic-queue': 'Monotonic Queue',
  'segment-tree': 'Segment Tree',
  fenwick: 'Fenwick Tree (BIT)',
  'sparse-table': 'Sparse Table (RMQ)',
  dsu: 'Disjoint Set Union (DSU)',
  'weighted-dsu': 'Weighted DSU',
  'relational-dsu': 'Relational DSU',
  'persistent-dsu': 'Persistent DSU',
  hld: 'Heavy-Light Decomposition (HLD)',
  'fenwick-2d': '2D Fenwick Tree',
  'segment-tree-2d': '2D Segment Tree',
  'segment-divide': 'Segment Tree Divide & Conquer',
  'dsu-on-tree': 'DSU on Tree (Sack)',
  lct: 'Link-Cut Tree (LCT)',
  'balanced-tree': 'Balanced BST',
  'virtual-tree': 'Virtual Tree',
  'tree-of-trees': 'Nested Trees (Tree of Trees)',
  'shortest-path': 'Shortest Paths',
  dijkstra: "Dijkstra's Algorithm",
  spfa: 'Bellman-Ford / SPFA',
  floyd: 'Floyd-Warshall',
  mst: 'Minimum Spanning Tree (MST)',
  kruskal: "Kruskal's Algorithm",
  prim: "Prim's Algorithm",
  components: 'Connected Components',
  topological: 'Topological Sort',
  'dfs-order': 'DFS Order (Euler Tour)',
  lca: 'Lowest Common Ancestor (LCA)',
  bipartite: 'Bipartite Graphs',
  'bipartite-match': 'Maximum Bipartite Matching',
  'bipartite-weight': 'Maximum Weight Matching (KM)',
  'euler-tour': 'Eulerian Path & Circuit',
  condensation: 'Graph Condensation (DAG)',
  scc: 'Strongly Connected Components (SCC)',
  tarjan: "Tarjan's Algorithm",
  'cut-vertex': 'Articulation Points & Bridges',
  'difference-constraints': 'Difference Constraints',
  'max-flow': 'Maximum Flow',
  'mincost-flow': 'Min-Cost Max-Flow',
  'general-match': 'General Graph Matching (Blossom)',
  'string-hash': 'String Hashing',
  kmp: 'KMP Pattern Matching',
  manacher: "Manacher's Algorithm",
  'minimal-rotation': 'Minimal String Rotation',
  trie: 'Trie (Prefix Tree)',
  'aho-corasick': 'Aho-Corasick Automaton',
  'suffix-array': 'Suffix Array (SA)',
  'suffix-automaton': 'Suffix Automaton (SAM)',
  'palindrome-tree': 'Palindromic Tree (Eertree)',
  'geometry-basics': '2D Geometry Primitives',
  'sweep-line': 'Sweep Line',
  'cross-product': 'Cross Product & Orientation',
  'convex-hull': 'Convex Hull',
  combinations: 'Combinatorics Basics',
  'inclusion-exclusion': 'Inclusion-Exclusion Principle',
  binomial: 'Binomial Theorem',
  lucas: "Lucas' Theorem",
  derangement: 'Derangements',
  cantor: 'Cantor Expansion',
  'inverse-cantor': 'Inverse Cantor Expansion',
  gcd: 'Greatest Common Divisor (GCD)',
  lcm: 'Least Common Multiple (LCM)',
  primes: 'Prime Numbers',
  factorization: 'Prime Factorization',
  'unique-factorization': 'Fundamental Theorem of Arithmetic',
  'fast-power': 'Binary Exponentiation',
  fermat: "Fermat's Little Theorem",
  inverse: 'Modular Multiplicative Inverse',
  eratosthenes: 'Sieve of Eratosthenes',
  'linear-sieve': 'Linear (Euler) Sieve',
  counting: 'Counting Principles',
  'euler-theorem': "Euler's Theorem",
  totient: "Euler's Totient Function",
  'exponent-reduction': 'Euler Exponent Reduction',
  gaussian: 'Gaussian Elimination',
  'matrix-power': 'Matrix Exponentiation',
  crt: 'Chinese Remainder Theorem (CRT)',
  'floor-blocks': 'Floor Sum / Harmonic Blocks',
  'generating-function': 'Generating Functions',
  mobius: 'Möbius Inversion',
  fft: 'Fast Fourier Transform (FFT)',
  ntt: 'Number Theoretic Transform (NTT)',
  fwt: 'Fast Walsh-Hadamard Transform (FWT)',
  polya: 'Burnside & Pólya Enumeration',
  game: 'Combinatorial Games',
  nim: 'Nim Game',
  'bash-game': 'Bash Game',
  wythoff: "Wythoff's Game",
  'fibonacci-nim': 'Fibonacci Nim',
  sg: 'Sprague-Grundy (SG) Theorem',
};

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
  const result = /^P\d+$/.test(key) ? ['Luogu', 'https://www.luogu.com.cn/problem/' + key, key] : destinations[provider];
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
  const nameEn = TOPIC_EN[id] || id;
  const groupEn = GROUP_EN[group] ?? group;
  const file = category.number + '-' + category.id + '/' + id + '.md';
  topics.push({
    id, category: category.id, group, groupEn, name, nameEn, keywords, file,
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
    category = { id, name, nameEn: CATEGORY_EN[id] || name, number, icon };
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
if (Object.keys(tree).length !== topics.length) throw new Error('Tree layout count mismatch');
for (const { id } of topics) {
  const point = tree[id];
  if (!Array.isArray(point) || point.length !== 3 || !point.every(Number.isInteger) ||
      point[0] <= 0 || point[0] >= 768 || point[1] <= 0 || point[1] >= 1024 || Math.abs(point[2]) > 90) {
    throw new Error('Invalid tree point: ' + id);
  }
  const anchor = point.slice(0, 2).join(',');
  if (anchors.has(anchor)) throw new Error('Duplicate tree point: ' + id);
  anchors.add(anchor);
}
writeFileSync('docs/data.js', 'window.ATLAS = ' + JSON.stringify({ categories, topics, noteSections, tree }, null, 2) + ';\n');

const shellFiles = [
  'index.html', 'styles.css', 'app.js', 'data.js', 'tree.js', 'learning-tree.png', 'marked.js', 'pwa.js', 'icon.svg',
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
console.log(JSON.stringify({ categories: categories.map(c => [c.nameEn, topics.filter(t => t.category === c.id).length]), topics: topics.length, marked: topics.filter(t => t.marked).length, references: topics.reduce((sum, t) => sum + t.references.length, 0), problems: topics.reduce((sum, t) => sum + t.problems.length, 0) }));
