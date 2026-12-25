'use strict';
/* Conserva la sola app. Il diario e il libro stanno in IndexedDB e non passano da qui. */
const C = 'svezzamento-3922512b5f', FILE = ["./", "app.js", "archivio.js", "font/atkinson.woff2", "font/averia.woff2", "icone/icona-180.png", "icone/icona-192.png", "icone/icona-512.png", "index.html", "installa.js", "lib/qr.js", "manifest.webmanifest", "manovre.js"], BASE = new URL('./', location).href;
addEventListener('install', e => e.waitUntil((async () => { await (await caches.open(C)).addAll(FILE.map(f => new Request(new URL(f, BASE), { cache: 'no-cache' }))); await skipWaiting(); })()));
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('svezzamento-') && k !== C) await caches.delete(k); await clients.claim(); })()));
addEventListener('fetch', e => {
  const r = e.request, u = r.url.split(/[?#]/)[0]; if (r.method !== 'GET' || !u.startsWith(BASE)) return;
  e.respondWith((async () => { const c = await caches.open(C); return await c.match(r.mode === 'navigate' ? BASE : u) || fetch(r); })());
});
