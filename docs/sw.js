'use strict';

const scope = new URL(self.registration.scope);
const cachePrefix = 'algorithm-atlas:' + scope.href + ':';
const cacheName = cachePrefix + 'e307ec8f8313eb73';
const shell = new Map(Object.entries({"index.html":"sha256-ev+0cH7zGq+ugkNH68jh4IYlNp3vOvNv43cCPDEzrTs=","styles.css":"sha256-vZTPG8sLN4kwSFuyf55mfSumMSWf1evwZkvGnWLOR3k=","app.js":"sha256-Amy/uGYTN/P6pM64ByDaTjCVr7C3MqhPctNAYU1VjkY=","data.js":"sha256-PHkDFkXjf8MXmfe5WYkabHTqQRxdGuhi/IkXbJuyaeo=","tree.js":"sha256-2wDfgBM2yy+P27lujObjotNyl/r+ERndIScwPulXgyM=","learning-tree.png":"sha256-B5HUd+M+ZI8vKjBNsb0AdtV8gVnPeJECPwIV9UlozA0=","marked.js":"sha256-DberyCa1rHb27RGVGuNAdLpQQ4zm6o1SiJIDd55cu60=","pwa.js":"sha256-JzzqztVBtlHha2c2SFL9YxaOdY9KfPGWUYRMsfIoE8k=","icon.svg":"sha256-+YcUzg+SaG9pJM1aWuUskwurWFwHF6HEEJHHDZOlEyA=","manifest.webmanifest":"sha256-ZKfNkc6t23U7VVGdKvj7dijVNItXD5tE0L5C6U0hDiE=","icon-192.png":"sha256-GmfWQ7ve3MOkT0/cwP8kIvQ2TYZSnwLhweQ6BBAL0hQ=","icon-512.png":"sha256-h5419nP7KJoFEY1Bx2ne1YWOITy100QA+jU4l02/aQY=","icon-maskable-512.png":"sha256-vIFeIVPyAykwgfMjP6zJcFVpQlS5MPV3cMPYmRK59BY="})
  .map(([file, integrity]) => [new URL(file, scope).href, integrity]));
const indexUrl = new URL('index.html', scope).href;
const shellRequest = url => new Request(url, { cache: 'reload', integrity: shell.get(url) });

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      await cache.addAll(Array.from(shell.keys(), shellRequest));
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
