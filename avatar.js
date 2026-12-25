/* ---------- Tu avatar: la cara de tu investigador ----------
   Una cabeza en SVG montada por piezas. Parpadea, respira y mira de reojo; sonríe cuando aciertas
   y pone cara de sorpresa cuando fallas. Se respeta «reducir movimiento». */
const AV_KEY = 'mots.avatar';
const AV_OPTS = {
  skin: ['#F6D7C3', '#EBC09F', '#D9A27C', '#B97D57', '#8D5A3B', '#5E3B27'],
  hairColor: ['#1E1A19', '#3E2A20', '#6B4530', '#B88A4E', '#A2462B', '#B9B4AE'],
  hair: ['corto', 'largo', 'rizado', 'mono', 'rapado', 'panuelo'],
  glasses: ['no', 'redondas', 'cuadradas'],
  hat: ['no', 'gorra', 'sombrero'],
  shirt: ['#1F3F94', '#2E6B4F', '#8A3B2E', '#5A4A7A', '#3A3F47']
};
const AV_LABELS = {
  hair: { corto: 'Corto', largo: 'Largo', rizado: 'Rizado', mono: 'Moño', rapado: 'Rapado', panuelo: 'Pañuelo' },
  glasses: { no: 'Sin gafas', redondas: 'Redondas', cuadradas: 'Cuadradas' },
  hat: { no: 'Nada', gorra: 'Gorra de periodista', sombrero: 'Sombrero de detective' }
};
function avLoad() { try { return JSON.parse(localStorage.getItem(AV_KEY)); } catch (e) { return null; } }
function avSave(a) { try { localStorage.setItem(AV_KEY, JSON.stringify(a)); } catch (e) { /* sin almacenamiento */ } }
const avDefault = () => ({ skin: AV_OPTS.skin[1], hairColor: AV_OPTS.hairColor[1], hair: 'corto', glasses: 'no', hat: 'no', shirt: AV_OPTS.shirt[0], name: '' });
const avCur = () => Object.assign(avDefault(), avLoad() || {});
const avName = () => ((avLoad() || {}).name || '').trim();

/* mood: neutral | ok | ko | yay. cls añade una animación de reacción (hop, shake) */
function avatarSvg(a, mood = 'neutral', size = 40, cls = '') {
  a = Object.assign(avDefault(), a || {});
  const hc = a.hairColor, sk = a.skin, scarf = a.hair === 'panuelo';
  const back = {
    largo: `<path d="M24 46C21 84 30 92 35 82H65C70 92 79 84 76 46Z" fill="${hc}"/>`,
    rizado: `<g fill="${hc}"><circle cx="25" cy="50" r="7"/><circle cx="75" cy="50" r="7"/><circle cx="26" cy="62" r="6"/><circle cx="74" cy="62" r="6"/></g>`,
    panuelo: `<path d="M20 56C18 20 82 20 80 56C80 82 70 98 50 99C30 98 20 82 20 56Z" fill="${a.shirt}" opacity=".92"/>`
  }[a.hair] || '';
  const top = {
    corto: `<path d="M24 50C22 14 78 14 76 50C72 38 62 33 50 34C38 33 28 38 24 50Z" fill="${hc}"/>`,
    largo: `<path d="M23 54C21 13 79 13 77 54C73 39 63 33 50 34C37 33 27 39 23 54Z" fill="${hc}"/>`,
    rizado: `<g fill="${hc}"><circle cx="32" cy="34" r="8"/><circle cx="42" cy="27" r="8"/><circle cx="54" cy="26" r="8"/><circle cx="65" cy="30" r="8"/><circle cx="72" cy="40" r="7"/><circle cx="28" cy="42" r="7"/></g>`,
    mono: `<circle cx="50" cy="15" r="8" fill="${hc}"/><path d="M24 50C22 15 78 15 76 50C72 38 62 33 50 34C38 33 28 38 24 50Z" fill="${hc}"/>`,
    rapado: `<path d="M26 47C25 18 75 18 74 47C70 37 61 34 50 34C39 34 30 37 26 47Z" fill="${hc}" opacity=".55"/>`,
    panuelo: `<path d="M27 50C27 28 73 28 73 50C70 40 61 36 50 36C39 36 30 40 27 50Z" fill="${a.shirt}"/>`
  }[a.hair];
  const ears = scarf ? '' : `<circle cx="26" cy="53" r="5" fill="${sk}"/><circle cx="74" cy="53" r="5" fill="${sk}"/>`;
  const glasses = a.glasses === 'redondas'
    ? `<g fill="none" stroke="#2A2A2A" stroke-width="1.8"><circle cx="41" cy="53" r="7"/><circle cx="59" cy="53" r="7"/><path d="M48 53h4"/></g>`
    : a.glasses === 'cuadradas' ? `<g fill="none" stroke="#2A2A2A" stroke-width="1.8"><rect x="33" y="47.5" width="15" height="11" rx="2.5"/><rect x="52" y="47.5" width="15" height="11" rx="2.5"/><path d="M48 52h4"/></g>` : '';
  const hat = a.hat === 'gorra'
    ? `<path d="M24 40C26 20 74 18 77 38C70 34 34 34 24 40Z" fill="#6E6457"/><path d="M58 37C70 36 82 38 84 42C76 42 66 41 58 40Z" fill="#5A5246"/><circle cx="50" cy="22" r="2.2" fill="#5A5246"/>`
    : a.hat === 'sombrero' ? `<ellipse cx="50" cy="35" rx="34" ry="6" fill="#3B3530"/><path d="M32 35C31 16 69 16 68 35Z" fill="#4A433C"/><path d="M32 30C44 32 56 32 68 30V34C56 36 44 36 32 34Z" fill="#8A3B2E"/>` : '';
  const brows = `<g stroke="${scarf ? '#3E2A20' : hc}" stroke-width="2" stroke-linecap="round" class="av-brows"><path d="M36 44Q41 42 45 44"/><path d="M55 44Q59 42 64 44"/></g>`;
  return `<svg class="av ${cls}" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${esc(avName() ? 'Avatar de ' + avName() : 'Tu avatar')}">
    <g class="av-body"><path d="M18 100C20 86 34 80 50 80S80 86 82 100Z" fill="${a.shirt}"/><path d="M43 80L50 88L57 80" fill="#F4F1EA"/></g>
    <g class="av-head">${back}<rect x="44" y="70" width="12" height="12" rx="4" fill="${sk}"/>${ears}
      <ellipse cx="50" cy="54" rx="${scarf ? 21 : 24}" ry="${scarf ? 24 : 27}" fill="${sk}"/>
      <circle cx="37" cy="62" r="4" fill="#E8836B" opacity=".22"/><circle cx="63" cy="62" r="4" fill="#E8836B" opacity=".22"/>
      ${top}${brows}
      <g class="av-eyes"><ellipse cx="41" cy="53" rx="4.2" ry="4.6" fill="#fff"/><ellipse cx="59" cy="53" rx="4.2" ry="4.6" fill="#fff"/><g class="av-pupils" fill="#231F1C"><ellipse cx="41" cy="53" rx="2.6" ry="3.2"/><ellipse cx="59" cy="53" rx="2.6" ry="3.2"/></g></g>
      <g class="av-mouth" fill="none" stroke="#3A2018" stroke-width="2.2" stroke-linecap="round">
        <path class="m-neutral" d="M44 66Q50 69 56 66"/>
        <path class="m-ok" d="M42 64Q50 73 58 64"/>
        <path class="m-yay" d="M41 63Q50 76 59 63Z" fill="#3A2018"/>
        <ellipse class="m-ko" cx="50" cy="67" rx="3" ry="3.6" fill="#3A2018" stroke="none"/>
      </g>${glasses}${hat}</g></svg>`;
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

/* ---------- Botón en la barra superior ---------- */
function avButton() {
  let b = $('#avBtn');
  if (!b) {
    b = document.createElement('button');
    b.type = 'button'; b.id = 'avBtn'; b.className = 'av-btn';
    b.addEventListener('click', () => openAvatar());
    $('#modebar').appendChild(b);
  }
  b.innerHTML = avatarSvg(avCur(), 'neutral', 38);
  b.setAttribute('aria-label', avName() ? `Tu ficha: ${avName()}` : 'Crear tu avatar');
}

/* ---------- Pantalla de creación y ficha ---------- */
const AV = { draft: null, first: false, from: 'langs' };
function openAvatar(first) {
  AV.first = !!first; AV.from = S.view === 'avatar' ? AV.from : (S.view || 'langs');
  AV.draft = avCur();
  setView('avatar');
}
function showAvatar() {
  const a = AV.draft || (AV.draft = avCur());
  const sw = (key, vals, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-sw">${vals.map(v => `<button type="button" class="sw" data-av="${key}" data-v="${v}" style="--c:${v}" aria-pressed="${a[key] === v}" aria-label="${label} ${vals.indexOf(v) + 1}"></button>`).join('')}</div></div>`;
  const chips = (key, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-chips">${AV_OPTS[key].map(v => `<button type="button" class="chip-av" data-av="${key}" data-v="${v}" aria-pressed="${a[key] === v}">${AV_LABELS[key][v]}</button>`).join('')}</div></div>`;
  const P = loadProgress(), saved = !!avLoad();
  $('#avatarBox').innerHTML = `
    <p class="sub" style="margin-top:0">${AV.first ? 'Antes de empezar: ¿quién va a resolver los casos? Lo puedes cambiar cuando quieras.' : 'Tu investigador. Toca las opciones para cambiarlo.'}</p>
    <div class="av-stage">${avatarSvg(a, 'neutral', 150)}</div>
    <label class="lbl" for="avName">Tu nombre</label>
    <input id="avName" class="av-name" type="text" maxlength="24" autocomplete="nickname" value="${esc(a.name || '')}" placeholder="Así firmarás tus noticias">
    ${sw('skin', AV_OPTS.skin, 'Piel')}
    ${chips('hair', 'Pelo')}
    ${a.hair === 'panuelo' ? '' : sw('hairColor', AV_OPTS.hairColor, 'Color del pelo')}
    ${sw('shirt', AV_OPTS.shirt, a.hair === 'panuelo' ? 'Color de la ropa y el pañuelo' : 'Color de la ropa')}
    ${chips('glasses', 'Gafas')}
    ${chips('hat', 'Para la calle')}
    <div class="gm-row"><button type="button" class="btn-primary" data-avact="save">${saved ? 'Guardar' : 'Empezar'}</button>${AV.first ? '<button type="button" class="btn-ghost" data-avact="skip">Ahora no</button>' : ''}</div>
    ${saved && !AV.first ? `<div class="stats" style="margin-top:20px"><div class="stat">${ICON.flame}<div><b>${liveStreak(P)}</b><small>días de racha</small></div></div><div class="stat">${ICON.xp}<div><b>${P.xp}</b><small>XP total</small></div></div></div>
      <button type="button" class="btn-link" data-avact="logros" style="margin-top:10px">Ver tus logros</button>` : ''}`;
}
$('#avatarBox').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.av) {
    AV.draft.name = $('#avName').value;
    AV.draft[b.dataset.av] = b.dataset.v;
    showAvatar();
    const st = $('#avatarBox .av-stage .av');
    if (st) { st.classList.add('hop'); st.dataset.mood = 'ok'; setTimeout(() => { st.dataset.mood = 'neutral'; st.classList.remove('hop'); }, 900); }
    return;
  }
  const act = b.dataset.avact;
  if (act === 'save') {
    AV.draft.name = $('#avName').value.trim();
    avSave(AV.draft); avButton();
    showToast(AV.draft.name ? `Encantado, ${AV.draft.name}.` : 'Avatar guardado.', null, null, 2200);
    setView(AV.first ? (AV.from === 'avatar' ? 'langs' : AV.from) : AV.from);
  } else if (act === 'skip') {
    try { localStorage.setItem(AV_KEY + '.skip', '1'); } catch (err) { /* sin almacenamiento */ }
    setView(AV.from === 'avatar' ? 'langs' : AV.from);
  } else if (act === 'logros') setView('logros');
});
$('#avatarBox').addEventListener('input', e => { if (e.target.id === 'avName' && AV.draft) AV.draft.name = e.target.value; });
const avShouldAsk = () => !avLoad() && !(() => { try { return localStorage.getItem(AV_KEY + '.skip'); } catch (e) { return '1'; } })();
avButton();
