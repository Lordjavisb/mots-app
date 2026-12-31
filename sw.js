const PREFIX = 'mots-';
const CACHE = PREFIX + 'v253';
// Las ilustraciones pesan: tienen caché propia y no se vuelven a descargar con cada versión.
// Para sustituir una imagen, dale nombre nuevo (x.2.webp): solo se descarga esa y la vieja se borra al activar.
const ART_CACHE = PREFIX + 'art-1';
const ART = ["art/lugar-bath.webp", "art/lugar-canterbury.webp", "art/lugar-manchester.webp", "art/lugar-snowdonia.webp", "art/lugar-newcastle.webp", "art/lugar-isle-of-skye.webp", "art/lugar-belfast.webp", "art/lugar-stratford.webp", "art/lugar-westminster.webp", "art/lugar-dublin.webp", "art/ld-attic-v.webp", "art/ld-carehome-room-v.webp", "art/ld-magpie-bar.webp", "art/ld-visiting-room.webp", "art/ld-halloran-house.webp", "art/ld-courtroom.webp", "art/ld-carehome.webp", "art/ld-churchyard.webp", "art/ld-police-office.webp", "art/ld-magpie-pub.webp", "art/ld-carehome-garden.webp", "art/ld-magpie-cellar-v.webp", "art/ld-auction.webp", "art/ld-mansion.webp", "art/ld-auction-office.webp", "art/ld-study-v.webp", "art/ld-stable.webp", "art/ld-weighing-room.webp", "art/ld-betting-shop.webp", "art/ld-gallops.webp", "art/ld-stable-v.webp", "art/ld-hall.webp", "art/ld-college-kitchen.webp", "art/ld-college-court.webp", "art/ld-bursary.webp", "art/ld-hall-v.webp", "art/ld-boathouse.webp", "art/ld-boathouse-in.webp", "art/ld-archive-v.webp", "art/ld-laundrette-v.webp", "art/ld-riverside-flat-v.3.webp", "art/ld-caravan-v.webp", "art/ld-ivy-flat-v.webp", "art/ld-locksmith-v.webp", "art/ld-houseboat-v.webp", "art/ld-gym-v.webp", "art/ld-card-room-v.webp", "art/ld-pawnshop-v.webp", "art/ld-cafe.webp", "art/ld-riverside-flat.3.webp", "art/ld-riverside.2.webp", "art/ld-laundrette.webp", "art/ld-archive-office.webp", "art/ld-archive.webp", "art/ld-station.webp", "art/ld-newsroom.webp", "art/ld-pawnshop.webp", "art/ld-market.2.webp", "art/ld-stairwell.webp", "art/ld-pie-stall.webp", "art/ld-card-room.webp", "art/ld-street.webp", "art/ld-agency.webp", "art/ld-locksmith.2.webp", "art/ld-houseboat.webp", "art/ld-pub.webp", "art/ld-gym.webp", "art/ld-estate-agency.webp", "art/ld-canal.webp", "art/ld-caravan.webp", "art/ld-night.webp", "art/ld-accountant.webp", "art/ld-library.webp", "art/ld-ivy-flat.webp", "art/ld-river-lock.webp", "art/plano-cambridge.2.webp", "art/postal-cambridge.2.webp", "art/cafe-en.2.webp", "art/marche-en.2.webp", "art/lugar-london.webp", "art/lugar-brighton.webp", "art/lugar-oxford.webp", "art/lugar-cornwall.webp", "art/lugar-york.webp", "art/lugar-edinburgh.webp", "art/lugar-lake-district.webp", "art/lugar-liverpool.webp", "art/lugar-cambridge.webp", "art/lugar-scottish-highlands.webp", "art/camino-a.webp", "art/camino-b.webp", "art/camino-c.webp", "art/borde.webp", "art/piedra.webp", "art/losa.webp", "art/fondo-ville.webp", "art/fondo-cote.webp", "art/fondo-montagne.webp", "art/fondo-lavande.webp", "art/fondo-mer.webp", "art/fondo-vignes.webp", "art/fondo-village.webp", "art/fondo-medina.webp", "art/fondo-desierto.webp", "art/fondo-nilo.webp", "art/fondo-llano.webp", "art/deco-arch.webp", "art/deco-barrel.webp", "art/deco-boat.webp", "art/deco-bush.webp", "art/deco-cafe.webp", "art/deco-camel.webp", "art/deco-chalet.webp", "art/deco-dune.webp", "art/deco-house.webp", "art/deco-lamp.webp", "art/deco-lantern.webp", "art/deco-lavender.webp", "art/deco-lighthouse.webp", "art/deco-olive.webp", "art/deco-palm.webp", "art/deco-peak.webp", "art/deco-pine.webp", "art/deco-rocks.webp", "art/deco-stork.webp", "art/deco-sun.webp", "art/deco-timber.webp", "art/deco-tree.webp", "art/deco-vines.webp", "art/deco-waves.webp", "art/lugar-acores.webp", "art/lugar-alejandria.webp", "art/lugar-alentejo.webp", "art/lugar-alepo.webp", "art/lugar-algarve.webp", "art/lugar-alsace.webp", "art/lugar-aman.webp", "art/lugar-asuan.webp", "art/lugar-aveiro.webp", "art/lugar-avignon.webp", "art/lugar-bagdad.webp", "art/lugar-basora.webp", "art/lugar-beirut.webp", "art/lugar-beja.webp", "art/lugar-bordeaux.webp", "art/lugar-bourgogne.webp", "art/lugar-braga.webp", "art/lugar-bretagne.webp", "art/lugar-casablanca.webp", "art/lugar-champagne.webp", "art/lugar-coimbra.webp", "art/lugar-cordoba.webp", "art/lugar-corse.webp", "art/lugar-damasco.webp", "art/lugar-douro.webp", "art/lugar-el-cairo.webp", "art/lugar-estremadura.webp", "art/lugar-fez.webp", "art/lugar-geres.webp", "art/lugar-granada.webp", "art/lugar-grenoble.webp", "art/lugar-jeddah.webp", "art/lugar-jerash.webp", "art/lugar-kairuan.webp", "art/lugar-lagos.webp", "art/lugar-les-alpes.webp", "art/lugar-lille.webp", "art/lugar-lisboa.webp", "art/lugar-lyon.webp", "art/lugar-madeira.webp", "art/lugar-mafra.webp", "art/lugar-marrakech.webp", "art/lugar-marseille.webp", "art/lugar-mascate.webp", "art/lugar-minho.webp", "art/lugar-nantes.webp", "art/lugar-normandie.webp", "art/lugar-paris.webp", "art/lugar-petra.webp", "art/lugar-porto.webp", "art/lugar-provence.webp", "art/lugar-pyrenees.webp", "art/lugar-quebec.webp", "art/lugar-rabat.webp", "art/lugar-serra-da-estrela.webp", "art/lugar-setubal.webp", "art/lugar-sintra.webp", "art/lugar-siwa.webp", "art/lugar-toulouse.webp", "art/lugar-tras-os-montes.webp", "art/lugar-tunez.webp", "art/lugar-versailles.webp", "art/lugar-wadi-musa.webp", "art/lugar-wadi-rum.webp", "art/cafe-fr.webp", "art/cafe-pt.webp", "art/cafe-ar.webp", "art/marche-fr.webp", "art/marche-pt.webp", "art/marche-ar.webp", "art/lx-retrato.webp", "art/lx-oficina-rute.webp", "art/lx-cabina.webp", "art/lx-escritorio-avelar.webp", "art/lx-lar-quarto.webp", "art/lx-fundacao-gabinete.webp", "art/lx-atelier.webp", "art/lx-doca.webp", "art/lx-salao-leilao.webp", "art/lx-fundacao.webp", "art/bayt-hiba.webp", "art/ghurfa.webp", "art/tuhaf.2.webp", "art/matbakh-abdoun.webp", "art/maktaba.webp", "art/funduq.webp", "art/haqaib.webp", "art/funduq-shurfa.webp", "art/qalaa.webp", "art/mathaf.webp", "art/tadhkarat.webp", "art/maqha-hayy.webp", "art/dukkan.webp", "art/bayt-khayyat.webp", "art/daraj.webp", "art/matbakh.webp", "art/sinama-dakhil.webp", "art/sinama.webp", "art/madrasa.webp", "art/wakala.webp", "art/muhami.webp", "art/aghwar.2.webp", "art/yanbu.webp", "art/nakhil-mamarr.webp", "art/nakhil.2.webp", "art/plano-lyon.3.webp", "art/plano-amman.3.webp", "art/plano-lisboa.3.webp", "art/postal-graca.webp", "art/lx-alfama-painel.webp", "art/lx-fado.webp", "art/lx-cacilheiro.webp", "art/lx-armazem.webp", "art/lx-arquivo.webp", "art/lx-eletrico.webp", "art/lx-feira.webp", "art/lx-hotel-quarto.webp", "art/lx-apartamento.webp", "art/lx-palacete.webp", "art/lx-sala-gloria.webp", "art/lx-banco.webp", "art/lx-palacete-escada.webp", "art/lx-notario.webp", "art/lx-gabinete.webp", "art/lx-oriente.webp", "art/lx-cemiterio.webp", "art/lx-redacao.webp", "art/lx-redacao-noite.webp", "art/lx-alfama-largo.webp", "art/lx-cafe.webp", "art/lx-oficina-azulejos.webp", "art/lx-eletrico-rua.webp", "art/lx-pastelaria.webp", "art/lx-fado-corredor.webp", "art/lx-belem-jardim.webp", "art/lx-fado-cozinha.webp", "art/lx-mouraria-beco.webp", "art/lx-noiva-carta.webp", "art/lx-casa-madalena.webp", "art/lx-sala-helena.webp", "art/lx-agencia.webp", "art/lx-pensao.webp", "art/lx-leiloeira.webp", "art/lx-cais.webp", "art/lx-livraria.webp", "art/lx-noite.webp", "art/lx-hotel-bar.webp", "art/zuhur.webp", "art/qahwa-hadith.webp", "art/amana.webp", "art/agence.webp", "art/amman-rue.webp", "art/antiquaire.2.webp", "art/arriere-boutique.webp", "art/arriere-boutique-v.webp", "art/hall-v.webp", "art/cafe-v.webp", "art/rue-boulangerie-v.webp", "art/maquette-v.webp", "art/roseraie-v.webp", "art/loge-v.webp", "art/archives-v.webp", "art/typo-v.webp", "art/consignes-v.webp", "art/amman-rue-v.webp", "art/zuhur-v.webp", "art/mathaf-v.webp", "art/aghwar-v.webp", "art/wakala-v.webp", "art/sinama-dakhil-v.webp", "art/makhbaz-maktab-v.webp", "art/bayt-hiba-v.webp", "art/bayt-khayyat-v.webp", "art/haqaib-v.webp", "art/maktaba-v.webp", "art/pasteur-palier.webp", "art/daraj-bayt.webp", "art/archives.webp", "art/association.webp", "art/bureau.webp", "art/cafe.webp", "art/commissariat.2.webp", "art/conference.webp", "art/consignes.webp", "art/couloir.webp", "art/entree-artistes.webp", "art/epices.webp", "art/fleuriste.webp", "art/fourviere.webp", "art/hall.webp", "art/horlogerie.webp", "art/hotel.webp", "art/kiosque.webp", "art/loge.webp", "art/luthier.webp", "art/makhbaz-hadith.2.webp", "art/makhbaz-maktab.webp", "art/makhbaz.webp", "art/maquette.webp", "art/notaire.webp", "art/nuit.webp", "art/parc-lac.webp", "art/pc-securite.webp", "art/qahwa.webp", "art/redaction.webp", "art/regie.webp", "art/roseraie.webp", "art/rue-boulangerie.webp", "art/sabah.webp", "art/salon.webp", "art/siege.webp", "art/telephone.2.webp", "art/tente.webp", "art/theatre.webp", "art/traboule.webp", "art/typo.webp", "art/puces.2.webp", "art/galerie.webp", "art/residence.webp", "art/salle-ventes.webp", "art/atelier.webp", "art/carcasse.webp", "art/chambre.webp", "art/conseil.webp", "art/planque.webp", "art/fourgon-v.webp", "art/galerie-v.webp", "art/bar-v.webp", "art/box-v.webp", "art/uv-v.webp", "art/atelier-v.webp", "art/darna.webp", "art/jamiyya.webp", "art/matar.webp", "art/sinama-hariq.webp", "art/dairat.webp", "art/bayt-yusuf.webp", "art/bayt-aghwar.webp", "art/mustashfa.webp", "art/imara.webp", "art/bayt-yusuf-v.webp", "art/sinama-hariq-v.webp", "art/shaqqa-v.webp", "art/maktab-nadim-v.webp", "art/bir-v.webp", "art/saha-v.webp", "art/shahina.webp"];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'marca.svg', 'favicon-48.2.png', 'icono-180.2.png', 'icono-192.2.png', 'icono-512.2.png', 'icono-mono-512.png', 'lecciones/index.json', 'casos/index.json', 'teoria/fr.json', 'teoria/ar.json', 'i18n.js', 'plano.js', 'ruta.js', 'redactar.js', 'mesa.js', 'analisis.js', 'mesa.css', 'art/caveat-700.woff2', 'plano.css', 'juegos.js', 'escenas.js', 'avatar.js', 'basicos.js', 'escritura.js', 'gramar.js', 'gramfr.js', 'grampt.js', 'dicar.js', 'lexico-ar.json', 'teoria/pt.json', 'juegos/fr.json', 'juegos/ar.json', 'juegos/pt.json', 'gramen.js', 'teoria/en.json', 'juegos/en.json'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  // Las unidades se leen del índice: añadir una lección no obliga a tocar este archivo.
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    const ca = await caches.open(ART_CACHE);
    await Promise.allSettled(ART.map(async u => (await ca.match(u)) || ca.add(u))); /* las que fallen se guardarán al verlas */
    try {
      const idx = await (await c.match('lecciones/index.json')).json();
      const courses = idx.courses || [idx];
      const units = courses.flatMap(k => k.levels.flatMap(l => l.units));
      await c.addAll(units.map(u => 'lecciones/' + u));
    } catch (err) { /* sin índice legible: las unidades se guardarán al abrirlas */ }
    for (const dir of ['casos/', 'casos-ar/', 'casos-pt/', 'casos-en/']) {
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
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE && k !== ART_CACHE).map(k => caches.delete(k))))
      .then(async () => {
        const ca = await caches.open(ART_CACHE);
        const keep = new Set(ART.map(u => new URL(u, self.registration.scope).href));
        await Promise.all((await ca.keys()).filter(r => !keep.has(r.url)).map(r => ca.delete(r)));
      })
      .then(() => self.clients.claim())
  );
});

async function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const c = await caches.open(/\/art\/[^/]+$/.test(new URL(req.url).pathname) ? ART_CACHE : CACHE);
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
  const isDoc = req.mode === 'navigate' || /\.(html|json|js|css)$/.test(url.pathname) || url.pathname.endsWith('/');
  e.respondWith(isDoc ? networkFirst(req) : cacheFirst(req));
});
