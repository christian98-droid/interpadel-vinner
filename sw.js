// Gjør siden installerbar på hjemskjermen. Henter alltid nyeste versjon når nettet virker (nett først),
// og bruker lagret kopi bare uten nett. Rører ikke opplastingen (annen adresse).
const LAGER = 'vinnerside-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(svar => {
    if (svar.ok) { const kopi = svar.clone(); caches.open(LAGER).then(l => l.put(e.request, kopi)); }
    return svar;
  }).catch(() => caches.match(e.request)));
});
