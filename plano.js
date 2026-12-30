/* Plano dinámico de los casos: franja plegada en la pestaña Plan que se abre a pantalla completa.
   Coordenadas en píxeles de la imagen (1449 × 2576). Para una ciudad nueva: imagen art/plano-x.webp y una entrada aquí. */
const PLANO_W = 1449, PLANO_H = 2576;
const PLANOS = {
  lyon: { img: 'art/plano-lyon.2.webp', name: 'Lyon', cart: [215, 2395], z: {
    'croix-rousse': { p: [580, 530], l: 'Croix-Rousse', a: [250,280,500,180,800,250,960,450,960,620,900,1000,650,950,450,930,300,900,220,700] },
    'tete-dor': { p: [1220, 560], l: "Tête d'Or", a: [1000,450,1150,350,1400,320,1420,800,1300,780,960,750,960,620] },
    'brotteaux': { p: [1150, 930], l: 'Brotteaux', a: [960,750,1300,780,1380,900,1380,1080,920,1100,930,900] },
    'part-dieu': { p: [1180, 1250], l: 'Part-Dieu', a: [920,1100,1380,1080,1420,1500,1150,1450,880,1450,900,1300] },
    'guillotiere': { p: [1080, 1680], l: 'Guillotière', a: [880,1450,1150,1450,1380,1550,1380,1950,1050,2000,900,1900,700,1800,780,1650] },
    'presquile': { p: [730, 1400], l: "Presqu'île", a: [660,1000,900,1000,900,1300,860,1500,760,1650,640,1720,560,1640,620,1450,650,1250] },
    'vieux-lyon': { p: [480, 1460], l: 'Vieux Lyon', a: [430,1050,620,1030,650,1250,610,1450,520,1640,420,1620,400,1400,420,1200] },
    'fourviere': { p: [170, 1130], l: 'Fourvière', a: [50,1000,300,980,430,1050,420,1200,400,1400,420,1620,300,1550,100,1450,30,1200] },
    'confluence': { p: [450, 1880], l: 'Confluence', a: [300,1650,520,1640,640,1720,600,1900,540,2100,420,2250,330,2150,300,1900] },
    'gerland': { p: [760, 2260], l: 'Gerland', a: [620,1950,900,1900,1000,2050,1000,2500,600,2500,480,2350,540,2100] }
  } },
  amman: { img: 'art/plano-amman.2.webp', name: 'عمّان', cart: [215, 2405], cartLat: 'Amman', z: {
    'luweibdeh': { p: [430, 760], a: [180,520,380,420,600,480,640,650,600,900,560,1080,400,1100,230,1000,150,750] },
    'qalaa': { p: [800, 930], a: [640,560,850,520,980,600,1000,900,950,1100,800,1150,620,1100,600,900,640,650] },
    'wasat': { p: [860, 1380], a: [620,1100,800,1150,950,1100,1000,900,1050,1200,1100,1450,1000,1500,900,1650,760,1800,640,1750,580,1550,600,1300] },
    'ashrafiyeh': { p: [1160, 1750], l: 'الأشرفية', a: [1000,1450,1200,1350,1400,1400,1420,1900,1250,2000,1050,1950,950,1750,900,1650] },
    'shmeisani': { p: [720, 380], l: 'الشميساني', a: [350,250,650,180,950,250,980,450,850,520,600,480,380,420] },
    'abdoun': { p: [720, 2120], l: 'عبدون', a: [450,1950,520,1750,640,1750,760,1800,900,1650,1050,1950,1000,2350,700,2550,450,2450,400,2200] },
    'jabal-amman': { p: [330, 1460], a: [30,1150,400,1100,560,1080,620,1100,600,1300,580,1550,520,1750,450,1950,250,2050,80,1950,30,1500] }
  } },
  lisboa: { img: 'art/plano-lisboa.2.webp', name: 'Lisboa', cart: [215, 2405], z: {
    'oriente': { p: [1125, 450], l: 'Oriente', a: [915,240,1060,190,1230,190,1330,300,1330,590,1150,600,1000,580,900,480] },
    'marvila': { p: [1150, 890], a: [970,640,1180,690,1310,750,1280,950,1210,1110,1060,1080,1030,900,980,780] },
    'graca': { p: [985, 1250], l: 'Graça', a: [880,1130,1010,1150,1130,1250,1060,1400,900,1385,870,1250] },
    'mouraria': { p: [735, 1400], a: [640,1360,800,1330,880,1400,865,1520,790,1560,700,1530,620,1450] },
    'alfama': { p: [955, 1530], a: [885,1400,1065,1405,1040,1500,960,1610,910,1690,830,1650,895,1600,875,1510] },
    'chiado': { p: [480, 1600], a: [380,1470,560,1480,575,1600,590,1710,540,1780,440,1790,390,1700,360,1590] },
    'baixa': { p: [700, 1650], a: [580,1560,700,1560,815,1570,835,1650,880,1720,760,1800,700,1810,610,1720,590,1640] },
    'cais-sodre': { p: [600, 1850], l: 'Cais do Sodré', a: [500,1790,590,1730,625,1740,700,1810,745,1900,680,1960,590,1935,500,1870] },
    'lapa': { p: [150, 1760], a: [20,1600,220,1590,240,1720,320,1800,320,1880,200,1900,90,1880,20,1750] },
    'belem': { p: [190, 2090], l: 'Belém', a: [40,1960,170,1890,300,1940,310,2040,340,2200,240,2260,10,2130] }
  } },
  cambridge: { img: 'art/plano-cambridge.webp', name: 'Cambridge', cart: [224, 2420], z: {
    'chesterton': { p: [560, 600], a: [330,590,470,560,860,520,880,620,760,690,560,760,430,860,300,690] },
    'midsummer-common': { p: [1040, 925], l: 'Midsummer Common', a: [600,860,690,775,850,775,940,820,1060,915,1180,930,1290,925,1290,960,960,975,920,865,700,875] },
    'riverside': { p: [1250, 1050], a: [1180,960,1330,900,1425,890,1425,1040,1330,1060,1300,1160,1140,1160,1130,1050] },
    'trinity-street': { p: [640, 1060], l: 'Trinity Street', a: [520,900,680,880,720,980,740,1130,720,1250,640,1260,550,1180,560,1080,460,1000] },
    'market-hill': { p: [800, 1330], l: 'Market Hill', a: [560,1270,740,1240,900,1180,980,1300,870,1420,780,1440,660,1500,540,1450,540,1350] },
    'the-backs': { p: [330, 1330], l: 'The Backs', a: [250,1080,430,1080,550,1160,540,1500,440,1580,330,1580,250,1420,240,1250] },
    'regent-street': { p: [900, 1720], l: 'Regent Street', a: [720,1640,880,1540,960,1680,1040,1850,1100,1990,960,1960,860,1900,720,1790] },
    'mill-road': { p: [1200, 1600], l: 'Mill Road', a: [1120,1490,1290,1400,1420,1500,1420,1820,1200,1830,1080,1780,980,1680] },
    'newnham': { p: [150, 1690], a: [30,1520,220,1530,300,1640,300,1760,170,1870,30,1850] },
    'station': { p: [1230, 2090], l: 'Station Quarter', a: [1100,1990,1200,1980,1300,2020,1350,2090,1300,2200,1220,2290,1170,2180] }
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
  'en-c1-dog': 'ld-pie-stall', 'en-d1-pizzas': 'ld-card-room', 'en-c2-gloves': 'ld-gym', 'en-d2-boat': 'ld-houseboat', 'en-c3-keys': 'ld-locksmith', 'en-d3-tenant': 'ld-ivy-flat', 'en-b1-nobody': 'ld-canal', 'en-b1-smallprint': 'ld-riverside-flat', 'en-d4-laundrette': 'ld-laundrette', 'en-d5-confession': 'ld-archive', 'en-b2-hightable': 'ld-hall', 'en-c4-favourite': 'ld-stable', 'en-b2-grey': 'ld-mansion' };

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
    const cv = document.createElement('canvas'); cv.width = PLANO_W; cv.height = PLANO_H;
    const c = cv.getContext('2d'); c.drawImage(img, 0, 0, PLANO_W, PLANO_H);
    const D = def(); if (D.cart) { /* el nombre de la ciudad, en la cartela del plano */
      c.save(); c.fillStyle = '#4A3A26'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (hasAr(D.name)) { c.font = '700 66px Amiri, serif'; c.fillText(D.name, D.cart[0], D.cart[1] - 14); c.font = 'italic 500 28px Newsreader, Georgia, serif'; c.fillText(D.cartLat || '', D.cart[0], D.cart[1] + 40); }
      else { c.font = 'italic 600 70px Newsreader, Georgia, serif'; c.fillText(D.name, D.cart[0], D.cart[1] + 4); }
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
    const cv = paint(img, zs), W = el.clientWidth, H = el.clientHeight, k = W * (el.classList.contains('pl-mini') ? 1.6 : 1.15) / PLANO_W;
    const f = zs.find(z => z.cur) || zs[0];
    const ox = Math.min(0, Math.max(W - PLANO_W * k, W / 2 - f.p[0] * k)), oy = Math.min(0, Math.max(H - PLANO_H * k, H * .46 - f.p[1] * k));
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
    const v = view(), W = v.clientWidth, H = v.clientHeight, w = PLANO_W * M.s, h = PLANO_H * M.s, low = M.sel ? H * .5 : 0;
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
    const g = cv.getContext('2d'), w = PLANO_W * M.s, h = PLANO_H * M.s;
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
    const v = view(); M.fit = (M.embed ? Math.max : Math.min)(v.clientWidth / PLANO_W, v.clientHeight / PLANO_H); /* en el despacho el plano siempre cubre la pantalla */
    const s = M.fit, x = (v.clientWidth - PLANO_W * s) / 2, y = (v.clientHeight - PLANO_H * s) / 2;
    if (fly) flyTo(s, x, y); else { Object.assign(M, { s, x, y }); draw(true); }
  }

  /* Despliegue en acordeón, como un plano de papel */
  function unfold(done) {
    const v = view(), N = 4, w = PLANO_W * M.s, h = PLANO_H * M.s, ph = h / N, layer = document.createElement('div');
    layer.className = 'pl-fold'; layer.style.cssText = `left:${M.x}px;top:${M.y}px;width:${w}px;height:${h}px`;
    let parent = layer; const parts = [];
    for (let i = 0; i < N; i++) {
      const p = document.createElement('div'); p.className = 'pl-part'; p.style.cssText = `width:${w}px;height:${ph + .6}px;top:${i ? ph : 0}px`;
      const cv = document.createElement('canvas'), r = Math.min(2, devicePixelRatio || 1); cv.width = w * r; cv.height = (ph + .6) * r;
      cv.getContext('2d').drawImage(M.canvas, 0, i * PLANO_H / N, PLANO_W, PLANO_H / N, 0, 0, cv.width, cv.height);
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
