/* Pantalla de idiomas: pizarra con postales, apuntes y libreta. Para añadir un idioma: su estampa en POSTAL y un hueco más en SITIO */
const POSTAL = {
  fr: { img: 'art/fourviere.webp', city: 'Lyon', tinta: '#1F3F94', casos: 'casos/' },
  ar: { img: 'art/qalaa.webp', city: 'Amman', tinta: '#24694A', casos: 'casos-ar/' },
  pt: { img: 'art/postal-graca.webp', city: 'Lisboa', tinta: '#B8322A', casos: 'casos-pt/' },
  en: { img: 'art/postal-cambridge.2.webp', city: 'Cambridge', tinta: '#6B2A3B', casos: 'casos-en/' }
};
/* La pizarra se desliza en horizontal: cada grupo de idiomas ocupa una pantalla. Los que aún no existen van como hueco */
const MESA_GRUPOS = [['fr', 'ar', 'en'], ['pt', 'it', 'ru'], ['de']];
const MESA_PRONTO = { it: { name: 'Italiano', lang: 'it' }, ru: { name: 'Русский', lang: 'ru' }, de: { name: 'Deutsch', lang: 'de' } };
/* [x, y, giro, parte del alto sobrante] sobre un lienzo de 412 × 830, por puesto dentro de su grupo */
const SITIO = [[18, 122, -2.4, .12], [156, 322, 2, .28], [18, 522, -1.6, .44]];
/* las demás pantallas, descolocadas a propósito: una pizarra real no está alineada */
const SITIOS = [SITIO, [[162, 104, 2.6, .1], [26, 300, -2.2, .3], [150, 534, 1.4, .46]], [[36, 150, -1.2, .15], [164, 352, 2.8, .32], [24, 548, -2.6, .46]]];
const sitio = (i, k) => { const s = SITIOS[(k || 0) % SITIOS.length]; return s[i % s.length]; };
const mesaU = (x, y, g) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u) + ${g} * var(--gap))`;
const MESA = { busy: false, back: null, tot: {} };
const mesaCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;
/* Lo que hay apuntado junto a cada postal: casos, XP y fichas de ese idioma */
const nfMesa = n => UL.num(n);
function apuntes(code) {
  const hechos = Object.entries(loadCases().progress || {}).filter(([id, v]) => v && v.done && langOfId(id) === code).length;
  const xp = xpOf(loadProgress(), code), f = fichas(code), t = MESA.tot[code];
  return { nada: !hechos && !xp && !f, casos: `${hechos}${t ? '/' + t : ''} ${(t || hechos) === 1 ? 'caso' : 'casos'}`, l: [`${nfMesa(xp)} XP`, `${nfMesa(f)} ${f === 1 ? 'ficha' : 'fichas'}`] };
}
const expHtml = code => esc(apuntes(code).casos);
const apunteHtml = code => { const a = apuntes(code); return (a.nada ? ['por', 'empezar'] : a.l).map(x => `<span>${x}</span>`).join('') + '<svg viewBox="0 0 78 9" aria-hidden="true"><path d="M2 5C20 2 34 6 48 3.5S70 4 76 2.5"/></svg>'; };
/* ¿Ha cambiado desde la última vez que se vio la pizarra? */
function apunteNuevo(code) {
  const a = apuntes(code), k = 'mots.pizarra', v = [a.casos.replace(/\/\d+/, ''), ...a.l].join('|'); let o = {};
  try { o = JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { /* sin almacenamiento */ }
  if (o[code] === v) return false;
  o[code] = v;
  try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { return false; }
  return true;
}
/* Cuántos casos tiene cada idioma sale de su índice */
async function contarCasos() {
  await Promise.all(Object.entries(POSTAL).map(async ([code, p]) => {
    try { const x = await (await fetch(p.casos + 'index.json')).json(); MESA.tot[code] = x.districts.flatMap(d => d.cases).filter(k => k.status === 'ready').length; } catch (e) { /* sin índice: solo los resueltos */ }
  }));
  document.querySelectorAll('#mesa [data-apunte]').forEach(e => { e.innerHTML = apunteHtml(e.dataset.apunte); });
  document.querySelectorAll('#mesa [data-exp]').forEach(e => { e.textContent = apuntes(e.dataset.exp).casos; });
}
function renderLangs() {
  const last = loadLast(), seen = new Set();
  const postal = (code, i, k) => {
    const u = LANG_UI[code], p = POSTAL[code] || POSTAL.fr, st = sitio(i, k); seen.add(code);
    return `<span class="expediente" aria-hidden="true" style="${mesaU(st[0] + 16, st[1] - 9, st[3])};--r:${st[2] + 2.5}deg;z-index:${i + 1}"><span class="e-tab" data-exp="${code}">${expHtml(code)}</span></span><button type="button" class="postal" data-pick="${code}" style="${mesaU(st[0], st[1], st[3])};--r:${st[2]}deg;--tinta:${p.tinta};z-index:${i + 2}" aria-label="${esc(NAMES[code])}, ${esc(p.city)}, ${esc(apuntes(code).casos)}" aria-describedby="ap-${code}">
        <span class="p-pin" aria-hidden="true"></span><span class="p-img"><img src="${p.img}" alt="" width="1280" height="800" decoding="async"${k ? ' loading="lazy"' : ''}></span>
        <span class="p-name"><span lang="${code}"${u.rtl ? ' dir="rtl"' : ''}>${esc(u.name)}</span><span class="p-city">${esc(p.city)}</span></span><span class="apunte${st[0] > 100 ? ' izq' : ''}${apunteNuevo(code) ? ' nuevo' : ''}" id="ap-${code}" data-apunte="${code}">${apunteHtml(code)}</span></button>`;
  };
  const hueco = (s0, i, k) => { const st = sitio(i, k);
    return `<div class="hueco" style="${mesaU(st[0] + 24, st[1] + 20, st[3])};--r:${st[2] * -.8}deg"><span class="p-pin h-pin" aria-hidden="true"></span><svg viewBox="0 0 190 112" aria-hidden="true" preserveAspectRatio="none"><path d="M4 6C60 1 130 4 186 2 190 32 188 74 187 109 130 112 62 108 3 111 0 78 2 38 4 6Z"/></svg><b lang="${s0.lang}">${esc(s0.name)}</b><span>próximamente</span></div>`; };
  /* el último idioma practicado va arriba del primer lado; los demás siguen por uso y los que faltan, al final */
  const base = MESA_GRUPOS.flat(), pos = c => (base.indexOf(c) + 1 || 99);
  const activos = Object.keys(LANG_UI).filter(UL.offers).sort((a, b) => langAct(last[b]) - langAct(last[a]) || pos(a) - pos(b));
  const por = MESA_GRUPOS[0].length, pronto = base.filter(c => !activos.includes(c) && c !== UL.cur);
  const todos = [...activos, ...pronto], grupos = []; for (let i = 0; i < todos.length; i += por) grupos.push(todos.slice(i, i + por));
  const an = typeof anPanel === 'function';
  $('#langsBox').innerHTML = `<div class="mesa" id="mesa">${an ? anPanel() : ''}${grupos.map((g, k) => `<div class="mesa-p" style="left:${(k + an) * 100}vw"><div class="mesa-in">
      ${g.map((c, i) => activos.includes(c) ? postal(c, i, k) : hueco(MESA_PRONTO[c] || { name: LANG_UI[c].name, lang: c }, i, k)).join('')}

    </div></div>`).join('')}<div class="mesa-fin" style="left:${(grupos.length + an) * 100}vw"></div></div>
    <div class="mesa-top"><h1 class="m-logo"><img src="marca.svg" alt="Mots" width="118" height="36"></h1>
      <button type="button" class="m-nota" id="aboutOpen" aria-haspopup="dialog" aria-label="¿Qué es Mots?">?</button>
      <button type="button" class="libreta" data-pick="words" style="${mesaU(272, 694, 1)};--r:4deg;z-index:9" aria-label="Mis palabras: las que has guardado"><span class="l-hojas"></span><span class="l-tapa"><span>Mis<br>palabras</span></span></button>
      ${an ? `<button type="button" class="flecha-an" data-pick="analisis" style="${mesaU(34, 728, 1)};z-index:8" aria-label="Desliza a la izquierda: análisis"><svg viewBox="0 0 200 70" aria-hidden="true"><path d="M188 40C150 47 96 50 22 42"/><path d="M44 22C34 30 26 36 18 42 27 47 36 52 47 61"/></svg><span>Análisis</span></button>` : ''}</div>
    ${grupos.length + an > 1 ? `<div class="mesa-dots" aria-hidden="true">${an ? '<i class="an-dot"></i>' : ''}${grupos.map((g, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}`;
  const m = $('#mesa'), dots = [...document.querySelectorAll('.mesa-dots i')];
  MESA.anim = null;
  setTimeout(() => (MESA.anim ? MESA.anim.finished.catch(() => {}) : Promise.resolve()).then(() => requestAnimationFrame(hilo)));
  const lb = $('#view-langs'), fase = () => { const f = an ? Math.min(1, m.scrollLeft / (m.clientWidth || 1)) : 1; lb.style.setProperty('--an', f.toFixed(3)); lb.classList.toggle('en-an', f < .5); };
  m.addEventListener('scroll', () => { if (!m.isConnected || !m.clientWidth) return; const k = Math.round(m.scrollLeft / m.clientWidth); dots.forEach((d, i) => d.classList.toggle('on', i === k)); MESA.x = m.scrollLeft; fase(); }, { passive: true });
  /* al volver de una ciudad, la pizarra sigue en el grupo de esa ciudad */
  const back = MESA.back && $(`#mesa [data-pick="${MESA.back}"]`);
  if (back && back.closest('.mesa-p')) m.scrollLeft = back.closest('.mesa-p').offsetLeft; else if (MESA.x != null) m.scrollLeft = MESA.x; else if (an) m.scrollLeft = m.clientWidth;
  fase(); if (an) anFill(AN.lang || activos[0] || 'fr');
  if (MESA.back && !mesaCalm()) { /* al volver, la cámara se aleja de la postal */
    const el = $(`#langsBox [data-pick="${MESA.back}"]`);
    if (el) { const o = mesaCentro(el); MESA.anim = $('#mesa').animate([{ transform: 'scale(1.7)', transformOrigin: `${o.x}px ${o.y}px`, opacity: .2 }, { transform: 'none', transformOrigin: `${o.x}px ${o.y}px`, opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
  }
  MESA.back = null; MESA.busy = false;
}

/* Hilo rojo: une las chinchetas de cada grupo, salta al grupo siguiente y va de la libreta a la ciudad más usada */
function hilo() {
  const m = $('#mesa'); if (!m) return;
  const R = m.getBoundingClientRect(), sx = m.scrollLeft, pt = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - R.left + sx, r.top + r.height / 2 - R.top]; };
  const grupos = [...m.querySelectorAll('.mesa-p:not(.an-p)')].map(p => [...p.querySelectorAll('.p-pin')].map(e => [...pt(e), getComputedStyle(e).backgroundColor]));
  const W = m.scrollWidth, H = m.clientHeight, cuelga = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return `Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + Math.min(70, d * .16)} ${b[0]} ${b[1]}`; };
  /* recorre la pizarra en zigzag: primera de un lado, primera del otro, segunda del primero... */
  const orden = [], n = Math.max(0, ...grupos.map(g => g.length));
  for (let i = 0; i < n; i++) grupos.forEach(g => { if (g[i]) orden.push(g[i]); });
  const pins = orden, tramos = orden.slice(1).map((q, i) => `M${orden[i][0]} ${orden[i][1]}${cuelga(orden[i], q)}`);
  /* y un tramo más entre las dos primeras del primer lado: triángulo con la primera del otro */
  const g0 = grupos[0] || []; if (g0[1] && grupos[1] && grupos[1][0]) tramos.push(`M${g0[0][0]} ${g0[0][1]}${cuelga(g0[0], g0[1])}`);
  let svg = m.querySelector('.hilo'); if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'hilo'); svg.setAttribute('aria-hidden', 'true'); m.append(svg); }
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const u = parseFloat(getComputedStyle(m.querySelector('.mesa-in')).getPropertyValue('--u')) || 1;
  svg.innerHTML = `<g class="h-cuerda">${tramos.map(d => `<path d="${d}"/>`).join('')}</g><g class="h-pins">${pins.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${(q[2] === '#C9A227' ? 6 : 11) * u}" fill="${q[2] || '#B3261E'}"/>`).join('')}</g>`;
}
addEventListener('resize', () => { if (S.view === 'langs') requestAnimationFrame(hilo); });
const mesaCentro = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
const mesaFin = (a, ms) => Promise.race([a.finished.catch(() => {}), new Promise(r => setTimeout(r, ms + 250))]);
/* La mesa entera se acerca al objeto tocado; devuelve el centro para que la estampa viaje con ella */
function mesaZoom(o, k, r, ms, ease, delay, c = { x: innerWidth / 2, y: innerHeight / 2 }) {
  const av = $('#avLangs'); if (av) av.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 0 }], { duration: ms + delay + 400 });
  return $('#mesa').animate([{ transform: 'none', transformOrigin: `${o.x}px ${o.y}px` }, { transform: `translate(${c.x - o.x}px,${c.y - o.y}px) rotate(${-r}deg) scale(${k})`, transformOrigin: `${o.x}px ${o.y}px` }], { duration: ms, delay, easing: ease, fill: 'forwards' });
}
const MESA_EASE = 'cubic-bezier(.55,.05,.25,1)';
async function entrarPostal(b, code) {
  const im = b.querySelector('.p-img'), r = parseFloat(b.style.getPropertyValue('--r')) || 0;
  const W = innerWidth, H = innerHeight, w0 = im.offsetWidth, h0 = im.offsetHeight, o = mesaCentro(im);
  /* La estampa tiene ya el tamaño final (cubre la pantalla con su proporción) y arranca encogida sobre la postal */
  const k = Math.max(W / w0, H / h0) * 1.02, w = w0 * k, h = h0 * k;
  const v = document.createElement('div'); v.className = 'viaje'; v.setAttribute('aria-hidden', 'true');
  v.innerHTML = `<div class="v-foto" style="width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;background-image:url(${(POSTAL[code] || POSTAL.fr).img})"></div>`;
  document.body.append(v);
  /* Un solo movimiento sin paradas: la estampa vuela hasta cubrir la pantalla y sigue acercándose despacio mientras debajo
     se monta el plano, que recoge el mismo avance al aparecer. Todo es transform/opacity: no se frena aunque el hilo esté ocupado */
  const f = v.firstChild, ms = 760, drift = 1100;
  const foto = f.animate([
    { transform: `translate(${o.x - W / 2}px,${o.y - H / 2}px) rotate(${r}deg) scale(${1 / k})`, opacity: 0, easing: 'cubic-bezier(.5,.05,.45,.9)' },
    { opacity: 1, offset: .06 },
    { transform: 'none', opacity: 1, offset: ms / (ms + drift), easing: 'cubic-bezier(.25,.45,.45,1)' },
    { transform: 'scale(1.16)', opacity: 1 }
  ], { duration: ms + drift, easing: 'linear', fill: 'forwards' });
  mesaZoom(o, Math.min(k, 2.6), r, ms, MESA_EASE, 0);
  const plano = typeof PLANOS !== 'undefined' && LANG_UI[code].cases ? PLANOS[{ fr: 'lyon', pt: 'lisboa', ar: 'amman', en: 'cambridge' }[code]] : null;
  if (plano) { const i = new Image(); i.src = plano.img; MESA.pre = i; }
  await new Promise(q => setTimeout(q, ms));
  setLang(code); setView('home');
  await Promise.race([Promise.all([MESA.pre && MESA.pre.decode ? MESA.pre.decode().catch(() => {}) : null, new Promise(q => setTimeout(q, 60))]), new Promise(q => setTimeout(q, 700))]);
  const mapa = $('#hm2Map');
  if (mapa) mapa.animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.2,.6,.3,1)' }).finished.then(() => { if (typeof Plano !== 'undefined') Plano.redraw(); }).catch(() => {});
  const out = v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
  await mesaFin(out, 520);
  foto.cancel(); v.remove();
}
async function abrirLibreta(b) {
  const tapa = b.querySelector('.l-tapa'), hojas = b.querySelector('.l-hojas'), r = parseFloat(b.style.getPropertyValue('--r')) || 0;
  const W = innerWidth, w0 = hojas.offsetWidth, h0 = hojas.offsetHeight, o = mesaCentro(hojas), k = W / w0;
  /* La hoja es ya la pantalla de la libreta: encogida coincide con la del cuaderno y, al llegar, con el fondo de la vista */
  const c = { x: W / 2, y: h0 * k / 2 }, H = innerHeight, corte = Math.max(0, H - h0 * k);
  const v = document.createElement('div'); v.className = 'viaje'; v.setAttribute('aria-hidden', 'true');
  v.innerHTML = `<div class="v-hoja" style="transform-origin:${c.x}px ${c.y}px"></div>`;
  tapa.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-158deg)' }], { duration: 520, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' });
  document.body.append(v);
  const ms = 620, wait = 330;
  mesaZoom(o, k, r, ms, MESA_EASE, wait, c);
  const a = v.firstChild.animate([{ transform: `translate(${o.x - c.x}px,${o.y - c.y}px) rotate(${r}deg) scale(${1 / k})`, clipPath: `inset(0 0 ${corte}px 0 round 10px)`, opacity: 0 }, { opacity: 1, offset: .12 }, { transform: 'none', clipPath: 'inset(0 0 0 0 round 0px)', opacity: 1 }], { duration: ms, delay: wait, easing: MESA_EASE, fill: 'both' });
  await mesaFin(a, ms + wait);
  S.listRoot = true; setView('list'); S.listRoot = true;
  const out = v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 60, easing: 'ease-out', fill: 'both' });
  await mesaFin(out, 360);
  v.remove();
}
$('#langsBox').addEventListener('click', async e => {
  if (e.target.closest('#aboutOpen')) { $('#about').showModal(); return; }
  const b = e.target.closest('[data-pick]');
  if (!b || MESA.busy) return;
  const p = b.dataset.pick;
  if (p === 'analisis') { $('#mesa').scrollTo({ left: 0, behavior: mesaCalm() ? 'auto' : 'smooth' }); return; }
  if (mesaCalm()) { if (p === 'words') { S.listRoot = true; setView('list'); S.listRoot = true; } else { setLang(p); setView('home'); } return; }
  MESA.busy = true; $('#mesa').classList.add('quieta');
  try { await (p === 'words' ? abrirLibreta(b) : entrarPostal(b, p)); }
  catch (err) { document.querySelectorAll('.viaje').forEach(x => x.remove()); if (S.view === 'langs') { if (p === 'words') setView('list'); else { setLang(p); setView('home'); } } }
  finally { MESA.busy = false; const m = $('#mesa'); if (m) m.classList.remove('quieta'); }
});
if (S.view === 'langs') renderLangs();
contarCasos();
