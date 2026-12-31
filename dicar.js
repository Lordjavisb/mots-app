/* Diccionario árabe: vocalización, transliteración y búsqueda por transliteración.
   lexico-ar.json se genera con herramientas/lexico-ar.py */
const AR_HAR = /[\u064B-\u0652\u0670\u0640]/g;
const arPlain = t => String(t).replace(AR_HAR, '');
const VOC = new Map(); /* palabra sin vocales → { v: vocalizada } | null si ya se buscó sin éxito */
let LEXP = null;
/* [vocalizada, traducción, clave exacta, clave aproximada] */
function lexAr() {
  if (!LEXP) LEXP = fetch('lexico-ar.json').then(r => r.ok ? UL.json(r, 'lexico-ar.json') : []).then(rows => rows.map(([v, g]) => {
    const tl = translitOne(v);
    return { v, g, tl, keys: [...new Set([romKey(tl), romKey(translitOne(arNoCase(v)))])].filter(Boolean), f: fold(v) };
  })).catch(() => { LEXP = null; return []; });
  return LEXP;
}
/* Quita la tanwin y la vocal de caso finales y el artículo, solo para comparar */
const arNoCase = v => v.replace(/[\u064B-\u0650]+$/, '').replace(/\u064B(?=[اى]$)/, '');
const translitOne = v => (translit(v) || (/^[\u0600-\u06FF\s]+$/.test(v) && /[اويى]/.test(v) && arPlain(v).length <= 4 ? v.split(/\s+/).map(translitWord).join(' ') : '') || '');
/* Clave de comparación: iguala las grafías habituales (kitab, kitāb, quitab; shukran, chukran; beit, bayt) */
function romKey(t, strict) {
  let s = String(t).toLowerCase().trim()
    .replace(/3/g, 'ʿ').replace(/7/g, 'ḥ').replace(/5/g, 'kh').replace(/9/g, 'ṣ').replace(/6/g, 'ṭ').replace(/2/g, 'ʾ')
    .replace(/^(?:al|el|a(?=(?:sh|th|dh|[sṣdḍtṭzẓnrl])-)|e(?=(?:sh|th|dh|[sdtznrl])-))(?:sh|th|dh|[sṣdḍtṭzẓnrl])?[- ]/, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʾʿʼʻ'’‘`´-]/g, '');
  if (strict) return s.replace(/\s+/g, ' ');
  return s.replace(/qu(?=[ei])/g, 'k').replace(/sch|ch/g, 'sh').replace(/x/g, 'kh').replace(/kh/g, 'X').replace(/gh/g, 'G').replace(/sh/g, 'S').replace(/th/g, 't').replace(/dh/g, 'd')
    
    .replace(/o?u(?=a)/g, 'w').replace(/ou|oo|uu|uw(?=$|[^aiu])/g, 'u').replace(/ee|ii|iy+(?=$|[^aiu])/g, 'i').replace(/aa/g, 'a')
    .replace(/e[iy]|ai/g, 'ay').replace(/au|ao/g, 'aw')
    .replace(/[cq]/g, 'k').replace(/v/g, 'f').replace(/p/g, 'b').replace(/e$/, 'a').replace(/e/g, 'i').replace(/o/g, 'u')
    .replace(/([^aiu\s])\1/g, '$1').replace(/iya$/, 'iya').replace(/(^|\s)h(?=$)/, '').replace(/ah$/, 'a').replace(/\s+/g, ' ');
}
function near1(a, b) { /* distancia de edición ≤ 1 */
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let x = a.length - 1, y = b.length - 1;
  while (x >= i && y >= i && a[x] === b[y]) { x--; y--; }
  return x - i < 1 && y - i < 1;
}
/* ¿Parece transliteración más que castellano? */
const isRom = q => HL === 'en' ? /[āīūḥṣḍṭẓʿʾ3579]|aa|q(?!u)|^(?:al|a[sdtznr]|ash)-/i.test(q) : /[āīūḥṣḍṭẓʿʾōēğšḫ3579]|[kw]|sh|dh|gh|th|aa|q(?!u)|^(?:al|a[sdtznr]|ash)-/i.test(q) || /[bcfghjmptvy]$/i.test(q);
async function lexRom(q) {
  const k = romKey(q), st = romKey(q, true), rows = await lexAr();
  if (k.length < 2) return { exact: [], near: [] };
  /* «jubz» escrito a la española; «youm» a la francesa */
  const alt = [/j/i.test(q) && romKey(q.replace(/j/gi, 'kh')), /ou|o/i.test(q) && romKey(q.replace(/ou|o/gi, 'aw'))].filter(Boolean);
  const withArt = /^(?:al|el|a[sṣdḍtṭzẓnrl]|ash|ath|adh)[- ]/i.test(q), skel = x => x.replace(/[aiuwy]/g, '');
  const sc = r => (romKey(r.tl, true) === st ? 0 : 1) + (/\s/.test(r.v) ? 1 : 0) + (/^ال/.test(r.f) === withArt ? 0 : .5);
  let exact = rows.filter(r => r.keys.includes(k));
  if (!exact.length) exact = rows.filter(r => r.keys.some(x => alt.includes(x)));
  exact.sort((a, b) => sc(a) - sc(b));
  const near = k.length >= 4 ? rows.filter(r => !exact.includes(r) && r.keys.some(x => x.length >= 3 && near1(x, k) && (k.length >= 6 || skel(x) === skel(k)))) : [];
  const uniq = l => { const s = new Set(); return l.filter(r => { const f = r.f.replace(/^ال/, ''); if (s.has(f)) return false; s.add(f); return true; }); };
  exact = uniq(exact); const has = new Set(exact.map(r => r.f.replace(/^ال/, '')));
  return { exact, near: uniq(near).filter(r => !has.has(r.f.replace(/^ال/, ''))).slice(0, 6) };
}
/* Palabra del idioma del usuario → árabe con las palabras de la app, si el Wikcionario no da traducciones */
async function lexHome(q) {
  const f = fold(q), rows = await lexAr(), n = g => fold(g).replace(/\([^)]*\)/g, '').replace(/^(?:(?:el|la|los|las|the|an?|to|le|les|une?|des) |l['’])/, '').trim();
  return rows.filter(r => r.g.split(/\s*[,;/]\s*/).some(g => n(g) === f)).slice(0, 4).map(r => ({ term: r.v, a: '', tl: r.tl, g: '' }));
}
/* Grafías árabes posibles de una transliteración, de más a menos probable */
function romSpell(q, max = 50) {
  let s = q.toLowerCase().trim().replace(/^(?:al|el|a[sṣdḍtṭzẓnrl]|ash|ath|adh)-/, '')
    .replace(/3/g, 'ʿ').replace(/7/g, 'ḥ').replace(/5/g, 'kh').replace(/9/g, 'ṣ').replace(/6/g, 'ṭ')
    .replace(/[‘`ʻ]/g, 'ʿ').replace(/['’ʼ]/g, 'ʾ').replace(/aa/g, 'ā').replace(/ii|ee/g, 'ī').replace(/uu|oo|ou/g, 'ū').replace(/ei|ey/g, 'ay').replace(/ai(?=$|[^y])/g, 'ay').replace(/au/g, 'aw');
  if (/\s/.test(s) || s.length < 3 || s.length > 14) return [];
  const M = { sh: [['ش', 0]], ch: [['ش', 0]], kh: [['خ', 0]], gh: [['غ', 0]], th: [['ث', 0]], dh: [['ذ', 0], ['ظ', 1], ['ض', 1]],
    b: [['ب', 0]], p: [['ب', 0]], t: [['ت', 0], ['ط', 1]], 'ṭ': [['ط', 0]], d: [['د', 0], ['ض', 1]], 'ḍ': [['ض', 0]], j: [['ج', 0], ['خ', 2]], g: [['ج', 0], ['غ', 1]],
    h: [['ه', 0], ['ح', .5]], 'ḥ': [['ح', 0]], r: [['ر', 0]], z: [['ز', 0], ['ظ', 2]], 'ẓ': [['ظ', 0]], s: [['س', 0], ['ص', 1]], 'ṣ': [['ص', 0]], f: [['ف', 0]], v: [['ف', 0]],
    q: [['ق', 0]], k: [['ك', 0], ['ق', 1]], c: [['ك', 0], ['ق', 1]], l: [['ل', 0]], m: [['م', 0]], n: [['ن', 0]], w: [['و', 0]], y: [['ي', 0]], 'ʿ': [['ع', 0]], 'ʾ': [['ء', 0], ['أ', .5], ['ئ', .5], ['ع', 1]] };
  const V = { a: [['', 0], ['ا', .6]], 'ā': [['ا', 0]], i: [['', 0], ['ي', .6]], e: [['', 0], ['ي', .6]], 'ī': [['ي', 0]], u: [['', 0], ['و', .6]], o: [['', 0], ['و', .6]], 'ū': [['و', 0]] };
  let beam = [['', 0]], i = 0;
  while (i < s.length) {
    let t = s.slice(i, i + 2), opts = M[t], n = 2;
    if (!opts) { t = s[i]; n = 1; opts = M[t]; }
    if (opts) { if (s.slice(i + n, i + 2 * n) === t) n *= 2; } /* consonante doble: una sola letra */
    else if (V[t]) {
      if (i === 0) opts = { a: [['أ', 0], ['ع', .5]], 'ā': [['آ', 0], ['عا', .5]], i: [['إ', 0], ['ا', .3], ['ع', .5]], e: [['إ', 0], ['ع', .5]], 'ī': [['إي', 0], ['عي', .5]], u: [['أ', 0], ['ع', .5]], o: [['أ', 0], ['ع', .5]], 'ū': [['أو', 0], ['عو', .5]] }[t];
      else if (i === s.length - 1 && t === 'a') opts = [['ة', 0], ['ا', .5], ['ى', .7], ['اء', .8]];
      else if (i === s.length - 1 && t === 'ā') opts = [['ا', 0], ['ى', .3], ['اء', .4]];
      else opts = V[t];
    } else return [];
    const nb = [];
    for (const [w, c] of beam) for (const [ch, k] of opts) nb.push([w + ch, c + k]);
    beam = nb.sort((a, b) => a[1] - b[1]).slice(0, 160); i += n;
  }
  return beam.map(b => b[0]).filter(w => w.length > 1).slice(0, max);
}
async function wiktEnQuery(titles, props, signal) {
  const r = await fetch(`${WIKT_EN_API}?action=query&format=json&formatversion=2&origin=*&${props}&titles=${encodeURIComponent(titles.join('|'))}`, { signal });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return ((await r.json()).query || {}).pages || [];
}
/* Forma vocalizada de una entrada: la primera de su sección árabe cuyas letras coinciden con el título */
function vocalFrom(wt, title) {
  const h = /^==\s*Arabic\s*==[^\n]*$/m.exec(wt || '');
  if (!h) return null;
  const rest = wt.slice(h.index + h[0].length), nx = /^==[^=]/m.exec(rest), sec = nx ? rest.slice(0, nx.index) : rest;
  const f = arPlain(title).replace(/ٱ/g, 'ا'), pick = src => (src.match(/[\u0621-\u0652\u0670\u0671]+/g) || []).find(w => /[\u064B-\u0652]/.test(w) && arPlain(w).replace(/ٱ/g, 'ا') === f);
  const heads = (sec.match(/^\{\{(?:ar-|head\|ar)[^\n]*$/gm) || []).join('\n');
  const v = pick(heads) || pick(sec);
  return v ? v.replace(/ٱ/g, 'ا').replace(/[\u064C\u064D\u064F\u0650]$/, '') : null;
}
/* Busca de una vez las vocales de varias palabras; deja el resultado en VOC */
async function vocalize(terms, signal) {
  const rows = await lexAr();
  const need = [];
  for (const t of terms) {
    const b = arPlain(t);
    if (VOC.has(b)) continue;
    const f = fold(b), hit = rows.find(r => r.f === f && translit(r.v)) || rows.find(r => r.f === 'ال' + f && translit(r.v));
    if (hit) VOC.set(b, hit.f === f ? hit.v : hit.v.replace(/^ال([تثدذرزسشصضطظلن])ّ/, '$1').replace(/^ال/, ''));
    else if (!/\s/.test(b)) need.push(b);
  }
  if (!need.length) return;
  const ts = [...new Set(need)].slice(0, 12);
  const pages = await wiktEnQuery(ts, 'prop=revisions&rvprop=content&rvslots=main', signal);
  for (const p of pages) {
    const rev = p.revisions && p.revisions[0], wt = rev && rev.slots && rev.slots.main && rev.slots.main.content;
    VOC.set(p.title, wt ? vocalFrom(wt, p.title) : null);
  }
}
/* Texto que se enseña y su transliteración */
const arShown = t => translit(t) ? t : VOC.get(arPlain(t)) || t;
const arTl = (t, tl) => tl || translit(arShown(t)) || '';
/* Entrada de una palabra árabe: libreta de la app + Wikcionario + memorias de traducción */
async function lookupAr(q, soft, signal) {
  const bare = arPlain(q), rows = await lexAr(), f = fold(bare), one = !/\s/.test(bare);
  const loc = rows.filter(r => r.f === f || r.f === 'ال' + f || 'ال' + r.f === f);
  const [w, m] = await Promise.all([
    one ? soft(wiktRaw(HOME_API, bare, signal)) : null,
    soft(mm(bare, 'ar', HL, signal)),
    translit(q) ? null : soft(vocalize([bare], signal))
  ]);
  const p = w && (HL === 'en' ? parseEnWikitext(w, 'ar', EN_NAMES.ar) : HL === 'fr' ? { senses: frDefs(parseFrWikitext(w, 'ar')) } : parseEsWikitext(w, 'es', 'ar'));
  const senses = p ? p.senses : [];
  const clean1 = t => t.replace(/\.$/, '').trim(), low = t => HL === 'en' && /^(?:I\b|[A-Z]\w+(?:day|uary|ember|ian|ese|ish)$|March|April|May|June|July|August|October)/.test(t) ? t : /^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]/.test(t) && !/\s[A-Z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
  const equivs = uniqBy([...loc.flatMap(r => /[()…]/.test(r.g) ? [r.g] : r.g.split(/\s*[,;/]\s*/)).map(t => t.replace(/^(?:(?:el|la|los|las|the|le|les) |l['’])(?=\S+$)/, '')), ...senses.flatMap(x => x.defs.map(d => low(clean1(d.text))).filter(t => t.length < 32)), ...(m ? m.equivs.map(e => low(clean1(e))) : [])].filter(t => t && !hasAr(t))).slice(0, 7);
  if (!equivs.length && !senses.length) return null;
  if (loc[0] && !VOC.get(bare) && fold(loc[0].v) === f) VOC.set(bare, loc[0].v);
  return { kind: 'ar', from: 'ar', to: HL, query: arShown(q), equivs, senses, examples: m ? m.examples : [] };
}
/* Transliteración que no está en la app: se prueban sus grafías posibles en Wiktionary */
async function romExternal(q, signal) {
  const cand = romSpell(q);
  if (!cand.length) return [];
  const pages = await wiktEnQuery(cand, 'prop=categories&cllimit=500&clcategories=' + encodeURIComponent('Category:Arabic lemmas|Category:Arabic non-lemma forms'), signal);
  const ok = new Map(pages.filter(p => p.categories && p.categories.length).map(p => [p.title, /non-lemma/.test(p.categories[0].title) && p.categories.length === 1 ? 1 : 0]));
  const hits = cand.filter(c => ok.has(c)).slice(0, 10);
  if (!hits.length) return [];
  await vocalize(hits, signal);
  const k = romKey(q), st = romKey(q, true);
  const score = h => { const tl = arTl(h), a = romKey(tl); return (tl ? (romKey(tl, true) === st ? 0 : a === k ? 1 : near1(a, k) ? 2 : 4) : 3) + ok.get(h) * .5; };
  return hits.map(h => [h, score(h)]).sort((a, b) => a[1] - b[1]).filter(x => x[1] < 4 && arTl(x[0])).slice(0, 5).map(x => ({ v: arShown(x[0]), tl: arTl(x[0]), good: x[1] < 2 }));
}
