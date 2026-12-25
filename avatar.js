/* ---------- Tu avatar: la cara de tu investigador ----------
   Una cabeza en SVG montada por piezas. Está viva: respira, parpadea, mira a los lados, levanta las cejas,
   asiente y sonríe de vez en cuando; reacciona a tus aciertos y fallos. Se respeta «reducir movimiento».
   Tocarla abre tu ficha, que es también el acceso rápido a los ajustes. */
const AV_KEY = 'mots.avatar';
const AV_OPTS = {
  skin: ['#F6D7C3', '#EBC09F', '#D9A27C', '#B97D57', '#8D5A3B', '#5E3B27'],
  hairColor: ['#1E1A19', '#3E2A20', '#6B4530', '#B88A4E', '#A2462B', '#B9B4AE'],
  hair: ['corto', 'largo', 'rizado', 'mono', 'rapado', 'panuelo'],
  beard: ['no', 'bigote', 'perilla', 'barba'],
  glasses: ['no', 'redondas', 'cuadradas'],
  earrings: ['no', 'si'],
  top: ['camiseta', 'camisa', 'corbata', 'jersey', 'gabardina'],
  shirt: ['#1F3F94', '#2E6B4F', '#8A3B2E', '#5A4A7A', '#3A3F47', '#C9952B'],
  hat: ['no', 'gorra', 'fedora', 'sherlock'],
  bg: ['#E3E8F4', '#E6F1EA', '#F7E6D6', '#EFE3F3', '#F4F1EA']
};
const AV_LABELS = {
  hair: { corto: 'Corto', largo: 'Largo', rizado: 'Rizado', mono: 'Moño', rapado: 'Rapado', panuelo: 'Pañuelo' },
  beard: { no: 'Sin barba', bigote: 'Bigote', perilla: 'Perilla', barba: 'Barba' },
  glasses: { no: 'Sin gafas', redondas: 'Redondas', cuadradas: 'Cuadradas' },
  earrings: { no: 'Sin pendientes', si: 'Pendientes' },
  top: { camiseta: 'Camiseta', camisa: 'Camisa', corbata: 'Camisa y corbata', jersey: 'Jersey de cuello alto', gabardina: 'Gabardina' },
  hat: { no: 'Nada', gorra: 'Gorra de periodista', fedora: 'Sombrero de detective', sherlock: 'Gorra de Sherlock' }
};
function avLoad() { try { return JSON.parse(localStorage.getItem(AV_KEY)); } catch (e) { return null; } }
function avSave(a) { try { localStorage.setItem(AV_KEY, JSON.stringify(a)); } catch (e) { /* sin almacenamiento */ } }
const avDefault = () => ({ skin: AV_OPTS.skin[1], hairColor: AV_OPTS.hairColor[1], hair: 'corto', beard: 'no', glasses: 'no', earrings: 'no', top: 'camiseta', shirt: AV_OPTS.shirt[0], hat: 'no', bg: AV_OPTS.bg[0], name: '' });
const avCur = () => { const a = Object.assign(avDefault(), avLoad() || {}); if (a.hat === 'sombrero') a.hat = 'fedora'; return a; };
const avName = () => ((avLoad() || {}).name || '').trim();
/* Oscurece un color #rrggbb */
function avShade(hex, k = 0.75) { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(c * k).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); }

function avBody(a) {
  const c = a.shirt, d = avShade(c), base = `<path d="M17 100C19 85 34 79 50 79S81 85 83 100Z" fill="${c}"/>`;
  switch (a.top) {
    case 'camisa': return base + `<path d="M41 79L50 89L45 94Z M59 79L50 89L55 94Z" fill="#F4F1EA"/><g fill="${d}"><circle cx="50" cy="93" r="1.2"/><circle cx="50" cy="98" r="1.2"/></g>`;
    case 'corbata': return base + `<path d="M41 79L50 89L45 94Z M59 79L50 89L55 94Z" fill="#F4F1EA"/><path d="M48 88H52L53.5 97L50 100L46.5 97Z" fill="#8A3B2E"/>`;
    case 'jersey': return base + `<rect x="41" y="75" width="18" height="8" rx="3" fill="${d}"/>`;
    case 'gabardina': return `<path d="M17 100C19 85 34 79 50 79S81 85 83 100Z" fill="#B8975F"/><path d="M44 80L50 92L56 80Z" fill="${c}"/><path d="M40 80L50 95L44 100L35 86Z M60 80L50 95L56 100L65 86Z" fill="#A4844E"/><circle cx="41" cy="96" r="1.3" fill="#6E5832"/><circle cx="59" cy="96" r="1.3" fill="#6E5832"/>`;
    default: return base + `<path d="M43 80Q50 86 57 80" fill="none" stroke="${d}" stroke-width="2"/>`;
  }
}
let AV_UID = 0;
function avHat(a) {
  if (a.hat === 'gorra') return `<path d="M23 41C24 18 76 16 78 38C70 33 33 34 23 41Z" fill="#6E6457"/><path d="M58 37C70 35 83 37 85 42C77 42 66 41 58 40Z" fill="#5A5246"/><circle cx="50" cy="20" r="2.2" fill="#5A5246"/>`;
  if (a.hat === 'fedora') return `<path d="M31 38C30 24 35 14 50 14C65 14 70 24 69 38Z" fill="#4A433C"/><path d="M41 17Q50 24 59 17" fill="none" stroke="#38322C" stroke-width="2.2" stroke-linecap="round"/><path d="M31 32Q50 37 69 32L69 38Q50 43 31 38Z" fill="#7A2F25"/><path d="M12 39Q22 33 31 37Q50 42 69 37Q78 33 88 39Q80 46 50 46Q20 46 12 39Z" fill="#3B3530"/>`;
  if (a.hat === 'sherlock') { const id = 'avc' + (++AV_UID); return `<clipPath id="${id}"><path d="M23 45C22 14 78 14 77 45Z"/></clipPath><path d="M23 45C22 14 78 14 77 45Z" fill="#8C7A5B"/><g clip-path="url(#${id})" stroke="#6E5E43" stroke-width="1.4" opacity=".75" fill="none"><path d="M26 36L66 18M24 43L74 22M34 45L77 29M50 45L77 36M26 27L56 45M30 20L70 44M44 16L77 38"/></g><path d="M23 42Q18 54 25 60L31 46Z M77 42Q82 54 75 60L69 46Z" fill="#7A6A4E"/><path d="M36 44Q50 52 64 44Q50 48 36 44Z" fill="#6E5E43"/><path d="M44 17Q50 11 56 17Q50 20 44 17Z" fill="#5E5038"/>`; }
  return '';
}
function avBeard(a, hc) {
  const mus = `<path d="M41 63.5Q46 60 50 62Q54 60 59 63.5Q54 66 50 64.5Q46 66 41 63.5Z" fill="${hc}"/>`;
  if (a.beard === 'bigote') return mus;
  if (a.beard === 'perilla') return mus + `<ellipse cx="50" cy="77" rx="5" ry="4.5" fill="${hc}"/>`;
  if (a.beard === 'barba') return `<path d="M26 56C27 80 39 85 50 85C61 85 73 80 74 56C71 71 62 73 50 73C38 73 29 71 26 56Z" fill="${hc}"/>` + mus;
  return '';
}
/* mood: neutral | ok | ko | yay. cls añade una reacción (hop, shake) */
function avatarSvg(a, mood = 'neutral', size = 40, cls = '') {
  a = Object.assign(avDefault(), a || {});
  if (a.hat === 'sombrero') a.hat = 'fedora';
  const hc = a.hairColor, sk = a.skin, scarf = a.hair === 'panuelo';
  const back = {
    largo: `<path d="M24 46C21 84 30 92 35 82H65C70 92 79 84 76 46Z" fill="${hc}"/>`,
    rizado: `<g fill="${hc}"><circle cx="25" cy="50" r="7"/><circle cx="75" cy="50" r="7"/><circle cx="26" cy="62" r="6"/><circle cx="74" cy="62" r="6"/></g>`,
    panuelo: `<path d="M20 56C18 20 82 20 80 56C80 82 70 98 50 99C30 98 20 82 20 56Z" fill="${a.shirt}" opacity=".95"/>`
  }[a.hair] || '';
  const top = {
    corto: `<path d="M24 50C22 14 78 14 76 50C72 38 62 33 50 34C38 33 28 38 24 50Z" fill="${hc}"/>`,
    largo: `<path d="M23 54C21 13 79 13 77 54C73 39 63 33 50 34C37 33 27 39 23 54Z" fill="${hc}"/>`,
    rizado: `<g fill="${hc}"><circle cx="31" cy="34" r="8.5"/><circle cx="41" cy="26" r="8.5"/><circle cx="54" cy="24" r="8.5"/><circle cx="66" cy="29" r="8.5"/><circle cx="73" cy="40" r="7"/><circle cx="27" cy="42" r="7"/></g>`,
    mono: `${a.hat === 'no' ? `<circle cx="50" cy="15" r="8" fill="${hc}"/>` : ''}<path d="M24 50C22 15 78 15 76 50C72 38 62 33 50 34C38 33 28 38 24 50Z" fill="${hc}"/>`,
    rapado: `<path d="M26 47C25 18 75 18 74 47C70 37 61 34 50 34C39 34 30 37 26 47Z" fill="${hc}" opacity=".55"/>`,
    panuelo: `<path d="M27 50C27 28 73 28 73 50C70 40 61 36 50 36C39 36 30 40 27 50Z" fill="${a.shirt}"/>`
  }[a.hair];
  const ears = scarf ? '' : `<circle cx="26" cy="53" r="5" fill="${sk}"/><circle cx="74" cy="53" r="5" fill="${sk}"/>${a.earrings === 'si' ? '<circle cx="26" cy="59.5" r="1.8" fill="#D8B24A"/><circle cx="74" cy="59.5" r="1.8" fill="#D8B24A"/>' : ''}`;
  const glasses = a.glasses === 'redondas'
    ? `<g fill="none" stroke="#2A2A2A" stroke-width="1.8"><circle cx="41" cy="53" r="7"/><circle cx="59" cy="53" r="7"/><path d="M48 53h4"/></g>`
    : a.glasses === 'cuadradas' ? `<g fill="none" stroke="#2A2A2A" stroke-width="1.8"><rect x="33" y="47.5" width="15" height="11" rx="2.5"/><rect x="52" y="47.5" width="15" height="11" rx="2.5"/><path d="M48 52h4"/></g>` : '';
  const brows = `<g stroke="${scarf ? '#3E2A20' : hc}" stroke-width="2.2" stroke-linecap="round" class="av-brows"><path d="M36 44Q41 42 45 44"/><path d="M55 44Q59 42 64 44"/></g>`;
  return `<svg class="av ${cls}" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${esc(avName() ? 'Avatar de ' + avName() : 'Tu avatar')}" style="--avbg:${a.bg}">
    <g class="av-all"><g class="av-body">${avBody(a)}</g>
    <g class="av-head">${back}<rect x="44" y="70" width="12" height="12" rx="4" fill="${sk}"/>${ears}
      <ellipse cx="50" cy="54" rx="${scarf ? 21 : 24}" ry="${scarf ? 24 : 27}" fill="${sk}"/>
      <circle cx="37" cy="62" r="4" fill="#E8836B" opacity=".22"/><circle cx="63" cy="62" r="4" fill="#E8836B" opacity=".22"/>
      ${avBeard(a, scarf ? '#3E2A20' : hc)}${top}${brows}
      <g class="av-eyes"><ellipse cx="41" cy="53" rx="4.2" ry="4.6" fill="#fff"/><ellipse cx="59" cy="53" rx="4.2" ry="4.6" fill="#fff"/><g class="av-pupils" fill="#231F1C"><ellipse cx="41" cy="53" rx="2.6" ry="3.2"/><ellipse cx="59" cy="53" rx="2.6" ry="3.2"/></g></g>
      <g class="av-mouth" fill="none" stroke="#3A2018" stroke-width="2.2" stroke-linecap="round">
        <path class="m-neutral" d="M44 66Q50 69 56 66"/>
        <path class="m-ok" d="M42 64Q50 73 58 64"/>
        <path class="m-yay" d="M41 63Q50 76 59 63Z" fill="#3A2018"/>
        <ellipse class="m-ko" cx="50" cy="67" rx="3" ry="3.6" fill="#3A2018" stroke="none"/>
      </g>${glasses}${avHat(a)}</g></g></svg>`;
}
/* Todas las cabezas visibles reaccionan a la vez */
function avatarReact(mood) {
  document.querySelectorAll('.av').forEach(el => {
    el.dataset.mood = mood;
    el.classList.remove('hop', 'shake'); void el.getBoundingClientRect();
    el.classList.add(mood === 'ko' ? 'shake' : 'hop');
    clearTimeout(el._t); el._t = setTimeout(() => { el.dataset.mood = 'neutral'; el.classList.remove('hop', 'shake'); }, 1800);
  });
}
/* Vida propia: cada pocos segundos, un gesto al azar en las cabezas a la vista */
const AV_IDLE = ['look-l', 'look-r', 'brows', 'smile', 'nod', 'tilt', 'look-up'];
(function avIdle() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && !document.hidden) {
    document.querySelectorAll('.av:not(.hop):not(.shake)').forEach(el => {
      if (Math.random() < 0.4 || el.dataset.mood !== 'neutral') return;
      const g = pick(AV_IDLE);
      if (g === 'smile') { el.dataset.mood = 'ok'; setTimeout(() => { if (el.dataset.mood === 'ok') el.dataset.mood = 'neutral'; }, 1400); return; }
      el.classList.add('g-' + g); setTimeout(() => el.classList.remove('g-' + g), 1300);
    });
  }
  setTimeout(avIdle, 2000 + Math.random() * 2000);
})();

/* ---------- Botón de la cabeza (escritorio e idiomas) ---------- */
const avBtnHtml = size => `<button type="button" class="av-btn" data-avopen aria-label="${esc(avName() ? `Tu ficha y ajustes: ${avName()}` : 'Tu ficha y ajustes')}">${avatarSvg(avCur(), 'neutral', size || 52)}</button>`;
function avButton() {
  const old = $('#avBtn'); if (old) old.remove();
  const lb = $('#view-langs');
  if (lb) { let s = $('#avLangs'); if (!s) { s = document.createElement('div'); s.id = 'avLangs'; s.className = 'av-langs'; lb.prepend(s); } s.innerHTML = avBtnHtml(48); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-avopen]');
  if (!b) return;
  const av = b.querySelector('.av'); if (av) { av.classList.add('hop'); av.dataset.mood = 'ok'; }
  setTimeout(() => openAvatar(false), 180);
});

/* ---------- Ficha (menú rápido) y editor ---------- */
const AV = { draft: null, first: false, from: 'langs', mode: 'menu' };
function openAvatar(first) {
  AV.first = !!first; AV.from = S.view === 'avatar' ? AV.from : (S.view || 'langs');
  AV.mode = first || !avLoad() ? 'edit' : 'menu';
  AV.draft = avCur();
  setView('avatar');
}
function showAvatar() { if (AV.mode === 'menu') avMenu(); else avEditor(); }
function avMenu() {
  const a = avCur(), P = loadProgress();
  const ach = typeof achList === 'function' ? (() => { const g = achLoad(), l = achList(); return `${l.filter(x => g[x.id] || x.ok).length} de ${l.length}`; })() : '';
  $('#avatarBox').innerHTML = `
    <div class="av-card"><div class="av-stage small">${avatarSvg(a, 'neutral', 96)}</div>
      <div><p class="av-hello">${a.name ? esc(a.name) : 'Sin nombre'}</p><button type="button" class="btn-link" data-avact="edit">Editar avatar y nombre</button></div></div>
    <div class="stats" style="margin-top:14px"><div class="stat">${ICON.flame}<div><b>${liveStreak(P)}</b><small>días de racha</small></div></div><div class="stat">${ICON.xp}<div><b>${P.xp}</b><small>XP total</small></div></div></div>
    <ul class="set-list">
      <li><button type="button" class="set-item" data-avact="logros"><b>Logros</b><small>${ach}</small></button></li>
      <li class="set-item set-row"><label for="setGoal"><b>Meta diaria</b><small>XP que quieres sumar cada día</small></label>
        <select id="setGoal">${GOALS.map(g => `<option value="${g}"${g === (P.goal || 30) ? ' selected' : ''}>${g} XP</option>`).join('')}</select></li>
      <li><button type="button" class="set-item" data-avact="langs"><b>Cambiar de idioma</b><small>Francés y árabe</small></button></li>
      <li><button type="button" class="set-item" data-avact="words"><b>Mi libreta de palabras</b><small>Tus palabras guardadas de todos los idiomas</small></button></li>
      <li class="set-item"><b>Copia de seguridad</b><small>Vocabulario y progreso en un archivo, para cambiar de móvil.</small>
        <div class="gm-row"><button type="button" class="btn-ghost" data-avact="import">Importar</button><button type="button" class="btn-primary" data-avact="export">Exportar</button></div></li>
      <li><button type="button" class="set-item" data-avact="about"><b>¿Qué es Mots?</b><small>Cómo funciona la app</small></button></li>
    </ul>`;
}
function avEditor() {
  const a = AV.draft || (AV.draft = avCur());
  const sw = (key, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-sw">${AV_OPTS[key].map((v, i) => `<button type="button" class="sw" data-av="${key}" data-v="${v}" style="--c:${v}" aria-pressed="${a[key] === v}" aria-label="${label} ${i + 1}"></button>`).join('')}</div></div>`;
  const chips = (key, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-chips">${AV_OPTS[key].map(v => `<button type="button" class="chip-av" data-av="${key}" data-v="${v}" aria-pressed="${a[key] === v}">${AV_LABELS[key][v]}</button>`).join('')}</div></div>`;
  const saved = !!avLoad(), scarf = a.hair === 'panuelo';
  $('#avatarBox').innerHTML = `
    <p class="sub" style="margin-top:0">${AV.first ? 'Antes de empezar: ¿quién va a resolver los casos? Lo puedes cambiar cuando quieras desde tu ficha.' : 'Toca las opciones para cambiar tu investigador.'}</p>
    <div class="av-stage">${avatarSvg(a, 'neutral', 150)}</div>
    <label class="lbl" for="avName">Tu nombre</label>
    <input id="avName" class="av-name" type="text" maxlength="24" autocomplete="nickname" value="${esc(a.name || '')}" placeholder="Así firmarás tus noticias">
    ${sw('skin', 'Piel')}
    ${chips('hair', 'Pelo')}
    ${scarf ? '' : sw('hairColor', 'Color del pelo')}
    ${chips('beard', 'Barba')}
    ${chips('glasses', 'Gafas')}
    ${scarf ? '' : chips('earrings', 'Pendientes')}
    ${chips('top', 'Ropa')}
    ${sw('shirt', scarf ? 'Color de la ropa y del pañuelo' : 'Color de la ropa')}
    ${chips('hat', 'Para la calle')}
    ${sw('bg', 'Fondo')}
    <div class="gm-row"><button type="button" class="btn-primary" data-avact="save">${saved ? 'Guardar' : 'Empezar'}</button>${AV.first ? '<button type="button" class="btn-ghost" data-avact="skip">Ahora no</button>' : saved ? '<button type="button" class="btn-ghost" data-avact="cancel">Cancelar</button>' : ''}</div>`;
}
function avBack() { setView(AV.from && AV.from !== 'avatar' ? AV.from : 'langs'); }
$('#avatarBox').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.av) {
    AV.draft.name = $('#avName').value;
    AV.draft[b.dataset.av] = b.dataset.v;
    const y = window.scrollY;
    avEditor(); window.scrollTo(0, y);
    const st = $('#avatarBox .av-stage .av');
    if (st) { st.classList.add('hop'); st.dataset.mood = 'ok'; setTimeout(() => { st.dataset.mood = 'neutral'; st.classList.remove('hop'); }, 900); }
    return;
  }
  const act = b.dataset.avact;
  if (act === 'edit') { AV.mode = 'edit'; AV.draft = avCur(); avEditor(); window.scrollTo(0, 0); }
  else if (act === 'save') {
    AV.draft.name = $('#avName').value.trim();
    avSave(AV.draft); avButton();
    showToast(AV.draft.name ? `Encantado, ${AV.draft.name}.` : 'Avatar guardado.', null, null, 2200);
    if (AV.first) avBack(); else { AV.mode = 'menu'; avMenu(); window.scrollTo(0, 0); }
  } else if (act === 'cancel') { AV.mode = 'menu'; avMenu(); }
  else if (act === 'skip') { try { localStorage.setItem(AV_KEY + '.skip', '1'); } catch (err) { /* sin almacenamiento */ } avBack(); }
  else if (act === 'logros') setView('logros');
  else if (act === 'langs') setView('langs');
  else if (act === 'words') { S.listRoot = true; setView('list'); }
  else if (act === 'export') exportBackup().then(() => showToast('Copia exportada.', null, null, 2000)).catch(err => showToast('No se pudo exportar (' + err.message + ').', null, null, 3000));
  else if (act === 'import') $('#bkFile').click();
  else if (act === 'about') $('#about').showModal();
});
$('#avatarBox').addEventListener('input', e => { if (e.target.id === 'avName' && AV.draft) AV.draft.name = e.target.value; });
$('#avatarBox').addEventListener('change', e => {
  if (e.target.id !== 'setGoal') return;
  const p = loadProgress(); p.goal = +e.target.value || 30; saveProgress(p);
  showToast(`Meta diaria: ${p.goal} XP.`, null, null, 1800);
});
const avShouldAsk = () => !avLoad() && !(() => { try { return localStorage.getItem(AV_KEY + '.skip'); } catch (e) { return '1'; } })();
avButton();
