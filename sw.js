// Mise en mémoire de l'application pour qu'elle s'ouvre sans réseau.
// Pour forcer une mise à jour chez tous les appareils, changer V.
// Seuls les caches « mypl- » sont gérés ici : d'autres sites du même compte partagent le même espace de stockage.
const V = 'mypl-v14', IMG = 'mypl-img-v1';
// Photos de remplacement (sans pochette) : mises en mémoire si possible, sans bloquer l'installation.
const PHOTOS = ["img/route1.jpg", "img/route2.jpg", "img/route3.jpg", "img/mer1.jpg", "img/mer2.jpg", "img/mer3.jpg", "img/nuit1.jpg", "img/nuit2.jpg", "img/pluie1.jpg", "img/pluie3.jpg", "img/soiree1.jpg", "img/soiree2.jpg", "img/soiree3.jpg", "img/ete1.jpg", "img/ete2.jpg", "img/ete3.jpg", "img/noel1.jpg", "img/noel2.jpg", "img/noel3.jpg", "img/cafe1.jpg", "img/cafe2.jpg", "img/cafe3.jpg", "img/calme1.jpg", "img/calme2.jpg", "img/calme3.jpg", "img/sport1.jpg", "img/sport3.jpg", "img/guitare1.jpg", "img/guitare2.jpg", "img/piano1.jpg", "img/piano2.jpg", "img/piano3.jpg", "img/jazz1.jpg", "img/jazz2.jpg", "img/jazz3.jpg", "img/rock1.jpg", "img/rock2.jpg", "img/rock3.jpg", "img/flamenco1.jpg", "img/flamenco2.jpg", "img/flamenco3.jpg", "img/classique1.jpg", "img/classique2.jpg", "img/classique3.jpg", "img/neutre1.jpg", "img/neutre2.jpg", "img/neutre3.jpg", "img/neutre4.jpg"];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'confidentialite.html'];

self.addEventListener('install', e => {
  // 'reload' : on ignore la copie gardée par le navigateur (GitHub Pages la garde jusqu'à 10 minutes).
  e.waitUntil(caches.open(V)
    .then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); }))))
    .then(() => caches.open(V)).then(c => Promise.all(PHOTOS.map(u => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.indexOf('mypl-') === 0 && n !== V && n !== IMG).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    // Page et fichiers de l'application : copie immédiate, mise à jour en arrière-plan.
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => {
      const net = fetch(r, { cache: 'no-cache' }).then(res => {
        if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
        return res;
      });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    }));
  } else if (/(^|\.)(scdn\.co|spotifycdn\.com|dzcdn\.net|ytimg\.com)$/.test(u.hostname)) {
    // Pochettes : gardées après le premier affichage pour rester visibles hors ligne.
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(hit => hit || fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
      return res;
    }))));
  }
});
