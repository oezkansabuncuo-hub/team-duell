/* Team-Duell: hält die App bereit, wenn im Club kein Empfang ist.
   Immer zuerst das Netz, damit Neues sofort ankommt. Antwortet es nach vier Sekunden nicht, kommt die letzte Fassung aus dem Vorrat.
   Diese Datei liegt neben index.html. Fehlt sie, läuft alles andere trotzdem. */
const VORRAT = 'team-duell';
const vorrat = () => caches.open(VORRAT).then(c => c.match('./'));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VORRAT).then(c => c.add('./'))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const netz = fetch(e.request);
  // Jede frische Fassung in den Vorrat legen
  e.waitUntil(netz.then(r => {
    if (!r.ok || r.redirected) return;
    const kopie = r.clone();
    return caches.open(VORRAT).then(c => c.put('./', kopie));
  }).catch(() => {}));
  const gut = netz.then(r => (r.ok ? r : vorrat().then(v => v || r)));
  const geduld = new Promise(ja => setTimeout(ja, 4000)).then(vorrat).then(v => v || gut);
  e.respondWith(Promise.race([gut, geduld]).catch(() => vorrat().then(v => v || Response.error())));
});
