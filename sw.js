// 最初に開いたときに全部を端末へ保管し、次からは通信なしで開く
const NAME = 'gashitsu-v1';
const FILES = ['./', './manifest.json', './icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gashitsu-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => e.request.mode === 'navigate' ? c.match('./') : c.match(e.request)).then(r => r || fetch(e.request)));
});
