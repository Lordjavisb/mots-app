/* Mi análisis: tu perfil en cada idioma, al estilo de la ficha de un jugador.
   Cada respuesta suma a una destreza (radar), al tema de su lección (atributos 1-20) y al día (constancia).
   Lo hecho antes de existir este registro se estima con las estrellas de cada lección, con menos peso. */
const AN_SK = [['voc', 'Vocabulario'], ['gram', 'Gramática'], ['ord', 'Sintaxis'], ['comp', 'Comprensión'], ['oido', 'Oído'], ['escr', 'Escritura']];
const AN_NAME = { fr: 'Français', ar: 'العربية', pt: 'Português', en: 'English' };
const AN = { lang: null, units: {}, tok: 0 };
const AN_MINI = 'mots.an.mini';

function anSkill(ex) {
  switch (ex.type) {
    case 'listen': return 'oido';
    case 'order': return 'ord';
    case 'translate': case 'reformulate': return 'escr';
    case 'gap': return 'gram';
    case 'match': return 'voc';
    case 'spot': return 'comp';
  }
  if (ex._passage) return 'comp';
  return (ex._tags || []).length ? 'gram' : 'voc';
}
function anAdd(p, lang, sk, ok, n, fk) {
  p.an = p.an || {};
  const a = p.an[lang] = p.an[lang] || { s: {}, f: {}, d: {} };
  const add = (o, k) => { const v = o[k] || (o[k] = [0, 0]); v[0] = Math.round((v[0] + ok) * 100) / 100; v[1] += n; };
  add(a.s, sk);
  if (fk) add(a.f, fk);
  add(a.d, dayStr(new Date()));
  const days = Object.keys(a.d).sort();
  days.slice(0, Math.max(0, days.length - 60)).forEach(k => delete a.d[k]);
}
/* Una respuesta de lección, repaso o caso */
function anRecord(ex, val, n) {
  try {
    const p = loadProgress(), id = String(ex._id || '');
    const lang = /^(fr|ar|pt|en)-/.test(id) ? id.slice(0, 2) : curLang();
    const fk = !ex._case && /^(fr|ar|pt|en)-[^/]+\/[^/]+\/\d+$/.test(id) ? id.replace(/\/\d+$/, '') : null;
    anAdd(p, lang, anSkill(ex), val, n === undefined ? 1 : n, fk);
    saveProgress(p);
  } catch (e) { /* sin almacenamiento */ }
}
/* Una partida terminada de los juegos de vocabulario */
function anGame(st) {
  try {
    if (!st || !AN_NAME[st.lang]) return;
    let sk = 'voc', ok, n;
    if (st.kind === 'reloj') { sk = 'gram'; ok = st.score; n = st.total; }
    else if (st.kind === 'solar') return;
    else if (st.kind === 'letras' || st.kind === 'unir') { ok = st.score || 0; n = (st.items || st.list || []).length || ok; }
    else { ok = st.gaveUp || (st.kind === 'oculta' && !st.won) ? 0 : 1; n = 1; }
    if (!n) return;
    const p = loadProgress(); anAdd(p, st.lang, sk, ok, n, null); saveProgress(p);
  } catch (e) { /* sin almacenamiento */ }
}

/* Aciertos → escala 1-20. Con pocas respuestas la nota tira hacia la media y se muestra como horquilla, como un ojeador que aún no te conoce */
function anScore(v) {
  if (!v || !v[1]) return null;
  const K = 3, n = v[1], val = 1 + 19 * (v[0] + K * 0.55) / (n + K);
  const r = n >= 12 ? 0 : Math.max(1, Math.round(6 / Math.sqrt(n + 1)));
  const x = Math.max(1, Math.min(20, Math.round(val)));
  return { v: x, lo: Math.max(1, x - r), hi: Math.min(20, x + r), n };
}
const anCol = v => v >= 16 ? '#1E7A4C' : v >= 11 ? '#5B8A2C' : v >= 6 ? '#B5781A' : '#B4533C';
const anNum = s => s.lo === s.hi ? String(s.v) : `${s.lo}–${s.hi}`;

/* Datos de un idioma: lo registrado más la estimación de lecciones anteriores al registro */
function anData(lang, units) {
  const p = loadProgress(), a = (p.an && p.an[lang]) || { s: {}, f: {}, d: {} };
  const s = {}, f = {}, est = { n: 0 };
  for (const [k, v] of Object.entries(a.s)) s[k] = v.slice();
  for (const [k, v] of Object.entries(a.f)) f[k] = v.slice();
  if (units) for (const u of units) for (const l of u.lessons) {
    const k = u.id + '/' + l.id, pr = (p.lessons || {})[k];
    if (!pr || !pr.plays || pr.skipped || a.f[k]) continue;
    const r = pr.best || (pr.stars || 0) / 3;
    f[k] = [r * 3, 3]; est.n++;
    l.exercises.forEach(ex => { const sk = anSkill(Object.assign({ _passage: l.passage || l.lines, _tags: l.tags }, ex)); const v = s[sk] || (s[sk] = [0, 0]); v[0] += r * 0.5; v[1] += 0.5; });
  }
  return { s, f, d: a.d, est: est.n, live: Object.values(a.s).reduce((q, v) => q + v[1], 0) };
}
async function anUnits(lang) {
  if (AN.units[lang]) return AN.units[lang];
  const idx = await fetchJson('index.json'), c = idx.courses.find(x => x.lang === lang || x.id === lang);
  if (!c) return [];
  const out = [];
  for (const lv of c.levels) for (const f of lv.units) {
    try { const u = await fetchJson(f); u._lv = lv.id; u._f = f; out.push(u); } catch (e) { /* unidad que no carga */ }
  }
  return (AN.units[lang] = out);
}

/* ---------- Dibujos ---------- */
/* Radar a rotulador: seis destrezas, la más floja rodeada en rojo */
function anRadar(sc, color, weak) {
  const W = 340, H = 286, cx = 170, cy = 143, R = 88, N = AN_SK.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const f = ([x, y]) => x.toFixed(1) + ',' + y.toFixed(1);
  const poly = r => AN_SK.map((_, i) => f(pt(i, r))).join(' ');
  let g = [5, 10, 15, 20].map(v => `<polygon points="${poly(R * v / 20)}" fill="none" stroke="#9AA6B5" stroke-opacity="${v === 20 ? .75 : .35}" stroke-width="${v === 20 ? 1.6 : 1}" stroke-linejoin="round"/>`).join('');
  g += AN_SK.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#9AA6B5" stroke-opacity=".4"/>`; }).join('');
  const have = AN_SK.filter(([k]) => sc[k]).length;
  if (have >= 3) {
    g += `<polygon points="${AN_SK.map(([k], i) => f(pt(i, R * (sc[k] ? sc[k].v : 1) / 20))).join(' ')}" fill="${color}" fill-opacity=".18" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    g += AN_SK.map(([k], i) => sc[k] ? `<circle cx="${pt(i, R * sc[k].v / 20)[0].toFixed(1)}" cy="${pt(i, R * sc[k].v / 20)[1].toFixed(1)}" r="4" fill="${color}"/>` : '').join('');
  } else g += `<polygon points="${[13, 9, 15, 7, 11, 14].map((v, i) => f(pt(i, R * v / 20))).join(' ')}" fill="none" stroke="#B03A2E" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 5"/>`;
  g += AN_SK.map(([k, name], i) => {
    const [x, y] = pt(i, R + 12), s = sc[k], anc = Math.abs(x - cx) < 4 ? 'middle' : x < cx ? 'end' : 'start';
    const y0 = y < cy - R * .6 ? y - 14 : y > cy + R * .6 ? y + 4 : y - 6;
    let out = `<text x="${x.toFixed(1)}" y="${y0.toFixed(1)}" text-anchor="${anc}" class="an-ax">${name}</text><text x="${x.toFixed(1)}" y="${(y0 + 21).toFixed(1)}" text-anchor="${anc}" class="an-axv" fill="${s ? anCol(s.v) : '#8E97A3'}">${s ? anNum(s) : '—'}</text>`;
    if (k === weak) { const w = name.length * 8.2 + 18, ex = anc === 'middle' ? x : anc === 'end' ? x - w / 2 + 9 : x + w / 2 - 9; out += `<ellipse class="an-circ" data-weak cx="${ex.toFixed(1)}" cy="${(y0 + 5).toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="24" transform="rotate(-4 ${ex.toFixed(1)} ${(y0 + 5).toFixed(1)})"/>`; }
    return out;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Destrezas de 1 a 20: ${AN_SK.map(([k, n]) => `${n} ${sc[k] ? anNum(sc[k]) : 'sin datos'}`).join(', ')}">${g}</svg>`;
}
/* Anillos del curso: niveles por dentro y lecciones por fuera, del gris (sin hacer) al color del idioma (tres estrellas) */
function anSun(units, color, lang) {
  const p = loadProgress(), W = 300, c = W / 2, lv = [...new Set(units.map(u => u._lv))];
  const arc = (r0, r1, a0, a1) => {
    const P = (r, a) => [c + Math.cos(a) * r, c + Math.sin(a) * r].map(n => n.toFixed(2)).join(' '), big = a1 - a0 > Math.PI ? 1 : 0;
    return `M${P(r1, a0)}A${r1} ${r1} 0 ${big} 1 ${P(r1, a1)}L${P(r0, a1)}A${r0} ${r0} 0 ${big} 0 ${P(r0, a0)}Z`;
  };
  const fill = st => st >= 3 ? color : st === 2 ? `color-mix(in srgb,${color} 60%,#fff)` : st === 1 ? `color-mix(in srgb,${color} 28%,#fff)` : '#E4E1D8';
  const gap = 0.014, A0 = -Math.PI / 2, per = 2 * Math.PI / (lv.length || 1), stars = k => { const v = (p.lessons || {})[k]; return v && !v.skipped ? v.stars || 0 : 0; };
  let g = '', done = 0, tot = 0;
  lv.forEach((id, li) => {
    const us = units.filter(u => u._lv === id), a0 = A0 + li * per, a1 = a0 + per;
    const st = us.flatMap(u => u.lessons.map(l => stars(u.id + '/' + l.id))), avg = st.reduce((q, v) => q + v, 0) / (st.length || 1);
    g += `<path d="${arc(50, 84, a0 + gap, a1 - gap)}" fill="${fill(Math.round(avg))}"/>`;
    const m = (a0 + a1) / 2;
    g += `<text x="${(c + Math.cos(m) * 67).toFixed(1)}" y="${(c + Math.sin(m) * 67 + 7).toFixed(1)}" text-anchor="middle" class="an-lv" fill="${avg >= 1.5 ? '#fff' : '#4A4F5A'}">${id}</text>`;
    const ls = us.flatMap(u => u.lessons.map(l => u.id + '/' + l.id));
    ls.forEach((k, i) => { const s = stars(k), c0 = a0 + i * per / ls.length, c1 = c0 + per / ls.length; tot++; if (s) done++; g += `<path d="${arc(90, 144, c0 + gap * .5, c1 - gap * .5)}" fill="${fill(s)}"/>`; });
  });
  const pct = tot ? Math.round(100 * done / tot) : 0;
  g += `<text x="${c}" y="${c + 13}" text-anchor="middle" class="an-pct">${pct}%</text>`;
  return { svg: `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Curso: ${done} de ${tot} lecciones hechas">${g}</svg>`, done, tot, pct };
}
function anDays(d, color) {
  const out = [];
  for (let i = 13; i >= 0; i--) { const t = new Date(); t.setDate(t.getDate() - i); out.push([t, (d || {})[dayStr(t)] || [0, 0]]); }
  const mx = Math.max(10, ...out.map(([, v]) => v[1])), W = 320, H = 118, bw = W / 14;
  const g = out.map(([t, v], i) => {
    const h = v[1] ? Math.max(5, (H - 44) * v[1] / mx) : 3, x = i * bw + 3, y = H - 22 - h, r = v[1] ? v[0] / v[1] : 0;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${v[1] ? color : '#D6D2C7'}" fill-opacity="${v[1] ? (.3 + .7 * r).toFixed(2) : 1}"/>`
      + (v[1] ? `<text x="${(x + (bw - 6) / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" class="an-dv">${Math.round(100 * r)}</text>` : '')
      + `<text x="${(x + (bw - 6) / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" class="an-dd">${'DLMXJVS'[t.getDay()]}</text>`;
  }).join('');
  return { svg: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Últimos 14 días: porcentaje de acierto por día">${g}</svg>`, act: out.filter(([, v]) => v[1]).length };
}
/* Miniatura para la tablilla del despacho: el último perfil calculado, sin cargar el curso */
function anMini(lang) {
  let sc = null;
  try { sc = (JSON.parse(localStorage.getItem(AN_MINI)) || {})[lang] || null; } catch (e) { sc = null; }
  if (!sc) { const d = anData(lang, null); sc = {}; for (const [k] of AN_SK) { const s = anScore(d.s[k]); if (s) sc[k] = s.v; } }
  const c = 50, R = 38, N = AN_SK.length, color = (LANGS[lang] || LANGS.fr).accent;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return (c + Math.cos(a) * r).toFixed(1) + ',' + (c + Math.sin(a) * r).toFixed(1); };
  const poly = r => AN_SK.map((_, i) => pt(i, r)).join(' ');
  const have = AN_SK.filter(([k]) => sc[k]).length, vals = have >= 3 ? AN_SK.map(([k]) => sc[k] || 3) : [14, 9, 16, 8, 12, 15];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${poly(R)}" fill="none" stroke="#7D8794" stroke-width="1.2"/><polygon points="${poly(R / 2)}" fill="none" stroke="#B3BAC4" stroke-width=".9"/>${AN_SK.map((_, i) => `<line x1="50" y1="50" x2="${pt(i, R).split(',')[0]}" y2="${pt(i, R).split(',')[1]}" stroke="#B3BAC4" stroke-width=".8"/>`).join('')}<polygon points="${AN_SK.map((_, i) => pt(i, R * vals[i] / 20)).join(' ')}" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
}

/* ---------- Panel de la pizarra (a la izquierda de los idiomas) ---------- */
const anPanel = () => '<div class="mesa-p an-p" style="left:0"><div class="mesa-in" id="anIn"></div></div>';
const anLevelKey = lang => lang === 'fr' ? LEVEL_KEY : LEVEL_KEY + '.' + lang;
async function anFill(lang) {
  const box = $('#anIn'); if (!box) return;
  AN.lang = lang = AN_NAME[lang] ? lang : 'fr';
  const tok = ++AN.tok, color = LANGS[lang].accent;
  const tabs = `<div class="an-tabs" role="tablist" aria-label="Idioma del análisis" style="${mesaU(22, 76, 0)}">${Object.keys(AN_NAME).filter(l => LANGS[l] && UL.offers(l)).map(l => `<button type="button" role="tab" class="an-tab${l === lang ? ' on' : ''}" data-anl="${l}" aria-selected="${l === lang}" style="--c:${LANGS[l].accent}" lang="${l}">${AN_NAME[l]}</button>`).join('')}</div>`;
  if (!AN.units[lang]) box.innerHTML = tabs;
  let units = [];
  try { units = await anUnits(lang); } catch (e) { units = []; }
  if (tok !== AN.tok || !$('#anIn')) return;
  const d = anData(lang, units), sc = {};
  for (const [k] of AN_SK) { const s = anScore(d.s[k]); if (s) sc[k] = s; }
  try { const m = JSON.parse(localStorage.getItem(AN_MINI)) || {}; m[lang] = Object.fromEntries(Object.entries(sc).map(([k, v]) => [k, v.v])); localStorage.setItem(AN_MINI, JSON.stringify(m)); } catch (e) { /* sin almacenamiento */ }
  const rated = AN_SK.filter(([k]) => sc[k] && sc[k].n >= 3), weak = rated.length >= 3 ? rated.sort((a, b) => sc[a[0]].v - sc[b[0]].v)[0][0] : null;
  /* Temas: uno por lección practicada. Qué repasar = los más flojos con datos suficientes; dominados = los más altos */
  const attrs = [];
  units.forEach(u => u.lessons.forEach((l, idx) => { const s = anScore(d.f[u.id + '/' + l.id]); if (s) attrs.push({ name: l.focus || l.title, lv: u._lv, s, f: u._f, idx, skills: l.exercises.map(ex => anSkill(Object.assign({ _passage: l.passage || l.lines, _tags: l.tags }, ex))) }); }));
  const sure = attrs.filter(a => a.s.n >= 2);
  /* a igual nota, primero el tema que más pesa en tu destreza más floja */
  const wk = a => weak ? a.skills.filter(s => s === weak).length / a.skills.length : 0;
  const rep = sure.filter(a => a.s.v <= 14).sort((a, b) => a.s.v - b.s.v || wk(b) - wk(a) || b.s.n - a.s.n).slice(0, 3);
  const top = sure.filter(a => a.s.v >= 12 && !rep.includes(a)).sort((a, b) => b.s.v - a.s.v || b.s.n - a.s.n).slice(0, 3);
  const p = loadProgress(), hoy = dayStr(new Date());
  const due = Object.entries(p.srs || {}).filter(([id, v]) => v.due <= hoy && langOfId(id) === lang).length;
  const sun = anSun(units, color, lang), days = anDays(d.d, color), skN = k => (AN_SK.find(x => x[0] === k) || [0, ''])[1];
  const item = a => `<li><button type="button" data-anrep="${esc(a.f)}" data-ani="${a.idx}" data-anlv="${a.lv}"><span class="an-t">${esc(a.name)}</span><span class="an-lv2">${a.lv}</span><b style="color:${anCol(a.s.v)}">${anNum(a.s)}</b></button></li>`;
  const empty = !d.live && !d.est;
  const repHtml = empty ? '<p class="an-vacio">Haz unas lecciones y aquí te diré qué repasar.</p>'
    : `<ul>${due ? `<li><button type="button" data-anrev="${lang}"><span class="an-t">Tus errores pendientes</span><b class="an-due">${due}</b></button></li>` : ''}${rep.slice(0, due ? 2 : 3).map(item).join('')}</ul>${!rep.length && !due ? '<p class="an-vacio">Nada flojo por ahora: sigue la ruta.</p>' : ''}`;
  box.innerHTML = `${tabs}
    <div class="an-radar" style="${mesaU(36, 104, .08)}">${anRadar(sc, color, weak)}</div>
    <div class="an-nota" style="${mesaU(298, 352, .2)}">${empty ? 'sin datos<br>aún' : weak ? `flojea:<br>${skN(weak).toLowerCase()}` : 'pocos datos<br>aún'}</div>
    <section class="an-posit an-rep" style="${mesaU(14, 420, .3)};--r:-2deg" aria-label="Qué repasar"><span class="an-pin" aria-hidden="true"></span><h3>Qué repasar</h3>${repHtml}</section>
    <section class="an-posit an-top" style="${mesaU(228, 422, .32)};--r:2.4deg" aria-label="Puntos fuertes"><span class="an-pin" aria-hidden="true"></span><h3>Puntos fuertes</h3>${top.length ? `<ul>${top.map(a => `<li><span class="an-t">${esc(a.name)}</span><span class="an-lv2">${a.lv}</span><b style="color:${anCol(a.s.v)}">${anNum(a.s)}</b></li>`).join('')}</ul>` : '<p class="an-vacio">Aún nada por encima de 12.</p>'}</section>
    <figure class="an-hoja" style="${mesaU(22, 636, .62)};--r:-1.5deg"><span class="an-cinta" aria-hidden="true"></span>${sun.svg}<figcaption>${sun.done} de ${sun.tot} lecciones</figcaption></figure>
    <figure class="an-ticket" style="${mesaU(214, 664, .64)};--r:1.8deg"><figcaption>Últimos 14 días <small>% de acierto</small></figcaption>${days.svg}</figure>
    <svg class="an-hilo" aria-hidden="true"></svg>`;
  requestAnimationFrame(anHilo);
}
/* Hilo rojo de la destreza más floja a la nota de qué repasar */
function anHilo() {
  const pan = $('#anIn'), svg = pan && pan.querySelector('.an-hilo'); if (!svg) return;
  const a = pan.querySelector('[data-weak]'), b = pan.querySelector('.an-rep .an-pin');
  const R = pan.getBoundingClientRect(); svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
  if (!a || !b) { svg.innerHTML = ''; return; }
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const x1 = ra.left + ra.width / 2 - R.left, y1 = ra.bottom - R.top - 4, x2 = rb.left + rb.width / 2 - R.left, y2 = rb.top + rb.height / 2 - R.top;
  svg.innerHTML = `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 40} ${x2} ${y2}"/>`;
}
addEventListener('resize', () => { if (S.view === 'langs') requestAnimationFrame(anHilo); });
document.addEventListener('click', e => {
  if (S.view !== 'langs') return;
  const t = e.target.closest('[data-anl],[data-anrep],[data-anrev]'); if (!t) return;
  if (t.dataset.anl) { anFill(t.dataset.anl); return; }
  const lang = AN.lang;
  if (t.dataset.anrev) { setLang(lang); L.pending = { kind: 'review' }; L.phase = 'list'; L.fromHome = true; setView('lessons'); return; }
  try { localStorage.setItem(anLevelKey(lang), t.dataset.anlv); } catch (err) { /* sin almacenamiento */ }
  if (L.course === lang) L.level = t.dataset.anlv;
  setLang(lang); L.pending = { kind: 'next', file: t.dataset.anrep, idx: +t.dataset.ani }; L.phase = 'list'; L.fromHome = true; setView('lessons');
});
