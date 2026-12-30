/* ---------- Juegos de Mots ----------
   Sopa de letras, crucigrama, parejas, palabra oculta, contrarreloj, letras desordenadas y «¿solar o lunar?».
   Cada juego es un estado más dos funciones: gmHtml(st) pinta y gmAct(st, botón) reacciona.
   El mismo motor sirve en la pantalla de juegos y dentro de las pruebas de los casos. */
const GM = { data: {}, view: null, from: 'lessons', src: 'level' };
const GM_KEY = 'mots.juegos';
const AR_MARKS = /[\u064B-\u0652\u0670\u0640]/g;
const arBase = w => String(w).replace(AR_MARKS, '');
const rint = n => Math.floor(Math.random() * n);
const sample = (a, n) => shuffle([...a]).slice(0, n);
function gmLoad() { try { return JSON.parse(localStorage.getItem(GM_KEY)) || {}; } catch (e) { return {}; } }
function gmSave(o) { try { localStorage.setItem(GM_KEY, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ } }
async function gmData(lang) {
  if (!GM.data[lang]) { const r = await fetch('juegos/' + lang + '.json'); if (!r.ok) throw new Error(r.status); GM.data[lang] = await UL.json(r, 'juegos/' + lang + '.json'); }
  return GM.data[lang];
}
/* Palabra de cuadrícula: en francés, sin artículo, sin tildes y en mayúsculas; en árabe, las letras sin vocales */
function gridWord(term, lang) {
  if (lang === 'ar') { const b = arBase(term).trim(); return /^[\u0621-\u064A]{2,10}$/.test(b) ? b : null; }
  const w = (lang === 'pt' ? String(term).trim().replace(/^(os|as|o|a|uma|um)\s+/i, '').replace(/-/g, '') : lang === 'en' ? String(term).trim().replace(/^(the|an|a|to)\s+/i, '').replace(/-/g, '') : String(term).trim()).replace(/^(le|la|les|un|une|des)\s+/i, '').replace(/^l['’]/i, '');
  const g = stripAcc(w.replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/æ/g, 'ae')).toUpperCase();
  return /^[A-Z]{3,14}$/.test(g) ? g : null;
}
const LA = lang => lang === 'ar' ? 'lang="ar" dir="rtl"' : `lang="${lang}"`;

/* ---------- Catálogo ---------- */
const GAME_DEFS = {
  sopa: { name: 'Sopa de letras', desc: 'Encuentra las palabras escondidas a partir de su traducción.' },
  cruci: { name: 'Crucigrama', desc: 'Rellena la cuadrícula: las pistas son las traducciones. Sin tildes ni cedillas.' },
  parejas: { name: 'Parejas', desc: 'Da la vuelta a dos cartas y empareja cada palabra con su traducción.' },
  oculta: { name: 'Palabra secreta', desc: 'Adivina la palabra secreta en seis intentos. Hay una nueva cada día.' },
  reloj: { name: 'Contrarreloj', desc: '' },
  letras: { name: 'Letras desordenadas', desc: 'Ordena las letras para formar la palabra.' },
  solar: { name: '¿Solar o lunar?', desc: 'Decide si la l del artículo ال se pronuncia o se asimila a la letra siguiente.' }
};
/* Menú: frase corta y pictograma de la mecánica de cada juego */
const GAME_SHORT = {
  cruci: 'Rellena la cuadrícula con las traducciones. Sin tildes.',
  letras: 'Ordena las letras de la palabra.',
  sopa: 'Busca las palabras a partir de su traducción.',
  parejas: 'Da la vuelta a las cartas y empareja.',
  unir: 'Elige cómo se escribe la palabra unida.',
  solar: '¿Se pronuncia la l de \u2068ال\u2069 o se asimila?'
};
const GM_PICT = {
  cruci: '<rect x="8" y="8" width="14" height="14" rx="2"/><rect x="24" y="8" width="14" height="14" rx="2" class="f"/><rect x="40" y="8" width="14" height="14" rx="2"/><rect x="24" y="24" width="14" height="14" rx="2"/><rect x="24" y="40" width="14" height="14" rx="2" class="f"/><rect x="40" y="40" width="14" height="14" rx="2"/>',
  letras: '<g transform="rotate(-10 15 31)"><rect x="6" y="22" width="18" height="18" rx="3"/></g><rect x="23" y="20" width="18" height="18" rx="3" class="f"/><g transform="rotate(12 49 33)"><rect x="40" y="24" width="18" height="18" rx="3"/></g>',
  reloj: '<circle cx="32" cy="35" r="20"/><path d="M32 35V22M32 35l9 6M27 9h10M32 9v6" class="l"/>',
  oculta: '<rect x="4" y="12" width="10" height="10" rx="2" class="g"/><rect x="16" y="12" width="10" height="10" rx="2" class="y"/><rect x="28" y="12" width="10" height="10" rx="2"/><rect x="40" y="12" width="10" height="10" rx="2" class="g"/><rect x="52" y="12" width="10" height="10" rx="2"/><rect x="4" y="26" width="10" height="10" rx="2" class="g"/><rect x="16" y="26" width="10" height="10" rx="2" class="g"/><rect x="28" y="26" width="10" height="10" rx="2" class="g"/><rect x="40" y="26" width="10" height="10" rx="2" class="g"/><rect x="52" y="26" width="10" height="10" rx="2" class="g"/><rect x="4" y="40" width="10" height="10" rx="2" class="e"/><rect x="16" y="40" width="10" height="10" rx="2" class="e"/><rect x="28" y="40" width="10" height="10" rx="2" class="e"/><rect x="40" y="40" width="10" height="10" rx="2" class="e"/><rect x="52" y="40" width="10" height="10" rx="2" class="e"/>',
  sopa: '<rect x="6" y="8" width="52" height="48" rx="5"/><rect x="11" y="25" width="42" height="12" rx="6" class="f"/><path d="M15 17h3M27 17h3M39 17h3M15 47h3M27 47h3M39 47h3M47 17h2M47 47h2" class="l"/>',
  parejas: '<g transform="rotate(-9 22 33)"><rect x="8" y="14" width="24" height="34" rx="4"/></g><g transform="rotate(8 42 31)"><rect x="30" y="12" width="24" height="34" rx="4" class="f"/></g>',
  unir: '<rect x="4" y="22" width="12" height="18" rx="3"/><rect x="18" y="22" width="12" height="18" rx="3"/><path d="M33 31h6l-3-3M39 31l-3 3" class="l"/><rect x="42" y="22" width="18" height="18" rx="3" class="f"/>',
  solar: '<circle cx="24" cy="32" r="11" class="f"/><path d="M24 13v4M24 47v4M5 32h4M39 32h0M10 18l3 3M10 46l3-3" class="l"/><path d="M50 20a13 13 0 1 0 6 23a11 11 0 0 1-6-23z"/>'
};
const gmPict = k => `<svg class="gm-pict" viewBox="0 0 64 64" aria-hidden="true">${GM_PICT[k] || ''}</svg>`;
function gamesFor(lang, level, src) {
  if (src === 'mine') return ['sopa', 'parejas', 'letras'];
  if (lang !== 'ar') return ['cruci', 'letras', 'oculta', 'sopa', 'parejas'];
  const u = typeof unirInit === 'function' ? ['unir'] : [];
  return level === 'Alif' ? ['letras', ...u, 'oculta', 'solar', 'sopa', 'parejas'] : ['letras', ...u, 'oculta', 'solar', 'sopa', 'parejas'];
}
function relojDesc(lang, level) {
  if (lang === 'ar') return level === 'A1' ? 'Un minuto de pronombres y posesivos: ¿cuántas aciertas?' : 'Un minuto de pasado: elige la forma correcta del verbo.';
  return 'Un minuto de conjugación: elige la forma correcta del verbo.';
}
/* Palabras disponibles: las del nivel (por temas) o las de tu libreta */
async function gmWords(lang, level, src) {
  if (src === 'mine') {
    const all = await dbAll(LANGS[lang].store);
    return [{ name: 'Tus palabras', words: all.map(r => ({ d: r.term, clue: r.gloss, g: gridWord(r.term, lang) })).filter(x => x.clue).map(x => (x.g && ([...x.g].length < 3 || [...x.g].length > 10) ? { ...x, g: null } : x)) }];
  }
  const d = await gmData(lang);
  const levels = Object.keys(d.themes);
  const lv = d.themes[level] ? level : levels[0];
  /* Hasta un tercio de cada partida sale de tu libreta, para repasar lo que has guardado */
  let mine = [];
  try { mine = (await dbAll(LANGS[lang].store)).map(r => ({ d: r.term, clue: r.gloss, g: gridWord(r.term, lang), mine: true })).filter(x => x.clue && x.g && [...x.g].length >= 3 && [...x.g].length <= 10); } catch (e) { mine = []; }
  return d.themes[lv].map(t => {
    const base = t.words.map(([w, clue, g]) => ({ d: w, clue, g }));
    const extra = sample(mine.filter(m => !base.some(b => fold(b.d) === fold(m.d))), Math.min(mine.length, Math.ceil(base.length / 3)));
    return { name: extra.length ? t.name + ' + tus palabras' : t.name, words: [...base.slice(0, base.length - Math.floor(extra.length / 2)), ...extra] };
  });
}

/* ---------- Sopa de letras ---------- */
const FR_FILL = 'EEEEEAAAIIISSNNRRTTOOLLUUDCCMPGBVHFQJXYZK';
function sopaInit(words, opts) {
  const lang = opts.lang, n = opts.size || 10;
  const dirs = lang === 'ar' ? [[0, -1], [1, 0]] : opts.diag ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0]];
  const pool = words.filter(w => w.g && [...w.g].length >= 3 && [...w.g].length <= n);
  let best = null;
  for (let attempt = 0; attempt < 40; attempt++) {
    const chosen = opts.all ? [...pool] : sample(pool, Math.min(opts.count || 7, pool.length));
    chosen.sort((a, b) => b.g.length - a.g.length);
    const grid = Array.from({ length: n }, () => Array(n).fill(null));
    const placed = [];
    for (const w of chosen) {
      const L = [...w.g];
      let ok = false;
      for (let t = 0; t < 150 && !ok; t++) {
        const [dr, dc] = pick(dirs);
        const r0 = rint(n), c0 = rint(n);
        const cells = L.map((_, i) => [r0 + dr * i, c0 + dc * i]);
        if (cells.some(([r, c]) => r < 0 || c < 0 || r >= n || c >= n)) continue;
        if (cells.some(([r, c], i) => grid[r][c] && grid[r][c] !== L[i])) continue;
        cells.forEach(([r, c], i) => { grid[r][c] = L[i]; });
        placed.push({ ...w, cells, found: false });
        ok = true;
      }
    }
    if (!best || placed.length > best.placed.length) best = { grid, placed };
    if (placed.length === chosen.length) break;
  }
  const fill = lang === 'ar' ? 'ابتنملريوسعدهفقكحجشصطخ' : lang === 'en' ? 'EEEEEEAAAATTTTOOOOIIINNNSSSRRRHHLLDDCUUMFPGWYBVKXJQZ' : lang === 'pt' ? 'AAAAAEEEEEOOOOOSSRRIINNDDMUUTTCCLLPPVGHQBFZJX' : FR_FILL;
  best.grid = best.grid.map(row => row.map(ch => ch || fill[rint(fill.length)]));
  return { kind: 'sopa', lang, n, grid: best.grid, words: best.placed, sel: null, show: !!opts.show, flash: null, title: opts.title, diag: !!opts.diag };
}
function sopaHtml(st) {
  const inWord = {}, done = st.words.every(w => w.found);
  st.words.forEach((w, wi) => { if (w.found) w.cells.forEach(([r, c]) => { inWord[r + ',' + c] = wi % 6; }); });
  const cells = st.grid.map((row, r) => row.map((ch, c) => {
    const k = r + ',' + c, f = inWord[k];
    const sel = st.sel && st.sel[0] === r && st.sel[1] === c;
    return `<button type="button" class="ws-c${f !== undefined ? ' f f' + f : ''}${sel ? ' sel' : ''}" data-gk="cell" data-r="${r}" data-c="${c}" aria-pressed="${sel}" aria-label="Fila ${r + 1}, columna ${c + 1}: ${esc(ch)}" ${st.lang === 'ar' ? 'lang="ar"' : ''}>${esc(ch)}</button>`;
  }).join('')).join('');
  const found = st.words.filter(w => w.found).length;
  const list = st.words.map((w, i) => `<li class="${w.found ? 'got f' + (i % 6) : ''}">${w.found ? `<span ${LA(st.lang)}>${esc(w.d)}</span> <span class="sub">${esc(w.clue)}</span>`
    : `${esc(w.clue)} <span class="sub">(${[...w.g].length})</span>${st.show ? ` · <span ${LA(st.lang)}>${esc(st.lang === 'ar' ? w.g : w.g)}</span>` : ''}`}</li>`).join('');
  const help = st.lang === 'ar' ? 'Arrastra el dedo, o toca la primera y la última letra. Se leen de derecha a izquierda o de arriba abajo.'
    : `Arrastra el dedo, o toca la primera y la última letra. Se leen de izquierda a derecha${st.diag ? ', de arriba abajo y en diagonal' : ' o de arriba abajo'}.`;
  return `<p class="sub gm-help">${done ? '' : help}</p>
    <ul class="ws-list">${list}</ul>
    <p class="sr-only" aria-live="polite">${found} de ${st.words.length} encontradas</p>
    <div class="ws-grid${st.flash ? ' shake' : ''}" style="--n:${st.n}" dir="ltr">${cells}</div>
    ${done ? '' : `<button type="button" class="btn-link" data-gk="show">${st.show ? 'Ocultar las palabras' : 'Ver qué palabras buscar'}</button>`}`;
}
function sopaAct(st, b) {
  if (b.dataset.gk === 'show') { st.show = !st.show; return true; }
  if (b.dataset.gk !== 'cell') return false;
  const r = +b.dataset.r, c = +b.dataset.c;
  st.flash = null;
  if (!st.sel) { st.sel = [r, c]; return true; }
  const [r1, c1] = st.sel;
  st.sel = null;
  if (r1 === r && c1 === c) return true;
  const dr = Math.sign(r - r1), dc = Math.sign(c - c1), len = Math.max(Math.abs(r - r1), Math.abs(c - c1)) + 1;
  if (!(r1 === r || c1 === c || Math.abs(r - r1) === Math.abs(c - c1))) { st.sel = [r, c]; return true; }
  const cells = Array.from({ length: len }, (_, i) => [r1 + dr * i, c1 + dc * i]);
  const letters = cells.map(([y, x]) => st.grid[y][x]);
  /* Vale cualquier recorrido recto con las letras de una palabra pendiente, en los dos sentidos (aunque esté repetida en otro sitio) */
  const w = st.words.find(x => !x.found && ([...x.g].join('') === letters.join('') || [...x.g].join('') === [...letters].reverse().join('')));
  if (w) { w.found = true; w.cells = cells; avReact('ok'); } else { st.flash = Date.now(); avReact('ko'); }
  return true;
}
const sopaDone = st => st.words.length && st.words.every(w => w.found);

/* ---------- Crucigrama (francés) ---------- */
function cruciInit(words) {
  const cand = words.filter(w => w.g && w.g.length >= 3 && w.g.length <= 10);
  let best = null;
  for (let t = 0; t < 60; t++) {
    const order = shuffle([...cand]).slice(0, 12).sort((a, b) => b.g.length - a.g.length + (Math.random() - 0.5) * 3);
    const cell = new Map(), placed = [];
    const at = (r, c) => cell.get(r + ',' + c);
    const bounds = { r0: 0, r1: 0, c0: 0, c1: 0 };
    const fits = (g, r0, c0, d) => {
      const dr = d ? 1 : 0, dc = d ? 0 : 1;
      if (at(r0 - dr, c0 - dc) || at(r0 + dr * g.length, c0 + dc * g.length)) return -1;
      let cross = 0;
      const nb = { r0: Math.min(bounds.r0, r0), c0: Math.min(bounds.c0, c0), r1: Math.max(bounds.r1, r0 + dr * (g.length - 1)), c1: Math.max(bounds.c1, c0 + dc * (g.length - 1)) };
      if (nb.r1 - nb.r0 > 10 || nb.c1 - nb.c0 > 10) return -1;
      for (let i = 0; i < g.length; i++) {
        const r = r0 + dr * i, c = c0 + dc * i, x = at(r, c);
        if (x) { if (x.ch !== g[i] || x.dirs.includes(d)) return -1; cross++; }
        else if (at(r + dc, c + dr) || at(r - dc, c - dr)) return -1;
      }
      return cross;
    };
    const put = (w, r0, c0, d) => {
      const dr = d ? 1 : 0, dc = d ? 0 : 1;
      for (let i = 0; i < w.g.length; i++) {
        const k = (r0 + dr * i) + ',' + (c0 + dc * i), x = cell.get(k);
        if (x) x.dirs.push(d); else cell.set(k, { ch: w.g[i], dirs: [d] });
      }
      Object.assign(bounds, { r0: Math.min(bounds.r0, r0), c0: Math.min(bounds.c0, c0), r1: Math.max(bounds.r1, r0 + dr * (w.g.length - 1)), c1: Math.max(bounds.c1, c0 + dc * (w.g.length - 1)) });
      placed.push({ ...w, r: r0, c: c0, d });
    };
    if (!order.length) break;
    put(order[0], 0, 0, 0);
    let crosses = 0;
    for (const w of order.slice(1)) {
      if (placed.length >= 8) break;
      const opts = [];
      for (const [k, x] of cell) {
        const [r, c] = k.split(',').map(Number);
        for (let i = 0; i < w.g.length; i++) {
          if (w.g[i] !== x.ch) continue;
          for (const d of [0, 1]) {
            if (x.dirs.includes(d)) continue;
            const r0 = d ? r - i : r, c0 = d ? c : c - i;
            const n = fits(w.g, r0, c0, d);
            if (n > 0) opts.push({ r0, c0, d, n });
          }
        }
      }
      if (!opts.length) continue;
      const top = Math.max(...opts.map(o => o.n));
      const o = pick(opts.filter(x => x.n === top));
      put(w, o.r0, o.c0, o.d); crosses += o.n;
    }
    const score = placed.length * 10 + crosses;
    if (!best || score > best.score) best = { score, placed: placed.map(p => ({ ...p })), bounds: { ...bounds } };
    if (placed.length >= 7 && crosses >= 7) break;
  }
  const { placed, bounds } = best;
  placed.forEach(p => { p.r -= bounds.r0; p.c -= bounds.c0; });
  const H = bounds.r1 - bounds.r0 + 1, W = bounds.c1 - bounds.c0 + 1;
  const sol = {};
  placed.forEach(p => { for (let i = 0; i < p.g.length; i++) sol[(p.r + (p.d ? i : 0)) + ',' + (p.c + (p.d ? 0 : i))] = p.g[i]; });
  const starts = [...new Set(placed.map(p => p.r + ',' + p.c))].sort((a, b) => { const [ar, ac] = a.split(',').map(Number), [br, bc] = b.split(',').map(Number); return ar - br || ac - bc; });
  placed.forEach(p => { p.num = starts.indexOf(p.r + ',' + p.c) + 1; });
  placed.sort((a, b) => a.d - b.d || a.num - b.num);
  return { kind: 'cruci', H, W, sol, words: placed, fill: {}, cur: 0, pos: 0, checked: false, solved: false, gaveUp: false };
}
const cruciCells = w => Array.from({ length: w.g.length }, (_, i) => (w.r + (w.d ? i : 0)) + ',' + (w.c + (w.d ? 0 : i)));
function cruciHtml(st) {
  const w = st.words[st.cur], curCells = cruciCells(w), active = curCells[st.pos];
  const nums = {};
  st.words.forEach(x => { nums[x.r + ',' + x.c] = x.num; });
  let grid = '';
  for (let r = 0; r < st.H; r++) for (let c = 0; c < st.W; c++) {
    const k = r + ',' + c;
    if (!st.sol[k]) { grid += '<span class="cw-x" aria-hidden="true"></span>'; continue; }
    const v = st.fill[k] || '', wrong = st.checked && v && v !== st.sol[k];
    grid += `<button type="button" class="cw-c${curCells.includes(k) ? ' on' : ''}${k === active ? ' act' : ''}${wrong ? ' bad' : ''}${st.solved ? ' ok' : ''}" data-gk="cw" data-k="${k}" aria-label="Casilla ${nums[k] ? nums[k] + ', ' : ''}${v || 'vacía'}">${nums[k] ? `<i>${nums[k]}</i>` : ''}${esc(v)}</button>`;
  }
  const clue = x => `${x.num} ${x.d ? '↓' : '→'} ${esc(x.clue)} (${x.g.length})`;
  const list = d => st.words.map((x, i) => x.d === d ? `<li><button type="button" class="cw-clue${i === st.cur ? ' on' : ''}${cruciCells(x).every(k => st.fill[k] === st.sol[k]) ? ' done' : ''}" data-gk="cwclue" data-i="${i}">${clue(x)}</button></li>` : '').join('');
  const kb = st.solved ? '' : `<div class="gm-kb" aria-label="Teclado">${(S.lang === 'pt' || S.lang === 'en' ? ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] : ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN']).map((row, i) => `<div>${[...row].map(ch => `<button type="button" data-gk="key" data-key="${ch}">${ch}</button>`).join('')}${i === 2 ? '<button type="button" class="wide" data-gk="key" data-key="⌫" aria-label="Borrar">⌫</button>' : ''}</div>`).join('')}</div>`;
  return `<div class="cw-grid" style="--w:${st.W}">${grid}</div>
    <div class="cw-foot"><p class="cw-bar">${st.solved ? (st.gaveUp ? 'Solución del crucigrama.' : '¡Crucigrama completo!') : clue(w)}</p>${kb}</div>
    ${st.solved ? '' : `<div class="gm-row"><button type="button" class="btn-ghost" data-gk="cwcheck">${bt('check')}</button><button type="button" class="btn-link" data-gk="cwgive">Ver la solución</button></div>`}
    <div class="cw-lists"><div><p class="kicker">Horizontales</p><ol>${list(0)}</ol></div><div><p class="kicker">Verticales</p><ol>${list(1)}</ol></div></div>`;
}
function cruciAct(st, b) {
  const gk = b.dataset.gk;
  if (gk === 'cwclue') { st.cur = +b.dataset.i; st.pos = 0; return true; }
  if (gk === 'cw') {
    const k = b.dataset.k;
    const hits = st.words.map((w, i) => [i, cruciCells(w).indexOf(k)]).filter(x => x[1] >= 0);
    const same = hits.find(x => x[0] === st.cur);
    const nx = same && cruciCells(st.words[st.cur])[st.pos] === k && hits.length > 1 ? hits.find(x => x[0] !== st.cur) : same || hits[0];
    st.cur = nx[0]; st.pos = nx[1];
    return true;
  }
  if (gk === 'key') {
    const cs = cruciCells(st.words[st.cur]);
    st.checked = false;
    if (b.dataset.key === '⌫') {
      if (!st.fill[cs[st.pos]] && st.pos > 0) st.pos--;
      delete st.fill[cs[st.pos]];
    } else {
      st.fill[cs[st.pos]] = b.dataset.key;
      /* Se escribe la palabra entera de corrido: el cursor avanza casilla a casilla, también sobre los cruces */
      if (st.pos < cs.length - 1) st.pos++;
      else {
        const next = st.words.findIndex((w, i) => i !== st.cur && cruciCells(w).some(k2 => !st.fill[k2]));
        if (next >= 0) { st.cur = next; st.pos = 0; }
      }
    }
    if (Object.keys(st.sol).every(k2 => st.fill[k2] === st.sol[k2])) st.solved = true;
    return true;
  }
  if (gk === 'cwcheck') { st.checked = true; return true; }
  if (gk === 'cwgive') { st.fill = { ...st.sol }; st.solved = true; st.gaveUp = true; return true; }
  return false;
}

/* ---------- Parejas ---------- */
function parejasInit(pairs, lang) {
  const seen = new Set();
  const uniq = shuffle([...pairs]).filter(p => { const k = fold(p.b), k2 = fold(p.a); if (seen.has(k) || seen.has(k2)) return false; seen.add(k); seen.add(k2); return true; });
  const set = uniq.slice(0, 6);
  const cards = shuffle(set.flatMap((p, i) => [{ pair: i, text: p.a, lang: p.aLang || lang }, { pair: i, text: p.b, lang: 'es' }]));
  return { kind: 'parejas', cards, open: [], got: [], moves: 0, lock: false };
}
function parejasHtml(st) {
  const done = st.got.length === st.cards.length / 2;
  return `<p class="sub gm-help">${done ? `Completado en ${st.moves} intentos.` : `Intentos: ${st.moves}`}</p>
    <div class="mem-grid">${st.cards.map((c, i) => {
      const up = st.open.includes(i) || st.got.includes(c.pair);
      return `<button type="button" class="mem${up ? ' up' : ''}${st.got.includes(c.pair) ? ' got' : ''}" data-gk="card" data-i="${i}" ${up ? '' : 'aria-label="Carta boca abajo"'}>${up ? `<span ${c.lang === 'ar' ? 'lang="ar" dir="rtl" class="ar"' : c.lang === 'fr' || c.lang === 'en' ? `lang="${c.lang}"` : 'lang="es"'}>${esc(c.text)}</span>` : '<span aria-hidden="true">✦</span>'}</button>`;
    }).join('')}</div>`;
}
function parejasAct(st, b) {
  if (b.dataset.gk !== 'card' || st.lock) return false;
  const i = +b.dataset.i, c = st.cards[i];
  if (st.got.includes(c.pair) || st.open.includes(i)) return false;
  st.open.push(i);
  if (st.open.length === 2) {
    st.moves++;
    const [a, z] = st.open.map(j => st.cards[j]);
    if (a.pair === z.pair) { st.got.push(a.pair); st.open = []; }
    else { st.lock = true; setTimeout(() => { st.open = []; st.lock = false; st._rr && st._rr(); }, 950); }
  }
  return true;
}
const parejasDone = st => st.got.length === st.cards.length / 2;

/* ---------- Palabra oculta (francés: cinco letras; árabe: tres o cuatro letras sin vocales) ---------- */
function ocultaEval(guess, target) {
  const n = target.length, g = [...guess], t = [...target], res = Array(n).fill('no'), left = {};
  for (let i = 0; i < n; i++) { if (g[i] === t[i]) res[i] = 'si'; else left[t[i]] = (left[t[i]] || 0) + 1; }
  for (let i = 0; i < n; i++) if (res[i] !== 'si' && left[g[i]]) { res[i] = 'casi'; left[g[i]]--; }
  return res;
}
function dayKey() { return dayStr(new Date()); }
/* Clave de la palabra del día: el francés conserva la de siempre */
const ocultaKey = (lang, level) => lang !== 'fr' ? `${dayKey()}-${lang}-${level}` : `${dayKey()}-${level}`;
const ocultaList = (lang, level) => { const w = (GM.data[lang] || {}).wordle || {}; return w[level] || w[lang === 'ar' ? 'A2' : 'A1'] || w.A1; };
function ocultaInit(list, level, daily, lang = 'fr') {
  let i = rint(list.length);
  if (daily) { const k = dayKey(); let h = 0; for (const ch of k + level) h = (h * 31 + ch.charCodeAt(0)) >>> 0; i = h % list.length; }
  const it = list[i], target = it[0], gloss = it[it.length - 1];
  const st = { kind: 'oculta', lang, target, gloss, voc: it.length > 2 ? it[1] : null, rom: it.length > 2 ? it[2] : null, rows: [], cur: '', done: false, won: false, daily, level, msg: '' };
  if (daily) { const s = gmLoad().oculta || {}; const prev = s[ocultaKey(lang, level)]; if (prev && prev.target === target) Object.assign(st, { rows: prev.rows, done: prev.done, won: prev.won, _restored: prev.done }); }
  return st;
}
const AR_KB = ['ضصثقفغعهخحج', 'شسيبلاتنمكط', 'ذظزوةرد'];
function ocultaHtml(st) {
  const keyState = {}, rank = { no: 1, casi: 2, si: 3 };
  st.rows.forEach(g => ocultaEval(g, st.target).forEach((r, i) => { const k = g[i]; if (!keyState[k] || rank[r] > rank[keyState[k]]) keyState[k] = r; }));
  const rows = [];
  const ar = st.lang === 'ar', n = st.target.length;
  for (let r = 0; r < 6; r++) {
    const g = st.rows[r], ev = g ? ocultaEval(g, st.target) : null, typing = !g && r === st.rows.length && !st.done;
    const word = [...(g || (typing ? st.cur : ''))], gl = g ? [...g] : [];
    rows.push(`<div class="wd-row" style="--n:${n}"${ar ? ' dir="rtl" lang="ar"' : ''}${ev ? ` aria-label="${esc(g)}: ${ev.map((x, i) => gl[i] + ' ' + ({ si: 'bien colocada', casi: 'está en otro sitio', no: 'no está' })[x]).join(', ')}"` : ''}>${Array.from({ length: n }, (_, i) => `<span class="wd-t${ev ? ' ' + ev[i] : word[i] ? ' typed' : ''}">${esc(word[i] || '')}</span>`).join('')}</div>`);
  }
  const layout = ar ? AR_KB : st.lang === 'pt' || st.lang === 'en' ? ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] : ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
  const kb = st.done ? '' : `<div class="gm-kb${ar ? ' ar' : ''}"${ar ? ' lang="ar"' : ''}>${layout.map((row, i) => `<div>${i === 2 ? '<button type="button" class="wide" data-gk="wkey" data-key="OK" lang="es">Enviar</button>' : ''}${[...row].map(ch => `<button type="button" class="${keyState[ch] || ''}" data-gk="wkey" data-key="${ch}">${ch}</button>`).join('')}${i === 2 ? '<button type="button" class="wide" data-gk="wkey" data-key="⌫" aria-label="Borrar">⌫</button>' : ''}</div>`).join('')}</div>`;
  const shown = ar ? `<span lang="ar" dir="rtl">${esc(st.voc || st.target)}</span> <span class="rom">(${esc(st.rom || '')})</span>` : `<span lang="${st.lang}">${esc(st.target.toLowerCase())}</span>`;
  const end = st.done ? `<div class="fb ${st.won ? 'ok' : 'ko'}" role="status"><strong>${st.won ? `¡Acertada en ${st.rows.length} ${st.rows.length === 1 ? 'intento' : 'intentos'}!` : 'Se acabaron los intentos.'}</strong>
      <div class="ans">La palabra era ${shown}${fold(st.gloss) !== fold(st.target) ? `: ${esc(st.gloss)}` : ''}.</div></div>` : '';
  const help = ar ? `Palabra de ${n === 3 ? 'tres' : 'cuatro'} letras, sin vocales, que se escribe de derecha a izquierda. ` : '';
  return `<p class="sub gm-help">${st.daily ? 'Palabra del día. ' : ''}${help}Verde: letra en su sitio. Amarillo: está, pero en otro sitio. Gris: no está.</p>
    <div class="wd-board" aria-live="polite">${rows.join('')}</div>${st.msg ? `<p class="msg">${esc(st.msg)}</p>` : ''}${end}${kb}`;
}
function ocultaAct(st, b) {
  if (b.dataset.gk !== 'wkey' || st.done) return false;
  const k = b.dataset.key;
  st.msg = '';
  const n = st.target.length, ar = st.lang === 'ar', len = [...st.cur].length;
  if (k === '⌫') st.cur = [...st.cur].slice(0, -1).join('');
  else if (k === 'OK') {
    if (len < n) { st.msg = `Faltan letras: la palabra tiene ${['', '', 'dos', 'tres', 'cuatro', 'cinco'][n]}.`; return true; }
    if (ar) {
      if (/ة./.test(st.cur)) { st.msg = 'La ة (tāʾ marbūṭa) solo puede ir al final de la palabra.'; return true; }
      if (/(.)(?:.*\1){2}/.test(st.cur)) { st.msg = 'Eso no parece una palabra árabe. Prueba con otra.'; return true; }
    } else if (!/[AEIOUY]/.test(st.cur) || !/[^AEIOUY]/.test(st.cur) || /(.)(?:.*\1){2}/.test(st.cur)) { st.msg = `Eso no parece una palabra ${{ pt: 'portuguesa', en: 'inglesa' }[st.lang] || 'francesa'}. Prueba con otra.`; return true; }
    st.rows.push(st.cur); st.cur = '';
    st.won = st.rows[st.rows.length - 1] === st.target; if (st.won) avReact('yay'); else if (st.rows.length >= (st.max || 6)) avReact('ko');
    st.done = st.won || st.rows.length >= 6;
    if (st.daily) { const s = gmLoad(); s.oculta = s.oculta || {}; s.oculta[ocultaKey(st.lang, st.level)] = { target: st.target, rows: st.rows, done: st.done, won: st.won }; gmSave(s); }
  } else if (len < n) st.cur += k;
  return true;
}

/* ---------- Contrarreloj ---------- */
const RELOJ_TENSES = { A1: ['pres'], A2: ['pres', 'pc', 'imp'], B1: ['pres', 'pc', 'imp', 'fut', 'cond'], B2: ['pres', 'pc', 'imp', 'fut', 'cond', 'subj'], C1: ['pres', 'pc', 'imp', 'fut', 'cond', 'subj'] };
/* Los fallos del contrarreloj se guardan y vuelven en las partidas siguientes hasta que los aciertas */
function relojMissKey(lang, level) { return lang + '-' + level; }
function relojQ(lang, level) {
  const store = (gmLoad().relojMiss || {})[relojMissKey(lang, level)] || [];
  if (store.length && Math.random() < 0.3) { const q = pick(store); return { ...q, options: shuffle([...q.options]), again: true }; }
  return relojQNew(lang, level);
}
function relojRemember(st, q, ok) {
  const g = gmLoad(); g.relojMiss = g.relojMiss || {};
  const k = relojMissKey(st.lang, st.level), list = (g.relojMiss[k] || []).filter(x => x.answer !== q.answer || x.prompt !== q.prompt);
  if (!ok) list.push({ prompt: q.prompt, options: q.options, answer: q.answer, lang: q.lang, show: q.show });
  g.relojMiss[k] = list.slice(-40); gmSave(g);
}
function relojQNew(lang, level) {
  if (lang === 'pt') return ptRelojQ(level);
  if (lang === 'en') return enRelojQ(level);
  if (lang === 'fr') {
    const tenses = RELOJ_TENSES[level] || ['pres'];
    for (let t = 0; t < 30; t++) {
      const tense = pick(tenses), inf = pick([...Object.keys(IRR), ...Object.keys(REG)]), subj = pick(FR_SUBJ);
      const right = formOf(inf, tense, subj).main;
      const cands = new Set();
      FR_SUBJ.forEach(s => { if (s.p !== subj.p) cands.add(formOf(inf, tense, s).main); });
      tenses.concat(['pres', 'imp', 'fut', 'cond']).forEach(x => { if (x !== tense) cands.add(formOf(inf, x, subj).main); });
      cands.delete(right);
      const others = sample([...cands].filter(Boolean), 3);
      if (others.length < 3) continue;
      const full = (subj.s === 'je' && startsVowel(right) ? 'j’' : subj.s + ' ') + right;
      return { prompt: `<span lang="fr"><b>${esc(subj.s)}</b> · ${esc(inf)}</span> · ${esc(TENSES[tense].name)}`, options: shuffle([right, ...others]), answer: right, lang: 'fr', show: `${full} (${inf}, ${TENSES[tense].name})` };
    }
  }
  if (level === 'A1') {
    for (let t = 0; t < 20; t++) {
      const ex = genArPron();
      if (ex.type !== 'choice') continue;
      return { prompt: `${esc(ex.prompt)}${ex.sentence ? ` <span lang="ar" dir="rtl" class="ar-big">${esc(ex.sentence)}</span>` : ''}`, options: shuffle([...ex.options]), answer: ex.answer, lang: hasAr(ex.answer) ? 'ar' : 'es', show: ex.explain || ex.answer };
    }
  }
  const d = GM.data.ar, v = pick(d.verbs), p = rint(8);
  const right = v.forms[p];
  const others = sample(v.forms.filter((f, i) => i !== p && f !== right), 3);
  return { prompt: `<span lang="ar" dir="rtl" class="ar-big">${esc(d.persons[p])} … (${esc(v.inf)})</span> <span class="sub">${esc(v.es)}, en pasado</span>`, options: shuffle([right, ...others]), answer: right, lang: 'ar', show: `${d.persons[p]} ${right} (${v.es})` };
}
function relojInit(lang, level) { return { kind: 'reloj', lang, level, phase: 'ready', score: 0, total: 0, misses: [], q: null, fb: null, end: 0 }; }
function relojHtml(st) {
  const best = (gmLoad().reloj || {})[st.lang + '-' + st.level] || 0;
  if (st.phase === 'ready') return `<p class="sub gm-help">${esc(relojDesc(st.lang, st.level))} Tu mejor marca: ${best}.</p><button type="button" class="btn-primary" data-gk="rgo">${bt('start')}</button>`;
  if (st.phase === 'end') return `<div class="fb ok" role="status"><strong>${st.score} ${st.score === 1 ? 'acierto' : 'aciertos'} en un minuto</strong><div class="why">${st.total} respondidas · mejor marca: ${Math.max(best, st.score)}${st.score > best ? ' (¡nueva!)' : ''}</div></div>
    ${st.misses.length ? `<p class="kicker">Para repasar</p><ul class="gm-miss">${st.misses.slice(0, 8).map(m => `<li ${hasAr(m) ? 'dir="auto"' : ''}>${esc(m)}</li>`).join('')}</ul>` : ''}
    <div class="gm-row"><button type="button" class="btn-primary" data-gk="rgo">Otra vez</button><button type="button" class="btn-ghost" data-gm-menu>${GM.direct ? 'Volver al escritorio' : 'Otros juegos'}</button></div>`;
  const q = st.q;
  return `<div class="rl-top"><span class="rl-time" id="gmTimer">${Math.max(0, Math.ceil((st.end - Date.now()) / 1000))} s</span><span class="rl-score">${st.score} ✓</span></div>
    <p class="rl-q">${q.again ? '<span class="rl-again">Repaso de un fallo</span> ' : ''}${q.prompt}</p>
    <div class="opts">${q.options.map((o, i) => {
      let cls = 'opt';
      if (st.fb) { if (o === q.answer) cls += ' right'; else if (i === st.fb.i) cls += ' wrong'; }
      return `<button type="button" class="${cls}" data-gk="ropt" data-i="${i}" ${q.lang === 'ar' ? 'lang="ar" dir="rtl"' : ['fr', 'pt', 'en'].includes(q.lang) ? `lang="${q.lang}"` : ''} ${st.fb ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('')}</div>`;
}
function relojTick(st) {
  clearInterval(st._iv);
  st._iv = setInterval(() => {
    if (!document.contains($('#gmTimer'))) { if (st.phase !== 'run' || !GM.view || GM.view.st !== st) clearInterval(st._iv); }
    const left = st.end - Date.now();
    const el = $('#gmTimer'); if (el) el.textContent = Math.max(0, Math.ceil(left / 1000)) + ' s';
    if (left <= 0) { clearInterval(st._iv); relojFinish(st); st._rr && st._rr(); }
  }, 250);
}
function relojFinish(st) {
  st.phase = 'end';
  const s = gmLoad(); s.reloj = s.reloj || {}; const k = st.lang + '-' + st.level;
  s.reloj[k] = Math.max(s.reloj[k] || 0, st.score); gmSave(s);
}
function relojAct(st, b) {
  const gk = b.dataset.gk;
  if (gk === 'rgo') { Object.assign(st, { phase: 'run', score: 0, total: 0, misses: [], fb: null, end: Date.now() + 60000, q: relojQ(st.lang, st.level), _paid: false }); relojTick(st); return true; }
  if (gk === 'ropt' && st.phase === 'run' && !st.fb) {
    const i = +b.dataset.i, ok = st.q.options[i] === st.q.answer;
    st.total++; if (ok) st.score++; else st.misses.push(st.q.show); avReact(ok ? 'ok' : 'ko');
    relojRemember(st, st.q, ok);
    st.fb = { i, ok };
    setTimeout(() => { if (st.phase !== 'run') return; st.fb = null; st.q = relojQ(st.lang, st.level); st._rr && st._rr(); }, ok ? 350 : 1100);
    return true;
  }
  return false;
}

/* ---------- Letras desordenadas (y mensaje cifrado de los casos) ---------- */
function scramble(letters) {
  if (letters.length < 2) return letters.map((ch, id) => ({ id, ch }));
  for (let t = 0; t < 20; t++) { const s = shuffle(letters.map((ch, id) => ({ id, ch }))); if (s.map(x => x.ch).join('') !== letters.join('')) return s; }
  return letters.map((ch, id) => ({ id, ch })).reverse();
}
function letrasInit(items, lang, opts = {}) {
  const list = items.filter(w => w.g && [...w.g].length >= 3 && [...w.g].length <= 11);
  const chosen = opts.all ? list : sample(list, Math.min(6, list.length));
  return { kind: 'letras', lang, items: chosen.map(w => ({ ...w, tiles: scramble([...w.g]), built: [], ok: false, shown: false })), i: 0, score: 0, bad: false, cipher: opts.cipher || null };
}
function letrasHtml(st) {
  const it = st.items[st.i], ar = st.lang === 'ar';
  if (!it) return st.cipher ? cipherText(st) : `<div class="fb ok" role="status"><strong>${st.score} de ${st.items.length} palabras sin ayuda.</strong></div>`;
  const built = it.built.map(id => it.tiles.find(x => x.id === id).ch).join('');
  const tiles = it.tiles.map(x => { const used = it.built.includes(x.id); return `<button type="button" class="tile lt${used ? ' used' : ''}" data-gk="lt" data-id="${x.id}" ${ar ? 'lang="ar"' : ''} ${used || it.ok || it.shown ? 'disabled' : ''}>${esc(x.ch)}</button>`; }).join('');
  const solved = it.ok || it.shown;
  const msg = st.cipher ? cipherText(st) : '';
  return `${msg}<p class="sub gm-help">${st.cipher ? `Palabra ${st.i + 1} de ${st.items.length}. ` : `${st.i + 1} / ${st.items.length} · `}${esc(it.clue || '')}</p>
    <div class="lt-built${st.bad ? ' shake ko' : ''}${solved ? ' ok' : ''}" ${LA(st.lang)} aria-live="polite">${solved ? esc(it.d) : built ? esc(built) : '<span class="sub">Toca las letras en orden</span>'}</div>
    ${solved ? '' : `<div class="lt-pool" dir="${ar ? 'rtl' : 'ltr'}">${tiles}</div>`}
    <div class="gm-row">${solved ? `<button type="button" class="btn-primary" data-gk="ltnext">${st.i + 1 < st.items.length ? bt('next') : st.cipher ? 'Leer el mensaje' : bt('finish')}</button>`
      : `<button type="button" class="btn-ghost" data-gk="ltclear" ${it.built.length ? '' : 'disabled'}>Borrar</button>${st.cipher ? '' : '<button type="button" class="btn-link" data-gk="ltshow">Ver la palabra</button>'}`}</div>`;
}
function letrasAct(st, b) {
  const it = st.items[st.i], gk = b.dataset.gk;
  if (!it) return false;
  st.bad = false;
  if (gk === 'lt' && !it.ok && !it.shown) {
    it.built.push(+b.dataset.id);
    if (it.built.length === it.tiles.length) {
      const w = it.built.map(id => it.tiles.find(x => x.id === id).ch).join('');
      if (w === it.g) { it.ok = true; st.score++; avReact('ok'); } else { st.bad = true; avReact('ko'); }
    }
    return true;
  }
  if (gk === 'ltclear') { it.built = []; return true; }
  if (gk === 'ltshow') { it.shown = true; return true; }
  if (gk === 'ltnext') { st.i++; return true; }
  return false;
}
const letrasDone = st => st.i >= st.items.length;
/* Mensaje cifrado: las palabras clave aparecen desordenadas hasta que las resuelves */
function cipherText(st) {
  const parts = st.cipher.text.split(/\{(\d+)\}/);
  const html = parts.map((p, i) => {
    if (i % 2 === 0) return esc(p);
    const it = st.items[+p], open = it.ok || it.shown;
    return `<mark class="ci-w${open ? ' open' : ''}">${esc(open ? it.d : it.tiles.map(x => x.ch).join(''))}</mark>`;
  }).join('');
  return `<article class="card doc ci-doc"><p class="kicker" style="margin-top:0">${esc(st.cipher.title || 'Mensaje')}</p><p class="doc-text" ${LA(st.lang)}>${html}</p></article>`;
}

/* ---------- ¿Solar o lunar? ---------- */
function solarInit(list) { return { kind: 'solar', list: sample(list, Math.min(12, list.length)), i: 0, score: 0, ans: null }; }
function solarHtml(st) {
  const w = st.list[st.i];
  if (!w) return `<div class="fb ok" role="status"><strong>${st.score} de ${st.list.length} aciertos.</strong><div class="why">Letras solares: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. Con ellas, la l del artículo no se pronuncia y la letra se duplica (shadda).</div></div>`;
  const first = arBase(w.w)[0];
  const fb = st.ans === null ? '' : `<div class="fb ${st.ans === w.solar ? 'ok' : 'ko'}" role="status"><strong>${st.ans === w.solar ? 'Exacto.' : 'No.'} ${w.solar ? 'Es solar' : 'Es lunar'}: <span lang="ar" dir="rtl" class="ar-big">${esc(w.al)}</span> (${esc(w.tr)})</strong>
      <div class="why">${w.solar ? `‹${first}› es una letra solar: la l del artículo se asimila y ‹${first}› se pronuncia doble (shadda).` : `‹${first}› es una letra lunar: la l del artículo se pronuncia.`}</div></div>
      <button type="button" class="btn-primary" data-gk="snext">${st.i + 1 < st.list.length ? bt('next') : bt('result')}</button>`;
  return `<p class="sub gm-help">${st.i + 1} / ${st.list.length} · ${esc(w.g)}</p>
    <p class="sl-word" lang="ar" dir="rtl">${esc(w.w)}</p>
    ${st.ans === null ? `<div class="gm-row sl-btns"><button type="button" class="btn-ghost" data-gk="sans" data-v="1">☀ Solar</button><button type="button" class="btn-ghost" data-gk="sans" data-v="0">☾ Lunar</button></div>` : ''}
    ${fb}${TTS ? `<button type="button" class="say-mini" data-gk="ssay" aria-label="Escuchar con artículo">${SPEAKER}</button>` : ''}`;
}
function solarAct(st, b) {
  const w = st.list[st.i], gk = b.dataset.gk;
  if (gk === 'sans' && st.ans === null) { st.ans = b.dataset.v === '1'; if (st.ans === w.solar) st.score++; avReact(st.ans === w.solar ? 'ok' : 'ko'); return true; }
  if (gk === 'snext') { st.i++; st.ans = null; return true; }
  if (gk === 'ssay') { speak(w.al, false, 'ar'); return false; }
  return false;
}
const solarDone = st => st.i >= st.list.length;

/* ---------- Despacho común ---------- */
const GM_IMPL = {
  sopa: [sopaHtml, sopaAct, sopaDone], cruci: [cruciHtml, cruciAct, st => st.solved], parejas: [parejasHtml, parejasAct, parejasDone],
  oculta: [ocultaHtml, ocultaAct, st => st.done], reloj: [relojHtml, relojAct, st => st.phase === 'end'], letras: [letrasHtml, letrasAct, letrasDone], solar: [solarHtml, solarAct, solarDone]
};
const gmHtml = st => GM_IMPL[st.kind][0](st);
const gmAct = (st, b) => GM_IMPL[st.kind][1](st, b);
const gmDone = st => GM_IMPL[st.kind][2](st);

/* ---------- Pantalla de juegos ---------- */
function openGames(src) {
  GM.direct = false; if (src === 'mine') GM.level = null;
  GM.src = src === 'mine' ? 'mine' : 'level';
  GM.from = src === 'mine' ? 'words' : 'lessons';
  gmLeave();
  setView('games');
}
function gamesLevel() { return GM.src === 'mine' ? null : GM.level || (L.index && L.course === S.lang ? currentLevel().id : null); }
/* Desde el escritorio: abre un juego de un nivel directamente; «Atrás» vuelve al escritorio */
async function openGameDirect(kind, level, back) {
  gmLeave();
  GM.src = 'level'; GM.level = level || null; GM.from = 'home'; GM.direct = true; GM.back = back || 'home';
  setView('games');
  try { await gmData(S.lang); } catch (e) { return; }
  if (S.view === 'games' && !GM.view) startGame(kind);
}
/* Salir de una partida: el contrarreloj a medias no cuenta */
function gmLeave() {
  if (GM.view && GM.view.st.kind === 'reloj') { clearInterval(GM.view.st._iv); }
  GM.view = null;
  delete document.body.dataset.gm;
}
async function showGames() {
  const box = $('#gamesBox');
  if (GM.view) { drawGame(); return; }
  delete document.body.dataset.gm;
  box.innerHTML = '<p class="msg">Cargando…</p>';
  const lang = S.lang;
  try { await gmData(lang); if (GM.src !== 'mine' && (!L.index || L.course !== lang)) await ensureLessons(null); } catch (e) { box.innerHTML = '<p class="msg">No se han podido cargar los juegos. Comprueba la conexión y vuelve a intentarlo.</p>'; return; }
  if (GM.view || GM.direct) { if (GM.view) drawGame(); return; }
  const level = gamesLevel();
  let note = '';
  if (GM.src === 'mine') {
    const mine = (await gmWords(lang, null, 'mine'))[0].words;
    const fit = mine.filter(w => w.g && [...w.g].length >= 3 && [...w.g].length <= 10).length;
    note = `<p class="sub">Con tus palabras guardadas de ${NAMES[lang].toLowerCase()}: ${mine.length} guardadas${mine.length !== fit ? `, ${fit} sirven para las letras (las expresiones de varias palabras no)` : ''}.</p>`;
    GM.mine = { all: mine.length, fit };
  }
  const ks = gamesFor(lang, level, GM.src), hasDaily = ks.includes('oculta');
  const tile = k => {
    const d = GAME_DEFS[k];
    const need = GM.src === 'mine' ? (k === 'parejas' ? GM.mine.all >= 6 : GM.mine.fit >= (k === 'sopa' ? 5 : 3)) : true;
    const best = k === 'reloj' ? (gmLoad().reloj || {})[lang + '-' + level] : null;
    const txt = k === 'reloj' ? relojDesc(lang, level).split(':')[0] + '.' : GAME_SHORT[k] || d.desc;
    const meta = !need ? `Necesitas al menos ${k === 'parejas' ? 6 : k === 'sopa' ? 5 : 3} palabras` : best ? `Mejor marca: ${best}` : GM.src !== 'mine' && GM.theme && GM.theme !== 'mix' && ['reloj', 'solar', 'unir'].includes(k) ? 'No depende del tema' : '';
    return `<li><button type="button" class="gm-tile" data-gm="${k}" ${need ? '' : 'disabled'} aria-label="${esc(d.name)}. ${esc(txt)}">${gmPict(k)}<b>${esc(d.name)}</b><small>${esc(txt)}</small>${meta ? `<em>${esc(meta)}</em>` : ''}</button></li>`;
  };
  let daily = '';
  if (hasDaily) {
    const g = (gmLoad().oculta || {})[ocultaKey(lang, level)];
    const fecha = new Date().toLocaleDateString(UL.locale, { weekday: 'long', day: 'numeric', month: 'long' });
    const st = g && g.done ? (g.won ? `Resuelta en ${g.rows.length} intentos` : 'Hoy no salió; mañana, otra') : g && g.rows.length ? `Vas por el intento ${g.rows.length + 1} de 6` : 'Seis intentos para adivinarla';
    daily = `<button type="button" class="gm-daily${g && g.done ? ' done' : ''}" data-gm="oculta">${gmPict('oculta')}<span class="gm-daily-txt"><small>${esc(fecha.charAt(0).toUpperCase() + fecha.slice(1))}</small><b>Palabra secreta</b><span>${esc(st)}</span></span><span class="gm-daily-go" aria-hidden="true">${g && g.done ? (g.won ? '✓' : '·') : 'Jugar'}</span></button>`;
  }
  const list = ks.filter(k => k !== 'oculta').map(tile).join('');
  const levels = L.index && L.course === lang ? L.index.levels : [];
  const pick = `<div class="gm-src" role="tablist" aria-label="Qué palabras usar">
      ${levels.map(l => `<button type="button" role="tab" class="tense" aria-selected="${GM.src !== 'mine' && l.id === level}" aria-pressed="${GM.src !== 'mine' && l.id === level}" data-gm-level="${esc(l.id)}">${esc(l.id)}</button>`).join('')}
      <span class="gm-src-sep" aria-hidden="true"></span><button type="button" role="tab" class="tense" aria-pressed="${GM.src === 'mine'}" aria-selected="${GM.src === 'mine'}" data-gm-level="mine">Guardadas</button></div>`;
  let themeRow = '', quick = '';
  if (GM.src !== 'mine') {
    const tl = await gmThemeList(lang, level);
    const all = [...tl.level, ...tl.basic];
    if (!all.some(t => t.id === GM.theme)) GM.theme = 'mix';
    const chip = t => `<button type="button" class="tense" data-gm-theme="${t.id}" aria-pressed="${GM.theme === t.id}">${esc(t.name)}</button>`;
    themeRow = `<p class="gm-lab">Tema</p><div class="gm-src gm-themes" role="group" aria-label="Tema de vocabulario">${chip({ id: 'mix', name: 'Al azar' })}${tl.level.map(chip).join('')}${tl.basic.length ? '<span class="gm-src-sep" aria-hidden="true"></span>' + tl.basic.map(chip).join('') : ''}</div>`;
    const qt = (PRACTICE_TOPICS[lang] || []).filter(t => GM_QUICK.includes(t.id));
    if (qt.length) quick = `<p class="gm-lab gm-lab-q">Ejercicios rápidos</p><div class="gm-quick">${qt.map(t => `<button type="button" class="gm-q" data-gm-quick="${t.id}"><b ${LA(lang)}>${esc(topicName(t, lang))}</b><small>${esc(lang === 'ar' && pref('trad') ? t.name : t.desc.split(' / ')[0])}</small></button>`).join('')}</div>`;
  }
  box.innerHTML = `${escHead('marche', ui().study.games, 'Vocabulario')}${pick}${note}${themeRow}${daily}<ul class="gm-grid">${list}</ul>${quick}`;
}
/* ---------- Temas de vocabulario: los del nivel y los básicos (de basicos.js) ---------- */
/* Nombres de los temas básicos en francés, como los de los niveles */
const GM_BX_FR = { familia: 'La famille', casa: 'La maison', comida: 'La nourriture', ropa: 'Les vêtements', cuerpo: 'Le corps', colores: 'Les couleurs', dias: 'Les jours et les mois', tiempo: 'La météo', saludos: 'Les salutations', preguntas: 'Les questions' };
const GM_BX_PT = { familia: 'A família', casa: 'A casa', comida: 'A comida', ropa: 'A roupa', cuerpo: 'O corpo', colores: 'As cores', dias: 'Os dias e os meses', tiempo: 'O tempo', saludos: 'Os cumprimentos', preguntas: 'As perguntas' };
const GM_BX_EN = { familia: 'The family', casa: 'The house', comida: 'Food', ropa: 'Clothes', cuerpo: 'The body', colores: 'Colours', dias: 'Days and months', tiempo: 'The weather', saludos: 'Greetings', preguntas: 'Questions' };
/* Los temas básicos de la práctica se llaman igual que los de los juegos: en el idioma que se estudia */
if (typeof TOPIC_NAMES !== 'undefined') for (const [l, m] of [['fr', GM_BX_FR], ['pt', GM_BX_PT], ['en', GM_BX_EN]])
  for (const [k, n] of Object.entries(m)) TOPIC_NAMES[l]['b-' + ({ familia: 'fam', colores: 'col', saludos: 'sal', preguntas: 'preg' }[k] || k)] = n;
const GM_BX = [['familia', 'Familia'], ['casa', 'La casa'], ['comida', 'Comida'], ['ropa', 'Ropa'], ['cuerpo', 'El cuerpo'], ['colores', 'Colores'], ['dias', 'Días y meses'], ['tiempo', 'El tiempo'], ['saludos', 'Saludos'], ['preguntas', 'Preguntas']];
const GM_QUICK = ['b-num', 'b-time', 'b-ord', 'b-prep', 'b-prof', 'b-pais'];
function gmBasicThemes(lang) {
  const src = typeof BX_FR !== 'undefined' ? (lang === 'ar' ? BX_AR : lang === 'pt' ? BX_PT : lang === 'en' ? BX_EN : BX_FR) : null;
  if (!src) return [];
  return GM_BX.filter(([k]) => src[k]).map(([k, name]) => {
    const items = [...(src[k].base || []), ...(src[k].mas || [])];
    const words = items.map(x => lang === 'ar' ? { d: x[0], clue: x[2], g: gridWord(x[0], lang) } : { d: x[0], clue: x[1], g: gridWord(x[0], lang) })
      .filter(w => w.clue).map(w => (w.g && ([...w.g].length < 3 || [...w.g].length > 10) ? { ...w, g: null } : w));
    return { id: 'bx:' + k, name: ({ fr: GM_BX_FR, pt: GM_BX_PT, en: GM_BX_EN }[lang] || {})[k] || name, words };
  });
}
async function gmThemeList(lang, level) {
  const lv = (await gmWords(lang, level, 'level')).map((t, i) => ({ id: 'lv:' + i, name: t.name.replace(' + tus palabras', ''), words: t.words }));
  /* Sin duplicados: si un tema básico ya está entre los del nivel (La famille, Les couleurs…), se queda solo el del nivel */
  const norm = n => n.toLowerCase().replace(/^(les|le|la|l'|l’|el|los|las|os|as|the|o(?= )|a(?= ))\s*/, '').trim();
  const have = new Set(lv.map(t => norm(t.name)));
  /* Temas que cubren lo mismo con otro nombre (en A1, «Au marché» ya es la comida) */
  const SAME = { 'au marché': 'bx:comida', 'no mercado': 'bx:comida', 'at the market': 'bx:comida' }, hide = new Set(lv.map(t => SAME[t.name.toLowerCase()]).filter(Boolean));
  return { level: lv, basic: gmBasicThemes(lang).filter(t => !have.has(norm(t.name)) && !hide.has(t.id)) };
}
async function startQuick(id) {
  try { if (!L.index || L.course !== S.lang) await ensureLessons(null); } catch (e) { return; }
  const lv = gamesLevel();
  L.vocabBack = true; L.phase = 'list';
  setView('lessons');
  startPractice({ topic: id, n: 10, tier: ['Alif', 'A1', 'A2'].includes(lv) || !lv ? 'base' : 'mas' });
}
async function startGame(kind) {
  const lang = S.lang, level = gamesLevel(), src = GM.src;
  let themes = await gmWords(lang, level, src), chosen = null;
  if (src !== 'mine' && GM.theme && GM.theme !== 'mix') {
    const tl = await gmThemeList(lang, level);
    chosen = [...tl.level, ...tl.basic].find(t => t.id === GM.theme) || null;
    if (chosen) themes = [chosen];
  }
  const theme = src === 'mine' ? themes[0] : chosen || pick(themes);
  const words = theme.words;
  let st;
  if (kind === 'sopa') {
    const big = lang !== 'ar' && ['B1', 'B2', 'C1'].includes(level);
    st = sopaInit(words, { lang, size: lang === 'ar' ? 8 : 10, count: lang === 'ar' ? 6 : 7, diag: big });
  } else if (kind === 'cruci') {
    const all = src === 'mine' ? words : themes.flatMap(t => t.words);
    st = cruciInit(shuffle(all));
  } else if (kind === 'parejas') {
    const d = GM.data[lang];
    const pairs = lang === 'ar' && level === 'Alif' && Math.random() < 0.5
      ? d.letters.map(([l, n]) => ({ a: l, b: n, aLang: 'ar' }))
      : words.map(w => ({ a: w.d, b: w.clue }));
    st = parejasInit(pairs, lang);
  } else if (kind === 'oculta') st = ocultaInit(ocultaList(lang, level), level, true, lang);
  else if (kind === 'reloj') st = relojInit(lang, level);
  else if (kind === 'letras') st = letrasInit(words, lang);
  else if (kind === 'solar') st = solarInit(GM.data.ar.solar);
  else if (kind === 'unir') st = unirInit();
  st.theme = kind === 'solar' || kind === 'unir' || kind === 'reloj' || kind === 'oculta' || (kind === 'parejas' && st.cards[0] && lang === 'ar' && arBase(st.cards.find(c => c.lang === 'ar').text).length === 1) ? '' : kind === 'cruci' && src !== 'mine' && !chosen ? 'Vocabulario del nivel' : theme.name;
  GM.view = { kind, st };
  st._rr = () => { if (S.view === 'games' && GM.view && GM.view.st === st) drawGame(); };
  drawGame();
  window.scrollTo(0, 0);
}
function gmFocusKey(el) {
  if (!el || !el.dataset) return null;
  const d = el.dataset;
  for (const k of ['r', 'k', 'i', 'id', 'key', 'gm']) if (d[k] !== undefined) return `[data-${k === 'gm' ? 'gm' : k}="${CSS.escape(d[k])}"]${d.r !== undefined && k === 'r' ? `[data-c="${d.c}"]` : ''}${d.gk ? `[data-gk="${d.gk}"]` : ''}`;
  return d.gk ? `[data-gk="${d.gk}"]` : null;
}
function gmRefocus(box, sel) {
  const el = sel && box.querySelector(sel);
  if (el && !el.disabled) el.focus({ preventScroll: true });
  const act = box.querySelector('.cw-c.act');
  if (act) { const r = act.getBoundingClientRect(), foot = box.querySelector('.cw-foot'); const lim = foot ? foot.getBoundingClientRect().top : innerHeight; if (r.top < 60 || r.bottom > lim - 8) act.scrollIntoView({ block: 'center' }); }
}
function gameXp(st) {
  switch (st.kind) {
    case 'sopa': return 2 * st.words.length;
    case 'cruci': return st.gaveUp ? 0 : 20;
    case 'parejas': return 10;
    case 'oculta': return st.won ? (st.daily ? 15 : 5) : 0;
    case 'reloj': return Math.min(30, st.score);
    case 'letras': return 3 * st.score;
    case 'solar': return st.score;
    case 'unir': return st.score;
  }
  return 0;
}
function drawGame() {
  const { kind, st } = GM.view, d = GAME_DEFS[kind];
  const done = gmDone(st);
  if (done && !st._paid && !(kind === 'oculta' && st.daily && st._restored)) {
    st._paid = true;
    if (typeof anGame === 'function') anGame(st);
    if (kind === 'cruci' && !st.gaveUp) achFlag('cruci');
    if (kind === 'oculta' && st.daily && st.won) achFlag('oculta');
    if (kind === 'reloj' && st.score >= 20) achFlag('reloj');
    const n = gameXp(st); if (n) xpToast(awardXp(n, 'game'), d.name.toLowerCase()); if (!st.gaveUp && kind !== 'oculta') avReact('yay');
    setTimeout(checkAch, 2800);
  }
  const fk = gmFocusKey(document.activeElement);
  document.body.dataset.gm = kind;
  $('#gamesBox').innerHTML = `<div class="gm-head"><h3 class="u-title">${esc(d.name)}</h3>${st.theme ? `<span class="sub">${esc(st.theme)}</span>` : ''}</div>
    <div class="gm-body gm-${kind}">${gmHtml(st)}</div>
    ${done || kind === 'reloj' ? '' : ''}${done && kind !== 'reloj' ? `<div class="gm-row gm-end">${kind === 'oculta' ? '<button type="button" class="btn-primary" data-gm-again="random">Otra palabra</button>' : '<button type="button" class="btn-primary" data-gm-again="1">Jugar otra vez</button>'}<button type="button" class="btn-ghost" data-gm-menu>${GM.direct ? 'Volver al escritorio' : 'Otros juegos'}</button></div>` : ''}`;
  gmRefocus($('#gamesBox'), fk);
}
$('#gamesBox').addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.gm) { try { await startGame(b.dataset.gm); } catch (err) { showToast('No se ha podido abrir el juego.', null, null, 2500); } return; }
  if (b.dataset.gmLevel) { const v = b.dataset.gmLevel; if (v === 'mine') { GM.src = 'mine'; GM.level = null; } else { GM.src = 'level'; GM.level = v; } if ((GM.theme || '').startsWith('lv:')) GM.theme = 'mix'; showGames(); return; }
  if (b.dataset.gmTheme) {
    GM.theme = b.dataset.gmTheme;
    const row = $('#gamesBox .gm-themes'), x = row ? row.scrollLeft : 0;
    await showGames();
    const r2 = $('#gamesBox .gm-themes'); if (r2) r2.scrollLeft = x;
    return;
  }
  if (b.dataset.gmQuick) { startQuick(b.dataset.gmQuick); return; }
  if (b.dataset.gmMenu !== undefined) { const dir = GM.direct; gmLeave(); GM.direct = false; if (dir) { setView(GM.back || 'home'); return; } showGames(); window.scrollTo(0, 0); return; }
  if (b.dataset.gmAgain) {
    if (b.dataset.gmAgain === 'random' && GM.view.kind === 'oculta') {
      const st = ocultaInit(ocultaList(GM.view.st.lang || 'fr', GM.view.st.level), GM.view.st.level, false, GM.view.st.lang || 'fr');
      st.theme = ''; st._rr = () => { if (S.view === 'games' && GM.view && GM.view.st === st) drawGame(); };
      GM.view = { kind: 'oculta', st }; drawGame(); return;
    }
    await startGame(GM.view.kind); return;
  }
  if (GM.view && b.dataset.gk && gmAct(GM.view.st, b)) drawGame();
});

/* ---------- Juegos dentro de los casos ---------- */
function caseGameInit(g) {
  const lang = cl(), gm = g.game;
  const words = (gm.words || []).map(([d, clue]) => ({ d, clue, g: gridWord(d, lang) }));
  if (gm.kind === 'sopa') return sopaInit(words, { lang, size: gm.size || 8, all: true, show: !!gm.show });
  if (gm.kind === 'cifra') return letrasInit(words, lang, { all: true, cipher: { text: gm.text, title: gm.title } });
  return null;
}
function caseGameHtml(g, st) {
  if (!st.game) { st.game = caseGameInit(g); st.game._rr = () => renderCases(); }
  const gs = st.game, done = gmDone(gs), checked = st.result !== null;
  let html = `<div class="gm-body gm-${gs.kind} in-case">${gmHtml(gs)}</div>`;
  if (gs.kind === 'cifra' || gs.kind === 'letras') html = `<div class="gm-body gm-letras in-case">${gmHtml(gs)}</div>`;
  if (done && g.game.reveal) html += `<article class="card doc ci-doc"><p class="kicker" style="margin-top:0">${esc(g.game.revealTitle || 'Mensaje')}</p><p class="doc-text" ${LA(cl())}>${esc(g.game.reveal)}</p></article>`;
  if (!checked && !done) html += '<button type="button" class="override" data-cact="giveup">Rendirse y ver la solución</button>';
  return html;
}
/* Resuelto el juego, la prueba se da por superada; si te rindes, cuenta como fallo */
function caseGameFinish(ok) {
  const sc = curScene(), g = sc.gate, st = C.gate;
  if (!st || st.result !== null) return;
  st.result = ok ? 'ok' : 'ko';
  if (!ok) {
    const gs = st.game;
    if (gs.kind === 'sopa') gs.words.forEach(w => { w.found = true; });
    if (gs.kind === 'letras') { gs.items.forEach(it => { if (!it.ok) it.shown = true; }); gs.i = gs.items.length; }
    setCaseProg(C.cur, p => { p.fails++; return p; });
  }
  if (g.clue && ok) addClue(g.clue);
}

/* Teclado físico en el crucigrama y la palabra oculta */
document.addEventListener('keydown', e => {
  if (S.view !== 'games' || !GM.view || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!['cruci', 'oculta'].includes(GM.view.kind) || e.target.closest('input,textarea')) return;
  let key = null;
  if (/^[a-zA-Z]$/.test(e.key) && !(GM.view.st.lang === 'ar')) key = e.key.toUpperCase();
  else if (GM.view.kind === 'oculta' && GM.view.st.lang === 'ar' && AR_KB.join('').includes(e.key) && e.key.length === 1) key = e.key;
  else if (e.key === 'Backspace') key = '⌫';
  else if (e.key === 'Enter' && GM.view.kind === 'oculta') key = 'OK';
  if (!key) return;
  e.preventDefault();
  const fake = { dataset: { gk: GM.view.kind === 'cruci' ? 'key' : 'wkey', key } };
  if (gmAct(GM.view.st, fake)) drawGame();
});
/* Sopa de letras: también se puede arrastrar el dedo de la primera a la última letra */
const WSD = { start: null, moved: false };
document.addEventListener('pointerdown', e => {
  const c = e.target.closest('.ws-c');
  WSD.start = c ? { r: +c.dataset.r, c: +c.dataset.c, box: c.closest('#gamesBox') ? 'games' : c.closest('#caseBox') ? 'case' : null } : null;
  WSD.moved = false;
});
document.addEventListener('pointerup', e => {
  const s0 = WSD.start; WSD.start = null;
  if (!s0 || !s0.box) return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const c = el && el.closest('.ws-c');
  if (!c || (+c.dataset.r === s0.r && +c.dataset.c === s0.c)) return;
  const st = s0.box === 'games' ? GM.view && GM.view.st : C.gate && C.gate.game;
  if (!st || st.kind !== 'sopa') return;
  WSD.moved = true;
  st.sel = [s0.r, s0.c];
  sopaAct(st, { dataset: { gk: 'cell', r: c.dataset.r, c: c.dataset.c } });
  if (s0.box === 'games') drawGame();
  else { if (gmDone(st) && C.gate.result === null) caseGameFinish(true); renderCases(); }
});
/* El clic que sigue a un arrastre no debe contar como toque */
document.addEventListener('click', e => { if (WSD.moved && e.target.closest('.ws-c')) { WSD.moved = false; e.stopPropagation(); e.preventDefault(); } }, true);

/* ---------- Logros ----------
   Se calculan a partir del progreso guardado; una vez conseguidos, quedan anotados con su fecha. */
const ACH_KEY = 'mots.logros';
function achLoad() { try { return JSON.parse(localStorage.getItem(ACH_KEY)) || {}; } catch (e) { return {}; } }
function achSave(o) { try { localStorage.setItem(ACH_KEY, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ } }
function achFlag(id) { const g = gmLoad(); g.ach = g.ach || {}; if (!g.ach[id]) { g.ach[id] = 1; gmSave(g); } }
function achList() {
  const P = loadProgress(), cs = loadCases(), g = (gmLoad().ach) || {};
  const done = Object.values(cs.progress).filter(p => p.done);
  const words = Object.values(S.saved || {}).reduce((a, x) => a + (x ? x.size : 0), 0);
  const bestStreak = Math.max(P.bestStreak || 0, P.streak.count || 0);
  const goalDays = Object.values(P.days).filter(v => v >= goalOf(P)).length;
  const L1 = [
    { id: 'parada', name: 'Primera parada', desc: 'Supera tu primera lección.', ok: Object.values(P.lessons).some(x => x && x.stars) },
    { id: 'meta', name: 'Meta cumplida', desc: 'Llega a tu meta diaria de XP.', ok: goalDays >= 1 },
    { id: 'meta7', name: 'Semana redonda', desc: 'Cumple la meta diaria siete días.', ok: goalDays >= 7 },
    { id: 'racha3', name: 'Tres días seguidos', desc: 'Una racha de 3 días.', ok: bestStreak >= 3 },
    { id: 'racha7', name: 'Una semana', desc: 'Una racha de 7 días.', ok: bestStreak >= 7 },
    { id: 'racha30', name: 'Un mes', desc: 'Una racha de 30 días.', ok: bestStreak >= 30 },
    { id: 'xp500', name: '500 XP', desc: 'Suma 500 XP entre lecciones, casos y juegos.', ok: P.xp >= 500 },
    { id: 'xp2000', name: '2.000 XP', desc: 'Suma 2.000 XP.', ok: P.xp >= 2000 },
    { id: 'caso1', name: 'Primer caso', desc: 'Resuelve tu primer caso.', ok: done.length >= 1, big: true },
    { id: 'caso5', name: 'Cinco casos', desc: 'Resuelve cinco casos.', ok: done.length >= 5 },
    { id: 'estrellas', name: 'Sin un fallo', desc: 'Resuelve un caso con tres estrellas.', ok: done.some(p => (p.best || p.stars) >= 3) },
    { id: 'libreta10', name: 'Vocabulario en marcha', desc: 'Guarda 10 palabras.', ok: words >= 10 },
    { id: 'libreta50', name: 'Coleccionista', desc: 'Guarda 50 palabras.', ok: words >= 50 },
    { id: 'cruci', name: 'Crucigramista', desc: 'Termina un crucigrama sin ver la solución.', ok: !!g.cruci },
    { id: 'oculta', name: 'Palabra secreta', desc: 'Acierta la palabra secreta del día.', ok: !!g.oculta },
    { id: 'reloj', name: 'Contra el reloj', desc: '20 aciertos en un contrarreloj.', ok: !!g.reloj }
  ];
  /* Un logro por nivel de cada idioma */
  for (const c of (L.catalog ? L.catalog.courses : []).filter(c => UL.offers(c.id))) for (const lv of c.levels) {
    if (!lv.units.every(f => L.units && L.units[f])) continue;
    L1.push({ id: 'nivel-' + c.id + '-' + lv.id, name: `${c.name} ${lv.id} completado`, desc: `Supera todas las paradas de ${lv.id} · ${lv.name}.`, ok: levelProgress(lv) >= 1, big: true });
  }
  return L1;
}
/* Comprueba si hay logros nuevos y los celebra: los grandes con una tarjeta, el resto con un aviso */
function checkAch() {
  if (typeof S === 'undefined' || !S.saved) return;
  const got = achLoad(), list = achList(), fresh = list.filter(a => a.ok && !got[a.id]);
  if (!fresh.length) return;
  const today = dayStr(new Date());
  fresh.forEach(a => { got[a.id] = today; });
  achSave(got);
  const big = fresh.find(a => a.big);
  if (big) celebrate(big.name, big.desc + (fresh.length > 1 ? ` Y ${fresh.length - 1} logro${fresh.length > 2 ? 's' : ''} más.` : ''));
  else showToast(`Logro: ${fresh[0].name}${fresh.length > 1 ? ` (+${fresh.length - 1})` : ''}`, 'Ver', () => setView('logros'), 3500);
}
function celebrate(title, text) {
  const d = $('#celebrate');
  if (!d) return;
  $('#celTitle').textContent = title; $('#celText').textContent = text;
  const ca = $('#celAv'); if (ca) ca.innerHTML = typeof avatarSvg === 'function' && avLoad() ? avatarSvg(avCur(), 'yay', 88, 'hop') : '';
  if (!d.open) d.showModal();
}
function showLogros() {
  const got = achLoad(), list = achList().sort((x, y) => (!!(got[y.id] || y.ok)) - (!!(got[x.id] || x.ok)));
  const n = list.filter(a => got[a.id] || a.ok).length;
  const P = loadProgress();
  $('#logrosBox').innerHTML = `<p class="sub" style="margin-top:0">${n} de ${list.length} conseguidos.</p>
    <p class="sub">${['fr', 'ar', 'pt', 'en'].filter(UL.offers).map((c, i) => `<span>${i ? NAMES[c].toLowerCase() : NAMES[c]}</span>, ${xpOf(P, c)} XP`).join('; ')}. <span>En total</span>, ${P.xp} XP.</p>
    <ul class="ach-list">${list.map(a => { const ok = got[a.id] || a.ok; return `<li class="ach${ok ? ' ok' : ''}"><span class="ach-ic" aria-hidden="true">${ok ? '★' : '☆'}</span><span><b>${esc(a.name)}</b><small>${esc(a.desc)}${ok && got[a.id] ? ` · ${esc(got[a.id].split('-').reverse().join('/'))}` : ''}</small></span></li>`; }).join('')}</ul>`;
}
