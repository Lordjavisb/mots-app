const PREFIX = 'mots-';
const CACHE = PREFIX + 'v60';
const ART = ["art/agence.svg", "art/amman-rue.svg", "art/antiquaire.svg", "art/archives.svg", "art/association.svg", "art/bureau.svg", "art/cafe.svg", "art/commissariat.svg", "art/conference.svg", "art/consignes.svg", "art/couloir.svg", "art/entree-artistes.svg", "art/epices.svg", "art/fleuriste.svg", "art/fourviere.svg", "art/hall.svg", "art/horlogerie.svg", "art/hotel.svg", "art/kiosque.svg", "art/loge.svg", "art/luthier.svg", "art/makhbaz-hadith.svg", "art/makhbaz-maktab.svg", "art/makhbaz.svg", "art/maquette.svg", "art/notaire.svg", "art/nuit.svg", "art/parc-lac.svg", "art/pc-securite.svg", "art/qahwa.svg", "art/redaction.svg", "art/regie.svg", "art/roseraie.svg", "art/rue-boulangerie.svg", "art/sabah.svg", "art/salon.svg", "art/siege.svg", "art/telephone.svg", "art/tente.svg", "art/theatre.svg", "art/traboule.svg", "art/typo.svg"];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'marca.svg', 'favicon-48.png', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'icono-mono-512.png', 'fondo-fr.webp', 'fondo-ar.webp', 'lecciones/index.json', 'casos/index.json', 'teoria/fr.json', 'teoria/ar.json', 'juegos.js', 'avatar.js', 'juegos/fr.json', 'juegos/ar.json'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  // Las unidades se leen del índice: añadir una lección no obliga a tocar este archivo.
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    await Promise.allSettled(ART.map(u => c.add(u))); /* las que fallen se guardarán al verlas */
    try {
      const idx = await (await c.match('lecciones/index.json')).json();
      const courses = idx.courses || [idx];
      const units = courses.flatMap(k => k.levels.flatMap(l => l.units));
      await c.addAll(units.map(u => 'lecciones/' + u));
    } catch (err) { /* sin índice legible: las unidades se guardarán al abrirlas */ }
    for (const dir of ['casos/', 'casos-ar/']) {
      try {
        if (dir !== 'casos/') await c.add(dir + 'index.json');
        const ci = await (await c.match(dir + 'index.json')).json();
        const ids = ci.districts.flatMap(d => d.cases.filter(k => k.status === 'ready').map(k => dir + k.id + '.json'));
        await c.addAll(ids);
      } catch (err) { /* los casos se guardarán al abrirlos */ }
    }
    await self.skipWaiting();
  })());
});

// Solo se borran las cachés antiguas de Mots: el dominio github.io lo comparten otros proyectos.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const c = await caches.open(CACHE);
    await c.put(req, res.clone());
  }
  return res;
}
// Red primero (HTML y lecciones): siempre la última versión si hay conexión; caché sin ella.
async function networkFirst(req) {
  try {
    const res = await fetch(req, { cache: 'no-cache' });
    if (res.ok) return put(req, res);
    const hit = await caches.match(req);
    return hit || res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') return caches.match('index.html');
    throw err;
  }
}
// Caché primero (iconos, fuentes): no cambian y así funcionan sin conexión.
async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  return put(req, await fetch(req));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(cacheFirst(req)); return; }
  // La API del diccionario va siempre a la red.
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isDoc = req.mode === 'navigate' || /\.(html|json|js)$/.test(url.pathname) || url.pathname.endsWith('/');
  e.respondWith(isDoc ? networkFirst(req) : cacheFirst(req));
});
