/* Mots · Básicos de la práctica a la carta: números, hora, fechas, colores y vocabulario de base.
   Cada tema tiene dos niveles: «Esencial» (cfg.tier = 'base') y «Ampliación» (cfg.tier = 'mas'). */
'use strict';

/* ---------- Utilidades ---------- */
const bxShuffle = a => [...a].sort(() => Math.random() - 0.5);
const bxPickN = (a, n, not = []) => bxShuffle(a.filter(x => !not.includes(x))).slice(0, n);
const bxOpts = (right, pool, n = 3) => bxShuffle([right, ...bxPickN([...new Set(pool)].filter(x => x !== right), n)]);
const bxTier = cfg => (cfg && cfg.tier === 'mas' ? 'mas' : 'base');
const bxRomOf = (list, ar) => { const it = list.find(x => x.ar === ar); return it ? it.tr : ''; };

/* ---------- Francés: números en letras ---------- */
const FR_U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const FR_T = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
/* Ortografía tradicional: guiones solo por debajo de cien y nunca junto a «et» */
function frBelow100(n) {
  if (n <= 16) return FR_U[n];
  if (n < 20) return 'dix-' + FR_U[n - 10];
  if (n < 70) { const t = Math.floor(n / 10) * 10, u = n % 10; return FR_T[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + FR_U[u]); }
  if (n < 80) { const r = n - 60; return 'soixante' + (r === 11 ? ' et onze' : '-' + frBelow100(r)); }
  if (n === 80) return 'quatre-vingts';
  return 'quatre-vingt-' + frBelow100(n - 80);
}
function frBelow1000(n) {
  if (n < 100) return frBelow100(n);
  const c = Math.floor(n / 100), r = n % 100;
  const head = c === 1 ? 'cent' : FR_U[c] + ' cent' + (r === 0 ? 's' : '');
  return head + (r ? ' ' + frBelow100(r) : '');
}
function frNum(n) {
  if (n < 1000) return frBelow1000(n);
  if (n < 1000000) {
    const k = Math.floor(n / 1000), r = n % 1000;
    let head = k === 1 ? 'mille' : frBelow1000(k).replace(/cents$/, 'cent').replace(/vingts$/, 'vingt') + ' mille';
    return head + (r ? ' ' + frBelow1000(r) : '');
  }
  const m = Math.floor(n / 1000000), r = n % 1000000;
  return (m === 1 ? 'un million' : frBelow1000(m) + ' millions') + (r ? ' ' + frNum(r) : '');
}
/* Ortografía rectificada de 1990: todo con guiones; se acepta también */
/* Ortografía de 1990: guiones entre todos los numerales, pero «million(s)» es un sustantivo y va separado */
const frNum1990 = n => frNum(n).replace(/ /g, '-').replace(/-?\b(millions?)\b-?/g, ' $1 ').trim();
function frNumEx(cfg) {
  const big = bxTier(cfg) === 'mas';
  const n = big ? pick([pick([101, 110, 180, 200, 201, 250, 300, 480, 999]), 100 + Math.floor(Math.random() * 900), 1000 + Math.floor(Math.random() * 9000), pick([1000, 2000, 1500, 1999, 2026, 10000, 21000, 80000, 100000, 1000000, 2500000])])
    : pick([Math.floor(Math.random() * 21), 21 + Math.floor(Math.random() * 49), 70 + Math.floor(Math.random() * 30), pick([21, 31, 61, 70, 71, 75, 80, 81, 90, 91, 97, 99, 100])]);
  const w = frNum(n), alt = frNum1990(n);
  const accept = alt !== w ? [alt] : [];
  const kind = pick(['toWords', 'toDigits', 'listen', 'choice', 'choice']);
  const why = n >= 70 && n < 100 ? 'En francés de Francia, 70 se dice «soixante-dix» (60 + 10), 80 «quatre-vingts» (4 × 20) y 90 «quatre-vingt-dix».'
    : n >= 200 && n % 100 === 0 && n < 1000 ? '«Cents» lleva -s cuando es múltiplo exacto: deux cents, pero deux cent un.'
    : n % 10 === 1 && n > 20 && n < 70 ? 'Con 21, 31, 41, 51 y 61 se usa «et un», sin guiones.'
    : accept.length ? `También es correcta la ortografía de 1990, toda con guiones: ${alt}.` : '';
  if (kind === 'toWords') return { type: 'gap', prompt: 'Escribe el número en letras.', sentence: `${n.toLocaleString(UL.locale)} = ___`, answer: w, accept, explain: why, _gen: 'b-num' };
  if (kind === 'toDigits') return { type: 'gap', prompt: 'Escribe la cifra.', sentence: w + ' = ___', answer: String(n), accept: [n.toLocaleString('es-ES'), n.toLocaleString('fr-FR'), n.toLocaleString(UL.locale)], explain: why, _gen: 'b-num' };
  if (kind === 'listen') return { type: 'listen', prompt: 'Escucha y escribe la cifra.', answer: String(n), accept: [n.toLocaleString('es-ES'), n.toLocaleString(UL.locale)], tr: w, speakText: w, explain: `${n} = ${w}.`, _gen: 'b-num' };
  const near = [n + 10, n - 10, n + 1, n + 20, n - 20, n + 100].filter(x => x > 0 && x !== n);
  return { type: 'choice', prompt: '¿Qué número es?', sentence: w, options: bxShuffle([String(n), ...bxPickN(near, 3).map(String)]), answer: String(n), explain: why, _gen: 'b-num' };
}

/* ---------- Árabe: números (forma de contar) ---------- */
const AR_NUM = {
  0: ['صِفْر', 'ṣifr'], 1: ['واحِد', 'wāḥid'], 2: ['اِثْنان', 'ithnān'], 3: ['ثَلاثة', 'thalātha'], 4: ['أَرْبَعة', 'arbaʿa'], 5: ['خَمْسة', 'khamsa'],
  6: ['سِتّة', 'sitta'], 7: ['سَبْعة', 'sabʿa'], 8: ['ثَمانِية', 'thamāniya'], 9: ['تِسْعة', 'tisʿa'], 10: ['عَشَرة', 'ʿashara'],
  11: ['أَحَدَ عَشَرَ', 'aḥada ʿashar'], 12: ['اِثْنا عَشَرَ', 'ithnā ʿashar'], 13: ['ثَلاثةَ عَشَرَ', 'thalāthata ʿashar'], 14: ['أَرْبَعةَ عَشَرَ', 'arbaʿata ʿashar'],
  15: ['خَمْسةَ عَشَرَ', 'khamsata ʿashar'], 16: ['سِتّةَ عَشَرَ', 'sittata ʿashar'], 17: ['سَبْعةَ عَشَرَ', 'sabʿata ʿashar'], 18: ['ثَمانِيةَ عَشَرَ', 'thamāniyata ʿashar'], 19: ['تِسْعةَ عَشَرَ', 'tisʿata ʿashar'],
  20: ['عِشْرون', 'ʿishrūn'], 30: ['ثَلاثون', 'thalāthūn'], 40: ['أَرْبَعون', 'arbaʿūn'], 50: ['خَمْسون', 'khamsūn'], 60: ['سِتّون', 'sittūn'],
  70: ['سَبْعون', 'sabʿūn'], 80: ['ثَمانون', 'thamānūn'], 90: ['تِسْعون', 'tisʿūn'], 100: ['مِئة', 'miʾa'], 200: ['مِئَتان', 'miʾatān'],
  300: ['ثَلاثُمِئة', 'thalāthumiʾa'], 400: ['أَرْبَعُمِئة', 'arbaʿumiʾa'], 500: ['خَمْسُمِئة', 'khamsumiʾa'], 600: ['سِتُّمِئة', 'sittumiʾa'],
  700: ['سَبْعُمِئة', 'sabʿumiʾa'], 800: ['ثَمانِمِئة', 'thamānimiʾa'], 900: ['تِسْعُمِئة', 'tisʿumiʾa'],
  1000: ['أَلْف', 'alf'], 2000: ['أَلْفان', 'alfān'], 3000: ['ثَلاثةُ آلاف', 'thalāthat ālāf'], 4000: ['أَرْبَعةُ آلاف', 'arbaʿat ālāf'], 5000: ['خَمْسةُ آلاف', 'khamsat ālāf'],
  6000: ['سِتّةُ آلاف', 'sittat ālāf'], 7000: ['سَبْعةُ آلاف', 'sabʿat ālāf'], 8000: ['ثَمانِيةُ آلاف', 'thamāniyat ālāf'], 9000: ['تِسْعةُ آلاف', 'tisʿat ālāf'], 10000: ['عَشَرةُ آلاف', 'ʿasharat ālāf']
};
/* De 21 a 99: unidad + «wa-» + decena (se lee al revés que en castellano) */
function arNum(n) {
  if (AR_NUM[n]) return AR_NUM[n];
  if (n > 20 && n < 100) { const u = AR_NUM[n % 10], t = AR_NUM[n - n % 10]; return [u[0] + ' وَ' + t[0], u[1] + ' wa-' + t[1]]; }
  return null;
}
const AR_DIG = '٠١٢٣٤٥٦٧٨٩';
const arDigits = n => String(n).replace(/\d/g, d => AR_DIG[d]);
function arNumEx(cfg) {
  const big = bxTier(cfg) === 'mas';
  const pool = big ? [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000]
    : [...Array(100).keys()].concat([100]);
  const n = pick(pool), [w, tr] = arNum(n);
  const others = bxPickN(pool.filter(x => Math.abs(x - n) <= (big ? 3000 : 30)), 3, [n]);
  const kind = pick(['toDigit', 'toWord', 'indic', 'match', big ? 'toDigit' : 'listen']);
  const why = n > 20 && n < 100 ? 'De 21 a 99 se dice primero la unidad y luego la decena, unidas por «wa-» (y).'
    : n >= 3000 ? 'De 3 a 10 mil se usa el plural «ālāf» (آلاف).' : n === 2000 || n === 200 ? 'El 2 de cien y de mil se forma con el dual: miʾatān, alfān.' : '';
  if (kind === 'toDigit') return { type: 'choice', prompt: '¿Qué número es?', sentence: w, rom: tr, options: bxShuffle([n, ...others].map(String)), answer: String(n), explain: [`${w} (${tr}) = ${n}.`, why].filter(Boolean).join(' '), _gen: 'b-num' };
  if (kind === 'toWord') return { type: 'choice', prompt: `¿Cómo se dice ${n} en árabe?`, options: bxShuffle([n, ...others].map(x => arNum(x)[0])), optRom: Object.fromEntries([n, ...others].map(x => arNum(x))), answer: w, explain: [`${n} = ${w} (${tr}).`, why].filter(Boolean).join(' '), _gen: 'b-num' };
  if (kind === 'indic') {
    const x = big ? n : pick([n, 10 + Math.floor(Math.random() * 90)]);
    const near = [x + 1, x - 1, Number(String(x).split('').reverse().join('')), x + 10].filter(y => y >= 0 && y !== x);
    return { type: 'choice', prompt: 'Estas son las cifras que se usan en Oriente Próximo. ¿Qué número es?', sentence: arDigits(x), options: bxShuffle([String(x), ...bxPickN([...new Set(near)], 3).map(String)]), answer: String(x), explain: `${arDigits(x)} = ${x}. Las cifras se escriben de izquierda a derecha, aunque el texto vaya al revés. ${AR_DIG.split('').map((d, i) => d + ' = ' + i).join(', ')}.`, _gen: 'b-num' };
  }
  if (kind === 'listen') return { type: 'listen', prompt: 'Escucha y elige el número.', answer: String(n), options: bxShuffle([n, ...others].map(String)), tr: `${w} (${tr})`, speakText: w, explain: `${w} (${tr}) = ${n}.`, _gen: 'b-num' };
  const set = bxPickN(pool, 5);
  return { type: 'match', pairs: set.map(x => [arNum(x)[0], String(x)]), _gen: 'b-num' };
}

/* ---------- Reloj dibujado ---------- */
function clockSvg(h, m) {
  const hd = (h % 12) * 30 + m * 0.5, md = m * 6;
  const end = (deg, len) => { const r = deg * Math.PI / 180; return `${(50 + len * Math.sin(r)).toFixed(1)} ${(50 - len * Math.cos(r)).toFixed(1)}`; };
  const ticks = [...Array(12).keys()].map(i => { const r = i * 30 * Math.PI / 180, r1 = i % 3 ? 38 : 35; return `<path d="M${(50 + r1 * Math.sin(r)).toFixed(1)} ${(50 - r1 * Math.cos(r)).toFixed(1)}L${(50 + 42 * Math.sin(r)).toFixed(1)} ${(50 - 42 * Math.cos(r)).toFixed(1)}" stroke="#1B2333" stroke-width="${i % 3 ? 1.6 : 3}" stroke-linecap="round"/>`; }).join('');
  return `<svg class="clock" viewBox="0 0 100 100" width="150" height="150" role="img" aria-label="Un reloj de agujas"><circle cx="50" cy="50" r="47" fill="#FAF6EE" stroke="#1B2333" stroke-width="3"/>${ticks}
    <path d="M50 50L${end(hd, 23)}" stroke="#1B2333" stroke-width="5" stroke-linecap="round"/><path d="M50 50L${end(md, 35)}" stroke="#2E6B4F" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#1B2333"/></svg>`;
}
const digital = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

/* Francés: hora con reloj de 12 horas (se evitan las 12 para no tener que elegir entre midi y minuit) */
function frHourWord(h) { return h === 1 ? 'une heure' : h === 21 ? 'vingt et une heures' : frNum(h) + ' heures'; }
function frTime(h, m) {
  if (m === 0) return `Il est ${frHourWord(h)}`;
  if (m === 15) return `Il est ${frHourWord(h)} et quart`;
  if (m === 30) return `Il est ${frHourWord(h)} et demie`;
  if (m === 45) return `Il est ${frHourWord(h + 1)} moins le quart`;
  if (m < 30) return `Il est ${frHourWord(h)} ${frNum(m)}`;
  return `Il est ${frHourWord(h + 1)} moins ${frNum(60 - m)}`;
}
function frTime24(h, m) { return `Il est ${frHourWord(h)}${m ? ' ' + frNum(m) : ''}`; }
function frTimeEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const mins = more ? [5, 10, 20, 25, 35, 40, 50, 55] : [0, 15, 30, 45];
  const rnd = () => { const m = pick(mins); const h = 1 + Math.floor(Math.random() * (m > 30 ? 10 : 11)); return [h, m]; };
  const [h, m] = rnd();
  if (more && Math.random() < 0.35) {
    const H = 13 + Math.floor(Math.random() * 10), M = pick([0, 5, 10, 15, 20, 30, 40, 45, 50]);
    const opts = bxShuffle([digital(H, M), digital(H - 12, M), digital(H, (M + 15) % 60), digital(H + 1 > 23 ? H - 1 : H + 1, M)]);
    return { type: 'choice', prompt: 'Horario oficial (24 horas): ¿qué hora es?', sentence: frTime24(H, M) + '.', options: [...new Set(opts)], answer: digital(H, M), explain: 'En horarios de trenes, tiendas o la radio se usan las 24 horas y los minutos tal cual: «quinze heures quarante-cinq».', _gen: 'b-time' };
  }
  const right = frTime(h, m) + '.';
  const pool = [];
  for (let k = 0; k < 12; k++) { const [a, b] = rnd(); pool.push(frTime(a, b) + '.'); }
  pool.push(frTime(h === 11 ? 10 : h + 1, m) + '.', frTime(h, m === 15 ? 45 : m === 45 ? 15 : m === 30 ? 0 : m) + '.');
  const why = m === 45 || m > 30 ? 'Pasada la media, se cuenta hacia la hora siguiente con «moins»: «quatre heures moins le quart» = las cuatro menos cuarto.'
    : m === 30 ? '«Et demie» concuerda con «heure» (femenino); solo con midi y minuit se escribe «et demi».' : m === 15 ? '«Et quart» = y cuarto.' : '';
  if (Math.random() < 0.6) return { type: 'choice', prompt: '¿Qué hora marca el reloj?', pic: clockSvg(h, m), options: bxOpts(right, pool), answer: right, explain: why, _gen: 'b-time' };
  const digs = bxShuffle([digital(h, m), digital(m > 30 ? h + 1 : h, m === 45 ? 15 : m === 15 ? 45 : (m + 30) % 60), digital(h === 11 ? 10 : h + 1, m), digital(h, (m + 5) % 60)]);
  return { type: 'choice', prompt: '¿Qué hora es?', sentence: right, options: [...new Set(digs)], answer: digital(h, m), explain: why, _gen: 'b-time' };
}

/* Árabe: «as-sāʿa» + ordinal femenino */
const AR_HOUR = [null, ['الواحِدة', 'al-wāḥida'], ['الثّانِية', 'ath-thāniya'], ['الثّالِثة', 'ath-thālitha'], ['الرّابِعة', 'ar-rābiʿa'], ['الخامِسة', 'al-khāmisa'],
  ['السّادِسة', 'as-sādisa'], ['السّابِعة', 'as-sābiʿa'], ['الثّامِنة', 'ath-thāmina'], ['التّاسِعة', 'at-tāsiʿa'], ['العاشِرة', 'al-ʿāshira'],
  ['الحادِيةَ عَشْرةَ', 'al-ḥādiya ʿashra'], ['الثّانِيةَ عَشْرةَ', 'ath-thāniya ʿashra']];
const AR_MIN = { 0: ['', ''], 15: [' وَالرُّبْع', ' wa-r-rubʿ'], 30: [' وَالنِّصْف', ' wa-n-niṣf'], 20: [' وَالثُّلْث', ' wa-th-thulth'], 40: [' إِلّا ثُلْثًا', ' illā thulthan'], 45: [' إِلّا رُبْعًا', ' illā rubʿan'] };
function arTime(h, m) {
  const hh = m > 30 ? h % 12 + 1 : h, [a, at] = AR_HOUR[hh], [b, bt] = AR_MIN[m];
  return ['السّاعة ' + a + b, 'as-sāʿa ' + at + bt];
}
function arTimeEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const mins = more ? [20, 40, 45, 15, 30] : [0, 15, 30];
  const rnd = () => [1 + Math.floor(Math.random() * 11), pick(mins)];
  const [h, m] = rnd(), [w, tr] = arTime(h, m);
  const pool = [];
  for (let k = 0; k < 12; k++) pool.push(arTime(...rnd()));
  pool.push(arTime(h % 11 + 1, m));
  const optsList = [[w, tr], ...bxPickN(pool.filter(x => x[0] !== w), 3)].filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i);
  const why = m === 45 ? '«Illā rubʿan» = menos cuarto: se nombra la hora siguiente.' : m === 40 ? '«Illā thulthan» = menos un tercio (menos veinte).'
    : m === 20 ? '«Wa-th-thulth» = y un tercio de hora (y veinte).' : 'Las horas se dicen con el ordinal femenino, porque «sāʿa» (hora) es femenino.';
  if (Math.random() < 0.6) return { type: 'choice', prompt: '¿Qué hora marca el reloj?', pic: clockSvg(h, m), options: bxShuffle(optsList.map(x => x[0])), optRom: Object.fromEntries(optsList), answer: w, explain: `${w} (${tr}). ${UL.t(why)}`, _gen: 'b-time' };
  const digs = [...new Set([digital(h, m), digital(h % 11 + 1, m), digital(h, m === 15 ? 30 : 15), digital(m > 30 ? h % 12 + 1 : h, m > 30 ? 60 - m : m + 30 > 59 ? 0 : m + 30)])];
  return { type: 'choice', prompt: '¿Qué hora es?', sentence: w, rom: tr, options: bxShuffle(digs), answer: digital(h, m), explain: why, _gen: 'b-time' };
}

/* ---------- Listas de vocabulario ---------- */
/* Francés: [palabra con artículo, castellano, nota opcional]. Árabe: [palabra vocalizada, transcripción, castellano] */
const BX_FR = {
  dias: {
    base: [['lundi', 'lunes'], ['mardi', 'martes'], ['mercredi', 'miércoles'], ['jeudi', 'jueves'], ['vendredi', 'viernes'], ['samedi', 'sábado'], ['dimanche', 'domingo'],
      ['janvier', 'enero'], ['février', 'febrero'], ['mars', 'marzo'], ['avril', 'abril'], ['mai', 'mayo'], ['juin', 'junio'], ['juillet', 'julio'], ['août', 'agosto'],
      ['septembre', 'septiembre'], ['octobre', 'octubre'], ['novembre', 'noviembre'], ['décembre', 'diciembre'],
      ['le printemps', 'la primavera'], ["l'été", 'el verano'], ["l'automne", 'el otoño'], ["l'hiver", 'el invierno']],
    mas: [['hier', 'ayer'], ["aujourd'hui", 'hoy'], ['demain', 'mañana'], ['après-demain', 'pasado mañana'], ['avant-hier', 'anteayer'], ['la semaine', 'la semana'],
      ['le mois', 'el mes'], ["l'année", 'el año'], ['le week-end', 'el fin de semana'], ['la semaine prochaine', 'la semana que viene'], ['le mois dernier', 'el mes pasado'],
      ['le matin', 'la mañana'], ["l'après-midi", 'la tarde'], ['le soir', 'la noche (al anochecer)'], ['la nuit', 'la noche'], ['un jour férié', 'un día festivo']]
  },
  colores: {
    base: [['rouge', 'rojo'], ['bleu', 'azul'], ['vert', 'verde'], ['jaune', 'amarillo'], ['noir', 'negro'], ['blanc', 'blanco'], ['gris', 'gris'], ['orange', 'naranja'],
      ['rose', 'rosa'], ['violet', 'morado'], ['marron', 'marrón'], ['beige', 'beis']],
    mas: [['bleu clair', 'azul claro'], ['vert foncé', 'verde oscuro'], ['doré', 'dorado'], ['argenté', 'plateado'], ['bordeaux', 'granate'], ['turquoise', 'turquesa'], ['châtain', 'castaño (pelo)'], ['blond', 'rubio']]
  },
  saludos: {
    base: [['bonjour', 'buenos días / hola'], ['bonsoir', 'buenas tardes / buenas noches (al llegar)'], ['salut', 'hola / adiós (entre amigos)'], ['au revoir', 'adiós'],
      ['à bientôt', 'hasta pronto'], ['à demain', 'hasta mañana'], ['bonne nuit', 'buenas noches (al acostarse)'], ['merci', 'gracias'], ['merci beaucoup', 'muchas gracias'],
      ['de rien', 'de nada'], ["s'il vous plaît", 'por favor (de usted)'], ["s'il te plaît", 'por favor (de tú)'], ['excusez-moi', 'disculpe'], ['pardon', 'perdón'],
      ['oui', 'sí'], ['non', 'no'], ['ça va ?', '¿qué tal?'], ['comment allez-vous ?', '¿cómo está usted?']],
    mas: [['enchanté', 'encantado'], ['je vous en prie', 'no hay de qué (formal)'], ['bonne journée', 'que tengas un buen día'], ['bonne soirée', 'que pases una buena tarde'],
      ['bon appétit', 'que aproveche'], ['félicitations', 'enhorabuena'], ['désolé', 'lo siento'], ['bon courage', 'ánimo'], ['à tout à l’heure', 'hasta luego (hoy mismo)'],
      ['ça marche', 'vale, de acuerdo'], ['volontiers', 'con mucho gusto'], ['bienvenue', 'bienvenido']]
  },
  preguntas: {
    base: [['qui', 'quién'], ['quoi', 'qué'], ['où', 'dónde'], ['quand', 'cuándo'], ['pourquoi', 'por qué'], ['comment', 'cómo'], ['combien', 'cuánto'], ['quel', 'cuál / qué (+ nombre)']],
    mas: [["d'où", 'de dónde'], ['depuis quand', 'desde cuándo'], ['à quelle heure', 'a qué hora'], ['combien de temps', 'cuánto tiempo'], ['lequel', 'cuál (de ellos)'], ["qu'est-ce que", 'qué (en preguntas)'], ['pour qui', 'para quién'], ['avec qui', 'con quién']]
  },
  familia: {
    base: [['le père', 'el padre'], ['la mère', 'la madre'], ['les parents', 'los padres'], ['le frère', 'el hermano'], ['la sœur', 'la hermana'], ['le fils', 'el hijo'],
      ['la fille', 'la hija'], ['le grand-père', 'el abuelo'], ['la grand-mère', 'la abuela'], ["l'oncle", 'el tío'], ['la tante', 'la tía'], ['le cousin', 'el primo'],
      ['la cousine', 'la prima'], ['le mari', 'el marido'], ['la femme', 'la mujer, la esposa'], ["l'enfant", 'el niño, el hijo']],
    mas: [['le neveu', 'el sobrino'], ['la nièce', 'la sobrina'], ['le petit-fils', 'el nieto'], ['la petite-fille', 'la nieta'], ['le beau-père', 'el suegro / el padrastro'],
      ['la belle-mère', 'la suegra / la madrastra'], ['le beau-frère', 'el cuñado'], ['la belle-sœur', 'la cuñada'], ['les jumeaux', 'los gemelos'], ['le compagnon', 'la pareja (él)'], ['les petits-enfants', 'los nietos'], ['le parrain', 'el padrino']]
  },
  cuerpo: {
    base: [['la tête', 'la cabeza'], ['les cheveux', 'el pelo'], ["l'œil", 'el ojo'], ['les yeux', 'los ojos'], ['le nez', 'la nariz'], ['la bouche', 'la boca'], ["l'oreille", 'la oreja'],
      ['la main', 'la mano'], ['le bras', 'el brazo'], ['la jambe', 'la pierna'], ['le pied', 'el pie'], ['le dos', 'la espalda'], ['le ventre', 'la tripa, el vientre'], ['le cœur', 'el corazón'],
      ['la dent', 'el diente'], ['le visage', 'la cara']],
    mas: [["l'épaule", 'el hombro'], ['le genou', 'la rodilla'], ['le cou', 'el cuello'], ['la gorge', 'la garganta'], ['le doigt', 'el dedo'], ["l'ongle", 'la uña'], ['le coude', 'el codo'],
      ['la poitrine', 'el pecho'], ['la cheville', 'el tobillo'], ['le poignet', 'la muñeca'], ['les lèvres', 'los labios'], ['le front', 'la frente'], ['la peau', 'la piel'], ["l'estomac", 'el estómago']]
  },
  comida: {
    base: [['le pain', 'el pan'], ["l'eau", 'el agua'], ['le lait', 'la leche'], ['le café', 'el café'], ['le thé', 'el té'], ['le vin', 'el vino'], ['la viande', 'la carne'],
      ['le poisson', 'el pescado'], ['le poulet', 'el pollo'], ["l'œuf", 'el huevo'], ['le fromage', 'el queso'], ['le riz', 'el arroz'], ['les pâtes', 'la pasta'],
      ['la pomme', 'la manzana'], ["l'orange", 'la naranja'], ['la banane', 'el plátano'], ['les légumes', 'la verdura'], ['la salade', 'la ensalada, la lechuga'],
      ['la soupe', 'la sopa'], ['le sucre', 'el azúcar'], ['le sel', 'la sal'], ['le beurre', 'la mantequilla']],
    mas: [['la pomme de terre', 'la patata'], ['la tomate', 'el tomate'], ["l'oignon", 'la cebolla'], ["l'ail", 'el ajo'], ['la carotte', 'la zanahoria'], ['les haricots', 'las alubias, las judías'],
      ['la fraise', 'la fresa'], ['le raisin', 'la uva'], ['la poire', 'la pera'], ['le jambon', 'el jamón'], ["l'huile", 'el aceite'], ['le poivre', 'la pimienta'], ['la farine', 'la harina'],
      ['les fruits de mer', 'el marisco'], ['les noix', 'las nueces'], ['le citron', 'el limón']]
  },
  ropa: {
    base: [['la chemise', 'la camisa'], ['le pantalon', 'el pantalón'], ['la jupe', 'la falda'], ['la robe', 'el vestido'], ['le pull', 'el jersey'], ['la veste', 'la chaqueta'],
      ['le manteau', 'el abrigo'], ['les chaussures', 'los zapatos'], ['les chaussettes', 'los calcetines'], ['le t-shirt', 'la camiseta'], ['le chapeau', 'el sombrero'], ['le jean', 'los vaqueros (pantalón)']],
    mas: [["l'écharpe", 'la bufanda'], ['les gants', 'los guantes'], ['la ceinture', 'el cinturón'], ['la cravate', 'la corbata'], ['le costume', 'el traje'], ['les bottes', 'las botas'],
      ['le maillot de bain', 'el bañador'], ['le pyjama', 'el pijama'], ['le sac', 'el bolso'], ['les lunettes', 'las gafas'], ['la casquette', 'la gorra'], ['les baskets', 'las zapatillas de deporte']]
  },
  casa: {
    base: [['la maison', 'la casa'], ["l'appartement", 'el piso'], ['la chambre', 'el dormitorio'], ['la cuisine', 'la cocina'], ['la salle de bains', 'el cuarto de baño'], ['le salon', 'el salón'],
      ['la porte', 'la puerta'], ['la fenêtre', 'la ventana'], ['la table', 'la mesa'], ['la chaise', 'la silla'], ['le lit', 'la cama'], ['le canapé', 'el sofá'], ["l'armoire", 'el armario'],
      ['les toilettes', 'el váter, el aseo'], ["l'escalier", 'la escalera']],
    mas: [['le plafond', 'el techo'], ['le mur', 'la pared'], ['le sol', 'el suelo'], ['le toit', 'el tejado'], ['le placard', 'el armario empotrado'], ['le tiroir', 'el cajón'],
      ["l'étagère", 'la estantería'], ['le four', 'el horno'], ['le frigo', 'la nevera'], ["l'évier", 'el fregadero'], ['la douche', 'la ducha'], ['la baignoire', 'la bañera'],
      ['le couloir', 'el pasillo'], ['le balcon', 'el balcón'], ['le jardin', 'el jardín']]
  },
  tiempo: {
    base: [['il fait beau', 'hace buen tiempo'], ['il fait mauvais', 'hace mal tiempo'], ['il fait chaud', 'hace calor'], ['il fait froid', 'hace frío'], ['il pleut', 'llueve'],
      ['il neige', 'nieva'], ['il y a du vent', 'hace viento'], ['il y a du soleil', 'hace sol'], ['il y a des nuages', 'hay nubes'], ['le temps', 'el tiempo (atmosférico)']],
    mas: [['il fait doux', 'hace una temperatura agradable'], ['il gèle', 'hiela'], ["l'orage", 'la tormenta'], ['la tempête', 'el temporal'], ['la pluie', 'la lluvia'], ['la neige', 'la nieve'],
      ['la grêle', 'el granizo'], ['la canicule', 'la ola de calor'], ['il y a du brouillard', 'hay niebla'], ['la météo', 'el parte meteorológico'], ['une averse', 'un chaparrón'], ['le ciel est couvert', 'el cielo está cubierto']]
  }
};
/* Profesiones y países: masculino / femenino */
const BX_FR_PROF = {
  base: [['médecin', 'médecin', 'médico'], ['infirmier', 'infirmière', 'enfermero'], ['professeur', 'professeure', 'profesor'], ['avocat', 'avocate', 'abogado'], ['ingénieur', 'ingénieure', 'ingeniero'],
    ['serveur', 'serveuse', 'camarero'], ['vendeur', 'vendeuse', 'dependiente'], ['cuisinier', 'cuisinière', 'cocinero'], ['étudiant', 'étudiante', 'estudiante'], ['journaliste', 'journaliste', 'periodista']],
  mas: [['policier', 'policière', 'policía'], ['boulanger', 'boulangère', 'panadero'], ['acteur', 'actrice', 'actor'], ['coiffeur', 'coiffeuse', 'peluquero'], ['agriculteur', 'agricultrice', 'agricultor'],
    ['pharmacien', 'pharmacienne', 'farmacéutico'], ['électricien', 'électricienne', 'electricista'], ['architecte', 'architecte', 'arquitecto'], ['chanteur', 'chanteuse', 'cantante'], ['directeur', 'directrice', 'director']]
};
const BX_FR_PAIS = {
  base: [['la France', 'français', 'française', 'Francia'], ["l'Espagne", 'espagnol', 'espagnole', 'España'], ["l'Allemagne", 'allemand', 'allemande', 'Alemania'], ["l'Italie", 'italien', 'italienne', 'Italia'],
    ['le Portugal', 'portugais', 'portugaise', 'Portugal'], ["l'Angleterre", 'anglais', 'anglaise', 'Inglaterra'], ['les États-Unis', 'américain', 'américaine', 'Estados Unidos'], ['le Maroc', 'marocain', 'marocaine', 'Marruecos'],
    ['la Belgique', 'belge', 'belge', 'Bélgica'], ['la Suisse', 'suisse', 'suisse', 'Suiza'], ['le Canada', 'canadien', 'canadienne', 'Canadá'], ['le Mexique', 'mexicain', 'mexicaine', 'México']],
  mas: [["l'Algérie", 'algérien', 'algérienne', 'Argelia'], ['la Tunisie', 'tunisien', 'tunisienne', 'Túnez'], ['la Chine', 'chinois', 'chinoise', 'China'], ['le Japon', 'japonais', 'japonaise', 'Japón'],
    ['le Brésil', 'brésilien', 'brésilienne', 'Brasil'], ["l'Égypte", 'égyptien', 'égyptienne', 'Egipto'], ['le Sénégal', 'sénégalais', 'sénégalaise', 'Senegal'], ['la Russie', 'russe', 'russe', 'Rusia'],
    ['la Grèce', 'grec', 'grecque', 'Grecia'], ['la Turquie', 'turc', 'turque', 'Turquía'], ['les Pays-Bas', 'néerlandais', 'néerlandaise', 'Países Bajos'], ["l'Argentine", 'argentin', 'argentine', 'Argentina']]
};

const BX_AR = {
  dias: {
    base: [['الأَحَد', 'al-aḥad', 'domingo'], ['الِاثْنَيْن', 'al-ithnayn', 'lunes'], ['الثُّلاثاء', 'ath-thulāthāʾ', 'martes'], ['الأَرْبِعاء', 'al-arbiʿāʾ', 'miércoles'],
      ['الخَمِيس', 'al-khamīs', 'jueves'], ['الجُمُعة', 'al-jumuʿa', 'viernes'], ['السَّبْت', 'as-sabt', 'sábado'],
      ['يَنايِر', 'yanāyir', 'enero'], ['فِبْرايِر', 'fibrāyir', 'febrero'], ['مارِس', 'māris', 'marzo'], ['أَبْرِيل', 'abrīl', 'abril'], ['مايُو', 'māyū', 'mayo'], ['يُونْيُو', 'yūnyū', 'junio'],
      ['يُولْيُو', 'yūlyū', 'julio'], ['أُغُسْطُس', 'ughusṭus', 'agosto'], ['سِبْتَمْبِر', 'sibtambir', 'septiembre'], ['أُكْتُوبَر', 'uktūbar', 'octubre'], ['نُوفَمْبِر', 'nūfambir', 'noviembre'], ['دِيسَمْبِر', 'dīsambir', 'diciembre'],
      ['الرَّبِيع', 'ar-rabīʿ', 'la primavera'], ['الصَّيْف', 'aṣ-ṣayf', 'el verano'], ['الخَرِيف', 'al-kharīf', 'el otoño'], ['الشِّتاء', 'ash-shitāʾ', 'el invierno']],
    mas: [['أَمْسِ', 'amsi', 'ayer'], ['اليَوْم', 'al-yawm', 'hoy'], ['غَدًا', 'ghadan', 'mañana'], ['الأُسْبُوع', 'al-usbūʿ', 'la semana'], ['الشَّهْر', 'ash-shahr', 'el mes'], ['السَّنة', 'as-sana', 'el año'],
      ['عُطْلة نِهايةِ الأُسْبُوع', 'ʿuṭlat nihāyat al-usbūʿ', 'el fin de semana'], ['الصَّباح', 'aṣ-ṣabāḥ', 'la mañana'], ['المَساء', 'al-masāʾ', 'la tarde-noche'], ['اللَّيْل', 'al-layl', 'la noche'],
      ['كانُون الثّانِي', 'kānūn ath-thānī', 'enero (en el Levante)'], ['شُباط', 'shubāṭ', 'febrero (en el Levante)'], ['آذار', 'ādhār', 'marzo (en el Levante)'], ['نَيْسان', 'naysān', 'abril (en el Levante)'],
      ['أَيّار', 'ayyār', 'mayo (en el Levante)'], ['حَزِيران', 'ḥazīrān', 'junio (en el Levante)'], ['تَمُّوز', 'tammūz', 'julio (en el Levante)'], ['آب', 'āb', 'agosto (en el Levante)'],
      ['أَيْلُول', 'aylūl', 'septiembre (en el Levante)'], ['تِشْرِين الأَوَّل', 'tishrīn al-awwal', 'octubre (en el Levante)'], ['تِشْرِين الثّانِي', 'tishrīn ath-thānī', 'noviembre (en el Levante)'], ['كانُون الأَوَّل', 'kānūn al-awwal', 'diciembre (en el Levante)']]
  },
  saludos: {
    base: [['مَرْحَبًا', 'marḥaban', 'hola'], ['السَّلامُ عَلَيْكُم', 'as-salāmu ʿalaykum', 'la paz sea con vosotros (saludo)'], ['وَعَلَيْكُمُ السَّلام', 'wa-ʿalaykumu s-salām', 'y con vosotros la paz (respuesta)'],
      ['صَباحُ الخَيْر', 'ṣabāḥ al-khayr', 'buenos días'], ['صَباحُ النُّور', 'ṣabāḥ an-nūr', 'buenos días (respuesta)'], ['مَساءُ الخَيْر', 'masāʾ al-khayr', 'buenas tardes'],
      ['مَعَ السَّلامة', 'maʿa s-salāma', 'adiós'], ['شُكْرًا', 'shukran', 'gracias'], ['عَفْوًا', 'ʿafwan', 'de nada / perdón'], ['مِنْ فَضْلِك', 'min faḍlik', 'por favor'],
      ['نَعَم', 'naʿam', 'sí'], ['لا', 'lā', 'no'], ['كَيْفَ حالُك؟', 'kayfa ḥāluk?', '¿cómo estás?'], ['بِخَيْر', 'bi-khayr', 'bien']],
    mas: [['أَهْلًا وَسَهْلًا', 'ahlan wa-sahlan', 'bienvenido'], ['تَشَرَّفْنا', 'tasharrafnā', 'encantado'], ['الحَمْدُ لِلّه', 'al-ḥamdu lillāh', 'gracias a Dios (bien)'],
      ['مَساءُ النُّور', 'masāʾ an-nūr', 'buenas tardes (respuesta)'], ['آسِف', 'āsif', 'lo siento'], ['تُصْبِحُ عَلى خَيْر', 'tuṣbiḥu ʿalā khayr', 'buenas noches (al despedirse)'],
      ['شُكْرًا جَزِيلًا', 'shukran jazīlan', 'muchas gracias'], ['إِنْ شاءَ الله', 'in shāʾa llāh', 'si Dios quiere, ojalá'], ['مَبْرُوك', 'mabrūk', 'enhorabuena'], ['بِالْهَناء وَالشِّفاء', 'bi-l-hanāʾ wa-sh-shifāʾ', 'que aproveche']]
  },
  preguntas: {
    base: [['مَنْ', 'man', 'quién'], ['ما', 'mā', 'qué (con nombres)'], ['ماذا', 'mādhā', 'qué (con verbos)'], ['أَيْنَ', 'ayna', 'dónde'], ['مَتى', 'matā', 'cuándo'],
      ['لِماذا', 'limādhā', 'por qué'], ['كَيْفَ', 'kayfa', 'cómo'], ['كَمْ', 'kam', 'cuánto'], ['هَلْ', 'hal', '¿…? (pregunta de sí o no)']],
    mas: [['مِنْ أَيْنَ', 'min ayna', 'de dónde'], ['إِلى أَيْنَ', 'ilā ayna', 'adónde'], ['أَيّ', 'ayy', 'cuál, qué (+ nombre)'], ['بِكَمْ', 'bi-kam', 'por cuánto (precio)'], ['مَعَ مَنْ', 'maʿa man', 'con quién'], ['مُنْذُ مَتى', 'mundhu matā', 'desde cuándo']]
  },
  familia: {
    base: [['أَب', 'ab', 'padre'], ['أُمّ', 'umm', 'madre'], ['والِدان', 'wālidān', 'padres'], ['أَخ', 'akh', 'hermano'], ['أُخْت', 'ukht', 'hermana'], ['اِبْن', 'ibn', 'hijo'], ['بِنْت', 'bint', 'hija, chica'],
      ['جَدّ', 'jadd', 'abuelo'], ['جَدّة', 'jadda', 'abuela'], ['عَمّ', 'ʿamm', 'tío (por parte de padre)'], ['خال', 'khāl', 'tío (por parte de madre)'], ['عَمّة', 'ʿamma', 'tía (por parte de padre)'],
      ['خالة', 'khāla', 'tía (por parte de madre)'], ['زَوْج', 'zawj', 'marido'], ['زَوْجة', 'zawja', 'esposa'], ['طِفْل', 'ṭifl', 'niño']],
    mas: [['عائِلة', 'ʿāʾila', 'familia'], ['اِبْنُ العَمّ', 'ibn al-ʿamm', 'primo (hijo del tío paterno)'], ['بِنْتُ الخال', 'bint al-khāl', 'prima (hija del tío materno)'], ['حَفِيد', 'ḥafīd', 'nieto'],
      ['حَفِيدة', 'ḥafīda', 'nieta'], ['أَقارِب', 'aqārib', 'parientes'], ['تَوْأَم', 'tawʾam', 'gemelo'], ['حَماة', 'ḥamāh', 'suegra'], ['أَوْلاد', 'awlād', 'hijos, niños'], ['إِخْوة', 'ikhwa', 'hermanos']]
  },
  cuerpo: {
    base: [['رَأْس', 'raʾs', 'cabeza'], ['شَعْر', 'shaʿr', 'pelo'], ['عَيْن', 'ʿayn', 'ojo'], ['أَنْف', 'anf', 'nariz'], ['فَم', 'fam', 'boca'], ['أُذُن', 'udhun', 'oreja'], ['يَد', 'yad', 'mano'],
      ['ذِراع', 'dhirāʿ', 'brazo'], ['رِجْل', 'rijl', 'pierna'], ['قَدَم', 'qadam', 'pie'], ['ظَهْر', 'ẓahr', 'espalda'], ['بَطْن', 'baṭn', 'vientre'], ['قَلْب', 'qalb', 'corazón'], ['سِنّ', 'sinn', 'diente'], ['وَجْه', 'wajh', 'cara']],
    mas: [['كَتِف', 'katif', 'hombro'], ['رُكْبة', 'rukba', 'rodilla'], ['رَقَبة', 'raqaba', 'cuello'], ['إِصْبَع', 'iṣbaʿ', 'dedo'], ['صَدْر', 'ṣadr', 'pecho'], ['جَبِين', 'jabīn', 'frente'],
      ['شَفة', 'shafa', 'labio'], ['حَلْق', 'ḥalq', 'garganta'], ['جِلْد', 'jild', 'piel'], ['مَعِدة', 'maʿida', 'estómago'], ['عُيُون', 'ʿuyūn', 'ojos'], ['أَسْنان', 'asnān', 'dientes']]
  },
  comida: {
    base: [['خُبْز', 'khubz', 'pan'], ['ماء', 'māʾ', 'agua'], ['حَلِيب', 'ḥalīb', 'leche'], ['قَهْوة', 'qahwa', 'café'], ['شاي', 'shāy', 'té'], ['لَحْم', 'laḥm', 'carne'], ['سَمَك', 'samak', 'pescado'],
      ['دَجاج', 'dajāj', 'pollo'], ['بَيْض', 'bayḍ', 'huevos'], ['جُبْن', 'jubn', 'queso'], ['أَرُزّ', 'aruzz', 'arroz'], ['تُفّاح', 'tuffāḥ', 'manzanas'], ['بُرْتُقال', 'burtuqāl', 'naranjas'],
      ['مَوْز', 'mawz', 'plátanos'], ['خُضار', 'khuḍār', 'verdura'], ['سَلَطة', 'salaṭa', 'ensalada'], ['سُكَّر', 'sukkar', 'azúcar'], ['مِلْح', 'milḥ', 'sal']],
    mas: [['بَطاطا', 'baṭāṭā', 'patatas'], ['طَماطِم', 'ṭamāṭim', 'tomates'], ['بَصَل', 'baṣal', 'cebolla'], ['ثُوم', 'thūm', 'ajo'], ['جَزَر', 'jazar', 'zanahorias'], ['فُول', 'fūl', 'habas'],
      ['عِنَب', 'ʿinab', 'uvas'], ['زَيْت', 'zayt', 'aceite'], ['زَيْتُون', 'zaytūn', 'aceitunas'], ['تَمْر', 'tamr', 'dátiles'], ['حُمُّص', 'ḥummuṣ', 'garbanzos, hummus'], ['لَيْمُون', 'laymūn', 'limón'],
      ['عَسَل', 'ʿasal', 'miel'], ['زُبْدة', 'zubda', 'mantequilla'], ['فُلْفُل', 'fulful', 'pimienta, pimiento'], ['طَحِين', 'ṭaḥīn', 'harina']]
  },
  ropa: {
    base: [['قَمِيص', 'qamīṣ', 'camisa'], ['بِنْطال', 'binṭāl', 'pantalón'], ['تَنُّورة', 'tannūra', 'falda'], ['فُسْتان', 'fustān', 'vestido'], ['كَنْزة', 'kanza', 'jersey'],
      ['سُتْرة', 'sutra', 'chaqueta'], ['مِعْطَف', 'miʿṭaf', 'abrigo'], ['حِذاء', 'ḥidhāʾ', 'zapatos'], ['جَوارِب', 'jawārib', 'calcetines'], ['قُبَّعة', 'qubbaʿa', 'sombrero'], ['مَلابِس', 'malābis', 'ropa']],
    mas: [['وِشاح', 'wishāḥ', 'bufanda, pañuelo'], ['قُفّازات', 'quffāzāt', 'guantes'], ['حِزام', 'ḥizām', 'cinturón'], ['رَبْطةُ عُنُق', 'rabṭat ʿunuq', 'corbata'], ['بَدْلة', 'badla', 'traje'],
      ['نَظّارة', 'naẓẓāra', 'gafas'], ['حَقِيبة', 'ḥaqība', 'bolso, maleta'], ['عَباءة', 'ʿabāʾa', 'abaya, capa'], ['ثَوْب', 'thawb', 'túnica'], ['كُوفِيّة', 'kūfiyya', 'kufiya'], ['خاتَم', 'khātam', 'anillo']]
  },
  casa: {
    base: [['بَيْت', 'bayt', 'casa'], ['شَقّة', 'shaqqa', 'piso'], ['غُرْفة', 'ghurfa', 'habitación'], ['غُرْفةُ النَّوْم', 'ghurfat an-nawm', 'dormitorio'], ['مَطْبَخ', 'maṭbakh', 'cocina'],
      ['حَمّام', 'ḥammām', 'cuarto de baño'], ['صالة', 'ṣāla', 'salón'], ['باب', 'bāb', 'puerta'], ['نافِذة', 'nāfidha', 'ventana'], ['طاوِلة', 'ṭāwila', 'mesa'], ['كُرْسِيّ', 'kursiyy', 'silla'],
      ['سَرِير', 'sarīr', 'cama'], ['خِزانة', 'khizāna', 'armario'], ['دَرَج', 'daraj', 'escalera']],
    mas: [['سَقْف', 'saqf', 'techo'], ['حائِط', 'ḥāʾiṭ', 'pared'], ['أَرْض', 'arḍ', 'suelo'], ['سَطْح', 'saṭḥ', 'azotea'], ['دُرْج', 'durj', 'cajón'], ['رَفّ', 'raff', 'estante'], ['فُرْن', 'furn', 'horno'],
      ['ثَلّاجة', 'thallāja', 'nevera'], ['مِغْسَلة', 'mighsala', 'lavabo'], ['دُشّ', 'dushsh', 'ducha'], ['مَمَرّ', 'mamarr', 'pasillo'], ['شُرْفة', 'shurfa', 'balcón'], ['حَدِيقة', 'ḥadīqa', 'jardín']]
  },
  tiempo: {
    base: [['الطَّقْس', 'aṭ-ṭaqs', 'el tiempo (atmosférico)'], ['الجَوُّ حارّ', 'al-jaww ḥārr', 'hace calor'], ['الجَوُّ بارِد', 'al-jaww bārid', 'hace frío'], ['الجَوُّ جَمِيل', 'al-jaww jamīl', 'hace buen tiempo'],
      ['شَمْس', 'shams', 'sol'], ['مَطَر', 'maṭar', 'lluvia'], ['ثَلْج', 'thalj', 'nieve'], ['رِيح', 'rīḥ', 'viento'], ['غُيُوم', 'ghuyūm', 'nubes'], ['تُمْطِر', 'tumṭir', 'llueve']],
    mas: [['عاصِفة', 'ʿāṣifa', 'tormenta'], ['ضَباب', 'ḍabāb', 'niebla'], ['رُطُوبة', 'ruṭūba', 'humedad'], ['دَرَجةُ الحَرارة', 'darajat al-ḥarāra', 'la temperatura'], ['مُشْمِس', 'mushmis', 'soleado'],
      ['غائِم', 'ghāʾim', 'nublado'], ['مُعْتَدِل', 'muʿtadil', 'templado'], ['عاصِفة رَمْلِيّة', 'ʿāṣifa ramliyya', 'tormenta de arena'], ['بَرْق', 'barq', 'relámpago'], ['رَعْد', 'raʿd', 'trueno'], ['تُثْلِج', 'tuthlij', 'nieva']]
  }
};
/* Colores: masculino / femenino */
const BX_AR_COL = {
  base: [['أَحْمَر', 'aḥmar', 'حَمْراء', 'ḥamrāʾ', 'rojo'], ['أَزْرَق', 'azraq', 'زَرْقاء', 'zarqāʾ', 'azul'], ['أَخْضَر', 'akhḍar', 'خَضْراء', 'khaḍrāʾ', 'verde'],
    ['أَصْفَر', 'aṣfar', 'صَفْراء', 'ṣafrāʾ', 'amarillo'], ['أَسْوَد', 'aswad', 'سَوْداء', 'sawdāʾ', 'negro'], ['أَبْيَض', 'abyaḍ', 'بَيْضاء', 'bayḍāʾ', 'blanco']],
  mas: [['بُنِّيّ', 'bunniyy', 'بُنِّيّة', 'bunniyya', 'marrón'], ['رَمادِيّ', 'ramādiyy', 'رَمادِيّة', 'ramādiyya', 'gris'], ['بُرْتُقالِيّ', 'burtuqāliyy', 'بُرْتُقالِيّة', 'burtuqāliyya', 'naranja'],
    ['وَرْدِيّ', 'wardiyy', 'وَرْدِيّة', 'wardiyya', 'rosa'], ['بَنَفْسَجِيّ', 'banafsajiyy', 'بَنَفْسَجِيّة', 'banafsajiyya', 'morado'], ['ذَهَبِيّ', 'dhahabiyy', 'ذَهَبِيّة', 'dhahabiyya', 'dorado']]
};
const BX_AR_PROF = {
  base: [['طَبِيب', 'ṭabīb', 'médico'], ['مُعَلِّم', 'muʿallim', 'maestro, profesor'], ['مُهَنْدِس', 'muhandis', 'ingeniero'], ['طالِب', 'ṭālib', 'estudiante'], ['مُمَرِّض', 'mumarriḍ', 'enfermero'],
    ['صَحَفِيّ', 'ṣaḥafiyy', 'periodista'], ['طَبّاخ', 'ṭabbākh', 'cocinero'], ['مُوَظَّف', 'muwaẓẓaf', 'empleado, funcionario'], ['سائِق', 'sāʾiq', 'conductor'], ['نادِل', 'nādil', 'camarero']],
  mas: [['شُرْطِيّ', 'shurṭiyy', 'policía'], ['خَبّاز', 'khabbāz', 'panadero'], ['مُمَثِّل', 'mumaththil', 'actor'], ['صَيْدَلِيّ', 'ṣaydaliyy', 'farmacéutico'], ['فَلّاح', 'fallāḥ', 'campesino'],
    ['تاجِر', 'tājir', 'comerciante'], ['مُدِير', 'mudīr', 'director'], ['مُتَرْجِم', 'mutarjim', 'traductor'], ['مُحاسِب', 'muḥāsib', 'contable'], ['رَسّام', 'rassām', 'pintor']]
};
const BX_AR_PAIS = {
  base: [['إِسْبانْيا', 'isbānyā', 'إِسْبانِيّ', 'isbāniyy', 'España'], ['فَرَنْسا', 'faransā', 'فَرَنْسِيّ', 'faransiyy', 'Francia'], ['المَغْرِب', 'al-maghrib', 'مَغْرِبِيّ', 'maghribiyy', 'Marruecos'],
    ['مِصْر', 'miṣr', 'مِصْرِيّ', 'miṣriyy', 'Egipto'], ['الأُرْدُنّ', 'al-urdunn', 'أُرْدُنِّيّ', 'urdunniyy', 'Jordania'], ['لُبْنان', 'lubnān', 'لُبْنانِيّ', 'lubnāniyy', 'Líbano'],
    ['سُورِيا', 'sūriyā', 'سُورِيّ', 'sūriyy', 'Siria'], ['العِراق', 'al-ʿirāq', 'عِراقِيّ', 'ʿirāqiyy', 'Irak'], ['تُونِس', 'tūnis', 'تُونِسِيّ', 'tūnisiyy', 'Túnez'], ['الجَزائِر', 'al-jazāʾir', 'جَزائِرِيّ', 'jazāʾiriyy', 'Argelia']],
  mas: [['أَلْمانْيا', 'almānyā', 'أَلْمانِيّ', 'almāniyy', 'Alemania'], ['إِيطالْيا', 'īṭālyā', 'إِيطالِيّ', 'īṭāliyy', 'Italia'], ['البُرْتُغال', 'al-burtughāl', 'بُرْتُغالِيّ', 'burtughāliyy', 'Portugal'],
    ['بَرِيطانْيا', 'barīṭānyā', 'بَرِيطانِيّ', 'barīṭāniyy', 'Reino Unido'], ['أَمْرِيكا', 'amrīkā', 'أَمْرِيكِيّ', 'amrīkiyy', 'Estados Unidos'], ['السَّعُودِيّة', 'as-saʿūdiyya', 'سَعُودِيّ', 'saʿūdiyy', 'Arabia Saudí'],
    ['فِلَسْطِين', 'filasṭīn', 'فِلَسْطِينِيّ', 'filasṭīniyy', 'Palestina'], ['الصِّين', 'aṣ-ṣīn', 'صِينِيّ', 'ṣīniyy', 'China'], ['اليابان', 'al-yābān', 'يابانِيّ', 'yābāniyy', 'Japón'], ['المَكْسِيك', 'al-maksīk', 'مَكْسِيكِيّ', 'maksīkiyy', 'México']]
};

/* ---------- Generador genérico de vocabulario ---------- */
const frBare = w => w.replace(/^(le |la |les |l'|l’|un |une )/, '');
function frGenderNote(w) {
  if (/^le /.test(w)) return 'masculino';
  if (/^la /.test(w)) return 'femenino';
  return '';
}
function vocabFr(items, gid, opts = {}) {
  const [w, es] = pick(items);
  const g = frGenderNote(w);
  const note = [g ? `«${frBare(w)}» es ${g}.` : '', opts.note ? opts.note(w) : ''].filter(Boolean).join(' ');
  const kind = pick(['meaning', 'say', 'type', 'match', opts.noListen ? 'type' : 'listen']);
  const pool = items.map(x => x[0]), poolEs = items.map(x => x[1]);
  if (kind === 'meaning') return { type: 'choice', prompt: '¿Qué significa?', sentence: w, options: bxOpts(es, poolEs), answer: es, explain: note, _gen: gid };
  if (kind === 'say') return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(w, pool), answer: w, explain: note, _gen: gid };
  if (kind === 'type') return { type: 'translate', prompt: es, answer: w, accept: frBare(w) !== w ? [frBare(w)] : [], explain: note || undefined, _gen: gid };
  if (kind === 'listen') return { type: 'listen', answer: w, tr: es, explain: note || undefined, _gen: gid };
  const set = bxPickN(items, Math.min(5, items.length));
  return { type: 'match', pairs: set.map(x => [x[0], x[1]]), _gen: gid };
}
function vocabAr(items, gid, opts = {}) {
  items = items.map(x => [x[0], x[1], UL.t(x[2])]);
  const [w, tr, es] = pick(items);
  const kind = pick(['meaning', 'meaning', 'say', 'match', opts.noListen ? 'say' : 'listen']);
  const poolEs = items.map(x => x[2]);
  const romMap = Object.fromEntries(items.map(x => [x[0], x[1]]));
  const note = `${w} (${tr}) = ${es}.` + (opts.note ? ' ' + opts.note(w) : '');
  if (kind === 'meaning') return { type: 'choice', prompt: '¿Qué significa?', sentence: w, rom: tr, options: bxOpts(es, poolEs), answer: es, explain: note, _gen: gid };
  if (kind === 'say') { const o = bxOpts(w, items.map(x => x[0])); return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: o, optRom: romMap, answer: w, explain: note, _gen: gid }; }
  if (kind === 'listen') { const o = bxOpts(w, items.map(x => x[0])); return { type: 'listen', answer: w, options: o, optRom: romMap, tr: es, explain: note, _gen: gid }; }
  const set = bxPickN(items, Math.min(5, items.length));
  return { type: 'match', pairs: set.map(x => [x[0], x[2]]), _gen: gid };
}
const tierItems = (o, cfg) => o[bxTier(cfg)];

/* ---------- Ejercicios propios de cada tema ---------- */
const FR_DAYS = BX_FR.dias.base.slice(0, 7), FR_MONTHS = BX_FR.dias.base.slice(7, 19);
function frDiasEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const r = Math.random();
  if (r < 0.3) {
    const seq = Math.random() < 0.5 ? FR_DAYS : FR_MONTHS, i = Math.floor(Math.random() * seq.length), nx = seq[(i + 1) % seq.length][0];
    return { type: 'choice', prompt: `¿Qué ${seq === FR_DAYS ? 'día' : 'mes'} va después?`, sentence: seq[i][0], options: bxOpts(nx, seq.map(x => x[0])), answer: nx, explain: 'Días y meses se escriben con minúscula en francés.', _gen: 'b-dias' };
  }
  if (more && r < 0.6) {
    const d = pick([1, 2, 3, 8, 11, 14, 21, 25, 30, 31]), [mo, moEs] = pick(FR_MONTHS);
    const fr = `le ${d === 1 ? 'premier' : frNum(d)} ${mo}`, es = `el ${d} de ${moEs}`;
    if (Math.random() < 0.5) return { type: 'translate', prompt: es, answer: fr, accept: [`le ${d}${d === 1 ? 'er' : ''} ${mo}`], explain: d === 1 ? 'El día 1 se dice «le premier» (1er); los demás, con el número tal cual.' : 'Las fechas van con «le» y el número: «le quatorze juillet».', _gen: 'b-dias' };
    return { type: 'choice', prompt: '¿Qué fecha es?', sentence: fr, options: bxOpts(es, [`el ${d === 1 ? 2 : d - 1} de ${moEs}`, `el ${d} de ${pick(FR_MONTHS)[1]}`, `el ${d + 10 > 31 ? d - 10 : d + 10} de ${moEs}`]), answer: es, _gen: 'b-dias' };
  }
  return vocabFr(tierItems(BX_FR.dias, cfg), 'b-dias');
}
const AR_DAYS = BX_AR.dias.base.slice(0, 7), AR_MONTHS = BX_AR.dias.base.slice(7, 19);
function arDiasEx(cfg) {
  if (Math.random() < 0.3) {
    const seq = Math.random() < 0.5 ? AR_DAYS : AR_MONTHS, i = Math.floor(Math.random() * seq.length), nx = seq[(i + 1) % seq.length];
    return { type: 'choice', prompt: `¿Qué ${seq === AR_DAYS ? 'día' : 'mes'} va después?`, sentence: seq[i][0], rom: seq[i][1], options: bxOpts(nx[0], seq.map(x => x[0])), optRom: Object.fromEntries(seq.map(x => [x[0], x[1]])), answer: nx[0],
      explain: seq === AR_DAYS ? 'La semana empieza en domingo: al-aḥad (el primero), al-ithnayn (el segundo)… El viernes, al-jumuʿa, es el día de la oración colectiva.' : `${nx[0]} (${nx[1]}) = ${nx[2]}.`, _gen: 'b-dias' };
  }
  return vocabAr(tierItems(BX_AR.dias, cfg), 'b-dias');
}

/* Colores con concordancia */
const FR_COL_F = { bleu: 'bleue', vert: 'verte', noir: 'noire', blanc: 'blanche', gris: 'grise', violet: 'violette', doré: 'dorée', argenté: 'argentée', blond: 'blonde' };
const FR_FEM_N = [['une voiture', 'un coche'], ['une robe', 'un vestido'], ['une maison', 'una casa'], ['une chemise', 'una camisa'], ['une porte', 'una puerta']];
function frColEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  if (Math.random() < (more ? 0.5 : 0.3)) {
    const [n, nEs] = pick(FR_FEM_N), cands = Object.keys(FR_COL_F).filter(c => c !== 'blond' && (more || ['bleu', 'vert', 'noir', 'blanc', 'gris', 'violet'].includes(c))).concat(more ? ['marron', 'orange'] : ['rouge', 'jaune']);
    const c = pick(cands), f = FR_COL_F[c] || c;
    const why = c === 'marron' || c === 'orange' ? `«${c}» viene de un nombre (castaña, naranja) y no cambia: ${n} ${c}.` : FR_COL_F[c] ? (c === 'blanc' ? 'Femenino irregular: blanc → blanche.' : c === 'violet' ? 'violet → violette (se dobla la t).' : `Femenino: se añade -e → ${f}.`) : `Los adjetivos que ya acaban en -e no cambian: ${n} ${c}.`;
    return { type: 'gap', prompt: `Concuerda el color «${c}».`, sentence: `${cap(n)} ___.`, answer: f, explain: why, _gen: 'b-col' };
  }
  return vocabFr(tierItems(BX_FR.colores, cfg), 'b-col', { note: w => FR_COL_F[w] ? `Femenino: ${FR_COL_F[w]}.` : '' });
}
const AR_FEM_N = [['سَيّارة', 'sayyāra', 'coche'], ['حَقِيبة', 'ḥaqība', 'bolso'], ['غُرْفة', 'ghurfa', 'habitación'], ['وَرْدة', 'warda', 'rosa (flor)']];
const AR_MASC_N = [['قَلَم', 'qalam', 'bolígrafo'], ['كِتاب', 'kitāb', 'libro'], ['قَمِيص', 'qamīṣ', 'camisa'], ['باب', 'bāb', 'puerta']];
function arColEx(cfg) {
  const items = tierItems(BX_AR_COL, cfg);
  const c = pick(items), fem = Math.random() < 0.5, n = pick(fem ? AR_FEM_N : AR_MASC_N);
  const r = Math.random();
  if (r < 0.4) {
    const right = fem ? c[2] : c[0], other = fem ? c[0] : c[2];
    return { type: 'choice', prompt: `Elige el color que concuerda: «${UL.np(n[2], c[4])}».`, sentence: `${n[0]} ___`, rom: `${n[1]} …`, options: bxShuffle([right, other, ...bxPickN(items.filter(x => x !== c).map(x => fem ? x[2] : x[0]), 1)]),
      optRom: Object.fromEntries(items.flatMap(x => [[x[0], x[1]], [x[2], x[3]]])), answer: right,
      explain: `${n[0]} (${n[1]}) ${UL.t(fem ? 'es femenino' : 'es masculino')}: ${n[0]} ${right} (${n[1]} ${fem ? c[3] : c[1]}). ${UL.t(bxTier(cfg) === 'base' ? 'Los colores básicos tienen femenino propio: aḥmar → ḥamrāʾ.' : 'Los colores en -iyy forman el femenino en -iyya.')}`, _gen: 'b-col' };
  }
  const flat = items.flatMap(x => [[x[0], x[1], UL.t(x[4]) + ' (' + UL.t('masculino') + ')'], [x[2], x[3], UL.t(x[4]) + ' (' + UL.t('femenino') + ')']]);
  return vocabAr(r < 0.7 ? items.map(x => [x[0], x[1], x[4]]) : flat, 'b-col');
}

/* Preguntas con hueco */
const FR_Q_SENT = {
  base: [['___ habites-tu ? — À Lyon.', 'où'], ['___ est-ce ? — C’est mon frère.', 'qui'], ['___ arrives-tu ? — Demain.', 'quand'], ['___ tu pleures ? — Parce que je suis triste.', 'pourquoi'],
    ['___ vas-tu ? — Très bien, merci.', 'comment'], ['Ça coûte ___ ? — Dix euros.', 'combien'], ['___ heure est-il ? — Midi.', 'quelle'], ['Tu fais ___ ce soir ? — Rien.', 'quoi'], ['___ âge as-tu ? — Trente ans.', 'quel']],
  mas: [['___ viens-tu ? — De Madrid.', "d'où"], ['___ tu apprends le français ? — Depuis 2024.', 'depuis quand'], ['___ part le train ? — À huit heures.', 'à quelle heure'],
    ['___ tu veux boire ? — Un café.', "qu'est-ce que"], ['Tu pars ___ ? — Avec Marie.', 'avec qui'], ['Tu restes ___ à Paris ? — Une semaine.', 'combien de temps'], ['De ces deux livres, ___ préfères-tu ?', 'lequel']]
};
function frPregEx(cfg) {
  if (Math.random() < 0.6) {
    const [s, a] = pick(FR_Q_SENT[bxTier(cfg)]), pool = FR_Q_SENT[bxTier(cfg)].map(x => x[1]);
    const why = a === 'quelle' || a === 'quel' ? '«Quel» concuerda con el nombre: quel âge (m.), quelle heure (f.).' : '';
    return { type: 'gap', prompt: 'Completa con la palabra interrogativa.', sentence: s, options: bxOpts(a, pool), answer: a, explain: why || undefined, _gen: 'b-preg' };
  }
  return vocabFr(tierItems(BX_FR.preguntas, cfg), 'b-preg', { noListen: true });
}
const AR_Q_SENT = {
  base: [['___ تَسْكُنُ؟ — في عَمّان.', 'أَيْنَ', '¿Dónde vives? — En Amman.'], ['___ هذا؟ — هذا أَخِي.', 'مَنْ', '¿Quién es este? — Es mi hermano.'], ['___ اسْمُكَ؟ — اسْمِي سامِي.', 'ما', '¿Cómo te llamas? — Me llamo Sami.'],
    ['___ تَشْرَبُ؟ — شاي.', 'ماذا', '¿Qué bebes? — Té.'], ['___ يَبْدَأُ الدَّرْسُ؟ — غَدًا.', 'مَتى', '¿Cuándo empieza la clase? — Mañana.'], ['___ حالُكَ؟ — بِخَيْر.', 'كَيْفَ', '¿Cómo estás? — Bien.'],
    ['___ عُمْرُكَ؟ — ثَلاثون سَنةً.', 'كَمْ', '¿Cuántos años tienes? — Treinta.'], ['___ تَتَكَلَّمُ العَرَبِيّة؟ — نَعَم.', 'هَلْ', '¿Hablas árabe? — Sí.'], ['___ تَدْرُسُ العَرَبِيّة؟ — لِأَنِّي أُحِبُّها.', 'لِماذا', '¿Por qué estudias árabe? — Porque me gusta.']],
  mas: [['___ أَنْتَ؟ — مِنْ إِسْبانْيا.', 'مِنْ أَيْنَ', '¿De dónde eres? — De España.'], ['___ تَذْهَبُ؟ — إِلى السُّوق.', 'إِلى أَيْنَ', '¿Adónde vas? — Al mercado.'], ['___ هذا القَمِيص؟ — بِعِشْرِين دِينارًا.', 'بِكَمْ', '¿Cuánto cuesta esta camisa? — Veinte dinares.'],
    ['___ تَسْكُنُ؟ — مَعَ عائِلَتِي.', 'مَعَ مَنْ', '¿Con quién vives? — Con mi familia.'], ['___ تَعْمَلُ هُنا؟ — مُنْذُ سَنَتَيْن.', 'مُنْذُ مَتى', '¿Desde cuándo trabajas aquí? — Desde hace dos años.'], ['___ كِتابٍ تُرِيد؟ — هذا.', 'أَيّ', '¿Qué libro quieres? — Este.']]
};
function arPregEx(cfg) {
  if (Math.random() < 0.6) {
    const list = AR_Q_SENT[bxTier(cfg)], [s, a, es] = pick(list);
    const all = BX_AR.preguntas.base.concat(BX_AR.preguntas.mas);
    return { type: 'gap', prompt: 'Completa con la palabra interrogativa.', sentence: s, options: bxOpts(a, list.map(x => x[1]).filter(x => !((a === 'ماذا' && x === 'ما') || (a === 'ما' && x === 'ماذا') || (a === 'كَيْفَ' && x === 'ما')))), optRom: Object.fromEntries(all.map(x => [x[0], x[1]])), answer: a, tr: es,
      explain: a === 'ما' || a === 'ماذا' ? '«Mā» va sobre todo delante de nombres (mā smuk?) y «mādhā» delante de verbos (mādhā tashrab?), aunque «mā» también puede preguntar ante un verbo.' : `${a} (${bxRomOf(all.map(x => ({ ar: x[0], tr: x[1] })), a)}).`, _gen: 'b-preg' };
  }
  return vocabAr(tierItems(BX_AR.preguntas, cfg), 'b-preg', { noListen: true });
}

/* Saludos: situaciones */
const FR_SIT = [['Entras en una tienda por la mañana.', 'bonjour'], ['Te despides de alguien a quien verás mañana.', 'à demain'], ['Te vas a dormir.', 'bonne nuit'], ['Pides algo a un desconocido, educadamente.', "s'il vous plaît"],
  ['Pides algo a un amigo.', "s'il te plaît"], ['Te dan las gracias.', 'de rien'], ['Llegas a una cena a las nueve de la noche.', 'bonsoir'], ['Interrumpes a un desconocido para preguntarle una dirección.', 'excusez-moi']];
const FR_SIT_MAS = [['Alguien empieza a comer.', 'bon appétit'], ['Te presentan a alguien.', 'enchanté'], ['Una amiga ha aprobado el examen.', 'félicitations'], ['Pisas sin querer a alguien en el metro.', 'désolé'],
  ['Te despides de un compañero a media mañana y lo verás por la tarde.', 'à tout à l’heure'], ['Un cliente te da las gracias (registro formal).', 'je vous en prie'], ['Un amigo tiene un examen difícil mañana.', 'bon courage']];
function frSalEx(cfg) {
  if (Math.random() < 0.45) {
    const list = bxTier(cfg) === 'mas' ? FR_SIT_MAS : FR_SIT, [s, a] = pick(list);
    return { type: 'choice', prompt: '¿Qué dices?', sentence: s, options: bxOpts(a, list.map(x => x[1])), answer: a, _gen: 'b-sal' };
  }
  return vocabFr(tierItems(BX_FR.saludos, cfg), 'b-sal');
}
const AR_SIT = [['Alguien te dice «as-salāmu ʿalaykum».', 'وَعَلَيْكُمُ السَّلام'], ['Alguien te dice «ṣabāḥ al-khayr».', 'صَباحُ النُّور'], ['Te despides.', 'مَعَ السَّلامة'],
  ['Te dan algo.', 'شُكْرًا'], ['Te dan las gracias.', 'عَفْوًا'], ['Te preguntan «kayfa ḥāluk?».', 'بِخَيْر'], ['Pides algo educadamente.', 'مِنْ فَضْلِك']];
const AR_SIT_MAS = [['Alguien te dice «masāʾ al-khayr».', 'مَساءُ النُّور'], ['Te presentan a alguien.', 'تَشَرَّفْنا'], ['Recibes a un invitado en casa.', 'أَهْلًا وَسَهْلًا'], ['Un amigo se ha comprometido.', 'مَبْرُوك'],
  ['Te despides de alguien por la noche.', 'تُصْبِحُ عَلى خَيْر'], ['Hablas de un plan para mañana y deseas que salga bien.', 'إِنْ شاءَ الله']];
function arSalEx(cfg) {
  if (Math.random() < 0.45) {
    const list = bxTier(cfg) === 'mas' ? AR_SIT_MAS : AR_SIT, [s, a] = pick(list);
    const all = BX_AR.saludos.base.concat(BX_AR.saludos.mas);
    return { type: 'choice', prompt: '¿Qué dices?', sentence: s, options: bxOpts(a, list.map(x => x[1])), optRom: Object.fromEntries(all.map(x => [x[0], x[1]])), answer: a, explain: `${a} (${(all.find(x => x[0] === a) || [])[1] || ''}).`, _gen: 'b-sal' };
  }
  return vocabAr(tierItems(BX_AR.saludos, cfg), 'b-sal');
}

/* Profesiones: femenino */
function frProfEx(cfg) {
  const items = tierItems(BX_FR_PROF, cfg), [m, f, es] = pick(items);
  if (Math.random() < 0.45 && m !== f) {
    const why = /eur$/.test(m) && /euse$/.test(f) ? '-eur → -euse cuando viene de un verbo (servir → serveur).' : /teur$/.test(m) && /trice$/.test(f) ? '-teur → -trice.'
      : /ier$/.test(m) ? '-ier → -ière.' : /ien$/.test(m) ? '-ien → -ienne.' : /er$/.test(m) && /ère$/.test(f) ? '-er → -ère (con acento grave).' : /eur$/.test(m) ? 'Algunas profesiones en -eur añaden -e: professeure, ingénieure.' : 'Femenino con -e.';
    return { type: 'gap', prompt: 'Escribe el femenino.', sentence: `${m} (${es}) → ___`, answer: f, accept: m === 'professeur' ? ['professeur'] : [], explain: why, _gen: 'b-prof' };
  }
  return vocabFr(items.map(x => [x[0], x[2]]), 'b-prof', { note: w => { const it = items.find(x => x[0] === w); return it && it[1] !== it[0] ? `Femenino: ${it[1]}.` : 'Igual en masculino y femenino.'; } });
}
function arProfEx(cfg) {
  const items = tierItems(BX_AR_PROF, cfg), [m, tr, es] = pick(items);
  if (Math.random() < 0.4) {
    const f = m + 'ة', ftr = tr + 'a';
    return { type: 'choice', prompt: `¿Cuál es el femenino de «${es}»?`, sentence: m, rom: tr, options: bxShuffle([f, m, pick(items.filter(x => x[0] !== m))[0] + 'ة']), optRom: { [f]: ftr, [m]: tr, ...Object.fromEntries(items.map(x => [x[0] + 'ة', x[1] + 'a'])) }, answer: f,
      explain: `${f} (${ftr}): el femenino de las profesiones se forma con la tāʾ marbūṭa (ة).`, _gen: 'b-prof' };
  }
  return vocabAr(items, 'b-prof');
}

/* Países, nacionalidades y preposiciones de país */
function frPaisEx(cfg) {
  const items = tierItems(BX_FR_PAIS, cfg), [p, m, f, es] = pick(items);
  const r = Math.random();
  if (r < 0.3) {
    const prep = /^les /.test(p) ? 'aux' : /^le /.test(p) ? 'au' : 'en', bare = p.replace(/^(le |la |les |l')/, '');
    return { type: 'gap', prompt: 'Completa con en, au o aux.', sentence: `J'habite ___ ${bare}.`, options: ['en', 'au', 'aux'], answer: prep,
      explain: prep === 'en' ? 'Países femeninos (y los que empiezan por vocal): en France, en Espagne.' : prep === 'au' ? 'Países masculinos: au Portugal, au Maroc.' : 'Países en plural: aux États-Unis, aux Pays-Bas.', _gen: 'b-pais' };
  }
  if (r < 0.6) return { type: 'gap', prompt: `Escribe la nacionalidad de una mujer de ${es}.`, sentence: 'Elle est ___.', answer: f, explain: m === f ? `«${m}» no cambia en femenino.` : `${m} → ${f}.`, _gen: 'b-pais' };
  return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(p, items.map(x => x[0])), answer: p, explain: `Nacionalidad: ${m} / ${f}. Las nacionalidades van en minúscula como adjetivo y en mayúscula como persona: un Français.`, _gen: 'b-pais' };
}
function arPaisEx(cfg) {
  const items = tierItems(BX_AR_PAIS, cfg), [p, ptr, n, ntr, es] = pick(items);
  const r = Math.random(), rom = Object.fromEntries(items.flatMap(x => [[x[0], x[1]], [x[2], x[3]], [x[2] + 'ة', x[3] + 'a']]));
  if (r < 0.35) return { type: 'choice', prompt: `Alguien de ${es} es…`, sentence: p, rom: ptr, options: bxOpts(n, items.map(x => x[2])), optRom: rom, answer: n, explain: `${n} (${ntr}): la nacionalidad se forma con la terminación -iyy (nisba).`, _gen: 'b-pais' };
  if (r < 0.55) return { type: 'choice', prompt: `Una mujer de ${es} es…`, options: bxShuffle([n + 'ة', n, ...bxPickN(items.filter(x => x[2] !== n).map(x => x[2] + 'ة'), 2)]), optRom: rom, answer: n + 'ة', explain: `${n}ة (${ntr}a): en femenino se añade ة.`, _gen: 'b-pais' };
  return vocabAr(items.map(x => [x[0], x[1], x[4]]), 'b-pais');
}

/* Ordinales */
function frOrd(n) {
  if (n === 1) return 'premier';
  const w = frNum(n).replace(/vingts$/, 'vingt').replace(/cents$/, 'cent');
  if (/(^| |-)un$/.test(w)) return w.replace(/un$/, 'unième');
  if (/cinq$/.test(w)) return w + 'uième';
  if (/neuf$/.test(w)) return w.replace(/f$/, 'vième');
  if (/e$/.test(w)) return w.slice(0, -1) + 'ième';
  return w + 'ième';
}
function frOrdEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const n = more ? pick([11, 12, 15, 19, 20, 21, 30, 31, 41, 59, 70, 80, 81, 99, 100]) : 1 + Math.floor(Math.random() * 10);
  const w = frOrd(n), r = Math.random();
  const why = n === 1 ? 'premier / première; en abreviatura 1er / 1re.' : /un$/.test(frNum(n)) ? '«Un» en un número compuesto da «-unième»: vingt et unième.' : n === 5 || /cinq$/.test(frNum(n)) ? 'cinq → cinquième (se añade u).'
    : n === 9 || /neuf$/.test(frNum(n)) ? 'neuf → neuvième (la f pasa a v).' : 'Se añade -ième al número; si acaba en -e, se quita: quatre → quatrième.';
  if (r < 0.5) return { type: 'gap', prompt: 'Escribe el ordinal en letras.', sentence: `${n} → ___`, answer: w, accept: n === 1 ? ['première'] : [w.replace(/ /g, '-')], explain: why, _gen: 'b-ord' };
  const others = [n + 1, n - 1, n + 10].filter(x => x > 0 && x !== n).slice(0, 3).map(frOrd);
  if (n === 1) others.push('unième');
  return { type: 'choice', prompt: `¿Cómo se dice «${n === 1 ? 'primero' : UL.ord(n)}»?`, options: bxShuffle([w, ...bxPickN(others, 3)]), answer: w, explain: why, _gen: 'b-ord' };
}
const AR_ORD = [null, ['الأَوَّل', 'al-awwal', 'الأُولى', 'al-ūlā'], ['الثّانِي', 'ath-thānī', 'الثّانِية', 'ath-thāniya'], ['الثّالِث', 'ath-thālith', 'الثّالِثة', 'ath-thālitha'],
  ['الرّابِع', 'ar-rābiʿ', 'الرّابِعة', 'ar-rābiʿa'], ['الخامِس', 'al-khāmis', 'الخامِسة', 'al-khāmisa'], ['السّادِس', 'as-sādis', 'السّادِسة', 'as-sādisa'], ['السّابِع', 'as-sābiʿ', 'السّابِعة', 'as-sābiʿa'],
  ['الثّامِن', 'ath-thāmin', 'الثّامِنة', 'ath-thāmina'], ['التّاسِع', 'at-tāsiʿ', 'التّاسِعة', 'at-tāsiʿa'], ['العاشِر', 'al-ʿāshir', 'العاشِرة', 'al-ʿāshira']];
function arOrdEx(cfg) {
  const more = bxTier(cfg) === 'mas', n = 1 + Math.floor(Math.random() * 10), o = AR_ORD[n];
  const rom = Object.fromEntries(AR_ORD.slice(1).flatMap(x => [[x[0], x[1]], [x[2], x[3]]]));
  if (more && Math.random() < 0.6) {
    const fem = Math.random() < 0.5, noun = fem ? ['الصَّفْحة', 'aṣ-ṣafḥa', 'la página'] : ['الدَّرْس', 'ad-dars', 'la lección'];
    const right = fem ? o[2] : o[0], wrong = fem ? o[0] : o[2];
    return { type: 'choice', prompt: `${UL.t(fem ? 'La página {0}.ª' : 'La lección {0}.ª', n)}: elige el ordinal que concuerda.`, sentence: `${noun[0]} ___`, rom: `${noun[1]} …`, options: bxShuffle([right, wrong, ...bxPickN(AR_ORD.slice(1).filter(x => x !== o).map(x => fem ? x[2] : x[0]), 1)]), optRom: rom, answer: right,
      explain: `${noun[0]} ${right} (${noun[1]} ${fem ? o[3] : o[1]}): el ordinal concuerda en género y lleva artículo como el nombre.${n === 1 ? ' El femenino de al-awwal es irregular: al-ūlā.' : ''}`, _gen: 'b-ord' };
  }
  if (Math.random() < 0.5) return { type: 'choice', prompt: `¿Cómo se dice «${UL.t('el {0}', UL.ord(n))}»?`, options: bxShuffle([o[0], ...bxPickN(AR_ORD.slice(1).filter(x => x !== o).map(x => x[0]), 3)]), optRom: rom, answer: o[0], explain: `${o[0]} (${o[1]}); femenino: ${o[2]} (${o[3]}).`, _gen: 'b-ord' };
  return { type: 'choice', prompt: '¿Qué número es?', sentence: o[0], rom: o[1], options: bxOpts(UL.ord(n), AR_ORD.slice(1).map((x, i) => UL.ord(i + 1))), answer: UL.ord(n), explain: `${o[0]} (${o[1]}) = ${UL.ord(n)}`, _gen: 'b-ord' };
}

/* Preposiciones de lugar con dibujo: una pelota y una caja */
function placeSvg(k) {
  const box = (x, y) => `<rect x="${x}" y="${y}" width="56" height="44" rx="3" fill="#C9A06A" stroke="#7A5A33" stroke-width="2"/><path d="M${x} ${y + 12}H${x + 56}" stroke="#7A5A33" stroke-width="1.5"/>`;
  const ball = (x, y, op = 1) => `<circle cx="${x}" cy="${y}" r="11" fill="#C0392B" opacity="${op}"/><path d="M${x - 7} ${y - 3}a8 8 0 0 1 9 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
  const floor = '<path d="M6 106H154" stroke="#B8B2A6" stroke-width="2"/>';
  const scenes = {
    sur: box(52, 62) + ball(80, 51), dans: `<rect x="52" y="50" width="56" height="56" rx="3" fill="#E8D3B0" stroke="#7A5A33" stroke-width="2"/>${ball(80, 86)}<path d="M52 50L40 38M108 50L120 38" stroke="#7A5A33" stroke-width="2"/>`,
    sous: `<rect x="40" y="44" width="80" height="8" rx="2" fill="#8A6A50"/><path d="M46 52V106M114 52V106" stroke="#8A6A50" stroke-width="5"/>${ball(80, 95)}`,
    devant: box(52, 50) + ball(80, 95), derriere: ball(80, 54, .9) + box(52, 62), cote: box(30, 62) + ball(118, 95),
    entre: box(8, 62) + box(96, 62) + ball(80, 95), audessus: box(52, 62) + ball(80, 22) + '<path d="M80 36V54" stroke="#B8B2A6" stroke-width="1.5" stroke-dasharray="3 3"/>'
  };
  return `<svg class="place" viewBox="0 0 160 112" width="220" height="154" role="img" aria-label="Una pelota y una caja">${floor}${scenes[k]}</svg>`;
}
const FR_PLACE = { sur: 'sur', dans: 'dans', sous: 'sous', devant: 'devant', derriere: 'derrière', cote: 'à côté de', entre: 'entre', audessus: 'au-dessus de' };
const AR_PLACE = { sur: ['عَلى', 'ʿalā'], dans: ['في', 'fī'], sous: ['تَحْتَ', 'taḥta'], devant: ['أَمامَ', 'amāma'], derriere: ['خَلْفَ', 'khalfa'], cote: ['بِجانِبِ', 'bi-jānibi'], entre: ['بَيْنَ', 'bayna'], audessus: ['فَوْقَ', 'fawqa'] };
const PLACE_ES = { sur: 'encima de (tocando)', dans: 'dentro de', sous: 'debajo de', devant: 'delante de', derriere: 'detrás de', cote: 'al lado de', entre: 'entre', audessus: 'por encima de (sin tocar)' };
const FR_PLACE_MAS = [['La pharmacie est ___ la banque. (enfrente de)', 'en face de'], ['La gare est ___ du centre. (lejos)', 'loin'], ['J’habite ___ du métro. (cerca)', 'près'],
  ['Les toilettes sont ___ du couloir. (al fondo)', 'au fond'], ['La statue est ___ de la place. (en medio)', 'au milieu'], ['Tournez ___ après le feu. (a la izquierda)', 'à gauche'], ['Je dors ___ mes parents ce soir. (en casa de)', 'chez']];
function frPrepEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  if (more && Math.random() < 0.55) {
    const [s, a] = pick(FR_PLACE_MAS);
    return { type: 'gap', prompt: 'Completa con la expresión de lugar.', sentence: s, options: bxOpts(a, FR_PLACE_MAS.map(x => x[1])), answer: a, explain: a === 'chez' ? '«Chez» + persona = en casa de.' : '«Loin de», «près de» y «au fond de» llevan «de», que se contrae: du centre.', _gen: 'b-prep' };
  }
  const keys = Object.keys(FR_PLACE).filter(k => more || k !== 'audessus'), k = pick(keys);
  return { type: 'choice', prompt: '¿Dónde está la pelota?', pic: placeSvg(k), sentence: `La balle est ___ ${k === 'entre' ? 'les deux boîtes' : k === 'sous' ? 'la table' : 'la boîte'}.`,
    options: bxOpts(FR_PLACE[k], keys.map(x => FR_PLACE[x])), answer: FR_PLACE[k], explain: `${FR_PLACE[k]} = ${PLACE_ES[k]}.${k === 'audessus' ? ' «Sur» es con contacto; «au-dessus de», sin tocar.' : ''}`, _gen: 'b-prep' };
}
function arPrepEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  const keys = Object.keys(AR_PLACE).filter(k => more || !['audessus', 'entre'].includes(k)), k = pick(keys), [w, tr] = AR_PLACE[k];
  const rom = Object.fromEntries(Object.values(AR_PLACE));
  return { type: 'choice', prompt: '¿Dónde está la pelota?', pic: placeSvg(k), sentence: k === 'entre' ? 'الكُرةُ ___ الصُّنْدُوقَيْن' : k === 'sous' ? 'الكُرةُ ___ الطّاوِلة' : 'الكُرةُ ___ الصُّنْدُوق', rom: k === 'entre' ? 'al-kura … aṣ-ṣundūqayn' : k === 'sous' ? 'al-kura … aṭ-ṭāwila' : 'al-kura … aṣ-ṣundūq',
    options: bxOpts(w, keys.map(x => AR_PLACE[x][0])), optRom: rom, answer: w, tr: UL.ph('La pelota está {0} {1}.', PLACE_ES[k], k === 'entre' ? 'las dos cajas' : k === 'sous' ? 'la mesa' : 'la caja'),
    explain: `${w} (${tr}) = ${PLACE_ES[k]}.${k === 'audessus' ? ' «ʿAlā» es con contacto; «fawqa», por encima sin tocar.' : ''}`, _gen: 'b-prep' };
}

/* ---------- Registro de temas ---------- */
const BASICS = {
  fr: [
    { id: 'b-num', name: 'Números', desc: 'Del 0 al 100 / cifras grandes', gen: frNumEx },
    { id: 'b-time', name: 'La hora', desc: 'Reloj de agujas / horario de 24 horas', gen: frTimeEx },
    { id: 'b-dias', name: 'Días, meses y fechas', desc: 'Semana, meses, estaciones / fechas y expresiones de tiempo', gen: frDiasEx },
    { id: 'b-col', name: 'Colores', desc: 'Los colores / concordancia y matices', gen: frColEx },
    { id: 'b-sal', name: 'Saludos y cortesía', desc: 'Lo básico / qué decir en cada situación', gen: frSalEx },
    { id: 'b-preg', name: 'Palabras para preguntar', desc: 'qui, où, quand… / d’où, depuis quand…', gen: frPregEx },
    { id: 'b-fam', name: 'Familia', desc: 'La familia cercana / la política y la extensa', gen: c => vocabFr(tierItems(BX_FR.familia, c), 'b-fam') },
    { id: 'b-cuerpo', name: 'El cuerpo', desc: 'Lo principal / más detalle', gen: c => vocabFr(tierItems(BX_FR.cuerpo, c), 'b-cuerpo') },
    { id: 'b-comida', name: 'Comida y bebida', desc: 'Lo básico / la compra completa', gen: c => vocabFr(tierItems(BX_FR.comida, c), 'b-comida') },
    { id: 'b-ropa', name: 'Ropa', desc: 'Prendas básicas / complementos', gen: c => vocabFr(tierItems(BX_FR.ropa, c), 'b-ropa') },
    { id: 'b-casa', name: 'La casa', desc: 'Habitaciones y muebles / partes y aparatos', gen: c => vocabFr(tierItems(BX_FR.casa, c), 'b-casa') },
    { id: 'b-tiempo', name: 'El tiempo que hace', desc: 'Il fait beau, il pleut… / fenómenos y parte meteorológico', gen: c => vocabFr(tierItems(BX_FR.tiempo, c), 'b-tiempo') },
    { id: 'b-prof', name: 'Profesiones', desc: 'Las más comunes y su femenino', gen: frProfEx },
    { id: 'b-pais', name: 'Países y nacionalidades', desc: 'Con su femenino y en / au / aux', gen: frPaisEx },
    { id: 'b-ord', name: 'Ordinales', desc: 'premier… dixième / vingt et unième, centième', gen: frOrdEx },
    { id: 'b-prep', name: 'Dónde está', desc: 'sur, sous, devant… / en face de, loin de, chez', gen: frPrepEx }
  ],
  ar: [
    { id: 'b-num', name: 'Números', desc: 'Del 0 al 100 y sus cifras / centenas y millares', gen: arNumEx },
    { id: 'b-time', name: 'La hora', desc: 'En punto, y cuarto, y media / y veinte, menos cuarto…', gen: arTimeEx },
    { id: 'b-dias', name: 'Días, meses y estaciones', desc: 'Semana y meses / expresiones de tiempo y meses del Levante', gen: arDiasEx },
    { id: 'b-col', name: 'Colores', desc: 'Masculino y femenino: aḥmar / ḥamrāʾ', gen: arColEx },
    { id: 'b-sal', name: 'Saludos y cortesía', desc: 'Saludos y sus respuestas / fórmulas sociales', gen: arSalEx },
    { id: 'b-preg', name: 'Palabras para preguntar', desc: 'man, ayna, matā… / min ayna, bi-kam…', gen: arPregEx },
    { id: 'b-fam', name: 'Familia', desc: 'La familia cercana / primos, nietos…', gen: c => vocabAr(tierItems(BX_AR.familia, c), 'b-fam') },
    { id: 'b-cuerpo', name: 'El cuerpo', desc: 'Lo principal / más detalle', gen: c => vocabAr(tierItems(BX_AR.cuerpo, c), 'b-cuerpo') },
    { id: 'b-comida', name: 'Comida y bebida', desc: 'Lo básico / la compra completa', gen: c => vocabAr(tierItems(BX_AR.comida, c), 'b-comida') },
    { id: 'b-ropa', name: 'Ropa', desc: 'Prendas básicas / complementos', gen: c => vocabAr(tierItems(BX_AR.ropa, c), 'b-ropa') },
    { id: 'b-casa', name: 'La casa', desc: 'Habitaciones y muebles / partes y aparatos', gen: c => vocabAr(tierItems(BX_AR.casa, c), 'b-casa') },
    { id: 'b-tiempo', name: 'El tiempo que hace', desc: 'Calor, frío, lluvia / fenómenos', gen: c => vocabAr(tierItems(BX_AR.tiempo, c), 'b-tiempo') },
    { id: 'b-prof', name: 'Profesiones', desc: 'Las más comunes y su femenino', gen: arProfEx },
    { id: 'b-pais', name: 'Países y nacionalidades', desc: 'El país y su gentilicio en -iyy', gen: arPaisEx },
    { id: 'b-ord', name: 'Ordinales', desc: 'al-awwal… al-ʿāshir / concordancia', gen: arOrdEx },
    { id: 'b-prep', name: 'Dónde está', desc: 'ʿalā, fī, taḥta… / bayna, fawqa', gen: arPrepEx }
  ]
};
if (typeof PRACTICE_TOPICS !== 'undefined') {
  for (const lang of Object.keys(BASICS)) {
    PRACTICE_TOPICS[lang] = PRACTICE_TOPICS[lang] || [];
    for (const t of BASICS[lang]) if (!PRACTICE_TOPICS[lang].some(x => x.id === t.id)) PRACTICE_TOPICS[lang].push(Object.assign({ basic: true }, t));
  }
}
