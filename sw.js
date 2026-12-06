/* Analogt foto – sparar miniatyrer i telefonens minne så att appen startar snabbt nästa gång. */
const C = 'ab-thumbs-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin || !u.pathname.endsWith('/t')) return;
  const key = new URL('thumb/' + u.searchParams.get('k'), self.registration.scope).href;
  const src = u.searchParams.get('u');
  e.respondWith((async () => {
    const c = await caches.open(C);
    const hit = await c.match(key);
    if (hit) return hit;
    if (!src) return new Response('', { status: 404 });
    const r = await fetch(src, { mode: 'no-cors', credentials: 'omit' });
    try { await c.put(key, r.clone()); } catch (err) {}
    return r;
  })());
});
