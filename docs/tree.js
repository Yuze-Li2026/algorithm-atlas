'use strict';

const treeWidth = 768;
const treeHeight = 1024;
const leafColors = {
  code: '168 151 255', basic: '140 166 255', sorting: '151 167 255', search: '156 178 255',
  dp: '142 171 255', ds: '185 123 255', graph: '149 229 242', strings: '178 130 252',
  geometry: '148 207 246', combi: '160 146 255', math: '183 126 252', games: '145 211 247',
};
let treeFocusControl;

function treeTransform(branch) {
  if (!branch) return '';
  const positions = topicsByCategory.get(branch).map(({ id }) => window.ATLAS.tree[id]);
  const xs = positions.map(point => point[0]);
  const ys = positions.map(point => point[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const zoom = Math.min(2.95, treeWidth / (maxX - minX + 145), treeHeight / (maxY - minY + 205));
  const shift = (begin, end, size) => Math.max(size * (1 - zoom), Math.min(0, (size - (begin + end) * zoom) / 2));
  return ' style="transform:translate(' + (100 * shift(minX, maxX, treeWidth) / treeWidth) + '%,' +
    (100 * shift(minY, maxY, treeHeight) / treeHeight) + '%) scale(' + zoom + ')"';
}

function treeLeaf(topic, branch, selected) {
  const [x, y, tilt] = window.ATLAS.tree[topic.id];
  const status = currentStatus(topic);
  const label = topicLabel(topic) + ' · ' + stateLabel(status);
  const visible = !branch || branch === topic.category;
  return '<a class="tree-leaf' + (status === 'done' ? ' tree-leaf-done' : '') + (selected === topic.id ? ' tree-leaf-current' : '') +
    (visible ? '' : ' tree-leaf-away') + '" href="' + routeFor('tree', topic.id) + '" data-tree-leaf="' + topic.id +
    '" tabindex="-1"' + (visible ? ' aria-label="' + encode(label) + '"' : ' aria-hidden="true"') +
    ' style="--leaf-x:' + (100 * x / treeWidth) + '%;--leaf-y:' + (100 * y / treeHeight) +
    '%;--leaf-tilt:' + tilt + 'deg;--leaf-color:' + leafColors[topic.category] + '"></a>';
}

function treeDetail({ topic }) {
  if (!topic) return '';
  const status = currentStatus(topic);
  return '<section class="tree-detail" id="tree-detail" tabindex="-1" aria-labelledby="tree-detail-title"><div>' +
    '<p>' + encode(catLabel(categoryById.get(topic.category))) + ' · ' + stateLabel(status) + '</p>' +
    '<h2 id="tree-detail-title">' + encode(topicLabel(topic)) + '</h2></div>' +
    '<a href="' + routeFor('topic', topic.id) + '" class="button plain">' + ui('openNote') + ' ' + icon('chevron') + '</a></section>';
}

function buildTree(route) {
  const { branch, topic } = route;
  const done = topics.filter(item => currentStatus(item) === 'done').length;
  const branches = { '': ui('wholeTree'), ...Object.fromEntries(categories.map(category => [category.id, encode(catLabel(category))])) };
  const topicOptions = branch ? { '': ui('pickTopic'), ...Object.fromEntries(
    topicsByCategory.get(branch).map(item => [item.id, encode(topicLabel(item))])) } : null;
  return '<div class="page-heading tree-heading"><h1>' + ui('treeTitle') + '</h1>' + viewTabs('tree') + '</div>' +
    '<div class="tree-panel"><div class="tree-settings"><div class="tree-progress"><span>' + ui('mastered') + '</span>' +
    '<div class="tree-total"><strong>' + done + '</strong><span> / ' + topics.length + '</span></div>' +
    '<div class="tree-progress-track" role="progressbar" aria-label="' + ui('mastered') + '" aria-valuemin="0" aria-valuemax="' + topics.length +
    '" aria-valuenow="' + done + '"><div style="width:' + (100 * done / topics.length) + '%"></div></div></div>' +
    '<p class="tree-instructions">' + (branch ? ui('treeHintBranch') : ui('treeHintAll')) + '</p>' +
    '<div class="tree-selects"><label>' + ui('branchLabel') + stateSelect('tree-category', branch, branches, ui('branchLabel')) + '</label>' +
    (topicOptions ? '<label>' + ui('topicLabel') + stateSelect('tree-topic', topic?.id || '', topicOptions, ui('topicLabel')) + '</label>' : '') + '</div></div>' +
    '<div class="tree-stage' + (branch ? ' tree-stage-focused' : '') + '" id="tree-stage" aria-label="' + ui('treeTitle') + '"><div class="tree-scene"' + treeTransform(branch) + '>' +
    topics.map(item => treeLeaf(item, branch, topic?.id)).join('') + '</div>' +
    '<div class="tree-tooltip" id="tree-tooltip" aria-hidden="true" hidden><strong></strong><span></span></div></div>' +
    treeDetail(route) + '</div>';
}

function followTreeRoute(id, control) {
  const hash = routeFor('tree', id);
  if (hash === window.location.hash) {
    byId(control)?.focus();
    return;
  }
  treeFocusControl = control;
  window.location.hash = hash;
}

function showTreeTooltip(stage, tooltip, leaf) {
  const topic = topicById.get(leaf.dataset.treeLeaf);
  const rect = stage.getBoundingClientRect();
  const marker = leaf.getBoundingClientRect();
  tooltip.firstElementChild.textContent = topicLabel(topic);
  tooltip.lastElementChild.textContent = catLabel(categoryById.get(topic.category)) + ' · ' + stateLabel(currentStatus(topic));
  tooltip.hidden = false;
  const x = marker.left - rect.left + marker.width / 2;
  const y = marker.top - rect.top + marker.height / 2;
  tooltip.style.left = Math.max(6, Math.min(rect.width - tooltip.offsetWidth - 6, x + 14)) + 'px';
  tooltip.style.top = Math.max(6, y - tooltip.offsetHeight - 8) + 'px';
}

function nearestTreeLeaf(stage, leaves, event) {
  const frame = stage.getBoundingClientRect();
  const scene = stage.firstElementChild.getBoundingClientRect();
  let nearest;
  let limit = event.pointerType === 'touch' ? 22 : 11;
  for (const leaf of leaves) {
    const point = window.ATLAS.tree[leaf.dataset.treeLeaf];
    const x = scene.left + scene.width * point[0] / treeWidth;
    const y = scene.top + scene.height * point[1] / treeHeight;
    if (x < frame.left || x > frame.right || y < frame.top || y > frame.bottom) continue;
    const distance = Math.hypot(x - event.clientX, y - event.clientY);
    if (distance < limit) {
      limit = distance;
      nearest = leaf;
    }
  }
  return nearest;
}

function wireTree(route) {
  const stage = byId('tree-stage');
  const tooltip = byId('tree-tooltip');
  const leaves = stage.querySelectorAll('.tree-leaf:not(.tree-leaf-away)');
  let hovered;
  const setHovered = leaf => {
    if (leaf === hovered) return;
    hovered?.classList.remove('tree-leaf-hover');
    hovered = leaf;
    if (hovered) {
      hovered.classList.add('tree-leaf-hover');
      showTreeTooltip(stage, tooltip, hovered);
    } else {
      tooltip.hidden = true;
    }
  };
  byId('tree-category').addEventListener('change', event => followTreeRoute(event.target.value, 'tree-category'));
  byId('tree-topic')?.addEventListener('change', event => followTreeRoute(event.target.value || route.branch, 'tree-topic'));
  stage.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') setHovered(nearestTreeLeaf(stage, leaves, event));
  });
  stage.addEventListener('pointerleave', () => setHovered());
  stage.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const direct = event.target.closest('[data-tree-leaf]');
    const leaf = event.detail ? nearestTreeLeaf(stage, leaves, event) : direct;
    if (!leaf) {
      if (direct) event.preventDefault();
      return;
    }
    event.preventDefault();
    const id = leaf.dataset.treeLeaf;
    if ((!event.pointerType || event.pointerType === 'mouse') && event.detail &&
        matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.location.hash = routeFor('topic', id);
    } else if (!route.branch) {
      followTreeRoute(topicById.get(id).category, 'tree-category');
    } else {
      followTreeRoute(id, 'tree-detail');
    }
  });
}
