// Offline copy of the playbook. Online, the newest files are always used, so nothing here needs changing after an edit.
const CACHE = 'melody-playbook';
const FILES = ['./', 'index.html', 'style.css', 'content.js', 'swing.js', 'app.js', 'melody.html', 'melody.webmanifest', 'melody-192.png', 'melody-512.png', 'melody-touch-icon.png', 'baloo2.woff2', 'nunitosans.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request, {cache: 'no-cache'});
      if (res.ok) await cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(e.request, {ignoreSearch: true})) || Response.error();
    }
  })());
});
