'use strict';

const scope = new URL(self.registration.scope);
const cachePrefix = 'algorithm-atlas:' + scope.href + ':';
const cacheName = cachePrefix + '4bbd3beaa3bcbfb1';
const shell = new Map(Object.entries({"index.html":"sha256-XLcfBjzCo2lcCvLsVziEOqlDrRNOn3XVRUS+Hch1wBc=","styles.css":"sha256-bDpDgFxFiNb7xc/XHAW23xYnjJqZ1k6PGSubBynnG+M=","app.js":"sha256-yySv5YPq9qp8Jmh4ntXSJHHNgcp+pgffnGNnvLmlGzU=","data.js":"sha256-G2s2/flFT7SeIBAF+uiQepWdGi9622Gw+P0FFKJ+3oE=","tree.js":"sha256-r65olSk6rbuuPweV0KUP8UKctsnCYibedK15kJlzeQM=","learning-tree.png":"sha256-B5HUd+M+ZI8vKjBNsb0AdtV8gVnPeJECPwIV9UlozA0=","marked.js":"sha256-DberyCa1rHb27RGVGuNAdLpQQ4zm6o1SiJIDd55cu60=","pwa.js":"sha256-mxCKvo9TDzMV3JWqn9Ffxr6kos4W0pso5JE/kSiO5ZE=","icon.svg":"sha256-+YcUzg+SaG9pJM1aWuUskwurWFwHF6HEEJHHDZOlEyA="})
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
