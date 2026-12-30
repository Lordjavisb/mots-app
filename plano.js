/* Plano dinámico de los casos: franja plegada en la pestaña Plan que se abre a pantalla completa.
   Coordenadas en píxeles de la imagen (1449 × 2576). Para una ciudad nueva: imagen art/plano-x.webp y una entrada aquí. */
/* Cada plano tiene su tamaño (w, h); sin él, el de los primeros planos */
const planoDef = () => PLANOS[(typeof C !== 'undefined' && C.index && C.index.map) || 'lyon'] || PLANOS.lyon;
const PLANO_W0 = 1449, PLANO_H0 = 2576, PW = () => planoDef().w || PLANO_W0, PH = () => planoDef().h || PLANO_H0;
const PLANOS = {
  lyon: { img: 'art/plano-lyon.3.webp', w: 2178, h: 3862, cartK: 1.45, name: 'Lyon', cart: [352, 3613], z: {
    'croix-rousse': { p: [944, 1176], l: 'Croix-Rousse', a: [614,926,864,826,1164,896,1324,1096,1324,1266,1264,1646,1014,1596,814,1576,664,1546,584,1346] },
    'tete-dor': { p: [1584, 1206], l: "Tête d'Or", a: [1364,1096,1514,996,1764,966,1784,1446,1664,1426,1324,1396,1324,1266] },
    'brotteaux': { p: [1514, 1576], l: 'Brotteaux', a: [1324,1396,1664,1426,1744,1546,1744,1726,1284,1746,1294,1546] },
    'part-dieu': { p: [1544, 1896], l: 'Part-Dieu', a: [1284,1746,1744,1726,1784,2146,1514,2096,1244,2096,1264,1946] },
    'guillotiere': { p: [1444, 2326], l: 'Guillotière', a: [1244,2096,1514,2096,1744,2196,1744,2596,1414,2646,1264,2546,1064,2446,1144,2296] },
    'presquile': { p: [1094, 2046], l: "Presqu'île", a: [1024,1646,1264,1646,1264,1946,1224,2146,1124,2296,1004,2366,924,2286,984,2096,1014,1896] },
    'vieux-lyon': { p: [844, 2106], l: 'Vieux Lyon', a: [794,1696,984,1676,1014,1896,974,2096,884,2286,784,2266,764,2046,784,1846] },
    'fourviere': { p: [534, 1776], l: 'Fourvière', a: [414,1647,664,1626,794,1696,784,1846,764,2046,784,2266,664,2196,464,2097,394,1847] },
    'confluence': { p: [814, 2526], l: 'Confluence', a: [664,2296,884,2286,1004,2366,964,2546,904,2746,785,2896,694,2796,664,2546] },
    'gerland': { p: [1125, 2906], l: 'Gerland', a: [984,2596,1264,2546,1364,2696,1365,3146,965,3146,845,2996,904,2746] }
  } },
  amman: { img: 'art/plano-amman.3.webp', w: 2177, h: 3859, cartK: 1.45, name: 'عمّان', cart: [382, 3626], cartLat: 'Amman', z: {
    'luweibdeh': { p: [795, 1402], a: [545,1162,745,1062,965,1122,1005,1292,965,1542,925,1722,765,1742,595,1642,515,1392] },
    'qalaa': { p: [1165, 1572], a: [1005,1202,1215,1162,1345,1242,1365,1543,1315,1742,1164,1792,985,1742,965,1542,1005,1292] },
    'wasat': { p: [1224, 2022], a: [985,1742,1164,1792,1315,1742,1365,1543,1414,1843,1464,2093,1364,2143,1264,2292,1124,2442,1004,2392,944,2192,964,1942] },
    'ashrafiyeh': { p: [1524, 2393], l: 'الأشرفية', a: [1364,2093,1564,1993,1764,2043,1784,2543,1614,2643,1414,2593,1314,2392,1264,2292] },
    'shmeisani': { p: [1085, 1022], l: 'الشميساني', a: [715,892,1015,822,1315,892,1345,1092,1215,1162,965,1122,745,1062] },
    'abdoun': { p: [1084, 2762], l: 'عبدون', a: [814,2592,884,2392,1004,2392,1124,2442,1264,2292,1414,2593,1364,2993,1064,3192,814,3092,764,2842] },
    'jabal-amman': { p: [694, 2102], a: [394,1792,765,1742,925,1722,985,1742,964,1942,944,2192,884,2392,814,2592,614,2692,444,2592,394,2142] }
  } },
  lisboa: { img: 'art/plano-lisboa.3.webp', w: 2178, h: 3861, cartK: 1.45, name: 'Lisboa', cart: [382, 3600], z: {
    'oriente': { p: [1489, 1094], l: 'Oriente', a: [1279,884,1424,834,1594,834,1694,944,1694,1234,1514,1244,1364,1224,1264,1124] },
    'marvila': { p: [1514, 1534], a: [1334,1284,1544,1334,1674,1394,1644,1594,1574,1754,1424,1724,1394,1544,1344,1424] },
    'graca': { p: [1349, 1894], l: 'Graça', a: [1244,1774,1374,1794,1494,1894,1424,2044,1264,2029,1234,1894] },
    'mouraria': { p: [1099, 2043], a: [1004,2003,1164,1974,1244,2044,1229,2164,1154,2203,1064,2173,984,2093] },
    'alfama': { p: [1319, 2174], a: [1249,2044,1429,2049,1404,2144,1324,2254,1274,2334,1194,2294,1259,2244,1239,2154] },
    'chiado': { p: [844, 2243], a: [744,2113,924,2123,939,2243,954,2353,904,2423,804,2433,754,2343,724,2233] },
    'baixa': { p: [1064, 2293], a: [944,2203,1064,2203,1179,2214,1199,2294,1244,2364,1124,2443,1064,2453,974,2363,954,2283] },
    'cais-sodre': { p: [964, 2493], l: 'Cais do Sodré', a: [864,2433,954,2373,989,2383,1064,2453,1109,2543,1044,2603,954,2578,864,2513] },
    'lapa': { p: [514, 2403], a: [384,2243,584,2233,604,2363,684,2443,684,2523,564,2543,454,2523,384,2393] },
    'belem': { p: [554, 2733], l: 'Belém', a: [404,2603,534,2533,664,2583,674,2683,704,2843,604,2903,374,2773] }
  } },
  cambridge: { img: 'art/plano-cambridge.2.webp', w: 2178, h: 3861, cartK: 1.45, name: 'Cambridge', cart: [382, 3657], z: {
    'chesterton': { p: [924, 1244], a: [694,1233,834,1204,1224,1164,1244,1264,1124,1334,924,1404,794,1504,664,1333] },
    'midsummer-common': { p: [1404, 1569], l: 'Midsummer Common', a: [964,1504,1054,1419,1214,1419,1304,1464,1424,1559,1544,1574,1654,1569,1654,1604,1324,1619,1284,1509,1064,1519] },
    'riverside': { p: [1614, 1694], a: [1544,1604,1694,1544,1789,1534,1789,1684,1694,1704,1664,1804,1504,1804,1494,1694] },
    'trinity-street': { p: [1004, 1704], l: 'Trinity Street', a: [884,1544,1044,1524,1084,1624,1104,1774,1084,1894,1004,1904,914,1824,924,1724,824,1644] },
    'market-hill': { p: [1164, 1974], l: 'Market Hill', a: [924,1914,1104,1884,1264,1824,1344,1944,1234,2064,1144,2084,1024,2144,904,2094,904,1994] },
    'the-backs': { p: [694, 1973], l: 'The Backs', a: [614,1723,794,1724,914,1804,904,2144,804,2224,694,2223,614,2063,604,1893] },
    'regent-street': { p: [1264, 2364], l: 'Regent Street', a: [1084,2284,1244,2184,1324,2324,1404,2494,1464,2634,1324,2604,1224,2544,1084,2434] },
    'mill-road': { p: [1564, 2244], l: 'Mill Road', a: [1484,2134,1654,2044,1784,2144,1784,2464,1564,2474,1444,2424,1344,2324] },
    'newnham': { p: [514, 2333], a: [394,2163,584,2173,664,2283,664,2403,534,2513,394,2493] },
    'station': { p: [1594, 2734], l: 'Station Quarter', a: [1464,2634,1564,2624,1664,2664,1714,2734,1664,2844,1584,2934,1534,2824] }
  } }
};
/* Ilustración de la tarjeta: el sitio más propio de cada caso, no la redacción donde empiezan casi todos */
const PLANO_ART = { 'c1-boulangerie': 'rue-boulangerie', 'c2-traboule': 'traboule', 'c3-pasteur': 'hall', 'c4-rapport': 'maquette', 'c5-archives': 'archives',
  'b1-puces': 'cafe', 'b1-vente': 'arriere-boutique', 'b2-venissieux': 'hotel', 'b2-conseil': 'conference', 'c1-signature': 'archives', 'c1-atelier': 'notaire',
  'd1-horloge': 'antiquaire', 'd2-violon': 'theatre', 'd3-chien': 'parc-lac', 'd4-consignes': 'consignes', 'd5-lettre': 'typo',
  'ar-c1-mataam': 'amman-rue', 'ar-d2-haqiba': 'funduq', 'ar-d1-daftar': 'makhbaz', 'ar-c2-rasm': 'zuhur', 'ar-c3-umla': 'qalaa',
  'ar-c4-sinama': 'sinama', 'ar-d3-daraj': 'daraj',
  'ar-c5-wazifa': 'wakala', 'ar-b1-wakala': 'bayt-yusuf', 'ar-b1-hariq': 'sinama-hariq', 'ar-b2-shaqqa': 'imara', 'ar-b2-matar': 'matar', 'ar-c1-haris': 'bir-v', 'ar-c1-mufattish': 'yanbu', 'ar-d4-suwar': 'nakhil-mamarr', 'ar-d5-makhtut': 'maktaba', 'ar-c6-maa': 'madrasa',
  'pt-c1-azulejo': 'lx-alfama-painel', 'pt-d1-mala': 'lx-eletrico-rua', 'pt-c2-fado': 'lx-fado', 'pt-d2-noiva': 'lx-feira', 'pt-c3-cacilheiro': 'lx-cais', 'pt-d3-quarto23': 'lx-livraria',
  'pt-c4-armazem': 'lx-armazem', 'pt-d4-noivo': 'lx-oriente', 'pt-c5-postal': 'lx-cemiterio', 'pt-d5-testamento': 'lx-palacete',
  'pt-b1-retrato': 'lx-retrato', 'pt-b1-perito': 'lx-oficina-rute', 'pt-b2-camiao': 'lx-doca', 'pt-b2-licitacao': 'lx-salao-leilao', 'pt-c1-folhas': 'lx-lar-quarto', 'pt-c1-ancora': 'lx-fundacao',
  'en-c1-dog': 'ld-pie-stall', 'en-d1-pizzas': 'ld-card-room', 'en-c2-gloves': 'ld-gym', 'en-d2-boat': 'ld-houseboat', 'en-c3-keys': 'ld-locksmith', 'en-d3-tenant': 'ld-ivy-flat', 'en-b1-nobody': 'ld-canal', 'en-b1-smallprint': 'ld-riverside-flat', 'en-d4-laundrette': 'ld-laundrette', 'en-d5-confession': 'ld-archive', 'en-b2-hightable': 'ld-hall', 'en-c4-favourite': 'ld-stable', 'en-b2-grey': 'ld-mansion', 'en-c5-lastorders': 'ld-magpie-pub', 'en-c1-witness': 'ld-carehome', 'en-c1-landlord': 'ld-halloran-house' };

const Plano = (() => {
  const M = { open: false, s: 1, x: 0, y: 0, fit: 1, el: null, canvas: null, sel: null, imgs: {} };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const def = () => PLANOS[(C.index && C.index.map) || 'lyon'];
  const loadImg = src => M.imgs[src] || (M.imgs[src] = new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete M.imgs[src]; ko(new Error(src)); }; i.src = src; }));
  const zones = () => {
    const s = loadCases(), z = def().z, lead = leadCase(s);
    return C.index.districts.filter(d => z[d.id] && d.cases.length).map(d => {
      const cs = d.cases.map(k => ({ k, st: caseState(k, s), p: s.progress[k.id] || {} }));
      const pend = cs.filter(c => c.st !== 'done' && c.st !== 'soon');
      const st = !pend.length ? (cs.some(c => c.st === 'done') ? 'done' : 'locked') : pend.some(c => c.st === 'open' || c.st === 'going') ? 'open' : 'locked';
      return { d, cs, st, ...z[d.id], label: z[d.id].l || (d.pin && d.pin.label) || d.name, cur: !!lead && lead.d.id === d.id && st !== 'done' };
    });
  };
  /* Pinta el plano una vez: barrios bloqueados apagados, resueltos con el color más vivo */
  function paint(img, zs) {
    const cv = document.createElement('canvas'); cv.width = PW(); cv.height = PH();
    const c = cv.getContext('2d'); c.drawImage(img, 0, 0, PW(), PH());
    const D = def(); if (D.cart) { /* el nombre de la ciudad, en la cartela del plano */
      c.save(); c.fillStyle = '#4A3A26'; c.textAlign = 'center'; c.textBaseline = 'middle';
      const k = D.cartK || 1; /* los planos ampliados tienen la cartela más grande */
      if (hasAr(D.name)) { c.font = `700 ${Math.round(66 * k)}px Amiri, serif`; c.fillText(D.name, D.cart[0], D.cart[1] - 14 * k); c.font = `italic 500 ${Math.round(28 * k)}px Newsreader, Georgia, serif`; c.fillText(D.cartLat || '', D.cart[0], D.cart[1] + 40 * k); }
      else { let fs = Math.round(70 * k); c.font = `italic 600 ${fs}px Newsreader, Georgia, serif`; const tw = c.measureText(D.name).width, room = 270 * k;
        if (tw > room) { fs = Math.floor(fs * room / tw); c.font = `italic 600 ${fs}px Newsreader, Georgia, serif`; } c.fillText(D.name, D.cart[0], D.cart[1] + 4 * k); }
      c.restore(); }
    const fill = (a, op, color, blur) => { /* solo se ve la sombra: así el borde queda difuminado */
      c.save(); c.globalCompositeOperation = op; c.shadowColor = color; c.shadowBlur = blur; c.shadowOffsetX = 4000;
      c.fillStyle = '#000'; c.beginPath();
      for (let i = 0; i < a.length; i += 2) c.lineTo(a[i] - 4000, a[i + 1]);
      c.closePath(); c.fill(); c.restore();
    };
    zs.forEach(z => {
      if (z.st === 'locked') { fill(z.a, 'saturation', 'rgba(128,128,128,.7)', 30); fill(z.a, 'source-over', 'rgba(236,229,216,.22)', 30); }
      if (z.st === 'done') { fill(z.a, 'multiply', 'rgba(236,206,180,.62)', 22); }
    });
    return cv;
  }
  /* Marcador de ubicación: periódico (periodista) o lupa (detective); resuelto, en verde con ✓; bloqueado, con candado */
  const ROLE_ICON = {
    periodista: '<path d="M5 6h11v12H6a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 9h3v8a1 1 0 0 1-2 0V9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9.5h5M8 12.5h5M8 15h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    detective: '<circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="m15 15 4.5 4.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
  };
  const zoneRole = z => { const c = z.cs.find(x => x.st !== 'done' && x.st !== 'soon') || z.cs[0]; return c && c.k.role === 'detective' ? 'detective' : 'periodista'; };
  const pinGlyph = z => z.st === 'done' ? '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    : z.st === 'locked' ? '<rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/>' : ROLE_ICON[zoneRole(z)];
  const roleName = r => orgOf(r);
  const pinHtml = (z, tag) => `<${tag} class="pl-pin pl-${z.st} pl-r-${zoneRole(z)}${z.cur ? ' pl-cur' : ''}" data-z="${esc(z.d.id)}"${tag === 'button' ? ` type="button" aria-label="${esc(z.d.name + ', ' + roleName(zoneRole(z)) + (z.st === 'locked' ? ', bloqueado' : z.st === 'done' ? ', resuelto' : ''))}"` : ''}>
      <span class="pl-dot"><svg viewBox="0 0 24 24" width="${z.st === 'locked' ? 15 : 19}" height="${z.st === 'locked' ? 15 : 19}" aria-hidden="true">${pinGlyph(z)}</svg></span>
      <span class="pl-name"${hasAr(z.label) ? ' lang="ar"' : ''}>${esc(z.label)}${typeof romRaw === 'function' && romRaw(z.label) ? `<small class="pl-rom" lang="ar-Latn">${esc(romRaw(z.label))}</small>` : ''}</span></${tag}>`;

  /* Lista de casos dentro del plano */
  function listHtml() {
    const ORD = ['Alif', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const rows = zonesNow.flatMap(z => z.cs.map(c => ({ z, ...c }))).filter(r => r.st !== 'soon')
      .sort((a, b) => ORD.indexOf(a.k.level || a.z.d.level) - ORD.indexOf(b.k.level || b.z.d.level) || ((seasonOf(a.k.id) || { i: 9 }).i - (seasonOf(b.k.id) || { i: 9 }).i) || ((a.k.role === 'detective') - (b.k.role === 'detective')));
    const stTxt = { going: 'En curso', done: 'Resuelto', locked: 'Bloqueado', open: '' };
    const stOf = r => r.st === 'locked' && !levelLocked(r.k) ? 'En espera' : stTxt[r.st];
    return `<button type="button" class="pl-x" data-pl="nolist" aria-label="Cerrar la lista">✕</button><p class="pl-list-h">Casos</p><ul class="pl-list">${rows.map(r => {
      const role = r.k.role === 'detective' ? 'detective' : 'periodista';
      return `<li><button type="button" class="pl-li pl-li-${r.st}" data-plz="${esc(r.z.d.id)}"><span class="pl-li-ic pl-r-${role}"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">${ROLE_ICON[role]}</svg></span>
        <span class="pl-li-main">${arCase(r.k) ? `<b lang="es">${esc(r.k.es)}</b>${caseTitleSub(r.k)}` : `<b ${cla()}>${esc(r.k.title)}</b>${rom(r.k.title) ? `<small class="pl-li-rom" lang="ar-Latn">${rom(r.k.title).replace(/<[^>]+>/g, '')}</small>` : ''}`}<small>${esc(orgOf(role))} · <span ${cla()}>${esc(r.z.d.name)}</span> (${esc(r.k.level || r.z.d.level)})</small></span>
        ${stOf(r) ? `<span class="pl-li-st">${stOf(r)}</span>` : ''}</button></li>`; }).join('')}</ul>`;
  }

  /* Franja plegada */
  const stripHtml = (id = 'plStrip', cls = '') => `<button type="button" class="pl-strip${cls ? ' ' + cls : ''}" id="${id}" aria-label="Abrir el plano">
      <span class="pl-strip-map"></span><span class="pl-strip-pins"></span>
      <span class="pl-cta"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Abrir el plano</span></button>`;
  async function mountStrip(id = 'plStrip', focus = null) {
    const el = document.getElementById(id); if (!el) return;
    let img; try { img = await loadImg(def().img); } catch (e) { el.hidden = true; return; }
    if (!el.isConnected) return;
    const zs = zones(); if (focus && zs.some(z => z.d.id === focus)) zs.forEach(z => { z.cur = z.d.id === focus; });
    const cv = paint(img, zs), W = el.clientWidth, H = el.clientHeight, k = W * (el.classList.contains('pl-mini') ? 1.6 : 1.15) / PW();
    const f = zs.find(z => z.cur) || zs[0];
    const ox = Math.min(0, Math.max(W - PW() * k, W / 2 - f.p[0] * k)), oy = Math.min(0, Math.max(H - PH() * k, H * .46 - f.p[1] * k));
    const r = Math.min(2.5, devicePixelRatio || 1), out = document.createElement('canvas'); out.width = W * r; out.height = H * r;
    out.getContext('2d').drawImage(cv, -ox / k, -oy / k, W / k, H / k, 0, 0, out.width, out.height);
    cv.width = cv.height = 0; /* libera la memoria del plano entero */
    el.querySelector('.pl-strip-map').replaceChildren(out);
    const box = el.querySelector('.pl-strip-pins');
    const near = zs.map(z => ({ z, x: z.p[0] * k + ox, y: z.p[1] * k + oy })).filter(o => o.x > 24 && o.x < W - 24 && o.y > 50 && o.y < H - 30);
    box.innerHTML = near.map(o => pinHtml(o.z, 'span')).join('');
    [...box.children].forEach((p, i) => { p.style.transform = `translate(${near[i].x}px,${near[i].y}px)`; });
    declutter(box);
  }

  /* Nombres: se muestran los que caben; al ampliar aparecen los demás */
  function declutter(box) {
    const pins = [...box.children].sort((a, b) => b.classList.contains('pl-cur') - a.classList.contains('pl-cur'));
    const B = box.getBoundingClientRect(), used = pins.map(p => p.querySelector('.pl-dot').getBoundingClientRect());
    const extra = box.parentElement.querySelector('.pl-cta'); if (extra) used.push(extra.getBoundingClientRect());
    pins.forEach((p, i) => {
      const dot = used[i], n = p.querySelector('.pl-name').getBoundingClientRect(), w = n.width, h = n.height, cx = (dot.left + dot.right) / 2;
      /* debajo del marcador; si no cabe, encima; si tampoco, oculto hasta ampliar */
      const fits = top => { const q = { left: cx - w / 2, right: cx + w / 2, top, bottom: top + h };
        return q.left >= B.left + 2 && q.right <= B.right - 2 && q.top >= B.top && q.bottom <= B.bottom && !used.some((u, j) => j !== i && q.left < u.right + 1 && q.right > u.left - 1 && q.top < u.bottom && q.bottom > u.top) ? q : null; };
      const low = fits(dot.bottom + 4), up = low ? null : fits(dot.top - 4 - h);
      p.classList.toggle('pl-up', !!up); p.classList.toggle('pl-quiet', !low && !up);
      if (low || up) used.push(low || up);
    });
  }

  const view = () => M.el.querySelector('.pl-view');
  function clamp() {
    const v = view(), W = v.clientWidth, H = v.clientHeight, w = PW() * M.s, h = PH() * M.s, low = M.sel ? H * .5 : 0;
    /* margen alrededor del plano: se puede llevar el borde hasta más allá de lo que tapan la cabecera y la hoja del despacho */
    /* en el despacho, el borde de abajo del plano puede subir hasta la hoja: así no queda nada tapado y nunca se ve el vacío de fuera */
    const ins = M.insets ? M.insets() : { top: 0, bottom: 0 }, top = 0, bot = M.embed ? Math.max(0, Math.min(ins.bottom, H * .6)) : 0;
    M.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, M.x));
    M.y = M.embed && !M.sel && h >= H - bot ? Math.min(0, Math.max(H - h - bot, M.y)) : h <= H ? (M.sel ? Math.min(0, Math.max(-h * .6, M.y)) : (H - h) / 2) : Math.min(top, Math.max(H - h - low - bot, M.y));
  }
  /* Un único lienzo del tamaño de la pantalla: solo se pinta lo que se ve. (Escalar por CSS la imagen
     entera gastaba más de 300 MB de memoria gráfica y el móvil dejaba trozos sin pintar.) */
  function render() {
    const v = view(), cv = M.el.querySelector('.pl-sheet'), r = Math.min(2, devicePixelRatio || 1);
    const W = Math.round(v.clientWidth * r), H = Math.round(v.clientHeight * r);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const g = cv.getContext('2d'), w = PW() * M.s, h = PH() * M.s;
    g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#ECE5D8'; g.fillRect(0, 0, W, H);
    const x0 = Math.max(0, -M.x), y0 = Math.max(0, -M.y), x1 = Math.min(w, v.clientWidth - M.x), y1 = Math.min(h, v.clientHeight - M.y);
    if (x1 <= x0 || y1 <= y0) return;
    g.imageSmoothingQuality = 'high';
    g.drawImage(M.canvas, x0 / M.s, y0 / M.s, (x1 - x0) / M.s, (y1 - y0) / M.s, M.x + x0, M.y + y0, x1 - x0, y1 - y0);
    const crease = (x, y, cw, ch) => { const q = cw > ch, a = q ? g.createLinearGradient(0, y - 5, 0, y + 7) : g.createLinearGradient(x - 5, 0, x + 7, 0);
      a.addColorStop(0, 'rgba(60,45,25,0)'); a.addColorStop(.42, 'rgba(60,45,25,.13)'); a.addColorStop(.52, 'rgba(255,255,255,.28)'); a.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = a; q ? g.fillRect(x, y - 5, cw, 12) : g.fillRect(x - 5, y, 12, ch); };
    crease(M.x + w / 2, M.y + y0, 0, y1 - y0);
    for (let i = 1; i < 4; i++) crease(M.x + x0, M.y + h * i / 4, x1 - x0, 0);
    const RT = typeof Ruta !== 'undefined';
    if (RT) Ruta.paint(g, M, v.clientWidth, v.clientHeight, false);
    drawPins(g, v.clientWidth, v.clientHeight);
    if (RT) Ruta.paint(g, M, v.clientWidth, v.clientHeight, true);
  }
  /* Marcadores pintados en el mismo lienzo que el plano: se mueven pegados a él. Los botones HTML quedan invisibles encima, para tocar y para el lector de pantalla */
  const P2D = typeof Path2D === 'function';
  const ICONP = P2D ? {
    periodista: [new Path2D('M5 6h11v12H6a1 1 0 0 1-1-1z'), new Path2D('M16 9h3v8a1 1 0 0 1-2 0V9'), new Path2D('M8 9.5h5M8 12.5h5M8 15h3')],
    detective: [new Path2D('M16 10.5a5.5 5.5 0 1 1-11 0a5.5 5.5 0 1 1 11 0'), new Path2D('m15 15 4.5 4.5')],
    done: [new Path2D('M5 12.5l4.5 4.5L19 7.5')],
    lockBody: new Path2D('M7 11h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z'), lockArc: new Path2D('M8 11V8a4 4 0 0 1 8 0v3')
  } : null;
  function drawIcon(g, z, cx, cy, size) {
    if (!ICONP) return;
    g.save(); g.translate(cx - size / 2, cy - size / 2); g.scale(size / 24, size / 24); g.lineCap = 'round'; g.lineJoin = 'round';
    if (z.st === 'locked') { g.fillStyle = '#6B7280'; g.fill(ICONP.lockBody); g.strokeStyle = '#6B7280'; g.lineWidth = 2.4; g.stroke(ICONP.lockArc); }
    else {
      const set = z.st === 'done' ? ICONP.done : ICONP[zoneRole(z)];
      g.strokeStyle = z.st === 'done' ? '#fff' : zoneRole(z) === 'detective' && !z.cur ? '#F5F1E8' : '#1B2333';
      set.forEach((q, i) => { g.lineWidth = z.st === 'done' ? 3 : zoneRole(z) === 'detective' ? (i ? 2.6 : 2.3) : (i === 2 ? 1.8 : 2); g.stroke(q); });
    }
    g.restore();
  }
  function drawPins(g, W, H) {
    const placed = [], order = [...zonesNow].sort((a, b) => (b.cur - a.cur) || ((a.st === 'locked') - (b.st === 'locked')));
    const pos = z => ({ x: z.p[0] * M.s + M.x, y: z.p[1] * M.s + M.y });
    /* primero los marcadores, de abajo arriba para que se solapen con naturalidad */
    [...zonesNow].sort((a, b) => a.p[1] - b.p[1]).forEach(z => {
      const { x, y } = pos(z); if (x < -40 || x > W + 40 || y < -60 || y > H + 40) return;
      const lk = z.st === 'locked', r = lk ? 15 : 19, cy = y - (lk ? 20 : 24);
      const fill = z.st === 'done' ? '#2E6B4F' : z.cur ? '#F5D63B' : lk ? 'rgba(255,255,255,.88)' : zoneRole(z) === 'detective' ? '#1B2333' : '#fff';
      g.save();
      if (z.cur) { g.fillStyle = 'rgba(245,214,59,.42)'; g.beginPath(); g.arc(x, cy, r + 6, 0, 7); g.fill(); }
      g.shadowColor = 'rgba(40,30,15,.34)'; g.shadowBlur = lk ? 4 : 8; g.shadowOffsetY = lk ? 1 : 2;
      g.fillStyle = fill; g.beginPath(); g.arc(x, cy, r, Math.PI / 2 + .38, Math.PI * 2.5 - .38); g.lineTo(x, cy + r + 9); g.closePath(); g.fill();
      g.restore();
      drawIcon(g, z, x, cy, lk ? 15 : 19);
      placed.push({ l: x - r, r: x + r, t: cy - r, b: cy + r + 9 });
    });
    /* después los nombres: debajo del marcador; si no caben, encima; si tampoco, se ocultan hasta ampliar */
    order.forEach(z => {
      const { x, y } = pos(z); if (x < -40 || x > W + 40 || y < -60 || y > H + 40) return;
      const lk = z.st === 'locked', ar = hasAr(z.label), rm = typeof romRaw === 'function' ? romRaw(z.label) : '';
      const f1 = ar ? '700 17px Amiri, serif' : '600 13px Archivo, sans-serif', f2 = 'italic 500 10.5px Archivo, sans-serif';
      g.font = f1; let w = g.measureText(z.label).width; if (rm) { g.font = f2; w = Math.max(w, g.measureText(rm).width); }
      const pw = w + 16, ph = (ar ? 25 : 21) + (rm ? 13 : 0), cy = y - (lk ? 20 : 24), rr = lk ? 15 : 19;
      const fits = top => { const q = { l: x - pw / 2, r: x + pw / 2, t: top, b: top + ph };
        return q.l >= 2 && q.r <= W - 2 && q.t >= 0 && q.b <= H && !placed.some(u => q.l < u.r + 1 && q.r > u.l - 1 && q.t < u.b && q.b > u.t) ? q : null; };
      const q = fits(cy + rr + 12) || fits(cy - rr - 6 - ph); if (!q) return;
      placed.push(q);
      g.fillStyle = 'rgba(255,253,248,.93)'; g.beginPath(); if (g.roundRect) g.roundRect(q.l, q.t, pw, ph, Math.min(ph / 2, 11)); else g.rect(q.l, q.t, pw, ph); g.fill();
      g.fillStyle = lk ? '#5B6472' : '#1B2333'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = f1; g.fillText(z.label, x, q.t + (ar ? 13 : 11));
      if (rm) { g.font = f2; g.fillStyle = '#6B7280'; g.fillText(rm, x, q.b - 7.5); }
    });
  }
  let raf = 0;
  function draw(now) {
    if (raf && !now) return;
    const go = () => {
      raf = 0; if (!M.el) return; clamp();
      render();
      const box = M.el.querySelector('.pl-pins');
      zonesNow.forEach((z, i) => { box.children[i].style.transform = `translate3d(${z.p[0] * M.s + M.x}px,${z.p[1] * M.s + M.y}px,0)`; });
      edges();
      if (typeof Ruta !== 'undefined') Ruta.place(view(), M);
    };
    if (now) go(); else raf = requestAnimationFrame(go);
  }
  /* Avisos en el borde para los barrios con casos abiertos que quedan fuera de la vista */
  function edges() {
    const box = M.el.querySelector('.pl-edges'); if (!box) return;
    const v = view(), W = v.clientWidth, H = v.clientHeight, ins = M.insets ? M.insets() : { top: 0, bottom: 0 };
    const top = ins.top, bot = H - ins.bottom, m = 26, cx = W / 2, cy = (top + bot) / 2;
    const placedE = [];
    [...box.children].forEach(el => {
      const z = zonesNow.find(q => q.d.id === el.dataset.z), x = z.p[0] * M.s + M.x, y = z.p[1] * M.s + M.y;
      const inside = x > 16 && x < W - 16 && y > top - 10 && y < bot + 4;
      if (inside || M.sel || bot - top < 120) { el.hidden = true; return; }
      const dx = x - cx, dy = y - cy, hw = W / 2 - m, hh = (bot - top) / 2 - m, t = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
      const ex = cx + dx * t, ey = cy + dy * t;
      /* Si dos avisos caen casi en el mismo punto del borde, se deja solo el primero */
      if (placedE.some(([px, py]) => Math.hypot(px - ex, py - ey) < 38)) { el.hidden = true; return; }
      placedE.push([ex, ey]);
      el.hidden = false; el.style.transform = `translate3d(${ex}px,${ey}px,0)`;
      el.querySelector('.pl-edge-ar').style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    });
  }
  const edgesHtml = () => `<div class="pl-edges">${zonesNow.filter(z => z.st === 'open').map(z => `<button type="button" class="pl-edge pl-r-${zoneRole(z)}${z.cur ? ' pl-cur' : ''}" data-z="${esc(z.d.id)}" hidden aria-label="${esc(z.d.name)}, fuera de la vista"><span class="pl-edge-ar" aria-hidden="true"><i></i></span><span class="pl-edge-ic"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${ROLE_ICON[zoneRole(z)]}</svg></span></button>`).join('')}</div>`;
  let zonesNow = [], anim = 0;
  function zoomAt(s, cx, cy) { s = Math.min(M.fit * 4.2, Math.max(M.fit, s)); M.x = cx - (cx - M.x) * s / M.s; M.y = cy - (cy - M.y) * s / M.s; M.s = s; }
  function flyTo(s, x, y) {
    cancelAnimationFrame(anim);
    if (calm()) { Object.assign(M, { s, x, y }); draw(true); return; }
    const a = { s: M.s, x: M.x, y: M.y }, t0 = performance.now(), v = view(), cx = v.clientWidth / 2, cy = v.clientHeight / 2;
    const p0 = [(cx - a.x) / a.s, (cy - a.y) / a.s], p1 = [(cx - x) / s, (cy - y) / s];
    const step = t => {
      if (!M.el) return;
      const q = Math.max(0, Math.min(1, (t - t0) / 480)), e = 1 - Math.pow(1 - q, 3), k = a.s * Math.pow(s / a.s, e);
      const f = Math.abs(s - a.s) < 1e-4 ? e : (1 / a.s - 1 / k) / (1 / a.s - 1 / s);
      M.s = k; M.x = cx - (p0[0] + (p1[0] - p0[0]) * f) * k; M.y = cy - (p0[1] + (p1[1] - p0[1]) * f) * k; draw(true);
      if (q < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  const zoomBtn = f => { const v = view(), cx = v.clientWidth / 2, cy = v.clientHeight / 2, s = Math.min(M.fit * 4.2, Math.max(M.fit, M.s * f)); flyTo(s, cx - (cx - M.x) * s / M.s, cy - (cy - M.y) * s / M.s); };

  function cardHtml(z) {
    return z.cs.map(({ k, st, p }) => {
      const lv = caseLevel(k), best = p.best || p.stars || 0;
      const act = st === 'open' || st === 'going' || st === 'done';
      return `<article class="pl-case pl-case-${st}">${artReady(PLANO_ART[k.id] || 'cafe') ? `<img src="${esc(artSrc(PLANO_ART[k.id] || 'cafe'))}" alt="" width="1280" height="800">` : ''}
        <div class="pl-case-in"><p class="pl-kick"><span ${cla()}>${esc(z.d.name)}</span>${typeof romRaw === 'function' && romRaw(z.d.name) ? ` <span class="pl-krom" lang="ar-Latn">${esc(romRaw(z.d.name))}</span>` : ''} · ${esc(orgOf(k.role))} (${esc(k.level || z.d.level)})${st === 'done' ? ` <span class="stars-s" aria-label="${best} de 3 estrellas">${'★'.repeat(best)}${'☆'.repeat(3 - best)}</span>` : ''}</p>
        ${arCase(k) ? `<h3 lang="es">${esc(k.es)}</h3>${caseTitleSub(k)}` : `<h3 ${cla()}>${esc(k.title)}</h3>${rom(k.title) ? `<p class="fiche-rom"${ra()}>${rom(k.title)}</p>` : ''}`}
        ${act ? `<button type="button" class="btn-primary" data-plcase="${esc(k.id)}">${st === 'going' ? bt('caseCont') : st === 'done' ? bt('replay') : bt('caseStart')}</button>`
          : st === 'locked' ? `<p class="pl-lock">${esc(lockMsg(k))}</p>${lockBtns(k, id => `data-plcase="${esc(id)}"`, l => `data-pltrain="${esc(l)}"`)}`
          : '<p class="pl-lock">En preparación</p>'}</div></article>`;
    }).join('');
  }
  function select(id) {
    const z = zonesNow.find(q => q.d.id === id); if (!z) return;
    if (typeof Ruta !== 'undefined' && Ruta.release) Ruta.release();
    M.sel = id;
    const card = M.el.querySelector('.pl-card'); card.innerHTML = `<button type="button" class="pl-x" data-pl="unsel" aria-label="Cerrar la ficha">✕</button><div class="pl-cases${z.cs.length > 1 ? ' many' : ''}">${cardHtml(z)}</div>`;
    card.hidden = false; void card.offsetHeight; card.classList.add('on'); M.el.classList.add('has-sel');
    M.el.querySelectorAll('.pl-pin').forEach(p => p.classList.toggle('pl-sel', p.dataset.z === id));
    const v = view(), s = M.fit * 2.1, room = Math.max(120, v.clientHeight - card.offsetHeight);
    flyTo(s, v.clientWidth / 2 - z.p[0] * s, room * .5 - z.p[1] * s);
  }
  /* Tarjeta ajena a los casos (la ficha de una parada de formación): misma tarjeta, sin volver a la vista general al cerrarla */
  function showCard(html, p) {
    if (!M.el) return;
    M.sel = '__card';
    const card = M.el.querySelector('.pl-card'); card.innerHTML = `<button type="button" class="pl-x" data-pl="unsel" aria-label="Cerrar la ficha">✕</button><div class="pl-cases">${html}</div>`;
    card.hidden = false; void card.offsetHeight; card.classList.add('on'); M.el.classList.add('has-sel');
    M.el.querySelectorAll('.pl-sel').forEach(q => q.classList.remove('pl-sel'));
    const v = view(), s = Math.max(M.s, M.fit * 1.6), room = Math.max(120, v.clientHeight - card.offsetHeight);
    flyTo(s, v.clientWidth / 2 - p[0] * s, room * .5 - p[1] * s);
    const b = card.querySelector('.btn-primary'); if (b) b.focus({ preventScroll: true });
  }
  function closeCard() { if (M.sel === '__card') unselect(); }
  function unselect() {
    if (!M.sel) return; const own = M.sel === '__card'; M.sel = null; M.el.classList.remove('has-sel');
    const card = M.el.querySelector('.pl-card'); card.classList.remove('on'); setTimeout(() => { if (!M.sel) card.hidden = true; }, 260);
    M.el.querySelectorAll('.pl-sel').forEach(p => p.classList.remove('pl-sel'));
    if (!own) fitView(true); else draw();
  }
  function fitView(fly) {
    const v = view(); M.fit = (M.embed ? Math.max : Math.min)(v.clientWidth / PW(), v.clientHeight / PH()); /* en el despacho el plano siempre cubre la pantalla */
    const s = M.fit, x = (v.clientWidth - PW() * s) / 2, y = (v.clientHeight - PH() * s) / 2;
    if (fly) flyTo(s, x, y); else { Object.assign(M, { s, x, y }); draw(true); }
  }

  /* Despliegue en acordeón, como un plano de papel */
  function unfold(done) {
    const v = view(), N = 4, w = PW() * M.s, h = PH() * M.s, ph = h / N, layer = document.createElement('div');
    layer.className = 'pl-fold'; layer.style.cssText = `left:${M.x}px;top:${M.y}px;width:${w}px;height:${h}px`;
    let parent = layer; const parts = [];
    for (let i = 0; i < N; i++) {
      const p = document.createElement('div'); p.className = 'pl-part'; p.style.cssText = `width:${w}px;height:${ph + .6}px;top:${i ? ph : 0}px`;
      const cv = document.createElement('canvas'), r = Math.min(2, devicePixelRatio || 1); cv.width = w * r; cv.height = (ph + .6) * r;
      cv.getContext('2d').drawImage(M.canvas, 0, i * PH() / N, PW(), PH() / N, 0, 0, cv.width, cv.height);
      const sh = document.createElement('i'); p.append(cv, sh); parent.append(p); parent = p; parts.push([p, sh]);
    }
    v.append(layer); M.el.classList.add('folding');
    const ease = { duration: 950, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'both' };
    const all = parts.map(([p, sh], i) => {
      const from = i ? (i % 2 ? 172 : -172) : -86;
      sh.animate([{ opacity: i % 2 ? .5 : .25 }, { opacity: 0 }], ease);
      return p.animate([{ transform: `rotateX(${from}deg)` }, { transform: 'rotateX(0deg)' }], ease).finished;
    });
    Promise.all(all).catch(() => {}).then(() => { layer.remove(); if (M.el) M.el.classList.remove('folding'); done(); });
  }

  /* La barra de estado toma el color del plano mientras está abierto */
  function tint(on) { const m = document.querySelector('meta[name=theme-color]'); if (!m) return; if (on) { M.tc = m.content; m.content = '#ECE5D8'; } else if (M.tc) { m.content = M.tc; M.tc = null; } }
  async function open() {
    if (M.embed) unmountHome();
    if (M.open) return; M.open = true;
    let img; try { img = await loadImg(def().img); } catch (e) { M.open = false; showToast('No se ha podido cargar el plano. Comprueba la conexión.'); return; }
    zonesNow = zones(); M.canvas = paint(img, zonesNow); M.sel = null; M.insets = null;
    const el = M.el = document.createElement('div'); el.className = 'pl-full'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Plano de los casos');
    el.innerHTML = `<header class="pl-head"><button type="button" class="pl-back" data-pl="close">← Atrás</button><button type="button" class="pl-lbtn" data-pl="list"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="4" cy="6" r="1.4" fill="currentColor"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="4" cy="18" r="1.4" fill="currentColor"/></svg>Casos</button><h2 ${hasAr(def().name) ? 'lang="ar"' : ''}>${esc(def().name)}${typeof romRaw === 'function' && romRaw(def().name) ? ` <small class="pl-hrom" lang="ar-Latn">${esc(romRaw(def().name))}</small>` : ''}</h2></header>
      <div class="pl-view"><canvas class="pl-sheet" aria-hidden="true"></canvas><div class="pl-pins pl-ghost">${zonesNow.map(z => pinHtml(z, 'button')).join('')}</div>${edgesHtml()}
      <div class="pl-zoom"><button type="button" data-pl="in" aria-label="Acercar">+</button><button type="button" data-pl="out" aria-label="Alejar">−</button></div></div>
      <section class="pl-card" hidden></section><section class="pl-listbox" hidden></section>`;
    document.body.append(el); tint(true); document.documentElement.classList.add('pl-lockscroll');
    try { history.pushState({ sheet: 'plano' }, ''); } catch (e) { /* sin historial */ }
    gestures(view()); if (typeof Ruta !== 'undefined') Ruta.attach(el); fitView(); el.querySelector('.pl-back').focus({ preventScroll: true });
    if (document.fonts) document.fonts.ready.then(() => { if (M.el) draw(true); });
    if (!calm() && M.canvas.animate) unfold(() => { if (M.el) draw(true); });
  }
  function close(fromHistory) {
    if (!M.open || !M.el || M.embed) return;
    const el = M.el; M.open = false; M.el = null; M.sel = null; M.canvas.width = M.canvas.height = 0; M.canvas = null; tint(false); cancelAnimationFrame(anim);
    document.documentElement.classList.remove('pl-lockscroll');
    el.classList.add('out'); setTimeout(() => el.remove(), calm() ? 0 : 200);
    if (!fromHistory && history.state && history.state.sheet === 'plano') { try { history.back(); } catch (e) { /* sin historial */ } }
    const st = document.getElementById('plStrip'); if (st) st.focus({ preventScroll: true });
  }

  function gestures(v) {
    const pts = new Map(); let moved = 0, last = null, tap = 0;
    const mid = () => { const r = v.getBoundingClientRect(), a = [...pts.values()], b = a[1] || a[0]; return { x: (a[0].x + b.x) / 2 - r.left, y: (a[0].y + b.y) / 2 - r.top, d: a[1] ? Math.hypot(a[0].x - b.x, a[0].y - b.y) : 0 }; };
    v.addEventListener('pointerdown', e => { if (e.target.closest('.pl-zoom')) return; cancelAnimationFrame(anim); if (!pts.size) moved = 0; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = mid(); });
    v.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); const m = mid();
      moved += Math.hypot(m.x - last.x, m.y - last.y) + Math.abs(m.d - last.d);
      if (moved > 7 && !v.hasPointerCapture(e.pointerId)) { try { v.setPointerCapture(e.pointerId); } catch (err) { /* puntero ya suelto */ } }
      if (moved > 7) { M.dragging = true; M.x += m.x - last.x; M.y += m.y - last.y; if (m.d && last.d) zoomAt(M.s * m.d / last.d, m.x, m.y); draw(); }
      last = m;
    });
    const up = e => { if (!pts.delete(e.pointerId)) return; if (pts.size) last = mid(); else if (M.dragging) { M.dragging = false; draw(); } };
    v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    v.addEventListener('click', e => {
      if (moved > 7) { moved = 0; e.stopPropagation(); return; }
      const p = e.target.closest('.pl-pin,.pl-edge'); if (p) { select(p.dataset.z); return; }
      if (e.target.closest('.pl-zoom')) return;
      const r = v.getBoundingClientRect(), now = Date.now();
      if (now - tap < 300) { tap = 0; const cx = e.clientX - r.left, cy = e.clientY - r.top, s = M.s > M.fit * 2 ? M.fit : M.s * 2.2; flyTo(s, cx - (cx - M.x) * s / M.s, cy - (cy - M.y) * s / M.s); return; }
      tap = now; if (M.sel) unselect();
    }, true);
    v.addEventListener('wheel', e => { e.preventDefault(); const r = v.getBoundingClientRect(); zoomAt(M.s * Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top); draw(); }, { passive: false });
  }

  /* Prueba de inicio: el plano ocupa toda la pantalla del despacho, sin cabecera ni animación de despliegue */
  async function mountHome(host, insets, focus) {
    if (M.open && !M.embed) return;
    if (M.embed) unmountHome();
    M.open = true; M.embed = true; const tok = M.tok = (M.tok || 0) + 1;
    let img; try { img = await loadImg(def().img); } catch (e) { if (tok === M.tok) M.open = M.embed = false; return; }
    if (tok !== M.tok) return;
    if (!host.isConnected || !M.embed) { M.open = M.embed = false; return; }
    zonesNow = zones(); M.canvas = paint(img, zonesNow); M.sel = null; M.insets = insets || null;
    const el = M.el = document.createElement('div'); el.className = 'pl-full pl-embed';
    el.innerHTML = `<div class="pl-view"><canvas class="pl-sheet" aria-hidden="true"></canvas><div class="pl-pins pl-ghost">${zonesNow.map(z => pinHtml(z, 'button')).join('')}</div>${edgesHtml()}</div>
      <section class="pl-card" hidden></section><section class="pl-listbox" hidden></section>`;
    host.replaceChildren(el); gestures(view()); fitView();
    const c = zonesNow.find(z => z.cur), v = view();
    if (typeof Ruta !== 'undefined') Ruta.attach(el);
    const f = focus && focus();
    if (f) { Object.assign(M, f); draw(true); }
    else if (c) { const s2 = M.fit * 1.2; Object.assign(M, { s: s2, x: v.clientWidth / 2 - c.p[0] * s2, y: (v.clientHeight - 190) * .5 - c.p[1] * s2 }); draw(true); }
  }
  function unmountHome() {
    if (!M.embed) return; M.tok = (M.tok || 0) + 1;
    cancelAnimationFrame(anim); M.open = M.embed = false; M.sel = null;
    if (M.el) M.el.remove(); M.el = null;
    if (M.canvas) { M.canvas.width = M.canvas.height = 0; M.canvas = null; }
  }
  function showList() { if (!M.el) return; if (M.sel) unselect(); const lb = M.el.querySelector('.pl-listbox'); lb.innerHTML = listHtml(); lb.hidden = false; void lb.offsetHeight; lb.classList.add('on'); }
  function focusZone(id) { if (M.el) select(id); }
  /* Tras mover la hoja del despacho: si el pin del caso en curso ha quedado tapado, el plano se desplaza para verlo */
  function keepCur() {
    if (!M.el || !M.embed || M.sel) return;
    if (typeof Ruta !== 'undefined' && Ruta.holds && Ruta.holds()) return; /* el plano está sobre la formación */
    const c = zonesNow.find(z => z.cur); if (!c) return;
    const v = view(), W = v.clientWidth, H = v.clientHeight, ins = M.insets ? M.insets() : { top: 0, bottom: 0 };
    const top = ins.top + 30, bot = H - ins.bottom - 40, x = c.p[0] * M.s + M.x, y = c.p[1] * M.s + M.y;
    if (bot - top < 80 || (x > 30 && x < W - 30 && y > top && y < bot)) return;
    flyTo(M.s, x > 30 && x < W - 30 ? M.x : W / 2 - c.p[0] * M.s, (top + bot) / 2 - c.p[1] * M.s);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('.pl-strip')) { open(); return; }
    if (!M.el || !M.el.contains(e.target)) return;
    const c = e.target.closest('[data-plcase]'); if (c) { const id = c.dataset.plcase; close(); if (M.embed) enterInv('case'); openCase(id); return; }
    const lz = e.target.closest('[data-plz]'); if (lz) { const lb = M.el.querySelector('.pl-listbox'); lb.classList.remove('on'); lb.hidden = true; select(lz.dataset.plz); return; }
    const q = e.target.closest('[data-pltrain]'); if (q) { const lv = q.dataset.pltrain; close(); unmountHome(); goTraining(lv); return; }
    const b = e.target.closest('[data-pl]'); if (!b) return;
    if (b.dataset.pl === 'close') close();
    if (b.dataset.pl === 'list') { if (M.sel) unselect(); const lb = M.el.querySelector('.pl-listbox'); lb.innerHTML = listHtml(); lb.hidden = false; void lb.offsetHeight; lb.classList.add('on'); }
    if (b.dataset.pl === 'nolist') { const lb = M.el.querySelector('.pl-listbox'); lb.classList.remove('on'); setTimeout(() => { lb.hidden = true; }, 220); }
    if (b.dataset.pl === 'unsel') unselect();
    if (b.dataset.pl === 'in') zoomBtn(1.6);
    if (b.dataset.pl === 'out') zoomBtn(1 / 1.6);
  });
  addEventListener('popstate', () => { if (M.open && !(history.state && history.state.sheet === 'plano')) close(true); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && M.el) { if (M.sel) unselect(); else close(); } });
  addEventListener('resize', () => { if (M.el) { fitView(); if (M.sel) select(M.sel); } else mountStrip(); });
  const redraw = () => { if (M.el && M.embed) draw(true); };
  const cam = () => (M.el ? M : null), viewEl = () => (M.el ? view() : null);
  const setCam = (s, x, y) => { if (!M.el) return; cancelAnimationFrame(anim); Object.assign(M, { s, x, y }); draw(true); };
  const fly = (s, x, y) => { if (M.el) flyTo(s, x, y); };
  return { stripHtml, mountStrip, open, close, redraw, mountHome, unmountHome, showList, focusZone, keepCur, cam, view: viewEl, setCam, fly, showCard, closeCard };
})();
/* Si la app se restauró en la pestaña Plan antes de cargar este archivo, se vuelve a pintar */
if (typeof C !== 'undefined' && C.index && C.tab === 'plan' && !document.getElementById('plStrip')) renderCases();
