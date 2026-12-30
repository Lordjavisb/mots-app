/* Pantalla de idiomas: pizarra con postales, apuntes y libreta. Para añadir un idioma: su estampa en POSTAL y un hueco más en SITIO */
const POSTAL = {
  fr: { img: 'art/fourviere.webp', city: 'Lyon', tinta: '#1F3F94', casos: 'casos/' },
  ar: { img: 'art/qalaa.webp', city: 'Ammán', tinta: '#24694A', casos: 'casos-ar/' },
  pt: { img: 'art/postal-graca.webp', city: 'Lisboa', tinta: '#B8322A', casos: 'casos-pt/' },
  en: { img: 'art/postal-tower-bridge.2.webp', city: 'Londres', tinta: '#6B2A3B', casos: 'casos-en/' }
};
/* [x, y, giro, parte del alto sobrante] sobre un lienzo de 412 × 830 */
const SITIO = [[18, 84, -2.4, .1], [156, 236, 2, .26], [18, 390, -1.6, .42], [156, 542, 1.8, .58]];
const mesaU = (x, y, g) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u) + ${g} * var(--gap))`;
const MESA = { busy: false, back: null, tot: {} };
const mesaCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;
/* Lo que hay apuntado junto a cada postal: casos, XP y fichas de ese idioma */
const nfMesa = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
function apuntes(code) {
  const hechos = Object.entries(loadCases().progress || {}).filter(([id, v]) => v && v.done && langOfId(id) === code).length;
  const xp = xpOf(loadProgress(), code), f = fichas(code), t = MESA.tot[code];
  return { nada: !hechos && !xp && !f, l: [`${hechos}${t ? '/' + t : ''} ${(t || hechos) === 1 ? 'caso' : 'casos'}`, `${nfMesa(xp)} XP`, `${nfMesa(f)} ${f === 1 ? 'ficha' : 'fichas'}`] };
}
const apunteHtml = code => { const a = apuntes(code); return (a.nada ? ['por', 'empezar'] : a.l).map(x => `<span>${x}</span>`).join('') + '<svg viewBox="0 0 78 9" aria-hidden="true"><path d="M2 5C20 2 34 6 48 3.5S70 4 76 2.5"/></svg>'; };
/* ¿Ha cambiado desde la última vez que se vio la pizarra? */
function apunteNuevo(code) {
  const k = 'mots.pizarra', v = apuntes(code).l.join('|').replace(/\/\d+/, ''); let o = {};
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
}
function renderLangs() {
  const last = loadLast();
  const codes = Object.keys(LANG_UI).sort((a, b) => langAct(last[b]) - langAct(last[a]));
  const soon = LANGS_SOON[0];
  $('#langsBox').innerHTML = `<div class="mesa" id="mesa"><div class="mesa-in">
      ${soon ? `<div class="hueco" style="${mesaU(22, 676, .8)};--r:-1.5deg"><svg viewBox="0 0 190 112" aria-hidden="true" preserveAspectRatio="none"><path d="M4 6C60 1 130 4 186 2 190 32 188 74 187 109 130 112 62 108 3 111 0 78 2 38 4 6Z"/></svg><b lang="${soon.code}">${esc(soon.name)}</b><span>próximamente</span></div>` : ''}
      ${codes.map((code, i) => {
        const u = LANG_UI[code], p = POSTAL[code] || POSTAL.fr, s = SITIO[i % SITIO.length];
        return `<button type="button" class="postal" data-pick="${code}" style="${mesaU(s[0], s[1], s[3])};--r:${s[2]}deg;--tinta:${p.tinta};z-index:${i + 1}" aria-label="${esc(NAMES[code])}, ${esc(p.city)}" aria-describedby="ap-${code}">
        <span class="p-pin" aria-hidden="true"></span><span class="p-img"><img src="${p.img}" alt="" width="1280" height="800" decoding="async"></span>
        <span class="p-name"><span lang="${code}"${u.rtl ? ' dir="rtl"' : ''}>${esc(u.name)}</span><span class="p-city">${esc(p.city)}</span></span><span class="apunte${i % 2 ? ' izq' : ''}${apunteNuevo(code) ? ' nuevo' : ''}" id="ap-${code}" data-apunte="${code}">${apunteHtml(code)}</span></button>`;
      }).join('')}
      <button type="button" class="libreta" data-pick="words" style="${mesaU(20, 664, 1)};--r:-4deg;z-index:9" aria-label="Mis palabras: las que has guardado"><span class="l-hojas"></span><span class="l-tapa"><span>Mis<br>palabras</span></span></button>
      <h1 class="m-logo"><img src="marca.svg" alt="Mots" width="118" height="36"></h1>
      <button type="button" class="m-nota" id="aboutOpen" aria-haspopup="dialog" aria-label="¿Qué es Mots?">?</button>
    </div></div>`;
  if (MESA.back && !mesaCalm()) { /* al volver, la cámara se aleja de la postal */
    const el = $(`#mesa [data-pick="${MESA.back}"]`);
    if (el) { const o = mesaCentro(el); $('#mesa').animate([{ transform: 'scale(1.7)', transformOrigin: `${o.x}px ${o.y}px`, opacity: .2 }, { transform: 'none', transformOrigin: `${o.x}px ${o.y}px`, opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
  }
  MESA.back = null; MESA.busy = false;
}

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
  const plano = typeof PLANOS !== 'undefined' && LANG_UI[code].cases ? Object.values(PLANOS).find(p => p.name === { fr: 'Lyon', pt: 'Lisboa', en: 'London' }[code]) || PLANOS[{ ar: 'amman' }[code]] : null;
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
  if (mesaCalm()) { if (p === 'words') { S.listRoot = true; setView('list'); S.listRoot = true; } else { setLang(p); setView('home'); } return; }
  MESA.busy = true; $('#mesa').classList.add('quieta');
  try { await (p === 'words' ? abrirLibreta(b) : entrarPostal(b, p)); }
  catch (err) { document.querySelectorAll('.viaje').forEach(x => x.remove()); if (S.view === 'langs') { if (p === 'words') setView('list'); else { setLang(p); setView('home'); } } }
  finally { MESA.busy = false; const m = $('#mesa'); if (m) m.classList.remove('quieta'); }
});
if (S.view === 'langs') renderLangs();
contarCasos();
