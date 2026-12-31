/* Mots · Árabe: lectura y escritura. Formas de las letras, letras que no se unen, leer con vocales,
   signos (vocales largas, shadda, tanwīn, tāʾ marbūṭa, hamza) y el juego «Unir letras». */
'use strict';

const AR_HARAKAT = /[\u064B-\u0652\u0670]/g;
const arBare = s => String(s).replace(AR_HARAKAT, '');
const TATWEEL = '\u0640';
/* [letra, nombre, transcripción] */
const AR_LETTERS = [['ا', 'alif', 'ā'], ['ب', 'bāʾ', 'b'], ['ت', 'tāʾ', 't'], ['ث', 'thāʾ', 'th'], ['ج', 'jīm', 'j'], ['ح', 'ḥāʾ', 'ḥ'], ['خ', 'khāʾ', 'kh'],
  ['د', 'dāl', 'd'], ['ذ', 'dhāl', 'dh'], ['ر', 'rāʾ', 'r'], ['ز', 'zāy', 'z'], ['س', 'sīn', 's'], ['ش', 'shīn', 'sh'], ['ص', 'ṣād', 'ṣ'], ['ض', 'ḍād', 'ḍ'],
  ['ط', 'ṭāʾ', 'ṭ'], ['ظ', 'ẓāʾ', 'ẓ'], ['ع', 'ʿayn', 'ʿ'], ['غ', 'ghayn', 'gh'], ['ف', 'fāʾ', 'f'], ['ق', 'qāf', 'q'], ['ك', 'kāf', 'k'], ['ل', 'lām', 'l'],
  ['م', 'mīm', 'm'], ['ن', 'nūn', 'n'], ['ه', 'hāʾ', 'h'], ['و', 'wāw', 'w / ū'], ['ي', 'yāʾ', 'y / ī']];
const AR_NOJOIN = 'اأإآدذرزوؤة';
/* Letras que solo se distinguen por los puntos */
const AR_DOTS = [['ب', 'ت', 'ث', 'ن', 'ي'], ['ج', 'ح', 'خ'], ['د', 'ذ'], ['ر', 'ز'], ['س', 'ش'], ['ص', 'ض'], ['ط', 'ظ'], ['ع', 'غ'], ['ف', 'ق']];
const dotTwins = l => (AR_DOTS.find(g => g.includes(l)) || []).filter(x => x !== l);
const letterName = l => (AR_LETTERS.find(x => x[0] === l) || [l, l])[1];
/* Forma de una letra según su posición; las que no se unen a la siguiente solo tienen dos */
function arForm(l, pos) {
  const nj = AR_NOJOIN.includes(l);
  if (pos === 'ini') return nj ? l : l + TATWEEL;
  if (pos === 'med') return TATWEEL + l + (nj ? '' : TATWEEL);
  if (pos === 'fin') return TATWEEL + l;
  return l;
}
const ESC_POS = { iso: 'aislada', ini: 'inicial', med: 'media', fin: 'final' };

/* Banco de palabras con vocales y transcripción, sacado de los básicos (solo palabras sueltas) */
function arWordBank(tier) {
  const src = [];
  if (typeof BX_AR !== 'undefined') for (const k of Object.keys(BX_AR)) src.push(...(tier === 'mas' ? BX_AR[k].base.concat(BX_AR[k].mas) : BX_AR[k].base));
  if (typeof BX_AR_PROF !== 'undefined') src.push(...BX_AR_PROF.base);
  const seen = new Set();
  return src.filter(x => x && !/\s/.test(x[0]) && !/[؟?]/.test(x[0]) && arBare(x[0]).length >= 2 && !seen.has(x[0]) && seen.add(x[0])).map(x => [x[0], x[1], UL.t(x[2])]);
}

/* ---------- Formas de las letras ---------- */
function escFormasEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const pool = AR_LETTERS.filter(x => !AR_NOJOIN.includes(x[0]) && (more || !['ظ', 'ض', 'ث', 'ذ', 'غ'].includes(x[0])));
  const [l, name, tr] = pick(pool), r = Math.random();
  if (r < 0.4) {
    const pos = pick(['ini', 'med', 'fin']), right = arForm(l, pos);
    const twins = dotTwins(l).map(x => arForm(x, pos));
    const opts = bxShuffle([right, ...bxPickN([...new Set([...twins, ...['ini', 'med', 'fin'].filter(p => p !== pos).map(p => arForm(l, p))])], 3)]);
    return { type: 'choice', prompt: `¿Cuál es la forma ${ESC_POS[pos]} de ${name} (${l})?`, options: opts, answer: right,
      explain: `Forma ${ESC_POS[pos]} de ${name}: ${right}. La raya (tatwīl) marca por dónde se une a la letra de al lado.`, _gen: 'e-formas' };
  }
  const pos = pick(['ini', 'med', 'fin']), shown = arForm(l, pos);
  const others = [...new Set([...dotTwins(l), ...bxPickN(pool.map(x => x[0]), 3, [l])])].slice(0, 3);
  const nm = x => `${letterName(x)} (${x})`, names = Object.fromEntries(AR_LETTERS.map(x => [x[0], x[1]]));
  return { type: 'choice', prompt: '¿Qué letra es? Fíjate en los puntos.', sentence: shown, options: bxShuffle([l, ...others]), optRom: names, answer: l,
    explain: `${shown} es ${name} en posición ${ESC_POS[pos]}; se transcribe ${tr}.${dotTwins(l).length ? ` No la confundas con ${dotTwins(l).map(nm).join(', ')}: se distinguen sobre todo por los puntos.` : ''}`, _gen: 'e-formas' };
}

/* ---------- Letras que no se unen y escritura unida ---------- */
function splitLetters(w) { return [...arBare(w)].join(' '); }
function joinDistractors(w) {
  const b = arBare(w), arr = [...b], out = new Set();
  const rev = [...arr].reverse().join(''); if (rev !== b) out.add(rev);
  for (let k = 0; k < 6 && out.size < 4; k++) {
    const i = Math.floor(Math.random() * arr.length), tw = dotTwins(arr[i]);
    if (tw.length) { const c = [...arr]; c[i] = pick(tw); out.add(c.join('')); }
  }
  /* Un corte donde no lo hay: letra que sí se une seguida de espacio */
  const cut = arr.findIndex((ch, i) => i < arr.length - 1 && !AR_NOJOIN.includes(ch));
  if (cut >= 0) out.add(arr.slice(0, cut + 1).join('') + ' ' + arr.slice(cut + 1).join(''));
  out.delete(b);
  return [...out];
}
function escUnionEx(cfg) {
  const bank = arWordBank(bxTier(cfg)), r = Math.random();
  if (r < 0.35) {
    const nj = pick(['ا', 'د', 'ذ', 'ر', 'ز', 'و']);
    const joiners = bxPickN(AR_LETTERS.map(x => x[0]).filter(x => !AR_NOJOIN.includes(x)), 3);
    const names = Object.fromEntries(AR_LETTERS.map(x => [x[0], x[1]]));
    return { type: 'choice', prompt: '¿Cuál de estas letras no se une nunca a la letra que va después?', options: bxShuffle([nj, ...joiners]), optRom: names, answer: nj,
      explain: 'Seis letras no se unen a la siguiente: ا د ذ ر ز و. Por eso dejan un pequeño hueco dentro de la palabra, como en دار o وَزِير.', _gen: 'e-union' };
  }
  const [w, tr, es] = pick(bank.filter(x => arBare(x[0]).length >= 3));
  const right = arBare(w), d = joinDistractors(w);
  if (d.length < 2) return escUnionEx(cfg);
  return { type: 'choice', prompt: `Une las letras: ¿cómo se escribe «${es}»?`, sentence: splitLetters(w), options: bxShuffle([right, ...bxPickN(d, 3)]), answer: right,
    explain: `${right} (${tr}). Se escribe de derecha a izquierda y las letras se unen salvo ا د ذ ر ز و, que no se unen a la siguiente.`, _gen: 'e-union' };
}

/* ---------- Leer con vocales ---------- */
const SHORT_V = ['a', 'i', 'u'];
/* Cambia una vocal breve de la transcripción para crear una lectura falsa */
function mutateTr(tr) {
  const idx = [...tr].map((c, i) => SHORT_V.includes(c) ? i : -1).filter(i => i >= 0);
  if (!idx.length) return null;
  const i = pick(idx), c = tr[i], n = pick(SHORT_V.filter(v => v !== c));
  return tr.slice(0, i) + n + tr.slice(i + 1);
}
const HARAKA = { '\u064E': 'a', '\u0650': 'i', '\u064F': 'u' };
/* Cambia una vocal breve escrita (fatḥa, kasra, ḍamma) */
function mutateAr(w) {
  const idx = [...w].map((c, i) => HARAKA[c] ? i : -1).filter(i => i >= 0);
  if (!idx.length) return null;
  const arr = [...w], i = pick(idx), opts = Object.keys(HARAKA).filter(h => h !== arr[i]);
  arr[i] = pick(opts);
  return arr.join('');
}
function escLeerEx(cfg) {
  /* Solo palabras con todas sus vocales breves escritas, para que la lectura no sea ambigua */
  const nV = t => (t.match(/[aiu]/g) || []).length, nH = w => (w.match(/[\u064E\u0650\u064F]/g) || []).length;
  const bank = arWordBank(bxTier(cfg)).filter(x => !/\s|-/.test(x[1]) && nH(x[0]) >= nV(x[1]) - (arBare(x[0]).endsWith('ة') ? 1 : 0) && nH(x[0]) > 0);
  const [w, tr, es] = pick(bank);
  if (Math.random() < 0.55) {
    const d = new Set(); for (let k = 0; k < 10 && d.size < 3; k++) { const m = mutateTr(tr); if (m && m !== tr) d.add(m); }
    if (d.size < 2) return escLeerEx(cfg);
    return { type: 'choice', prompt: 'Lee la palabra con sus vocales. ¿Cómo se pronuncia?', sentence: w, options: bxShuffle([tr, ...d]), answer: tr,
      explain: `${w} = ${tr} (${es}). Fatḥa ( َ ) = a; kasra ( ِ ) = i; ḍamma ( ُ ) = u; sukūn ( ْ ) = sin vocal.`, _gen: 'e-leer' };
  }
  const d = new Set(); for (let k = 0; k < 10 && d.size < 3; k++) { const m = mutateAr(w); if (m && m !== w) d.add(m); }
  if (d.size < 2) return escLeerEx(cfg);
  return { type: 'choice', prompt: `¿Cuál se lee «${tr}»?`, options: bxShuffle([w, ...d]), answer: w, explain: `${w} = ${tr} (${es}).`, _gen: 'e-leer' };
}

/* ---------- Signos: vocales largas, shadda, tanwīn, tāʾ marbūṭa, hamza ---------- */
function dropLong(w, tr) {
  const m = tr.match(/[āīū]/); if (!m) return null;
  const v = m[0], letter = { ā: 'ا', ī: 'ي', ū: 'و' }[v], arr = [...w];
  const i = arr.findIndex((c, k) => k > 0 && c === letter && (v === 'ā' || arr[k - 1] === (v === 'ī' ? '\u0650' : '\u064F')));
  if (i < 0) return null;
  arr.splice(i, 1);
  return [arr.join(''), tr.replace(v, { ā: 'a', ī: 'i', ū: 'u' }[v])];
}
function dropShadda(w, tr) {
  if (!w.includes('\u0651')) return null;
  const t2 = tr.replace(/(sh|th|kh|gh|dh|[bdfhjklmnqrstwyzḥṣḍṭẓ])\1/, '$1');
  return t2 === tr ? null : [w.replace('\u0651', ''), t2];
}
function escSignosEx(cfg) {
  const bank = arWordBank('mas');
  const kind = pick(['long', 'long', 'shadda', 'tanwin', 'marbuta', 'hamza']);
  if (kind === 'long') {
    const cand = bxShuffle(bank).map(x => [x, dropLong(x[0], x[1])]).find(z => z[1]);
    if (!cand) return escLeerEx(cfg);
    const [[w, tr, es], [w2, tr2]] = cand;
    if (Math.random() < 0.5) return { type: 'choice', prompt: `¿Cuál se lee «${tr}», con vocal larga?`, options: bxShuffle([w, w2]), answer: w,
      explain: `${w} = ${tr} (${es}). Las vocales largas se escriben con letra: ā con ا, ī con ي, ū con و. Las breves, solo con signos.`, _gen: 'e-signos' };
    return { type: 'choice', prompt: '¿Cómo se lee?', sentence: w, options: bxShuffle([tr, tr2]), answer: tr, explain: `La letra ${tr.match(/ā/) ? 'ا' : tr.match(/ī/) ? 'ي' : 'و'} alarga la vocal: ${tr}.`, _gen: 'e-signos' };
  }
  if (kind === 'shadda') {
    const cand = bxShuffle(bank).map(x => [x, dropShadda(x[0], x[1])]).find(z => z[1]);
    if (!cand) return escLeerEx(cfg);
    const [[w, tr, es], [, tr2]] = cand;
    return { type: 'choice', prompt: 'La shadda ( ّ ) duplica la consonante. ¿Cómo se lee?', sentence: w, options: bxShuffle([tr, tr2]), answer: tr, explain: `${w} = ${tr} (${es}): la consonante con shadda se pronuncia doble.`, _gen: 'e-signos' };
  }
  if (kind === 'tanwin') {
    const nounSrc = typeof BX_AR !== 'undefined' ? ['familia', 'cuerpo', 'comida', 'ropa', 'casa'].flatMap(k => BX_AR[k].base.concat(BX_AR[k].mas)).concat(BX_AR_PROF.base) : bank;
    const nouns = nounSrc.filter(x => !/\s/.test(x[0]) && !/[aiu]$/.test(x[1]) && !/\u0651$/.test(x[0]) && !/^ال/.test(arBare(x[0])) && /[^ةاى]$/.test(arBare(x[0])) && !/[āīū]$/.test(x[1]) && !/^al-|^a[ṭṣḍzrtdnsl]-/.test(x[1])
      /* Sin díptotos (patrón maCāCiC: أَقارِب، مَلابِس), duales (ـان) ni plurales en ـات, que no admiten este tanwīn */
      && !/^[^aiuāīū]a[^aiuāīū]{1,2}ā[^aiuāīū]i[^aiuāīū]$/.test(x[1]) && !/^a[^aiuāīū]{1,2}ā[^aiuāīū]i[^aiuāīū]$/.test(x[1]) && !/ān$/.test(x[1]) && !/āt$/.test(x[1]));
    const [w, tr, es] = pick(nouns).map((x, i) => i === 2 ? UL.t(x) : x);
    const t = pick([['\u064C', 'un', 'nominativo'], ['\u064D', 'in', 'genitivo'], ['\u064B', 'an', 'acusativo']]);
    const word = w.replace(/[\u064B-\u0652]$/, '') + t[0] + (t[1] === 'an' && !/ء$/.test(arBare(w)) ? 'ا' : '');
    const right = tr + t[1];
    return { type: 'choice', prompt: 'El tanwīn añade -n al final. ¿Cómo se lee?', sentence: word, options: bxShuffle([right, tr, tr + ['un', 'in', 'an'].filter(x => x !== t[1])[0]]), answer: right,
      explain: `${word} = ${right}: «${es}», indeterminado (${t[2]}). ${t[1] === 'an' ? 'El tanwīn -an suele ir con una alif de apoyo que no se pronuncia.' : 'El tanwīn se escribe doblando el signo de la vocal.'}`, _gen: 'e-signos' };
  }
  if (kind === 'marbuta') {
    const fem = bank.filter(x => arBare(x[0]).endsWith('ة'));
    const [w, tr, es] = pick(fem), b = arBare(w), stem = b.slice(0, -1);
    return { type: 'choice', prompt: `¿Cómo se escribe «${tr}» (${es})?`, options: bxShuffle([b, stem + 'ه', stem + 'ت', stem + 'ا']), answer: b,
      explain: `La tāʾ marbūṭa (ة) marca casi siempre el femenino. Al final de frase se pronuncia -a; si la palabra va seguida de otra en una construcción (iḍāfa), -at: ${tr}t…`, _gen: 'e-signos' };
  }
  const withH = bank.filter(x => /[أإؤئءآ]/.test(x[0])), without = bank.filter(x => !/[أإؤئءآ]/.test(x[0]) && !/ʾ/.test(x[1]));
  const [w, tr, es] = pick(withH), others = bxPickN(without, 3);
  return { type: 'choice', prompt: '¿Qué palabra lleva hamza (ء), la pausa glotal?', options: bxShuffle([w, ...others.map(x => x[0])]), answer: w,
    explain: `${w} (${tr}, «${es}»). La hamza puede ir sola (ء) o sobre un soporte: أ إ ؤ ئ. En la transcripción se marca con ʾ, aunque al principio de palabra no se escribe.`, _gen: 'e-signos' };
}

/* ---------- Registro en la práctica a la carta ---------- */
const ESCRITURA = [
  { id: 'e-formas', name: 'Formas de las letras', desc: 'Inicial, media y final de las letras frecuentes / todas, con las que solo cambian los puntos', gen: escFormasEx },
  { id: 'e-union', name: 'Unir letras', desc: 'Palabras cortas y las letras que no se unen / palabras más largas', gen: escUnionEx },
  { id: 'e-leer', name: 'Leer con vocales', desc: 'Palabras básicas / vocabulario ampliado', gen: escLeerEx },
  { id: 'e-signos', name: 'Signos de escritura', desc: 'Vocales largas, shadda, tanwīn, tāʾ marbūṭa y hamza', gen: escSignosEx }
];
if (typeof PRACTICE_TOPICS !== 'undefined') {
  PRACTICE_TOPICS.ar = PRACTICE_TOPICS.ar || [];
  for (const t of ESCRITURA) if (!PRACTICE_TOPICS.ar.some(x => x.id === t.id)) PRACTICE_TOPICS.ar.push(Object.assign({ basic: true, group: 'escritura' }, t));
}

/* ---------- Juego «Unir letras» ---------- */
function unirInit() {
  const bank = arWordBank('mas').filter(x => { const n = arBare(x[0]).length; return n >= 3 && n <= 6; });
  const list = [];
  for (const x of bxShuffle(bank)) { const d = joinDistractors(x[0]); if (d.length >= 2) list.push({ w: x[0], tr: x[1], es: x[2], opts: bxShuffle([arBare(x[0]), ...bxPickN(d, 3)]) }); if (list.length === 10) break; }
  return { kind: 'unir', list, i: 0, score: 0, ans: null };
}
function unirHtml(st) {
  const q = st.list[st.i];
  if (!q) return `<div class="fb ok" role="status"><strong>${st.score} de ${st.list.length} aciertos.</strong><div class="why">Recuerda: se escribe de derecha a izquierda, y ا د ذ ر ز و no se unen a la letra siguiente.</div></div>`;
  const right = arBare(q.w);
  const fb = st.ans === null ? '' : `<div class="fb ${st.ans === right ? 'ok' : 'ko'}" role="status"><strong>${st.ans === right ? 'Exacto.' : 'No.'} <span lang="ar" dir="rtl" class="ar-big">${esc(q.w)}</span> (${esc(q.tr)}): ${esc(q.es)}.</strong></div>
      <button type="button" class="btn-primary" data-gk="unext">${st.i + 1 < st.list.length ? bt('next') : bt('result')}</button>`;
  return `<p class="sub gm-help">${st.i + 1} / ${st.list.length} · «${esc(q.es)}». Toca la palabra bien escrita.</p>
    <p class="sl-word un-split" lang="ar" dir="rtl">${esc(splitLetters(q.w))}</p>
    <div class="opts un-opts">${q.opts.map(o => `<button type="button" class="opt${st.ans !== null ? (o === right ? ' right' : o === st.ans ? ' wrong' : '') : ''}" data-gk="uans" data-v="${esc(o)}" lang="ar" dir="rtl" ${st.ans !== null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>${fb}`;
}
function unirAct(st, b) {
  const q = st.list[st.i], gk = b.dataset.gk;
  if (gk === 'uans' && st.ans === null) { st.ans = b.dataset.v; const ok = st.ans === arBare(q.w); if (ok) st.score++; avReact(ok ? 'ok' : 'ko'); return true; }
  if (gk === 'unext') { st.i++; st.ans = null; return true; }
  return false;
}
const unirDone = st => st.i >= st.list.length;
if (typeof GM_IMPL !== 'undefined') GM_IMPL.unir = [unirHtml, unirAct, unirDone];
if (typeof GAME_DEFS !== 'undefined') GAME_DEFS.unir = { name: 'Unir letras', desc: 'Te doy las letras sueltas: elige cómo se escribe la palabra unida.' };
