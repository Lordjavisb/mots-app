/* Catálogos de idiomas del usuario. Uso y criterios: herramientas/IDIOMAS.md
     node herramientas/i18n.mjs estado en       qué falta por traducir y qué sobra
     node herramientas/i18n.mjs pendiente en    escribe en herramientas/pendiente/en/ lo que falta, para rellenarlo
     node herramientas/i18n.mjs unir en         pasa lo rellenado a i18n/en/ y rehace indice.json
     node herramientas/i18n.mjs pseudo          idioma de prueba (?ui=zz): marca con ⟦ ⟧ todo lo que se puede traducir
   Necesita acorn: npm i --no-save acorn */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const req = createRequire(process.env.ACORN_DIR ? path.resolve(process.env.ACORN_DIR, 'x.js') : path.join(ROOT, 'x.js'));
const acorn = req('acorn');
const read = f => fs.readFileSync(f, 'utf8'), load = f => JSON.parse(read(f));
const ls = d => fs.readdirSync(d).filter(f => f.endsWith('.json')).map(f => d + '/' + f);
const CONTENT = ['lecciones', 'casos', 'casos-ar', 'casos-pt', 'casos-en', 'teoria', 'juegos'].flatMap(ls).filter(f => f !== 'lecciones/index.json').concat('lexico-ar.json');

/* ---------- ¿Está en castellano? Se aprende del propio contenido, que ya separa original y traducción ---------- */
const words = s => (s.toLowerCase().match(/\p{Script=Latin}+/gu) || []);
const bag = { es: new Map(), no: new Map() }, tot = { es: 0, no: 0 };
const feed = (k, s) => { for (const w of words(s)) { bag[k].set(w, (bag[k].get(w) || 0) + 1); tot[k]++; } };
const T_ES = new Set(['tr', 'es', 'introEs', 'premiseEs', 'textEs', 'focus', 'description', 'summary', 'blurb']), T_NO = new Set(['sentence', 'passage', 'fr', 'source', 'rom', 'qrom', 'tiles']);
(function () { const w = (o, k) => { if (typeof o === 'string') { if (T_ES.has(k)) feed('es', o); else if (T_NO.has(k)) feed('no', o); } else if (Array.isArray(o)) o.forEach(x => w(x, k)); else if (o && typeof o === 'object') for (const f in o) w(o[f], f); }; CONTENT.forEach(f => w(load(f), '')); })();
function score(s0) {
  /* Lo citado entre « » suele ser del idioma que se estudia: no cuenta si queda texto suficiente alrededor */
  const s1 = s0.replace(/«[^»]*»/g, ' '), s = words(s1).length >= 2 ? s1 : s0;
  let r = 0; for (const w of words(s)) r += Math.log(((bag.es.get(w) || 0) + .3) / (tot.es + 1)) - Math.log(((bag.no.get(w) || 0) + .3) / (tot.no + 1));
  if (/[ñ¿¡]/.test(s)) r += 4; if (/[çœàèùêîûâôãõ]|\b[ldjnmtsc]['’]\p{L}/iu.test(s)) r -= 2;
  return r;
}
const latin = s => /\p{Script=Latin}/u.test(s);
/* Una explicación en castellano puede llevar más palabras del idioma estudiado que propias: bastan unas cuantas inequívocas */
const freq = (k, w) => (bag[k].get(w) || 0) / (tot[k] + 1);
const clear = w => (bag.es.get(w) || 0) >= 2 && freq('es', w) > 8 * freq('no', w);
const alien = w => (bag.no.get(w) || 0) >= 2 && freq('no', w) > 8 * freq('es', w);
const isEs = s0 => {
  const s = s0.replace(/`[^`]*`/g, ' '); if (!latin(s)) return false;
  if (/^(Pásal[oa]|Ponl[oa]|Usa|Reformula|Responde|Normalmente)(?!\p{L})|\bsignifica\b|^«[^»]+» (es|son)\b/u.test(s0)) return true; /* enunciados cortos con mucho del otro idioma */
  const l = words(s), n = l.filter(clear).length;
  return score(s) > 0 || (n >= 2 && n >= l.length * .12) || (n === 1 && l.length <= 5 && !l.some(alien));
};

/* ---------- Contenido ---------- */
const FIXED = new Set([...read('i18n.js').match(/const FIXED = new Set\(\[(.*?)\]\)/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
const PAIRS = new Set([...read('i18n.js').match(/const PAIRS = new Set\(\[(.*?)\]\)/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
const ES = new Set([...T_ES, 'explain', 'hint', 'onFail', 'base', 'sub', 'keywords', 'discreet', 'indiscreet', 'rumour', 'facts', 'factsHelp', 'published', 'button', 'done', 'question', 'role']);
const ES_IN = { lecciones: new Set(['intro']) };
const GROUP = new Set(['options', 'answer', 'accept', 'pairs']);
/* Pistas en castellano dentro de una frase del idioma estudiado: «Le chat est ___ la table. (debajo de)». Clave: «()|debajo de» */
const HINTED = new Set(['sentence', 'source']);
const hints = s => [...s.matchAll(/\(([^()]+)\)/g)].map(m => m[1]).filter(x => isEs(x) || words(x).some(w => bag.es.has(w) && !bag.no.has(w)));
const FIELD = /^(?:[a-zA-Z]+|\(\))\|/;
const NEVER = new Set(['tiles', 'match', 'ask', 'confused', 'claim', 'fr']);
/* Curso en el propio idioma: mismo recorte que hace mono() en i18n.js. Las traducciones desaparecen y cada palabra necesita una definición (glosas-en.json) */
const fileLang = p => { const m = /^(?:lecciones|teoria|juegos|casos)(?:-([a-z]{2}))?\/([a-z]{2})?/.exec(p); return !m ? '' : m[1] || (p.startsWith('casos/') ? 'fr' : m[2] || ''); };
const glos = new Map(), gloss = (t, es) => { if (!latin(es)) return; if (!glos.has(t)) glos.set(t, new Set()); glos.get(t).add(es); };
function mono(o, k) {
  if (Array.isArray(o)) {
    if ((PAIRS.has(k) || o.length === 2 && /^\p{Lu}{3,}$/u.test(o[0])) && o.length > 1 && o.every(x => typeof x === 'string')) { gloss(o[0], o[1]); return [o[0], '', ...o.slice(2)]; }
    if (k === 'body' && o[0] === 'ex') return o.slice(0, 2);
    return o.map(x => mono(x, k));
  }
  if (!o || typeof o !== 'object') return o;
  const r = {};
  for (const f in o) { const b = f.slice(0, -2); if (f === 'tr' || (/Es$/.test(f) && o[b]) || (f === 'es' && (o.fr || o.title)) || (f === 'prompt' && o.type === 'translate')) continue; r[f] = mono(o[f], f); }
  return r;
}
function fromContent(file, lang) {
  const yes = [], no = new Set();
  const plain = x => latin(x.replace(/`[^`]*`/g, ' '));
  const w = (o, k, i, group) => {
    /* Teoría: todo es castellano menos lo que va entre acentos graves y la primera línea de los ejemplos */
    if (k === 'body' && Array.isArray(o) && file.startsWith('teoria')) {
      const add = x => { if (Array.isArray(x)) x.forEach(add); else if (typeof x === 'string' && plain(x)) (score(x) < -4 && !isEs(x) ? no.add(x) : yes.push(['body', x])); };
      for (const [t, ...r] of o) { if (t === 'ex') { no.add(r[0]); add(r.slice(1)); } else add(r); } return;
    }
    if (typeof o === 'string') {
      if (HINTED.has(k)) hints(o).forEach(x => yes.push(['()', x]));
      if (!latin(o) || FIXED.has(k) || (PAIRS.has(k) && i !== 1) || (k === 'role' && /^(detective|periodista)$/.test(o))) return;
      const es = ES.has(k) || (ES_IN[file.split('/')[0]] || new Set()).has(k) || (PAIRS.has(k) ? true : NEVER.has(k) ? false : GROUP.has(k) && k !== 'pairs' && group !== null ? group : isEs(o));
      if (es) yes.push([k, o]); else no.add(o);
    } else if (file.startsWith('juegos') && Array.isArray(o) && o.length > 1 && o.every(x => typeof x === 'string')) yes.push([k, o[1]]); /* [palabra, traducción, cuadrícula] */
    else if (Array.isArray(o)) o.forEach((x, n) => w(x, k, n, group));
    else if (o && typeof o === 'object') {
      /* Las opciones y la respuesta de una pregunta van en el mismo idioma: se decide con todas juntas */
      const all = Array.isArray(o.options) ? [...o.options, o.answer].flat().filter(x => typeof x === 'string').join(' . ') : null;
      const g = all !== null ? isEs(all) : o.type && o.type !== 'match' ? false : null;
      for (const f in o) if (f !== 'optRom') w(o[f], f, -1, g);
    }
  };
  w(fileLang(file) === lang ? mono(load(file), '') : load(file), '', -1, null);
  /* Si el mismo texto aparece también en el idioma que se estudia, la clave lleva el campo delante: «tr|No» */
  return [...new Set(yes.filter(x => x[1]).map(([k, s]) => k === '()' || no.has(s) ? k + '|' + s : s))];
}

/* ---------- Textos de la app: cadenas y plantillas del código, y el HTML fijo ---------- */
const H = '\u0001';
const ATTR = /(?:^|\s)(?:aria-label|placeholder|title|alt)="([^"]*)"/g;
const ent = s => s.replace(/&nbsp;/g, '\u00a0').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
function pieces(s) {
  const out = [];
  if (!/[<>]/.test(s) && !/="/.test(s)) out.push(s);
  else {
    for (const m of s.matchAll(ATTR)) out.push(m[1]);
    out.push(...s.replace(/<!--[\s\S]*?-->/g, '').replace(/^[^<]*?"[^<]*?>/, m => /=/.test(m) ? '<x>' : m).split(/<[^>]*(?:>|$)/));
  }
  return out.map(x => { let n = 0; return ent(x).replace(/\s+/g, ' ').trim().split(H).reduce((a, b) => a + '{' + n++ + '}' + b); });
}
const NOARG = /^(\$|querySelector|querySelectorAll|closest|matches|getElementById|addEventListener|removeEventListener|setAttribute|getAttribute|removeAttribute|hasAttribute|add|remove|toggle|contains|getItem|setItem|removeItem|createElement|fetch|caches|test|split|join|includes|startsWith|endsWith|indexOf|setView|matchMedia|padStart|normalize|localeCompare|setProperty|rgba|has|RegExp|Error)$/;
const KEYS_ES = new Set(['es', 'name', 'desc', 'title', 'titleEs', 'tr', 'hint', 'explain', 'sub', 'label', 'txt', 'prompt', 'intro', 'focus', 'unit', 'empty', 'lead', 'placeholder', 'controlEs', 't', 'd', 'clue', 'note', 'help', 'tiers', 'text']);
const app = new Map();
function take(s, where, loose) {
  if (s.includes('___')) for (const x of hints(s)) app.set('()|' + x, where);
  /* Listas «palabra=traducción;…» y descripciones «nivel básico / ampliación»: el código las parte antes de mostrarlas */
  if (/^[^=;<]+=[^=;<]+;[^=;<]+=/.test(s)) { s.split(';').forEach(x => take(x.split('=').pop(), where, true)); return; }
  if (loose && !s.includes('<') && s.includes(' / ')) s.split(' / ').forEach(x => take(x, where, true));
  for (const q of pieces(s)) {
    const p = q.replace(/^[,·;(]\s*/, '').replace(/\s?:$/, '');
    const lit = p.replace(/\{\d+\}/g, ' ').trim();
    if (!latin(lit) || lit.replace(/[^\p{L}]/gu, '').length < 2) continue;
    if (!/\s/.test(p) && /[_#=/\\[\]();]|^[a-z]+[A-Z]|^[.\-]|[a-z]-$|\w\.\w/.test(p)) continue;
    if (/[{;]\s*[a-z-]+:|^[MmLl]-?\d|var\(--|https?:|^\d+(px|%)|=>|&&|\bpx\b|^#|[a-z]\(-?\d|Newsreader/.test(p)) continue;
    const known = words(lit).some(w => bag.es.has(w));
    if (loose ? !(known || p !== lit || /\s|^[A-ZÁÉÍÓÚÑ¿¡]/.test(lit)) || score(lit) < -5 : !isEs(lit) || (!known && !/[ñ¿¡áéíóú]/.test(lit))) continue;
    if (!app.has(p)) app.set(p, where);
  }
}
function fromJs(src, file) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' });
  const flat = n => n.type === 'BinaryExpression' && n.operator === '+' ? [...flat(n.left), ...flat(n.right)] : [n];
  const go = (n, key, up) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal') { if (typeof n.value === 'string') take(n.value, file, KEYS_ES.has(key) || /\s|[A-ZÁÉÍÓÚ]/.test(n.value)); return; }
    if (n.type === 'TemplateLiteral') { take(n.quasis.map(q => q.value.cooked).join(H), file, true); n.expressions.forEach(e => go(e, key, n)); return; }
    if (n.type === 'BinaryExpression') {
      if (n.operator === '+') {
        const l = flat(n); let s = '';
        for (const x of l) if (x.type === 'Literal' && typeof x.value === 'string') s += x.value; else if (x.type === 'TemplateLiteral') { s += x.quasis.map(q => q.value.cooked).join(H); x.expressions.forEach(e => go(e, key, x)); } else { s += H; go(x, key, n); }
        if (s.replaceAll(H, '')) take(s, file, true); return;
      }
      if (/^[!=<>]/.test(n.operator)) { for (const x of [n.left, n.right]) if (x.type !== 'Literal') go(x, '', n); return; }
    }
    /* Pares «palabra, traducción» de los generadores: cada elemento se toma como texto */
    if (n.type === 'ArrayExpression' && n.elements.length > 1 && n.elements.length < 5 && /^(basicos|gram|escritura)/.test(file) && n.elements.every(x => x && x.type === 'Literal' && typeof x.value === 'string')) { n.elements.forEach((x, i) => { const v = x.value; if (i && /^[\p{Ll}\s,()/]+$/u.test(v) && !bag.no.has(v)) { if (!app.has(v)) app.set(v, file); } else take(v, file, /\s|[A-ZÁÉÍÓÚ]/.test(v)); }); return; }
    if (n.type === 'CallExpression') {
      const c = n.callee, name = c.type === 'Identifier' ? c.name : c.property && c.property.name;
      go(c, '', n); n.arguments.forEach((a, i) => { if (name === 'setAttribute' && i === 1 && /^(aria-label|title|placeholder)$/.test(n.arguments[0].value)) { if (a.type === 'Literal') take(a.value, file, true); else go(a, 'label', n); return; } if (NOARG.test(name || '') && a.type === 'Literal') return; go(a, name === 'push' ? key : '', n); }); return;
    }
    if (n.type === 'MemberExpression') { go(n.object, '', n); if (n.computed && n.property.type !== 'Literal') go(n.property, '', n); return; }
    if (n.type === 'Property') { go(n.value, n.key.name || String(n.key.value || ''), n); return; }
    if (n.type === 'SwitchCase') { n.consequent.forEach(x => go(x, '', n)); return; }
    for (const f in n) { if (f === 'type') continue; const v = n[f]; if (Array.isArray(v)) v.forEach(x => x && go(x, key, n)); else if (v && typeof v.type === 'string') go(v, key, n); }
  };
  go(ast, '', null);
}
function fromApp() {
  app.clear();
  const html = read('index.html');
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) fromJs(m[1], 'index.html');
  const fixed = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '<x>').replace(/^[\s\S]*?<body/, '<body');
  take(fixed, 'index.html (fijo)', true);
  for (const m of html.matchAll(/<script src="([^"]+)"/g)) if (m[1] !== 'i18n.js') fromJs(read(m[1]), m[1]);
  return [...app.keys()];
}
const source = lang => {
  glos.clear(); const all = [['app.json', fromApp()], ...CONTENT.map(f => [f, fromContent(f, lang)])];
  /* Listas básicas y palabras gramaticales del código: «the father=el padre;…» */
  if (lang === 'en') { const js = read('gramen.js'); for (const m of js.matchAll(/enL\('([^']+)'/g)) m[1].split(';').forEach(x => { const [a, b] = x.split('='); if (b) gloss(a.trim(), b.trim()); }); }
  return new Map([...all, ['glosas-' + lang + '.json', [...glos].flatMap(([t, s]) => s.size > 1 ? [...s].map(x => t + '|' + x) : [t])]].filter(x => x[1].length));
};
const write = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 1) + '\n'); };
const catalog = (l, f) => fs.existsSync(`i18n/${l}/${f}`) ? load(`i18n/${l}/${f}`) : {};
const index = l => { const out = [], w = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? w(d + '/' + e.name) : e.name !== 'indice.json' && e.name.endsWith('.json') && out.push(path.posix.relative(`i18n/${l}`, d + '/' + e.name))); w(`i18n/${l}`); write(`i18n/${l}/indice.json`, out.sort()); };
const holes = s => (s.replace(/\{(\d+)!\}/g, '{$1}').match(/\{\d+\}/g) || []).sort().join(); /* {0!}: hueco que no se traduce */
const nw = a => a.reduce((n, s) => n + s.split(/\s+/).length, 0);

const [cmd, lang] = process.argv.slice(2);
if (cmd === 'pseudo') {
  fs.rmSync('i18n/zz', { recursive: true, force: true });
  for (const [f, l] of source()) write('i18n/zz/' + f, Object.fromEntries(l.map(k => [k, '⟦' + (f === 'app.json' ? k : k.replace(FIELD, '')) + '⟧'])));
  index('zz'); console.log('Listo: abre la app con ?ui=zz');
} else if (!/^[a-z]{2}$/.test(lang || '') || !['estado', 'pendiente', 'unir'].includes(cmd)) { console.log('Uso: node herramientas/i18n.mjs estado|pendiente|unir <idioma>  ·  node herramientas/i18n.mjs pseudo'); process.exit(1); }
else if (cmd === 'unir') {
  const base = `herramientas/pendiente/${lang}`; let n = 0, bad = 0;
  const w = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const p = d + '/' + e.name; if (e.isDirectory()) { w(p); return; }
    const f = path.posix.relative(base, p), cat = catalog(lang, f);
    for (const [k, w0] of Object.entries(load(p))) { const v = w0 === '=' ? k.replace(f === 'app.json' ? /^\(\)\|/ : FIELD, '') : w0; if (!v) continue; if (f === 'app.json' && holes(k) !== holes(v)) { console.log('Huecos distintos:', k, '→', v); bad++; continue; } cat[k] = v; n++; }
    if (Object.keys(cat).length) write(`i18n/${lang}/${f}`, cat);
  });
  w(base); index(lang); console.log(`${n} textos añadidos${bad ? `, ${bad} descartados` : ''}.`);
} else {
  let T = 0, D = 0, W = 0; const dirs = new Map();
  if (cmd === 'pendiente') fs.rmSync(`herramientas/pendiente/${lang}`, { recursive: true, force: true });
  for (const [f, l] of source(lang)) {
    const cat = catalog(lang, f), miss = l.filter(k => !cat[k] && !(f.startsWith('glosas') && cat[k.split('|')[0]])), old = Object.keys(cat).filter(k => !l.includes(k));
    if (cmd === 'pendiente' && miss.length) write(`herramientas/pendiente/${lang}/${f}`, Object.fromEntries(miss.map(k => [k, ''])));
    const d = f.includes('/') ? f.split('/')[0] + (f.startsWith('lecciones') ? ' ' + f.split('/')[1].slice(0, 2) : '') : 'app';
    const x = dirs.get(d) || { t: 0, d: 0, w: 0, o: 0 }; x.t += l.length; x.d += l.length - miss.length; x.w += nw(miss); x.o += old.length; dirs.set(d, x);
    T += l.length; D += l.length - miss.length; W += nw(miss);
  }
  for (const [d, x] of dirs) console.log(`${d.padEnd(14)} ${String(x.d).padStart(5)}/${String(x.t).padEnd(6)} faltan ${x.w} palabras${x.o ? ` · ${x.o} obsoletos` : ''}`);
  console.log(`TOTAL ${D}/${T} · faltan ${W} palabras`);
}
