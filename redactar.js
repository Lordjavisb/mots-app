/* Mots · Redacción libre en los casos (B1–C1): el jugador escribe con sus palabras y la app comprueba que estén las ideas.
   No juzga cada error de lengua: enseña un modelo para comparar. Incluye teclado árabe en pantalla. */
'use strict';

const WR_MIN = { fr: { B1: 8, B2: 12, C1: 15 }, pt: { B1: 8, B2: 12, C1: 15 }, ar: { B1: 5, B2: 7, C1: 8 }, en: { B1: 8, B2: 12, C1: 15 } };
const WR_TRIES = 2;                           /* intentos fallidos antes de ofrecer el modelo */
const wrNorm = t => fold(String(t)).replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/œ/g, 'oe').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const wrWords = t => wrNorm(t).split(' ').filter(Boolean);
/* Distancia de edición 1 como mucho: perdona una errata en palabras largas */
function wrNear(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
/* Alternativa: «raíz», «varias palabras seguidas» o «una&otra» (las dos, en cualquier orden) */
function wrHas(text, alt, lang) {
  return alt.split('&').every(part => {
    const p = wrNorm(part), n = wrNorm(text);
    if (p.includes(' ')) return (' ' + n).includes(' ' + p);
    if (lang === 'ar') return n.split(' ').some(w => p.length < 3 ? w === p : w.includes(p));
    return n.split(' ').some(w => w.startsWith(p) || (p.length >= 6 && wrNear(w.slice(0, p.length), p)));
  });
}
const wrMissing = (g, text, lang) => g.ideas.map((x, i) => x.any.some(a => wrHas(text, a, lang)) ? -1 : i).filter(i => i >= 0);
/* Palabras que delatan una respuesta en castellano */
const WR_ES = { fr: /^(?:el|los|las|y|una|por|que era|con|fue|porque|del|estaba)$/, pt: /^(?:el|los|las|y|una|en|del|pero|fue|estaba|hombre)$/, en: /^(?:el|los|las|y|una|en|de|del|pero|fue|estaba|porque|con|que)$/ };
const wrSpanish = (text, lang) => WR_ES[lang] ? wrWords(text).filter(w => WR_ES[lang].test(w)).length >= 2 : /[a-z]{3,}/i.test(text);
/* Palabras de apoyo, sacadas del modelo y en orden alfabético para no regalar la frase */
function wrHelp(g, lang) {
  const min = lang === 'ar' ? 3 : 4, seen = new Set();
  return String(g.answer).split(/[\s.,;:!?«»()،؛]+/).filter(w => { const k = wrNorm(w); if (k.length < min || seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => wrNorm(b).length - wrNorm(a).length).slice(0, 8).sort((a, b) => a.localeCompare(b, lang));
}
const AR_KEYS = ['ضصثقفغعهخحجد', 'شسيبلاتنمكط', 'ئءؤرىةوزظذ', 'أإآ،.؟'];
const arKeysHtml = () => `<div class="ar-keys" dir="rtl" role="group" aria-label="Teclado árabe">${AR_KEYS.map(r => `<div>${[...r].map(c => `<button type="button" lang="ar" data-cacc="${c}">${c}</button>`).join('')}</div>`).join('')}
  <div><button type="button" class="wide" data-cacc=" " aria-label="Espacio">espacio</button><button type="button" data-cact="wr-del" aria-label="Borrar">⌫</button></div></div>`;

function writeHtml(g, st, checked) {
  const lang = cl(), miss = st.miss || [];
  const list = `<ul class="wr-ideas">${g.ideas.map((x, i) => {
    const s = checked ? (wrMissing(g, st.typed, lang).includes(i) ? 'ko' : 'ok') : st.tries ? (miss.includes(i) ? 'ko' : 'ok') : '';
    return `<li class="${s}"><span aria-hidden="true">${s === 'ok' ? '✓' : s === 'ko' ? '○' : '·'}</span> ${esc(x.es)}${s === 'ko' ? '<span class="sr-only"> (falta)</span>' : ''}</li>`;
  }).join('')}</ul>`;
  let html = `<p class="sub wr-lead">Tu texto tiene que decir:</p>${list}
    <form data-form="case" autocomplete="off"><label class="lbl" for="cin">Con tus palabras</label>
    <textarea id="cin" class="l-input wr-area" rows="4" ${cla()} spellcheck="false" autocapitalize="sentences" ${st.keys ? 'inputmode="none"' : ''} ${checked ? 'disabled' : ''}>${esc(st.typed)}</textarea>`;
  if (!checked) {
    if (lang === 'ar') html += st.keys ? arKeysHtml() : '<button type="button" class="btn-link" data-cact="wr-keys">No tengo teclado árabe</button>';
    else html += `<div class="acc" role="group" aria-label="Letras con tilde">${accentsOf(lang).map(c => `<button type="button" data-cacc="${c}" aria-label="Insertar ${c}">${c}</button>`).join('')}</div>`;
  }
  html += '</form>';
  if (!checked) {
    if (st.note) html += `<div class="fb warn" role="status"><div class="why">${esc(st.note)}</div></div>`;
    html += st.help ? `<p class="sub wr-lead">Palabras que te pueden servir:</p><div class="wr-words">${wrHelp(g, lang).map(w => `<button type="button" ${cla()} data-cacc="${esc(w)} ">${esc(w)}</button>`).join('')}</div>`
      : '<button type="button" class="btn-link" data-cact="wr-help">Necesito palabras</button>';
    if (st.tries >= WR_TRIES) html += '<button type="button" class="btn-link" data-cact="wr-give">Ver un modelo y seguir</button>';
  }
  return html;
}
/* Devuelve true si la respuesta queda cerrada */
function writeCheck(g, st, text) {
  const lang = cl(), lv = (curCase() || {}).level, min = (WR_MIN[lang] || WR_MIN.fr)[lv] || 8, n = wrWords(text).length;
  st.typed = text; st.note = '';
  if (wrSpanish(text, lang)) { st.note = `Escríbelo en ${NAMES[lang].toLowerCase()}. Si te falta vocabulario, pide palabras.`; return false; }
  if (n < min) { st.note = `Desarróllalo un poco más: llevas ${n} ${n === 1 ? 'palabra' : 'palabras'} y hacen falta al menos ${min}.`; return false; }
  st.miss = wrMissing(g, text, lang);
  if (!st.miss.length) { st.result = 'ok'; return true; }
  st.tries = (st.tries || 0) + 1;
  st.note = st.miss.length === 1 ? 'Casi. Falta una idea, o no la reconozco dicha así.' : `Faltan ${st.miss.length} ideas, o no las reconozco dichas así.`;
  return false;
}
const writeModelHtml = g => `<div class="ans">Un modelo: <span ${cla()}>${esc(g.answer)}</span></div><div class="why">Compruebo que estén las ideas, no cada error. Compara tu texto con el modelo: concordancias, tiempos y conectores.</div>`;
