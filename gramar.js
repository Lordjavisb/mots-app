/* Gramática a la carta en árabe: conjugación (forma I y derivadas), concordancia y plurales, y el dual.
   Ejercicios generados al momento, con vocales completas. */
(() => {
  const P = [
    { k: 'ana', ar: 'أَنا', es: 'yo', pre: 'أ' }, { k: 'anta', ar: 'أَنْتَ', es: 'tú (m.)', pre: 'ت' }, { k: 'anti', ar: 'أَنْتِ', es: 'tú (f.)', pre: 'ت' },
    { k: 'huwa', ar: 'هُوَ', es: 'él', pre: 'ي' }, { k: 'hiya', ar: 'هِيَ', es: 'ella', pre: 'ت' }, { k: 'nahnu', ar: 'نَحْنُ', es: 'nosotros', pre: 'ن' },
    { k: 'antum', ar: 'أَنْتُمْ', es: 'vosotros', pre: 'ت' }, { k: 'hum', ar: 'هُمْ', es: 'ellos', pre: 'ي' }];
  const PAST = { ana: 'ْتُ', anta: 'ْتَ', anti: 'ْتِ', huwa: 'َ', hiya: 'َتْ', nahnu: 'ْنا', antum: 'ْتُمْ', hum: 'وا' };
  const V1 = [
    { es: 'escribir', p: 'كَتَب', s: 'كْتُب', o: 'رِسالَةً' }, { es: 'estudiar', p: 'دَرَس', s: 'دْرُس', o: 'العَرَبِيَّةَ' },
    { es: 'beber', p: 'شَرِب', s: 'شْرَب', o: 'الشّايَ' }, { es: 'entender', p: 'فَهِم', s: 'فْهَم', o: 'الدَّرْسَ' },
    { es: 'abrir', p: 'فَتَح', s: 'فْتَح', o: 'البابَ' }, { es: 'trabajar', p: 'عَمِل', s: 'عْمَل', o: 'في المَكْتَبِ' },
    { es: 'vivir', p: 'سَكَن', s: 'سْكُن', o: 'في عَمّانَ' }, { es: 'volver', p: 'رَجَع', s: 'رْجِع', o: 'إِلى البَيْتِ' },
    { es: 'ir', p: 'ذَهَب', s: 'ذْهَب', o: 'إِلى السّوقِ' }, { es: 'sentarse', p: 'جَلَس', s: 'جْلِس', o: 'هُنا' }];
  const VD = [
    { f: 'II', es: 'enseñar', p: 'دَرَّس', s: 'دَرِّس', v: 'ُ', o: 'العَرَبِيَّةَ' }, { f: 'II', es: 'limpiar', p: 'نَظَّف', s: 'نَظِّف', v: 'ُ', o: 'البَيْتَ' },
    { f: 'III', es: 'ayudar', p: 'ساعَد', s: 'ساعِد', v: 'ُ', o: 'جارَنا' }, { f: 'III', es: 'viajar', p: 'سافَر', s: 'سافِر', v: 'ُ', o: 'إِلى دِمَشْقَ' },
    { f: 'IV', es: 'enviar', p: 'أَرْسَل', s: 'رْسِل', v: 'ُ', o: 'رِسالَةً' }, { f: 'IV', es: 'cerrar', p: 'أَغْلَق', s: 'غْلِق', v: 'ُ', o: 'البابَ' },
    { f: 'V', es: 'aprender', p: 'تَعَلَّم', s: 'تَعَلَّم', v: 'َ', o: 'العَرَبِيَّةَ' }, { f: 'V', es: 'hablar', p: 'تَكَلَّم', s: 'تَكَلَّم', v: 'َ', o: 'مَعَ المُديرِ' },
    { f: 'VI', es: 'colaborar', p: 'تَعاوَن', s: 'تَعاوَن', v: 'َ', o: 'مَعَ الجيرانِ' },
    { f: 'VIII', es: 'esperar', p: 'اِنْتَظَر', s: 'نْتَظِر', v: 'َ', o: 'الباصَ' }, { f: 'VIII', es: 'reunirse', p: 'اِجْتَمَع', s: 'جْتَمِع', v: 'َ', o: 'مَعَ الفَريقِ' },
    { f: 'X', es: 'usar', p: 'اِسْتَعْمَل', s: 'سْتَعْمِل', v: 'َ', o: 'الحاسوبَ' }, { f: 'X', es: 'recibir', p: 'اِسْتَقْبَل', s: 'سْتَقْبِل', v: 'َ', o: 'الضُّيوفَ' }];
  const T = [
    { k: 'madi', es: 'pasado', adv: 'أَمْسِ', ex: 'Pasado: raíz + sufijo de persona (ـْتُ yo, ـْتَ tú, ـَتْ ella, ـْنا nosotros, ـوا ellos).' },
    { k: 'mud', es: 'presente', adv: 'كُلَّ يَوْمٍ', ex: 'Presente: prefijo de persona (أَـ yo, تَـ tú y ella, يَـ él, نَـ nosotros) y ـُ final; ـينَ para «tú» femenino y ـونَ en plural.' },
    { k: 'fut', es: 'futuro', adv: 'غَدًا', ex: 'Futuro: سَـ + presente.' },
    { k: 'lam', es: 'pasado negativo', adv: 'أَمْسِ', ex: 'Pasado negativo: لَمْ + presente apocopado (sukūn al final; ـي y ـوا sin la ن).' },
    { k: 'la', es: 'presente negativo', adv: 'كُلَّ يَوْمٍ', ex: 'Presente negativo: لا + presente, sin cambios.' }];
  const past = (v, pk) => { const suf = PAST[pk]; return v.p.endsWith('ن') && suf === 'ْنا' ? v.p + 'ّا' : v.p + suf; };
  const pres = (v, pr, end) => pr.pre + (v.v || 'َ') + v.s + end;
  function conj(v, pr, t) {
    const pk = pr.k, pl = pk === 'antum' || pk === 'hum';
    if (t === 'madi') return past(v, pk);
    const ind = pres(v, pr, pk === 'anti' ? 'ينَ' : pl ? 'ونَ' : 'ُ');
    if (t === 'mud') return ind;
    if (t === 'fut') return 'سَ' + ind;
    if (t === 'la') return 'لا ' + ind;
    return 'لَمْ ' + pres(v, pr, pk === 'anti' ? 'ي' : pl ? 'وا' : 'ْ');
  }
  const lab = (pr, t) => `${pr.es} · ${t.es}`;
  function genArConj(tier) {
    const derived = tier === 'mas';
    const v = pick(derived ? VD : V1), pr = pick(P), t = pick(T), ans = conj(v, pr, t.k);
    const formNote = v.f ? ' ' + UL.t(`Forma ${v.f}: pasado ${v.p}َ, presente ${'ي' + v.v + v.s}ُ.`) : '', tex = UL.t(t.ex);
    const pool = shuffle(P.flatMap(p2 => T.map(t2 => ({ p: p2, t: t2, f: conj(v, p2, t2.k) }))).filter(x => x.f !== ans && (x.t === t || x.p === pr)));
    const seen = new Set([ans]), opts = [];
    for (const x of pool) { if (!seen.has(x.f)) { seen.add(x.f); opts.push(x); } if (opts.length === 3) break; }
    const kind = pick(['form', 'form', 'gap', 'gap', 'id']);
    const tr = [v.es, pr.es, t.es].map(x => UL.t(x)).join(' · ');
    if (kind === 'id') {
      const labs = shuffle(P.flatMap(p2 => T.map(t2 => ({ p: p2, t: t2 })))).filter(x => conj(v, x.p, x.t.k) !== ans && (x.t === t || x.p === pr));
      const ol = [...new Set(labs.map(x => lab(x.p, x.t)))].slice(0, 3);
      return { type: 'choice', prompt: '¿Qué persona y qué tiempo son?', sentence: ans, options: [lab(pr, t), ...ol], answer: lab(pr, t), explain: `${ans}: ${tr}. ${tex}${formNote}`, _gen: 'arconj' };
    }
    if (kind === 'gap') {
      /* Solo otras personas del mismo tiempo: con أَمْسِ o كُلَّ يَوْمٍ, otro tiempo de la misma persona también sería correcto.
         Ante un objeto con artículo, la forma toma vocal de enlace (فَتَحَتِ البابَ, لَمْ أَشْرَبِ الشّايَ, فَتَحْتُمُ البابَ) */
      const link = f => /^ال/.test(v.o) ? f.replace(/تُمْ$/, 'تُمُ').replace(/ْ$/, 'ِ') : f;
      const same = []; const seen2 = new Set([ans]);
      for (const x of shuffle(P.map(p2 => conj(v, p2, t.k)))) { if (!seen2.has(x)) { seen2.add(x); same.push(x); } if (same.length === 3) break; }
      return { type: 'gap', prompt: `Completa en ${t.es}.`, sentence: `${pr.ar} ___ ${v.o} ${t.adv}.`, options: [link(ans), ...same.map(link)], answer: link(ans), tr, explain: `${tex}${formNote}${link(ans) !== ans ? ' ' + UL.t('Ante el artículo, la forma toma una vocal de enlace.') : ''}`, _gen: 'arconj' };
    }
    return { type: 'choice', prompt: `Conjuga «${v.es}» con ${pr.ar} (${pr.es}) en ${t.es}.`, options: [ans, ...opts.map(x => x.f)], answer: ans, explain: `${tex}${formNote}`, _gen: 'arconj' };
  }

  /* Concordancia y plurales */
  const N = [
    { sg: 'كِتاب', pl: 'كُتُب', g: 'm', h: 0, es: 'libro', esp: 'libros', eg: 'm' }, { sg: 'بَيْت', pl: 'بُيوت', g: 'm', h: 0, es: 'casa', esp: 'casas', eg: 'f' },
    { sg: 'مَدينَة', pl: 'مُدُن', g: 'f', h: 0, es: 'ciudad', esp: 'ciudades', eg: 'f' }, { sg: 'سَيّارَة', pl: 'سَيّارات', g: 'f', h: 0, es: 'coche', esp: 'coches', eg: 'm' },
    { sg: 'شارِع', pl: 'شَوارِع', g: 'm', h: 0, es: 'calle', esp: 'calles', eg: 'f', dip: 1 }, { sg: 'قَلَم', pl: 'أَقْلام', g: 'm', h: 0, es: 'bolígrafo', esp: 'bolígrafos', eg: 'm' },
    { sg: 'مَدْرَسَة', pl: 'مَدارِس', g: 'f', h: 0, es: 'escuela', esp: 'escuelas', eg: 'f', dip: 1 }, { sg: 'وَلَد', pl: 'أَوْلاد', g: 'm', h: 1, es: 'chico', esp: 'chicos', eg: 'm' },
    { sg: 'طالِب', pl: 'طُلّاب', g: 'm', h: 1, es: 'estudiante', esp: 'estudiantes', eg: 'm' }, { sg: 'رَجُل', pl: 'رِجال', g: 'm', h: 1, es: 'hombre', esp: 'hombres', eg: 'm' },
    { sg: 'بِنْت', pl: 'بَنات', g: 'f', h: 1, es: 'chica', esp: 'chicas', eg: 'f' }, { sg: 'صَديق', pl: 'أَصْدِقاء', g: 'm', h: 1, es: 'amigo', esp: 'amigos', eg: 'm', dip: 1 }];
  const A = [
    { m: 'كَبير', f: 'كَبيرَة', pl: 'كِبار', es: ['grande', 'grande', 'grandes', 'grandes'] }, { m: 'صَغير', f: 'صَغيرَة', pl: 'صِغار', es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'] },
    { m: 'جَديد', f: 'جَديدَة', pl: 'جُدُد', es: ['nuevo', 'nueva', 'nuevos', 'nuevas'] }, { m: 'طَويل', f: 'طَويلَة', pl: 'طِوال', es: ['largo', 'larga', 'largos', 'largas'], esH: ['alto', 'alta', 'altos', 'altas'] },
    { m: 'جَميل', f: 'جَميلَة', pl: null, es: ['bonito', 'bonita', 'bonitos', 'bonitas'], esH: ['guapo', 'guapa', 'guapos', 'guapas'] }, { m: 'قَديم', f: 'قَديمَة', pl: null, es: ['viejo', 'vieja', 'viejos', 'viejas'] }];
  const tan = w => w + 'ٌ';
  const fpl = a => a.f.replace(/َ?ة$/, '') + 'ات';
  function agree(n, plural, a) {
    if (!plural) return n.g === 'f' ? a.f : a.m;
    if (!n.h) return a.f;
    return n.g === 'f' ? fpl(a) : a.pl;
  }
  const rule = (n, plural) => !plural ? `${n.sg} es ${n.g === 'f' ? 'femenino' : 'masculino'}: adjetivo en ${n.g === 'f' ? 'femenino' : 'masculino'} singular.`
    : !n.h ? `${n.pl} es plural de cosa: el adjetivo va en femenino singular.`
    : n.g === 'f' ? `${n.pl} son personas en femenino: adjetivo en plural femenino, ـات (también se admite el plural roto: بَناتٌ صِغارٌ).` : `${n.pl} son personas en masculino: adjetivo en plural (aquí, plural roto).`;
  function genArAdj(tier) {
    const kind = pick(tier === 'mas' ? ['agree-pl', 'agree-pl', 'agree-pl', 'plural', 'meaning'] : ['agree-sg', 'agree-sg', 'def', 'plural', 'meaning']);
    if (kind === 'plural' || kind === 'meaning') {
      const n = pick(N), others = shuffle(N.filter(x => x !== n)).slice(0, 3);
      if (kind === 'plural') return { type: 'choice', prompt: `¿Cuál es el plural de «${n.sg}» (${n.es})?`, options: [n.pl, ...others.map(x => x.pl)], answer: n.pl, explain: `${n.sg} → ${n.pl}. La mayoría de plurales árabes son «rotos»: cambian las vocales de dentro y hay que aprenderlos con la palabra.`, _gen: 'aradj' };
      return { type: 'choice', prompt: '¿Qué significa?', sentence: n.pl, options: [n.esp, ...others.map(x => x.esp)], answer: n.esp, explain: `${n.pl} es el plural de ${n.sg} (${n.es}).`, _gen: 'aradj' };
    }
    if (kind === 'def') {
      const n = pick(N), a = pick(n.h ? A.filter(x => x.m !== 'قَديم') : A), adj = n.g === 'f' ? a.f : a.m, esA = ((n.h && a.esH) || a.es)[n.eg === 'f' ? 1 : 0];
            const SUNL = 'تثدذرزسشصضطظلن', al = w => 'ال' + (SUNL.includes(w[0]) ? w[0] + 'ّ' + w.slice(1) : w);
      const opts = [`${al(n.sg)}ُ ${al(adj)}ُ`, `${al(n.sg)}ُ ${adj}ٌ`, `${n.sg}ٌ ${adj}ٌ`, `${n.sg}ٌ ${al(adj)}ُ`];
      const which = pick([0, 1, 2]);
      const fe = n.eg === 'f', np = UL.np(n.es, esA);
      const es = [UL.t(fe ? 'la {0}' : 'el {0}', np), UL.ph(fe ? 'la {0} es {1}' : 'el {0} es {1}', n.es, esA), UL.t(fe ? 'una {0}' : 'un {0}', np)][which];
      return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: opts, answer: opts[which], explain: 'Si el adjetivo acompaña al nombre, copia su artículo: البَيْتُ الكَبيرُ (la casa grande). Si no lo lleva, es el predicado: البَيْتُ كَبيرٌ (la casa es grande). Sin artículo los dos: un nombre con su adjetivo.', _gen: 'aradj' };
    }
    const plural = kind === 'agree-pl';
    let n, a;
    do { n = pick(N); a = pick(A); } while ((plural && n.h && n.g === 'm' && !a.pl) || (n.h && a.m === 'قَديم') || (!n.h && a.m === 'طَويل' && !['شارِع', 'كِتاب', 'قَلَم', 'سَيّارَة'].includes(n.sg)));
    const ans = tan(agree(n, plural, a));
    /* Con personas en femenino plural, el plural roto (بَناتٌ كِبارٌ) también es correcto: no se ofrece como distractor */
    const cand = [a.m, a.f, plural && n.h && n.g === 'f' ? null : a.pl, fpl(a)].filter(Boolean).map(tan);
    const opts = [ans, ...shuffle([...new Set(cand)].filter(x => x !== ans))].slice(0, 4);
    const noun = plural ? (n.dip ? n.pl + 'ُ' : tan(n.pl)) : tan(n.sg);
    const esA = ((n.h && a.esH) || a.es)[(plural ? 2 : 0) + (n.eg === 'f' ? 1 : 0)];
    const tr = plural ? UL.t('Aquí hay {0}.', UL.np(n.esp, esA)) : UL.t(n.eg === 'f' ? 'Aquí hay una {0}.' : 'Aquí hay un {0}.', UL.np(n.es, esA));
    return { type: 'gap', sentence: `هُنا ${noun} ___.`, options: opts, answer: ans, tr, explain: rule(n, plural), _gen: 'aradj' };
  }

  /* El dual */
  const D = [
    { sg: 'كِتاب', pl: 'كُتُب', es: 'libro', esp: 'libros' }, { sg: 'بَيْت', pl: 'بُيوت', es: 'casa', esp: 'casas' }, { sg: 'مَدينَة', pl: 'مُدُن', es: 'ciudad', esp: 'ciudades' },
    { sg: 'سَيّارَة', pl: 'سَيّارات', es: 'coche', esp: 'coches' }, { sg: 'وَلَد', pl: 'أَوْلاد', es: 'chico', esp: 'chicos' }, { sg: 'بِنْت', pl: 'بَنات', es: 'chica', esp: 'chicas' },
    { sg: 'قَلَم', pl: 'أَقْلام', es: 'bolígrafo', esp: 'bolígrafos' }, { sg: 'رِسالَة', pl: 'رَسائِل', es: 'carta', esp: 'cartas' }, { sg: 'صَديق', pl: 'أَصْدِقاء', es: 'amigo', esp: 'amigos' }];
  const stem = n => n.sg.endsWith('ة') ? n.sg.slice(0, -1) + 'ت' : n.sg;
  const nom = n => stem(n) + 'انِ', obl = n => stem(n) + 'َيْنِ';
  const FR = [
    { ar: 'عِنْدي ___.', es: 'Tengo dos {p}.', c: 'nom', why: 'Con عِنْدي lo que se tiene es el sujeto: dual en ـانِ.' },
    { ar: 'رَأَيْتُ ___ في السّوقِ.', es: 'Vi dos {p} en el mercado.', c: 'obl', why: 'Es el objeto del verbo: dual en ـَيْنِ.' },
    { ar: 'تَكَلَّمْنا عَنْ ___.', es: 'Hablamos de dos {p}.', c: 'obl', why: 'Tras una preposición (عَنْ), dual en ـَيْنِ.' },
    { ar: 'في الصّورَةِ ___.', es: 'En la foto hay dos {p}.', c: 'nom', why: 'Lo que hay es el sujeto de la frase: dual en ـانِ.' }];
  function genArDual() {
    const n = pick(D), kind = pick(['frame', 'frame', 'frame', 'form', 'meaning']);
    const tip = n.sg.endsWith('ة') ? ' La ة pasa a ت antes de la terminación.' : '';
    if (kind === 'form') return { type: 'choice', prompt: `¿Cómo se dice «dos ${n.esp}» como sujeto?`, options: [nom(n), obl(n), n.pl + (n.pl.endsWith('ء') || n.pl === 'رَسائِل' ? 'ُ' : 'ٌ'), n.sg + 'ٌ'], answer: nom(n), explain: `Dual en ـانِ como sujeto; ـَيْنِ como objeto o tras preposición.${tip} No hace falta el número 2.`, _gen: 'ardual' };
    if (kind === 'meaning') { const o = shuffle(D.filter(x => x !== n)).slice(0, 2); return { type: 'choice', prompt: '¿Qué significa?', sentence: obl(n), options: [`dos ${n.esp}`, `${n.esp}`, ...o.map(x => `dos ${x.esp}`)], answer: `dos ${n.esp}`, explain: `${obl(n)}: dual de ${n.sg} (objeto o tras preposición).${tip}`, _gen: 'ardual' }; }
    const f = pick(FR), ans = f.c === 'nom' ? nom(n) : obl(n);
    const dip = n.pl.endsWith('ء') || n.pl === 'رَسائِل';
    const plw = n.pl + (dip ? (f.c === 'nom' ? 'ُ' : 'َ') : f.c === 'nom' ? 'ٌ' : n.pl.endsWith('ات') ? 'ٍ' : 'ًا');
    const opts = [nom(n), obl(n), n.sg + (f.c === 'nom' ? 'ٌ' : n.sg.endsWith('ة') ? 'ً' : 'ًا'), plw];
    return { type: 'gap', sentence: f.ar, options: [...new Set(opts)], answer: ans, tr: UL.t(f.es).replace('{p}', UL.t(n.esp)), explain: f.why + tip, _gen: 'ardual' };
  }

  const topics = PRACTICE_TOPICS.ar, at = topics.findIndex(t => t.id === 'pron') + 1;
  topics.splice(at, 0,
    { id: 'arconj', name: 'Conjugación', desc: 'Pasado, presente, futuro y negación', tiers: ['Forma I: verbos básicos como كَتَبَ, شَرِبَ, ذَهَبَ', 'Formas derivadas II, III, IV, V, VI, VIII y X'], gen: cfg => genArConj(cfg.tier) },
    { id: 'aradj', name: 'Adjetivos y plurales', desc: 'Concordancia, artículo y plurales rotos', tiers: ['Masculino y femenino, artículo y plurales más frecuentes', 'Concordancia en plural: personas y cosas'], gen: cfg => genArAdj(cfg.tier) },
    { id: 'ardual', name: 'El dual', desc: 'Dos libros, dos ciudades: las terminaciones del dual', gen: () => genArDual() });
  window.genArConj = genArConj; window.genArAdj = genArAdj; window.genArDual = genArDual;
})();

/* Más gramática árabe a la carta: negación, iḍāfa, preposiciones con pronombres, y كانَ / إِنَّ con sus hermanas.
   Cada ejercicio es un hueco con cuatro opciones vocalizadas y la traducción en el enunciado.
   [frase con ___, respuesta, distractores, explicación, traducción] */
const GA_BANK = {
 "ar-neg": [
  [
   "أَنا ___ أَشْرَبُ القَهْوَةَ.",
   "لا",
   [
    "لَمْ",
    "لَنْ",
    "لَيْسَ"
   ],
   "Presente negativo: لا + presente, sin cambios en el verbo.",
   "No bebo café."
  ],
  [
   "هُوَ ___ يَذْهَبْ إِلى المَدْرَسَةِ أَمْسِ.",
   "لَمْ",
   [
    "لا",
    "لَنْ",
    "لَيْسَ"
   ],
   "Pasado negativo: لَمْ + presente apocopado (يَذْهَبْ, con sukūn final).",
   "Ayer no fue a la escuela."
  ],
  [
   "___ أُسافِرَ غَدًا.",
   "لَنْ",
   [
    "لَمْ",
    "لا",
    "ما"
   ],
   "Futuro negativo: لَنْ + presente con fatḥa final: أُسافِرَ.",
   "Mañana no viajaré."
  ],
  [
   "البَيْتُ ___ كَبيرًا.",
   "لَيْسَ",
   [
    "لا",
    "لَمْ",
    "لَنْ"
   ],
   "Una frase sin verbo se niega con لَيْسَ, y el predicado pasa a acusativo: كَبيرًا.",
   "La casa no es grande."
  ],
  [
   "هِيَ ___ في البَيْتِ.",
   "لَيْسَتْ",
   [
    "لَيْسَ",
    "لا",
    "لَمْ"
   ],
   "لَيْسَ concuerda con el sujeto: con «ella», لَيْسَتْ.",
   "Ella no está en casa."
  ],
  [
   "نَحْنُ ___ طُلّابًا.",
   "لَسْنا",
   [
    "لَيْسَ",
    "لَيْسوا",
    "لا"
   ],
   "لَيْسَ se conjuga como un pasado: «nosotros», لَسْنا.",
   "No somos estudiantes."
  ],
  [
   "أَنا ___ مُتْعَبًا.",
   "لَسْتُ",
   [
    "لَيْسَ",
    "لَسْنا",
    "لا"
   ],
   "«Yo»: لَسْتُ. El predicado va en acusativo: مُتْعَبًا.",
   "No estoy cansado."
  ],
  [
   "هُمْ ___ هُنا.",
   "لَيْسوا",
   [
    "لَيْسَ",
    "لَسْنا",
    "لَمْ"
   ],
   "«Ellos»: لَيْسوا.",
   "Ellos no están aquí."
  ],
  [
   "___ فَهِمْتُ السُّؤالَ.",
   "ما",
   [
    "لَمْ",
    "لَنْ",
    "لا"
   ],
   "ما + pasado también niega el pasado. Con لَمْ, el verbo iría en presente apocopado: لَمْ أَفْهَمْ.",
   "No entendí la pregunta."
  ],
  [
   "لَمْ ___ الرِّسالَةَ.",
   "أَكْتُبْ",
   [
    "أَكْتُبُ",
    "كَتَبْتُ",
    "أَكْتُبَ"
   ],
   "Tras لَمْ, presente apocopado: sukūn final, أَكْتُبْ.",
   "No escribí la carta."
  ],
  [
   "لَنْ ___ إِلى المَكْتَبِ.",
   "نَرْجِعَ",
   [
    "نَرْجِعُ",
    "نَرْجِعْ",
    "رَجَعْنا"
   ],
   "Tras لَنْ, presente con fatḥa final: نَرْجِعَ.",
   "No volveremos a la oficina."
  ],
  [
   "هُمْ لَمْ ___ الفيلْمَ.",
   "يُشاهِدوا",
   [
    "يُشاهِدونَ",
    "شاهَدوا",
    "يُشاهِدُ"
   ],
   "Con لَمْ, «ellos» pierde la ن final: يُشاهِدوا.",
   "No vieron la película."
  ],
  [
   "أَنْتِ لا ___ الحَقيقَةَ.",
   "تَعْرِفينَ",
   [
    "تَعْرِفي",
    "عَرَفْتِ",
    "تَعْرِفُ"
   ],
   "لا no cambia el verbo: «tú» femenino conserva ـينَ.",
   "Tú (f.) no sabes la verdad."
  ],
  [
   "أَنْتِ لَمْ ___ شَيْئًا.",
   "تَقولي",
   [
    "تَقولينَ",
    "تَقُلْ",
    "قُلْتِ"
   ],
   "Con لَمْ, «tú» femenino pierde la ن: تَقولي.",
   "Tú (f.) no dijiste nada."
  ],
  [
   "هُوَ لَمْ ___ شَيْئًا.",
   "يَقُلْ",
   [
    "يَقولُ",
    "يَقولَ",
    "قالَ"
   ],
   "Verbo hueco (قالَ): con لَمْ la vocal larga se acorta: يَقُلْ.",
   "Él no dijo nada."
  ],
  [
   "___ شَكَّ في ذٰلِكَ.",
   "لا",
   [
    "لَيْسَ",
    "لَمْ",
    "ما"
   ],
   "لا + nombre en acusativo sin tanwīn niega del todo: «no hay ninguna duda».",
   "No hay duda de eso."
  ],
  [
   "المَطْعَمُ ___ مَفْتوحًا اليَوْمَ.",
   "لَيْسَ",
   [
    "لا",
    "لَيْسَتْ",
    "لَنْ"
   ],
   "Frase sin verbo: لَيْسَ, masculino como المَطْعَمُ; el predicado, en acusativo.",
   "El restaurante no está abierto hoy."
  ],
  [
   "السَّيّارَةُ لَيْسَتْ ___.",
   "جَديدَةً",
   [
    "جَديدَةٌ",
    "جَديدٌ",
    "جَديدًا"
   ],
   "Tras لَيْسَ, el predicado va en acusativo y concuerda en género: جَديدَةً.",
   "El coche no es nuevo."
  ],
  [
   "___ تَفْتَحِ النّافِذَةَ!",
   "لا",
   [
    "لَنْ",
    "لَيْسَ",
    "ما"
   ],
   "Prohibición: لا + presente apocopado (تَفْتَحْ, que se lee تَفْتَحِ ante la palabra siguiente).",
   "¡No abras la ventana!"
  ],
  [
   "لا ___ هُنا، مِنْ فَضْلِكَ.",
   "تُدَخِّنْ",
   [
    "تُدَخِّنُ",
    "دَخَّنْتَ",
    "تُدَخِّنَ"
   ],
   "Prohibición: لا + presente apocopado, con sukūn final: تُدَخِّنْ.",
   "No fumes aquí, por favor."
  ]
 ],
 "ar-idafa": [
  [
   "هٰذا ___ المُديرِ.",
   "مَكْتَبُ",
   [
    "المَكْتَبُ",
    "مَكْتَبٌ",
    "مَكْتَبَ"
   ],
   "Primer término de la iḍāfa: sin artículo y sin tanwīn.",
   "Este es el despacho del director."
  ],
  [
   "ذَهَبْتُ إِلى ___ المَدينَةِ.",
   "وَسَطِ",
   [
    "الوَسَطِ",
    "وَسَطٍ",
    "وَسَطُ"
   ],
   "Sin artículo ni tanwīn; tras إِلى, en genitivo: وَسَطِ.",
   "Fui al centro de la ciudad."
  ],
  [
   "هٰذِهِ سَيّارَةُ ___.",
   "الطَّبيبِ",
   [
    "الطَّبيبُ",
    "طَبيبٌ",
    "الطَّبيبَ"
   ],
   "El segundo término va siempre en genitivo: الطَّبيبِ.",
   "Este es el coche del médico."
  ],
  [
   "قَرَأْتُ كِتابَ ___.",
   "أُسْتاذٍ",
   [
    "أُسْتاذٌ",
    "أُسْتاذًا",
    "الأُسْتاذُ"
   ],
   "Si el segundo término es indefinido, toda la iḍāfa lo es: genitivo con tanwīn, أُسْتاذٍ.",
   "Leí el libro de un profesor."
  ],
  [
   "أَيْنَ ___ السَّيّارَةِ؟",
   "مِفْتاحُ",
   [
    "المِفْتاحُ",
    "مِفْتاحٌ",
    "مِفْتاحِ"
   ],
   "El primer término es el sujeto: nominativo, sin artículo ni tanwīn.",
   "¿Dónde está la llave del coche?"
  ],
  [
   "هٰذا بَيْتُ ___.",
   "عائِلَتي",
   [
    "عائِلَةٍ",
    "عائِلَتُكَ",
    "العائِلَةُ"
   ],
   "Un posesivo (ـي) hace definido el segundo término: بَيْتُ عائِلَتي.",
   "Esta es la casa de mi familia."
  ],
  [
   "جامِعَةُ ___ قَريبَةٌ.",
   "عَمّانَ",
   [
    "عَمّانُ",
    "عَمّانٍ",
    "العَمّانِ"
   ],
   "Muchos nombres de ciudad son diptotos: en genitivo llevan fatḥa y no tanwīn: عَمّانَ.",
   "La Universidad de Amman está cerca."
  ],
  [
   "___ الطّالِبِ جَديدَةٌ.",
   "حَقيبَةُ",
   [
    "الحَقيبَةُ",
    "حَقيبَةٌ",
    "حَقيبَةً"
   ],
   "Primer término sin artículo ni tanwīn; su ة se pronuncia t: ḥaqībatu ṭ-ṭālib.",
   "La mochila del estudiante es nueva."
  ],
  [
   "مُديرُ ___ مَشْغولٌ.",
   "الشَّرِكَةِ",
   [
    "الشَّرِكَةُ",
    "شَرِكَةٌ",
    "الشَّرِكَةَ"
   ],
   "Segundo término en genitivo: الشَّرِكَةِ.",
   "El director de la empresa está ocupado."
  ],
  [
   "هٰذا بابُ بَيْتِ ___.",
   "جاري",
   [
    "جارٌ",
    "الجارُ",
    "جارًا"
   ],
   "Iḍāfa en cadena: todos los términos menos el último van sin artículo ni tanwīn; el último, en genitivo.",
   "Esta es la puerta de la casa de mi vecino."
  ],
  [
   "___ المَدْرَسَةِ في الِاجْتِماعِ.",
   "مُعَلِّمو",
   [
    "مُعَلِّمونَ",
    "المُعَلِّمونَ",
    "مُعَلِّمينَ"
   ],
   "El plural en ـونَ pierde la ن cuando es primer término: مُعَلِّمو المَدْرَسَةِ.",
   "Los profesores de la escuela están en la reunión."
  ],
  [
   "رَأَيْتُ ___ المُديرِ.",
   "سَيّارَةَ",
   [
    "سَيّارَةُ",
    "السَّيّارَةَ",
    "سَيّارَةً"
   ],
   "Primer término como complemento directo: acusativo (fatḥa), pero sin tanwīn ni artículo.",
   "Vi el coche del director."
  ],
  [
   "أُريدُ كَأْسَ ___.",
   "ماءٍ",
   [
    "ماءٌ",
    "ماءً",
    "الماءُ"
   ],
   "«Un vaso de agua»: segundo término indefinido, en genitivo con tanwīn: ماءٍ.",
   "Quiero un vaso de agua."
  ],
  [
   "هٰذِهِ ___ الأُسْبوعِ.",
   "نِهايَةُ",
   [
    "النِّهايَةُ",
    "نِهايَةٌ",
    "نِهايَةَ"
   ],
   "Primer término sin artículo ni tanwīn: نِهايَةُ الأُسْبوعِ.",
   "Este es el final de la semana."
  ],
  [
   "زُرْتُ بَيْتَ المُديرِ ___.",
   "الجَديدَ",
   [
    "جَديدًا",
    "الجَديدُ",
    "جَديدَ"
   ],
   "El adjetivo va detrás de toda la iḍāfa, con artículo porque es definida, y en el caso del término al que acompaña: الجَديدَ (la casa).",
   "Visité la casa nueva del director."
  ],
  [
   "___ الحَديقَةِ مُغْلَقَةٌ.",
   "بَوّابَةُ",
   [
    "البَوّابَةُ",
    "بَوّابَةٌ",
    "بَوّابَةً"
   ],
   "Primer término sin artículo ni tanwīn.",
   "La puerta del jardín está cerrada."
  ],
  [
   "نَحْنُ طُلّابُ ___ العَرَبِيَّةِ.",
   "اللُّغَةِ",
   [
    "اللُّغَةُ",
    "لُغَةٍ",
    "لُغَةُ"
   ],
   "Segundo término en genitivo y definido; el adjetivo العَرَبِيَّةِ concuerda con él.",
   "Somos estudiantes de lengua árabe."
  ],
  [
   "أَيْنَ ___ يا أَحْمَدُ؟",
   "مِفْتاحُكَ",
   [
    "المِفْتاحُكَ",
    "مِفْتاحُكِ",
    "مِفْتاحٌ"
   ],
   "Con un pronombre sufijo la palabra ya es definida y nunca lleva artículo. A Ahmad se le habla en masculino: ـكَ.",
   "¿Dónde está tu llave, Ahmad?"
  ],
  [
   "سافَرْتُ مَعَ ___ أَخي.",
   "زَوْجَةِ",
   [
    "الزَّوْجَةِ",
    "زَوْجَةٌ",
    "زَوْجَةٍ"
   ],
   "Tras مَعَ, genitivo; el primer término va sin artículo ni tanwīn: زَوْجَةِ أَخي.",
   "Viajé con la mujer de mi hermano."
  ],
  [
   "فَتَحْنا ___ البَيْتِ.",
   "نَوافِذَ",
   [
    "النَّوافِذَ",
    "نَوافِذُ",
    "نَوافِذًا"
   ],
   "Primer término sin artículo; como complemento directo, en acusativo: نَوافِذَ.",
   "Abrimos las ventanas de la casa."
  ]
 ],
 "ar-prep": [
  [
   "سَأَلْتُ المُديرَ وَتَكَلَّمْتُ ___.",
   "مَعَهُ",
   [
    "مَعَها",
    "مَعَهُمْ",
    "مَعي"
   ],
   "مَعَ + ـهُ: مَعَهُ, «con él» (el director).",
   "Pregunté al director y hablé con él."
  ],
  [
   "هٰذِهِ الرِّسالَةُ ___ يا سارَةُ.",
   "لَكِ",
   [
    "لَكَ",
    "لَها",
    "لي"
   ],
   "لِ + ـكِ: لَكِ, «para ti» en femenino.",
   "Esta carta es para ti, Sara."
  ],
  [
   "___ سَيّارَةٌ جَديدَةٌ.",
   "عِنْدي",
   [
    "عِنْدَكَ",
    "عِنْدَها",
    "عِنْدَنا"
   ],
   "Para «tener» se usa عِنْدَ + pronombre: عِنْدي, «tengo».",
   "Tengo un coche nuevo."
  ],
  [
   "الغُرْفَةُ كَبيرَةٌ، وَ___ سَريرانِ.",
   "فيها",
   [
    "فيهِ",
    "فيهِمْ",
    "فِيَّ"
   ],
   "في + ـها: فيها. Es femenino porque se refiere a الغُرْفَةُ.",
   "La habitación es grande y en ella hay dos camas."
  ],
  [
   "الكِتابُ مُفيدٌ؛ تَعَلَّمْتُ ___ كَثيرًا.",
   "مِنْهُ",
   [
    "مِنْها",
    "مِنّي",
    "مِنْهُمْ"
   ],
   "مِنْ + ـهُ: مِنْهُ, «de él» (el libro).",
   "El libro es útil; aprendí mucho de él."
  ],
  [
   "لا تَقْلَقْ ___.",
   "عَلَيَّ",
   [
    "عَلَيْهِ",
    "عَلَيْكَ",
    "عَلى"
   ],
   "عَلى + ـي se escribe عَلَيَّ: la ى pasa a ي con shadda.",
   "No te preocupes por mí."
  ],
  [
   "اِتَّصَلَتْ أُمّي وَسَأَلَتْ ___.",
   "عَنْكَ",
   [
    "عَنْكِ",
    "عَنْهُ",
    "عَنّي"
   ],
   "سَأَلَ عَنْ «preguntar por»; عَنْ + ـكَ: عَنْكَ.",
   "Llamó mi madre y preguntó por ti (m.)."
  ],
  [
   "أَرْسَلْتُ ___ رِسالَةً يا عَلِيُّ.",
   "إِلَيْكَ",
   [
    "إِلَيْكِ",
    "إِلَيْهِ",
    "إِلَيَّ"
   ],
   "إِلى + pronombre: la ى pasa a يْ: إِلَيْكَ.",
   "Te envié una carta, Ali."
  ],
  [
   "الأَطْفالُ في الحَديقَةِ، وَأُمُّهُمْ ___.",
   "مَعَهُمْ",
   [
    "مَعَهُ",
    "مَعَها",
    "مَعَنا"
   ],
   "مَعَ + ـهُمْ: مَعَهُمْ, «con ellos».",
   "Los niños están en el parque y su madre está con ellos."
  ],
  [
   "هٰذا القَلَمُ ___.",
   "لي",
   [
    "لَكَ",
    "لَهُ",
    "لَنا"
   ],
   "لِ + ـي: لي, «mío».",
   "Este bolígrafo es mío."
  ],
  [
   "شُكْرًا ___!",
   "لَكُمْ",
   [
    "لَكَ",
    "لَهُمْ",
    "لَنا"
   ],
   "لِ + ـكُمْ: لَكُمْ, «a vosotros».",
   "¡Gracias a vosotros!"
  ],
  [
   "الحَقيبَةُ ثَقيلَةٌ؛ ماذا ___؟",
   "فيها",
   [
    "فيهِ",
    "فيهِما",
    "مِنْها"
   ],
   "في + ـها: فيها. Es femenino porque se refiere a الحَقيبَةُ.",
   "La maleta pesa; ¿qué hay en ella?"
  ],
  [
   "سَمِعْتُ ___ كَثيرًا.",
   "عَنْها",
   [
    "عَنْهُ",
    "عَنْهُمْ",
    "عَنّي"
   ],
   "سَمِعَ عَنْ «oír hablar de»; عَنْ + ـها: عَنْها.",
   "He oído hablar mucho de ella."
  ],
  [
   "هٰذا البَيْتُ لِجاري؛ البَيْتُ ___.",
   "لَهُ",
   [
    "لَها",
    "لي",
    "لَهُمْ"
   ],
   "لِ + ـهُ: لَهُ, «suyo» (de él).",
   "Esta casa es de mi vecino; la casa es suya."
  ],
  [
   "هَلْ ___ أَسْئِلَةٌ؟",
   "عِنْدَكُمْ",
   [
    "عِنْدَكَ",
    "عِنْدَهُمْ",
    "عِنْدَنا"
   ],
   "«Tenéis»: عِنْدَ + ـكُمْ.",
   "¿Tenéis preguntas?"
  ],
  [
   "اِبْتَعِدْ ___!",
   "عَنّي",
   [
    "عَنْكَ",
    "عَنْهُ",
    "مِنْكَ"
   ],
   "اِبْتَعَدَ عَنْ «apartarse de»; عَنْ + ـي duplica la ن: عَنّي.",
   "¡Apártate de mí!"
  ],
  [
   "أَخي أَكْبَرُ ___ بِسَنَتَيْنِ.",
   "مِنّي",
   [
    "مِنْهُ",
    "عَنّي",
    "مِنْكَ"
   ],
   "El comparativo usa مِنْ «que»; مِنْ + ـي duplica la ن: مِنّي.",
   "Mi hermano es dos años mayor que yo."
  ],
  [
   "رَأَيْتُ لَيْلى وَسَلَّمْتُ ___.",
   "عَلَيْها",
   [
    "عَلَيْهِ",
    "لَها",
    "عَلَيْهِمْ"
   ],
   "سَلَّمَ عَلى «saludar a»; عَلى + ـها: عَلَيْها.",
   "Vi a Layla y la saludé."
  ],
  [
   "هٰذِهِ صورَةُ جَدّي، وَأَنا فَخورٌ ___.",
   "بِهِ",
   [
    "بِها",
    "بي",
    "لَهُ"
   ],
   "فَخورٌ بِـ «orgulloso de»; بِ + ـهُ se lee بِهِ, con kasra.",
   "Es la foto de mi abuelo y estoy orgulloso de él."
  ],
  [
   "نَحْنُ ذاهِبونَ إِلى السّوقِ، تَعالَ ___.",
   "مَعَنا",
   [
    "مَعَهُمْ",
    "مَعي",
    "مَعَكُمْ"
   ],
   "مَعَ + ـنا: مَعَنا, «con nosotros».",
   "Vamos al mercado; ven con nosotros."
  ]
 ],
 "ar-inna": [
  [
   "كانَ الجَوُّ ___ أَمْسِ.",
   "جَميلًا",
   [
    "جَميلٌ",
    "جَميلٍ",
    "الجَميلُ"
   ],
   "كانَ pone el predicado en acusativo: جَميلًا.",
   "Ayer hacía buen tiempo."
  ],
  [
   "إِنَّ ___ مُغْلَقٌ.",
   "المَطْعَمَ",
   [
    "المَطْعَمُ",
    "مَطْعَمٌ",
    "المَطْعَمِ"
   ],
   "إِنَّ pone el sujeto en acusativo (المَطْعَمَ); el predicado sigue en nominativo.",
   "El restaurante está cerrado."
  ],
  [
   "كانَتِ المَدينَةُ ___.",
   "هادِئَةً",
   [
    "هادِئَةٌ",
    "هادِئًا",
    "الهادِئَةُ"
   ],
   "Con كانَ, el predicado va en acusativo y concuerda en género: هادِئَةً.",
   "La ciudad estaba tranquila."
  ],
  [
   "لَعَلَّ ___ يَأْتي غَدًا.",
   "أَحْمَدَ",
   [
    "أَحْمَدُ",
    "أَحْمَدٍ",
    "أَحْمَدًا"
   ],
   "لَعَلَّ es hermana de إِنَّ: sujeto en acusativo. أَحْمَدُ es diptoto: en acusativo, fatḥa sin tanwīn.",
   "Quizá Ahmad venga mañana."
  ],
  [
   "أَصْبَحَ الطَّقْسُ ___.",
   "بارِدًا",
   [
    "بارِدٌ",
    "بارِدٍ",
    "البارِدُ"
   ],
   "أَصْبَحَ es hermana de كانَ: predicado en acusativo.",
   "El tiempo se volvió frío."
  ],
  [
   "قالَ إِنَّ ___ مَريضَةٌ.",
   "أُمَّهُ",
   [
    "أُمُّهُ",
    "أُمِّهِ",
    "أُمًّا"
   ],
   "Tras قالَ se usa إِنَّ, no أَنَّ; el sujeto va en acusativo: أُمَّهُ.",
   "Dijo que su madre está enferma."
  ],
  [
   "أَعْرِفُ أَنَّ ___ صَعْبٌ.",
   "الِامْتِحانَ",
   [
    "الِامْتِحانُ",
    "اِمْتِحانٌ",
    "الِامْتِحانِ"
   ],
   "أَنَّ «que» también pone el sujeto en acusativo.",
   "Sé que el examen es difícil."
  ],
  [
   "لَيْتَ ___ طَويلَةٌ.",
   "العُطْلَةَ",
   [
    "العُطْلَةُ",
    "عُطْلَةٌ",
    "العُطْلَةِ"
   ],
   "لَيْتَ «ojalá» es hermana de إِنَّ: sujeto en acusativo.",
   "¡Ojalá las vacaciones fueran largas!"
  ],
  [
   "كانَ ___ في المَكْتَبِ.",
   "المُديرُ",
   [
    "المُديرَ",
    "مُديرًا",
    "المُديرِ"
   ],
   "Con كانَ el sujeto sigue en nominativo; solo cambia el predicado.",
   "El director estaba en la oficina."
  ],
  [
   "إِنَّ الطُّلّابَ ___.",
   "مُجْتَهِدونَ",
   [
    "مُجْتَهِدينَ",
    "مُجْتَهِدٌ",
    "مُجْتَهِدًا"
   ],
   "Con إِنَّ el predicado sigue en nominativo: plural مُجْتَهِدونَ.",
   "Los estudiantes son aplicados."
  ],
  [
   "كانَ الطُّلّابُ ___.",
   "مُجْتَهِدينَ",
   [
    "مُجْتَهِدونَ",
    "مُجْتَهِدٌ",
    "مُجْتَهِدَيْنِ"
   ],
   "Con كانَ, el predicado va en acusativo: el plural en ـونَ pasa a ـينَ.",
   "Los estudiantes eran aplicados."
  ],
  [
   "ما زالَ المَطَرُ ___.",
   "شَديدًا",
   [
    "شَديدٌ",
    "شَديدٍ",
    "الشَّديدُ"
   ],
   "ما زالَ «seguir» es hermana de كانَ: predicado en acusativo.",
   "La lluvia sigue siendo fuerte."
  ],
  [
   "لٰكِنَّ ___ بَعيدٌ.",
   "البَيْتَ",
   [
    "البَيْتُ",
    "بَيْتٌ",
    "البَيْتِ"
   ],
   "لٰكِنَّ es hermana de إِنَّ: sujeto en acusativo.",
   "Pero la casa está lejos."
  ],
  [
   "كَأَنَّ ___ نائِمٌ.",
   "الشّارِعَ",
   [
    "الشّارِعُ",
    "شارِعٌ",
    "الشّارِعِ"
   ],
   "كَأَنَّ «como si» es hermana de إِنَّ: sujeto en acusativo.",
   "Es como si la calle estuviera dormida."
  ],
  [
   "لَيْسَ ___ سَهْلًا.",
   "العَمَلُ",
   [
    "العَمَلَ",
    "عَمَلًا",
    "العَمَلِ"
   ],
   "لَيْسَ funciona como كانَ: sujeto en nominativo y predicado en acusativo.",
   "El trabajo no es fácil."
  ],
  [
   "صارَ أَخي ___.",
   "طَبيبًا",
   [
    "طَبيبٌ",
    "طَبيبٍ",
    "الطَّبيبُ"
   ],
   "صارَ «hacerse, llegar a ser» es hermana de كانَ: predicado en acusativo.",
   "Mi hermano se hizo médico."
  ],
  [
   "___ رَجُلٌ طَيِّبٌ.",
   "إِنَّهُ",
   [
    "إِنَّ هُوَ",
    "هُوَ إِنَّ",
    "إِنَّكَ"
   ],
   "Tras إِنَّ, el pronombre va unido como sufijo: إِنَّهُ, nunca إِنَّ هُوَ.",
   "Es un buen hombre."
  ],
  [
   "كانَتِ الأَسْعارُ ___.",
   "مُرْتَفِعَةً",
   [
    "مُرْتَفِعَةٌ",
    "مُرْتَفِعونَ",
    "مُرْتَفِعًا"
   ],
   "Los plurales de cosas concuerdan en femenino singular; con كانَ, en acusativo: مُرْتَفِعَةً.",
   "Los precios estaban altos."
  ],
  [
   "إِنَّ في المَدينَةِ ___ جَميلَةً.",
   "حَدائِقَ",
   [
    "حَدائِقُ",
    "حَدائِقٍ",
    "الحَدائِقُ"
   ],
   "Aunque el sujeto vaya detrás (tras في المَدينَةِ), sigue en acusativo por إِنَّ: حَدائِقَ, diptoto sin tanwīn.",
   "En la ciudad hay jardines bonitos."
  ],
  [
   "سَيَكونُ الِاجْتِماعُ ___.",
   "طَويلًا",
   [
    "طَويلٌ",
    "طَويلٍ",
    "الطَّويلُ"
   ],
   "يَكونُ y سَيَكونُ también ponen el predicado en acusativo.",
   "La reunión será larga."
  ]
 ]
};
function gaItem(topic) {
  const [sentence, answer, wrong, explain, tr] = pick(GA_BANK[topic]);
  return { type: 'gap', prompt: `Completa según la traducción: «${tr}»`, sentence, options: shuffle([answer, ...wrong]), answer, explain, _gen: topic };
}
if (typeof PRACTICE_TOPICS !== 'undefined') {
  const add = [
    { id: 'ar-neg', name: 'La negación', desc: 'لا، لَمْ، لَنْ، لَيْسَ y ما', gen: () => gaItem('ar-neg') },
    { id: 'ar-idafa', name: 'La iḍāfa', desc: 'El despacho del director: مَكْتَبُ المُديرِ', gen: () => gaItem('ar-idafa') },
    { id: 'ar-prep', name: 'Preposiciones con pronombres', desc: 'لَهُ، فيها، عَلَيَّ، مِنّي، مَعَنا…', gen: () => gaItem('ar-prep') },
    { id: 'ar-inna', name: 'كانَ y إِنَّ con sus hermanas', desc: 'Qué palabra cambia de caso y cuál no', gen: () => gaItem('ar-inna') }
  ];
  const ar = PRACTICE_TOPICS.ar;
  let at = ar.findIndex(t => t.basic); if (at < 0) at = ar.length;
  for (const t of add) if (!ar.some(x => x.id === t.id)) ar.splice(at++, 0, t);
}
