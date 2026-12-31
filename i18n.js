/* Idioma del usuario (el idioma en que la app habla a quien la usa, no el que se estudia).
   El castellano es el texto original y está en el código y en los JSON; cada idioma añade solo un catálogo en i18n/<código>/:
     app.json                    textos de la app       { "Hoy {0} de {1} XP": "Today: {0} of {1} XP" }
     lecciones/…, casos/…, etc.  textos del contenido   { "Mi padre es cartero.": "My father is a postman." }
     indice.json                 lista de catálogos que existen
   Lo que falte en un catálogo se ve en castellano. Cómo añadir un idioma: herramientas/IDIOMAS.md */
const UL = (() => {
  const LANGS = {
    es: { name: 'Español', locale: 'es-ES', ready: true },
    en: { name: 'English', locale: 'en-GB', ready: true, courses: ['fr', 'pt', 'ar', 'en'] }, /* courses: cursos ya traducidos; los demás salen como «próximamente» */
    fr: { name: 'Français', locale: 'fr-FR', ready: true, courses: ['en'] }
  };
  const KEY = 'mots.ui', LETTER = /\p{L}/u;
  const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* sin almacenamiento */ } } };
  /* ?ui=en permite probar un idioma que aún no está abierto al público */
  const asked = new URLSearchParams(location.search).get('ui');
  const ready = () => Object.keys(LANGS).filter(k => LANGS[k].ready);
  function pick() {
    if (asked && /^[a-z]{2}$/.test(asked)) return asked;
    const s = store.get(); if (s && LANGS[s] && LANGS[s].ready) return s;
    /* Sin elección hecha: el idioma del móvil si está disponible. Quien ya usaba la app sigue en castellano */
    let used = false; try { used = !!(localStorage.getItem('mots.last') || localStorage.getItem('mots.lang')); } catch (e) { /* sin almacenamiento */ }
    if (used) return 'es';
    const nav = (navigator.languages || [navigator.language || 'es']).map(l => String(l).slice(0, 2).toLowerCase());
    const found = nav.find(l => LANGS[l] && LANGS[l].ready) || (LANGS.en.ready ? 'en' : 'es');
    store.set(found); /* se recuerda: en la segunda visita ya hay datos guardados y parecería alguien que usaba la app en castellano */
    return found;
  }
  const cur = pick(), on = cur !== 'es', dir = 'i18n/' + cur + '/';
  const locale = (LANGS[cur] || LANGS.es).locale;
  /* ¿Se ofrece este curso a quien usa la app en este idioma? Si ya lo había empezado, se le deja seguir */
  const offers = c => { const l = (LANGS[cur] || {}).courses; if (!l || l.includes(c)) return true; try { return !!(JSON.parse(localStorage.getItem('mots.last') || '{}') || {})[c]; } catch (e) { return false; } };
  const get = async p => { try { const r = await fetch(dir + p); return r.ok ? await r.json() : null; } catch (e) { return null; } };
  const index = on ? get('indice.json').then(x => new Set(x || [])) : null;

  /* ---------- Contenido: se cambia cada texto por su traducción al cargar el JSON ---------- */
  /* Campos que nunca son castellano o que usa el código: no se tocan aunque coincidan */
  const FIXED = new Set(['id', 'type', 'kind', 'lang', 'level', 'theme', 'region', 'status', 'register', 'tags', 'grammarTags', 'lessons', 'see', 'cases', 'units', 'next', 'start', 'art', 'who', 'clue', 'fiche', 'district', 'compose', 'map', 'fr', 'v', 'title', 'passage', 'lines', 'sentence', 'source', 'qrom', 'rom', 'optRom', 'forms', 'wordle', 'any']);
  /* Pares [palabra, traducción]: solo se traduce la segunda posición (la tercera es la forma de base o la cuadrícula) */
  const PAIRS = new Set(['glossary', 'vocab', 'words', 'word', 'pairs']);
  /* En una frase del idioma estudiado solo se traduce la pista entre paréntesis: «… ___ la table. (debajo de)». Clave: «()|debajo de» */
  const HINTED = new Set(['sentence', 'source']);
  const hint = (s, get) => s.includes('(') ? s.replace(/\(([^()]+)\)/g, (m, x) => { const t = get('()|' + x); return t ? '(' + t + ')' : m; }) : s;
  function overlay(o, cat, k, i) {
    if (typeof o === 'string') {
      if (HINTED.has(k)) return hint(o, x => cat[x]);
      if ((FIXED.has(k) && !(k === 'register' && o.length > 12)) || (PAIRS.has(k) && i !== 1) || (k === 'role' && (o === 'detective' || o === 'periodista'))) return o;
      const a = cat[k + '|' + o]; return a !== undefined ? a : cat[o] !== undefined ? cat[o] : o;
    }
    if (Array.isArray(o)) return o.map((x, n) => overlay(x, cat, k, n)); /* los textos de una lista son del campo que la contiene */
    if (o && typeof o === 'object') { const r = {}; for (const f in o) r[f] = overlay(o[f], cat, f, -1); return r; }
    return o;
  }
  /* Sustituye a r.json() en los contenidos propios. path: ruta del archivo, p. ej. 'casos/index.json' */
  async function json(r, path) {
    let data = await r.json();
    if (!on) return data;
    const own = fileLang(path) === cur;
    if (own) { gloss = gloss || await glossP; data = mono(data, '', -1); }
    const cat = (await index).has(path) ? await get(path) : null;
    if (cat) data = overlay(data, cat, '', -1);
    return own && cur === 'en' ? quotes(data) : data;
  }
  /* Las comillas de los textos en inglés, a la inglesa */
  const quotes = o => typeof o === 'string' ? o.replace(/«\s?/g, '“').replace(/\s?»/g, '”') : Array.isArray(o) ? o.map(quotes) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, quotes(v)])) : o;
  /* ---------- Curso en el propio idioma (inglés explicado en inglés) ----------
     No hay nada que traducir: se quitan las traducciones, las palabras llevan una definición (glosas-en.json: { "a baker": "a person who makes bread" })
     y los ejercicios de traducir pasan a ordenar la frase. */
  const fileLang = p => { const m = /^(?:lecciones|teoria|juegos|casos)(?:-([a-z]{2}))?\/([a-z]{2})?/.exec(p); return !m ? '' : m[1] || (p.startsWith('casos/') ? 'fr' : m[2] || ''); };
  const glossP = on ? get('glosas-' + cur + '.json').then(x => (gloss = x || {})) : null;
  let gloss = null;
  /* Preguntas de los generadores pensadas para un idioma de usuario (falsos amigos…): i18n/<idioma>/bancos.json, { tema: [[frase, respuesta, [otras], explicación]] } */
  let banks = null; if (on) index.then(x => x.has('bancos.json') ? get('bancos.json') : null).then(x => { banks = x; });
  const bank = topic => (banks && banks[topic]) || null;
  const def = (term, es) => gloss && (gloss[term + '|' + es] || gloss[term]) || es;
  function mono(o, k, i) {
    if (Array.isArray(o)) {
      if ((PAIRS.has(k) || o.length === 2 && /^\p{Lu}{3,}$/u.test(o[0])) && o.length > 1 && o.every(x => typeof x === 'string')) return [o[0], def(o[0], o[1]), ...o.slice(2)];
      if (k === 'body' && o[0] === 'ex') return o.slice(0, 2);
      return o.map(x => mono(x, k, i));
    }
    if (!o || typeof o !== 'object') return o;
    const r = {};
    for (const f in o) {
      const base = f.slice(0, -2);
      r[f] = f === 'tr' ? '' : /Es$/.test(f) && o[base] ? o[base] : f === 'es' && (o.fr || o.title) ? '' : mono(o[f], f, i);
    }
    if (o.type === 'translate') { delete r.prompt; r.tr = ''; r.type = o.answer.split(' ').length > 2 ? 'order' : 'listen'; }
    return r;
  }

  /* ---------- Textos de la app ---------- */
  let exact = new Map(), tpls = new Map(), pats = [], cache = new Map(), warm = false;
  const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const letters = s => (s.match(/\p{L}/gu) || []).length;
  function addPat(es, tr, low, raw) {
    const parts = es.split(/\{\d+\}/), order = (es.match(/\{\d+\}/g) || []).map(x => +x.slice(1, -1));
    const lit = parts.join('');
    if (letters(lit) < (low ? 4 : 2)) return;
    pats.push({ re: new RegExp('^' + parts.map(rx).join('([\\s\\S]*?)') + '$'), order, tr, low, raw, w: letters(lit), key: parts.map(p => p.trim()).sort((a, b) => b.length - a.length)[0] });
  }
  function build(cat) {
    exact = new Map(); tpls = new Map(); pats = []; cache = new Map();
    const frag = new Map();
    for (const [es, tr0] of Object.entries(cat)) {
      if (!tr0) continue;
      /* {0!} en la traducción: ese hueco es palabra del idioma estudiado y se deja tal cual («Conjuga «comer»…») */
      const raw = new Set([...tr0.matchAll(/\{(\d+)!\}/g)].map(m => +m[1])), tr = raw.size ? tr0.replace(/\{(\d+)!\}/g, '{$1}') : tr0;
      if (!/\{\d+\}/.test(es)) { exact.set(es, tr); continue; }
      /* «~the {1} {0}»: frase corta que el código compone con UL.t; demasiado general para buscarla en la página */
      if (tr[0] === '~') { tpls.set(es, tr.slice(1)); continue; }
      addPat(es, tr, false, raw);
      /* Si un hueco lleva etiquetas HTML, la frase llega partida: se guardan también sus trozos, cuando el orden no cambia */
      const oe = es.match(/\{\d+\}/g), ot = tr.match(/\{\d+\}/g) || [];
      if (oe.join() !== ot.join() || oe.length > 6) continue;
      const pe = es.split(/\{\d+\}/), pt = tr.split(/\{\d+\}/);
      for (let i = 0; i < pe.length; i++) for (let j = i; j < pe.length; j++) {
        if (i === 0 && j === pe.length - 1) continue;
        const join = p => p.slice(i, j + 1).reduce((a, x, n) => a + (n ? oe[i + n - 1] : '') + x, '').trim();
        const a = join(pe), b = join(pt); if (a && LETTER.test(a) && !frag.has(a)) frag.set(a, [b, raw]);
      }
    }
    for (const [a, [b, raw]] of frag) if (/\{\d+\}/.test(a)) addPat(a, b, true, raw); else if (!exact.has(a)) exact.set(a, b);
    pats.sort((a, b) => a.low - b.low || b.w - a.w);
    warm = true;
  }
  /* Traducción de un texto, o null si no la hay. Los huecos se traducen a su vez («Hoy {0} de {1}» + « · faltan 45») */
  function find(s, depth) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), core = m[2];
    if (!core || !LETTER.test(core)) return null;
    if (cache.has(core)) { const c = cache.get(core); return c === null ? null : m[1] + c + m[3]; }
    let out = exact.has(core) ? exact.get(core) : null;
    const norm = out === null && /\s{2,}|\n/.test(core) ? core.replace(/\s+/g, ' ') : null;
    if (norm && exact.has(norm)) out = exact.get(norm);
    /* «francés» a partir de «Francés»: el inglés conserva la mayúscula; los demás, no */
    if (out === null && /^\p{Ll}/u.test(core)) { const c = exact.get(core[0].toUpperCase() + core.slice(1)); if (c) out = cur === 'en' ? c : c[0].toLowerCase() + c.slice(1); }
    if (out === null && /[^\s:]:$/.test(core)) { const c = exact.get(core.slice(0, -1).trim()); if (c) out = c + (cur === 'fr' ? '\u00a0:' : ':'); }
    if (out === null && depth < 5) for (const p of pats) {
      if (!core.includes(p.key)) continue;
      const g = p.re.exec(core); if (!g) continue;
      const val = {}; let sure = true;
      p.order.forEach((n, i) => { const x = g[i + 1], t = p.raw.has(n) ? x : find(x, depth + 1); val[n] = t === null ? x : t; if (t === null && LETTER.test(x) && !/^\W*\d/.test(x)) sure = false; });
      /* «{0} de {1}» vale para «3 de 10», no para «Le Courrier de Lyon» */
      if (p.w < 5 && !sure && p.order.length > 1 && !/[«·]/.test(p.re.source)) continue;
      out = p.tr.replace(/\{(\d+)\}/g, (_, n) => val[n] === undefined ? '' : val[n]); break;
    }
    if (out === null && depth < 5 && core.includes(' · ')) {
      let hit = false; const q = core.split(' · ').map(x => { const t = find(x, depth + 1); if (t !== null) hit = true; return t === null ? x : t; });
      if (hit) out = q.join(' · ');
    }
    /* Enumeraciones («Alfama, bloqueado»), separadores sueltos («, bloqueado»), dos puntos, y números o niveles que el código añade */
    if (out === null && depth < 5) {
      const h = /^([,·;(]\s*|\d[\d.,]*\s)([\s\S]+)$/.exec(core), e = /^([\s\S]*[^\s:])(\s?:|\s(?:Alif|A1|A2|B1|B2|C1|\d+))$/.exec(core);
      const a = h ? find(h[2], depth + 1) : null, b = a === null && e ? find(e[1], depth + 1) : null;
      if (a !== null) out = h[1] + a; else if (b !== null) out = b + (cur === 'fr' && e[2] === ':' ? '\u00a0:' : e[2]);
      else if (core.length < 140) for (const sep of ['. ', ': ', ', ']) {
        const at = core.indexOf(sep); if (at < 0) continue;
        const h1 = find(core.slice(0, at), depth + 1), h2 = find(core.slice(at + sep.length), depth + 1);
        if (h1 !== null && h2 !== null) { out = h1 + sep + h2; break; }
        let hit = false; const q = core.split(sep).map(x => { const t = letters(x) < 5 && !/^\W*\d/.test(x) ? null : find(x, depth + 1) || find(x + '.', depth + 1); if (t !== null) hit = true; return t === null ? x : /\.$/.test(t) && !/\.$/.test(x) ? t.slice(0, -1) : t; });
        if (hit) { out = q.join(sep); break; }
      }
    }
    /* «sous = debajo de.» */
    if (out === null && depth < 5) { const q = /^(.+ = )(.+?)(\.?)$/.exec(core), t = q && find(q[2], depth + 1); if (t) out = q[1] + t + q[3]; }
    if (cache.size > 6000) cache.clear();
    cache.set(core, out);
    return out === null ? null : m[1] + out + m[3];
  }
  /* Para textos que no pasan por la página (compartir, avisos del sistema…): UL.t('Copia de Mots') */
  const t = (s, ...v) => { const full = s.replace(/\{(\d+)\}/g, (_, n) => v[n]); if (!on || !warm) return full; const r = tpls.get(s); if (r) return art(r.replace(/\{(\d+)\}/g, (_, n) => v[n])); return exact.get(s) || find(full, 0) || full; };
  /* «a old house» → «an old house» */
  const art = s => cur === 'en' ? s.replace(/\b([Aa]) (?=[aeio])/g, '$1n ') : s;

  /* La página se traduce según se pinta: antes de que el navegador la enseñe, en el mismo ciclo */
  const ATTRS = ['aria-label', 'placeholder', 'title', 'alt'], SKIP = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
  const done = new WeakMap();
  /* Solo lo que está en castellano: se salta lo marcado con otro idioma (lang) y lo que escribe el usuario (data-notr) */
  function mine(el) {
    const l = el.closest('[lang],[data-notr]'); if (!l) return true;
    if (el.closest('[data-notr]')) return false;
    if (l === document.documentElement) return true;
    if (l.lang === 'es') { l.lang = cur; l.dataset.ul = '1'; }
    return l.dataset.ul === '1';
  }
  function text(n) {
    if (done.get(n) === n.data || !LETTER.test(n.data)) return;
    const p = n.parentElement; if (!p || SKIP.test(p.tagName)) return;
    if (!mine(p)) { if (n.data.includes('(') && !p.closest('[data-notr]')) { const h = hint(n.data, x => exact.get(x)); if (h !== n.data) n.data = h; } done.set(n, n.data); return; }
    const r = find(n.data, 0); if (r !== null && r !== n.data) n.data = r;
    done.set(n, n.data);
  }
  function attrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (!v || !LETTER.test(v)) continue;
      const k = '_ul_' + a; if (el[k] === v) continue;
      if (el.closest('[data-notr]')) return;
      const r = find(v, 0); el[k] = r === null ? v : r; if (r !== null && r !== v) el.setAttribute(a, r);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { text(root); return; }
    if (root.nodeType !== 1 || SKIP.test(root.tagName)) return;
    attrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (n.nodeType === 3) text(n); else attrs(n); }
  }
  function watch() {
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'characterData') text(m.target);
        else if (m.type === 'attributes') attrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    walk(document.documentElement);
  }
  if (on) {
    document.documentElement.lang = cur;
    get('app.json').then(cat => { if (cat) { build(cat); watch(); } });
    /* Guarda los catálogos para poder jugar sin conexión en este idioma */
    addEventListener('load', () => setTimeout(async () => { if (navigator.serviceWorker && navigator.serviceWorker.controller) for (const p of await index) await get(p); }, 8000));
  }
  return {
    /* ¿El curso está en el mismo idioma que la app? Entonces no hay traducciones: UL.def(palabra, castellano) da su definición */
    mono: c => on && c === cur, def, bank,
    /* Curso con el que empieza quien abre la app por primera vez */
    first: ((LANGS[cur] || {}).courses || ['fr'])[0],
    LANGS, cur, on, locale, json, t, ready, offers,
    /* Frase compuesta con piezas en castellano, que se traducen una a una: UL.ph('la {0} {1}', 'casa', 'grande') → «the big house» */
    ph: (s, ...v) => t(s, ...v.map(x => t(x))),
    /* Nombre con su adjetivo, en el orden de cada idioma, y ordinales en cifra */
    np: (n, a) => cur === 'en' ? t(a) + ' ' + t(n) : t(n) + ' ' + t(a),
    ord: n => cur === 'en' ? n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th') : cur === 'fr' ? n + (n === 1 ? 'er' : 'e') : n + '.º',
    /* Miles: 5.000 en castellano, 5,000 en inglés */
    num: v => String(v).replace(/\B(?=(\d{3})+$)/g, cur === 'en' ? ',' : cur === 'fr' ? '\u202f' : '.'),
    /* Cambia el idioma y recarga: los contenidos ya cargados están en el anterior */
    set(l) { store.set(l); const u = new URL(location.href); u.searchParams.delete('ui'); location.replace(u); if (u.href === location.href) location.reload(); },
    /* Inicial de cada día de la semana, de domingo a sábado */
    weekdays: [...Array(7)].map((_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' }).toUpperCase())
  };
})();
