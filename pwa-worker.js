'use strict';

const scope = new URL(self.registration.scope);
const cachePrefix = 'algorithm-atlas:' + scope.href + ':';
const cacheName = cachePrefix + '__ATLAS_CACHE_VERSION__';
const shell = new Map(Object.entries(__ATLAS_SHELL_INTEGRITY__)
  .map(([file, integrity]) => [new URL(file, scope).href, integrity]));
const indexUrl = new URL('index.html', scope).href;
const shellRequest = url => new Request(url, { cache: 'reload', integrity: shell.get(url) });

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      await cache.addAll(Array.from(shell.keys(), shellRequest));
      await self.skipWaiting();
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const versions = await caches.keys();
    await Promise.all(versions.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'activate-atlas-update') event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  const isHome = request.mode === 'navigate' && (url.href === scope.href || url.href === indexUrl);
  const cacheKey = isHome ? indexUrl : url.href;
  if (!shell.has(cacheKey)) return;

  event.respondWith((async () => {
    const cached = await caches.match(cacheKey, { cacheName });
    if (cached) return cached;
    try {
      const response = await fetch(shellRequest(cacheKey));
      if (!response.ok) return response;
      await caches.open(cacheName).then(cache => cache.put(cacheKey, response.clone())).catch(() => {});
      return response;
    } catch {
      return fetch(request);
    }
  })());
});
