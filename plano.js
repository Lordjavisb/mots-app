/* Plano dinámico de los casos: franja plegada en la pestaña Plan que se abre a pantalla completa.
   Coordenadas en píxeles de la imagen (1449 × 2576). Para una ciudad nueva: imagen art/plano-x.webp y una entrada aquí. */
const PLANO_W = 1449, PLANO_H = 2576;
const PLANOS = {
  lyon: { img: 'art/plano-lyon.webp', name: 'Lyon', z: {
    'croix-rousse': { p: [560, 650], l: 'Croix-Rousse', a: [470,270,600,430,700,440,860,480,940,600,880,800,860,1010,690,1030,600,985,430,975,360,960,300,870,225,750,225,640,290,500,370,330] },
    'tete-dor': { p: [1225, 660], l: "Tête d'Or", a: [1385,395,1385,850,1270,850,1040,690,1090,570,1200,450] },
    'brotteaux': { p: [1130, 980], l: 'Brotteaux', a: [1030,710,1270,860,1380,1010,1360,1175,965,1175,955,1000,975,830] },
    'part-dieu': { p: [1185, 1350], l: 'Part-Dieu', a: [965,1190,1365,1190,1400,1650,1240,1590,940,1440,960,1330] },
    'guillotiere': { p: [1050, 1660], l: 'Guillotière', a: [935,1465,1380,1680,1350,1900,1280,2010,1180,2020,1030,1870,780,1760,860,1590] },
    'presquile': { p: [735, 1450], l: "Presqu'île", a: [730,1040,870,1020,870,1200,850,1390,770,1560,690,1690,540,1620,600,1450,690,1320,715,1180] },
    'vieux-lyon': { p: [575, 1245], l: 'Vieux Lyon', a: [170,820,230,960,300,1070,440,1090,600,1060,650,1130,640,1270,560,1440,470,1580,345,1680,345,1600,400,1450,520,1330,560,1180,540,1090,300,1090,230,1000] },
    'fourviere': { p: [300, 1210], l: 'Fourvière', a: [180,880,230,1010,290,1095,540,1100,555,1180,510,1320,400,1440,330,1560,200,1480,100,1300,100,1000] },
    'confluence': { p: [470, 1870], l: 'Confluence', a: [480,1640,670,1720,620,1860,420,2160,425,2260,370,2200,320,2060,315,1900,360,1760] },
    'gerland': { p: [800, 2080], l: 'Gerland', a: [740,1800,960,1870,1060,1990,1080,2350,960,2420,600,2420,560,2360,560,2100,640,1960] }
  } },
  amman: { img: 'art/plano-amman.webp', name: 'عمّان', z: {
    'luweibdeh': { p: [440, 700], a: [310,480,480,440,640,480,650,620,590,740,590,870,540,970,420,1010,290,960,230,780,220,650] },
    'qalaa': { p: [775, 890], a: [660,600,780,530,880,620,940,700,900,850,930,1000,920,1100,830,1170,740,1140,660,960,650,850,590,760] },
    'wasat': { p: [850, 1390], a: [980,600,1090,620,1040,800,1060,1000,1160,1090,1040,1230,1080,1350,1030,1460,900,1560,800,1750,620,1850,560,2010,510,1980,530,1800,600,1680,720,1560,760,1350,640,1160,720,1150,850,1180,940,1080,910,860,940,700] },
    'ashrafiyeh': { p: [1150, 1780], l: 'الأشرفية', a: [1010,1500,1290,1440,1390,1700,1350,2000,1160,2150,960,2020,1040,1760] },
    'shmeisani': { p: [720, 290], l: 'الشميساني', a: [460,150,960,110,1010,340,900,470,700,520,480,430] },
    'abdoun': { p: [640, 2260], l: 'عبدون', a: [420,2060,800,2010,950,2150,900,2450,560,2500,380,2350] },
    'jabal-amman': { p: [420, 1370], a: [150,1160,330,1190,560,1190,750,1300,700,1430,620,1560,400,1600,480,1700,400,1900,330,2000,220,1880,210,1620,100,1500,80,1250] }
  } }
};
/* Ilustración de la tarjeta: el sitio más propio de cada caso, no la redacción donde empiezan casi todos */
const PLANO_ART = { 'c1-boulangerie': 'rue-boulangerie', 'c2-traboule': 'traboule', 'c3-pasteur': 'hall', 'c4-rapport': 'maquette', 'c5-archives': 'archives',
  'd1-horloge': 'antiquaire', 'd2-violon': 'theatre', 'd3-chien': 'parc-lac', 'd4-consignes': 'consignes', 'd5-lettre': 'typo',
  'ar-c1-mataam': 'amman-rue', 'ar-d2-haqiba': 'funduq', 'ar-d1-daftar': 'makhbaz', 'ar-c2-rasm': 'zuhur', 'ar-c3-umla': 'qalaa',
  'ar-c4-sinama': 'sinama', 'ar-d3-daraj': 'daraj',
  'ar-c5-wazifa': 'wakala', 'ar-d4-suwar': 'nakhil-mamarr', 'ar-d5-makhtut': 'maktaba', 'ar-c6-maa': 'madrasa' };

const Plano = (() => {
  const M = { open: false, s: 1, x: 0, y: 0, fit: 1, el: null, canvas: null, sel: null, imgs: {} };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const def = () => PLANOS[(C.index && C.index.map) || 'lyon'];
  const loadImg = src => M.imgs[src] || (M.imgs[src] = new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete M.imgs[src]; ko(new Error(src)); }; i.src = src; }));
  const zones = () => {
    const s = loadCases(), z = def().z, lead = leadCase(s);
    return C.index.districts.filter(d => z[d.id] && d.cases.length).map(d => {
      const cs = d.cases.map(k => ({ k, st: caseState(k, s), p: s.progress[k.id] || {} }));
      const st = cs.every(c => c.st === 'done') ? 'done' : cs.some(c => c.st !== 'locked' && c.st !== 'soon') ? 'open' : 'locked';
      return { d, cs, st, ...z[d.id], label: z[d.id].l || (d.pin && d.pin.label) || d.name, cur: !!lead && lead.d.id === d.id && st !== 'done' };
    });
  };
  /* Pinta el plano una vez: barrios bloqueados apagados, resueltos con el color más vivo */
  function paint(img, zs) {
    const cv = document.createElement('canvas'); cv.width = PLANO_W; cv.height = PLANO_H;
    const c = cv.getContext('2d'); c.drawImage(img, 0, 0, PLANO_W, PLANO_H);
    const fill = (a, op, color, blur) => { /* solo se ve la sombra: así el borde queda difuminado */
      c.save(); c.globalCompositeOperation = op; c.shadowColor = color; c.shadowBlur = blur; c.shadowOffsetX = 4000;
      c.fillStyle = '#000'; c.beginPath();
      for (let i = 0; i < a.length; i += 2) c.lineTo(a[i] - 4000, a[i + 1]);
      c.closePath(); c.fill(); c.restore();
    };
    zs.forEach(z => {
      if (z.st === 'locked') { fill(z.a, 'saturation', 'rgba(128,128,128,.92)', 22); fill(z.a, 'source-over', 'rgba(230,226,216,.36)', 22); }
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
  const roleName = r => r === 'detective' ? 'caso de detective' : 'caso de periodista';
  const pinHtml = (z, tag) => `<${tag} class="pl-pin pl-${z.st} pl-r-${zoneRole(z)}${z.cur ? ' pl-cur' : ''}" data-z="${esc(z.d.id)}"${tag === 'button' ? ` type="button" aria-label="${esc(z.d.name + ', ' + roleName(zoneRole(z)) + (z.st === 'locked' ? ', bloqueado' : z.st === 'done' ? ', resuelto' : ''))}"` : ''}>
      <span class="pl-dot"><svg viewBox="0 0 24 24" width="${z.st === 'locked' ? 15 : 19}" height="${z.st === 'locked' ? 15 : 19}" aria-hidden="true">${pinGlyph(z)}</svg></span>
      <span class="pl-name"${hasAr(z.label) ? ' lang="ar"' : ''}>${esc(z.label)}${typeof romRaw === 'function' && romRaw(z.label) ? `<small class="pl-rom" lang="ar-Latn">${esc(romRaw(z.label))}</small>` : ''}</span></${tag}>`;

  /* Lista de casos dentro del plano */
  function listHtml() {
    const ORD = ['Alif', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const rows = zonesNow.flatMap(z => z.cs.map(c => ({ z, ...c }))).filter(r => r.st !== 'soon')
      .sort((a, b) => ORD.indexOf(a.k.level || a.z.d.level) - ORD.indexOf(b.k.level || b.z.d.level) || ((a.k.role === 'detective') - (b.k.role === 'detective')));
    const stTxt = { going: 'En curso', done: 'Resuelto', locked: 'Bloqueado', open: '' };
    return `<button type="button" class="pl-x" data-pl="nolist" aria-label="Cerrar la lista">✕</button><p class="pl-list-h">Casos</p><ul class="pl-list">${rows.map(r => {
      const role = r.k.role === 'detective' ? 'detective' : 'periodista';
      return `<li><button type="button" class="pl-li pl-li-${r.st}" data-plz="${esc(r.z.d.id)}"><span class="pl-li-ic pl-r-${role}"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">${ROLE_ICON[role]}</svg></span>
        <span class="pl-li-main"><b ${cla()}>${esc(r.k.title)}</b>${rom(r.k.title) ? `<small class="pl-li-rom" lang="ar-Latn">${rom(r.k.title).replace(/<[^>]+>/g, '')}</small>` : ''}<small>${role === 'detective' ? 'Detective' : 'Periodista'} · <span ${cla()}>${esc(r.z.d.name)}</span> (${esc(r.k.level || r.z.d.level)})</small></span>
        ${stTxt[r.st] ? `<span class="pl-li-st">${stTxt[r.st]}</span>` : ''}</button></li>`; }).join('')}</ul>`;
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
    M.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, M.x));
    M.y = h <= H ? (M.sel ? Math.min(0, Math.max(-h * .6, M.y)) : (H - h) / 2) : Math.min(0, Math.max(H - h - low, M.y));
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
    drawPins(g, v.clientWidth, v.clientHeight);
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
      if (M.sel === z.d.id) { g.strokeStyle = '#1B2333'; g.lineWidth = 3; g.beginPath(); g.arc(x, cy, r + 4, 0, 7); g.stroke(); }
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
    };
    if (now) go(); else raf = requestAnimationFrame(go);
  }
  /* Avisos en el borde para los barrios con casos abiertos que quedan fuera de la vista */
  function edges() {
    const box = M.el.querySelector('.pl-edges'); if (!box) return;
    const v = view(), W = v.clientWidth, H = v.clientHeight, ins = M.insets ? M.insets() : { top: 0, bottom: 0 };
    const top = ins.top, bot = H - ins.bottom, m = 26, cx = W / 2, cy = (top + bot) / 2;
    [...box.children].forEach(el => {
      const z = zonesNow.find(q => q.d.id === el.dataset.z), x = z.p[0] * M.s + M.x, y = z.p[1] * M.s + M.y;
      const inside = x > -10 && x < W + 10 && y > top - 10 && y < bot + 4;
      if (inside || M.sel || bot - top < 120) { el.hidden = true; return; }
      const dx = x - cx, dy = y - cy, hw = W / 2 - m, hh = (bot - top) / 2 - m, t = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
      el.hidden = false; el.style.transform = `translate3d(${cx + dx * t}px,${cy + dy * t}px,0)`;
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
      return `<article class="pl-case pl-case-${st}"><img src="${esc(artSrc(PLANO_ART[k.id] || 'cafe'))}" alt="" width="1280" height="800">
        <div class="pl-case-in"><p class="pl-kick"><span ${cla()}>${esc(z.d.name)}</span>${typeof romRaw === 'function' && romRaw(z.d.name) ? ` <span class="pl-krom" lang="ar-Latn">${esc(romRaw(z.d.name))}</span>` : ''} · ${k.role === 'detective' ? 'Detective' : 'Periodista'} (${esc(k.level || z.d.level)})${st === 'done' ? ` <span class="stars-s" aria-label="${best} de 3 estrellas">${'★'.repeat(best)}${'☆'.repeat(3 - best)}</span>` : ''}</p>
        <h3 ${cla()}>${esc(k.title)}</h3>${rom(k.title) ? `<p class="fiche-rom"${ra()}>${rom(k.title)}</p>` : ''}
        ${act ? `<button type="button" class="btn-primary" data-plcase="${esc(k.id)}">${st === 'going' ? bt('caseCont') : st === 'done' ? bt('replay') : bt('caseStart')}</button>`
          : st === 'locked' ? `<p class="pl-lock">${lockText(lv)}. ${lockCount(lv)}</p><button type="button" class="btn-primary" data-pltrain="${esc(lv)}">${bt('map')} ${esc(lv)}</button>`
          : '<p class="pl-lock">En preparación</p>'}</div></article>`;
    }).join('');
  }
  function select(id) {
    const z = zonesNow.find(q => q.d.id === id); if (!z) return;
    M.sel = id;
    const card = M.el.querySelector('.pl-card'); card.innerHTML = `<button type="button" class="pl-x" data-pl="unsel" aria-label="Cerrar la ficha">✕</button><div class="pl-cases${z.cs.length > 1 ? ' many' : ''}">${cardHtml(z)}</div>`;
    card.hidden = false; void card.offsetHeight; card.classList.add('on'); M.el.classList.add('has-sel');
    M.el.querySelectorAll('.pl-pin').forEach(p => p.classList.toggle('pl-sel', p.dataset.z === id));
    const v = view(), s = M.fit * 2.1, room = Math.max(120, v.clientHeight - card.offsetHeight);
    flyTo(s, v.clientWidth / 2 - z.p[0] * s, room * .5 - z.p[1] * s);
  }
  function unselect() {
    if (!M.sel) return; M.sel = null; M.el.classList.remove('has-sel');
    const card = M.el.querySelector('.pl-card'); card.classList.remove('on'); setTimeout(() => { if (!M.sel) card.hidden = true; }, 260);
    M.el.querySelectorAll('.pl-sel').forEach(p => p.classList.remove('pl-sel'));
    fitView(true);
  }
  function fitView(fly) {
    const v = view(); M.fit = Math.min(v.clientWidth / PLANO_W, v.clientHeight / PLANO_H);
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
    gestures(view()); fitView(); el.querySelector('.pl-back').focus({ preventScroll: true });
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
  async function mountHome(host, insets) {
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
    if (c) { const s2 = M.fit * 1.2; Object.assign(M, { s: s2, x: v.clientWidth / 2 - c.p[0] * s2, y: (v.clientHeight - 190) * .5 - c.p[1] * s2 }); draw(true); }
  }
  function unmountHome() {
    if (!M.embed) return; M.tok = (M.tok || 0) + 1;
    cancelAnimationFrame(anim); M.open = M.embed = false; M.sel = null;
    if (M.el) M.el.remove(); M.el = null;
    if (M.canvas) { M.canvas.width = M.canvas.height = 0; M.canvas = null; }
  }
  function showList() { if (!M.el) return; if (M.sel) unselect(); const lb = M.el.querySelector('.pl-listbox'); lb.innerHTML = listHtml(); lb.hidden = false; void lb.offsetHeight; lb.classList.add('on'); }
  function focusZone(id) { if (M.el) select(id); }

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
  return { stripHtml, mountStrip, open, close, redraw, mountHome, unmountHome, showList, focusZone };
})();
/* Si la app se restauró en la pestaña Plan antes de cargar este archivo, se vuelve a pintar */
if (typeof C !== 'undefined' && C.index && C.tab === 'plan' && !document.getElementById('plStrip')) renderCases();
