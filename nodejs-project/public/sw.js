/* KHQR Pay – service worker តូច: ធ្វើឲ្យអាចដំឡើងជា App បាន · មិនទុក /api ក្នុង cache */
const V = 'aba-mobile-v110';
const SHELL = ['/', '/icon-192.png', '/icon-512.png', '/logo.png', '/qbtn-icon.png', '/manifest.webmanifest', '/khqr-logo.png', '/qr-logo.svg', '/bakong.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.startsWith('/admin')) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put('/', cp)); return res; })
      .catch(() => caches.match('/').then(m => m || new Response('Offline', { status: 503 }))));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r)));
});
