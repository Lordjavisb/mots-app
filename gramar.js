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
    const formNote = v.f ? ` Forma ${v.f}: pasado ${v.p}َ, presente ${'ي' + v.v + v.s}ُ.` : '';
    const pool = shuffle(P.flatMap(p2 => T.map(t2 => ({ p: p2, t: t2, f: conj(v, p2, t2.k) }))).filter(x => x.f !== ans && (x.t === t || x.p === pr)));
    const seen = new Set([ans]), opts = [];
    for (const x of pool) { if (!seen.has(x.f)) { seen.add(x.f); opts.push(x); } if (opts.length === 3) break; }
    const kind = pick(['form', 'form', 'gap', 'gap', 'id']);
    const tr = `${v.es} · ${pr.es} · ${t.es}`;
    if (kind === 'id') {
      const labs = shuffle(P.flatMap(p2 => T.map(t2 => ({ p: p2, t: t2 })))).filter(x => conj(v, x.p, x.t.k) !== ans && (x.t === t || x.p === pr));
      const ol = [...new Set(labs.map(x => lab(x.p, x.t)))].slice(0, 3);
      return { type: 'choice', prompt: '¿Qué persona y qué tiempo son?', sentence: ans, options: [lab(pr, t), ...ol], answer: lab(pr, t), explain: `${ans}: ${tr}. ${t.ex}${formNote}`, _gen: 'arconj' };
    }
    if (kind === 'gap') {
      return { type: 'gap', sentence: `${pr.ar} ___ ${v.o} ${t.adv}.`, options: [ans, ...opts.map(x => x.f)], answer: ans, tr, explain: `${t.ex}${formNote}`, _gen: 'arconj' };
    }
    return { type: 'choice', prompt: `Conjuga «${v.es}» con ${pr.ar} (${pr.es}) en ${t.es}.`, options: [ans, ...opts.map(x => x.f)], answer: ans, explain: `${t.ex}${formNote}`, _gen: 'arconj' };
  }

  /* Concordancia y plurales */
  const N = [
    { sg: 'كِتاب', pl: 'كُتُب', g: 'm', h: 0, es: 'libro', esp: 'libros', eg: 'm' }, { sg: 'بَيْت', pl: 'بُيوت', g: 'm', h: 0, es: 'casa', esp: 'casas', eg: 'f' },
    { sg: 'مَدينَة', pl: 'مُدُن', g: 'f', h: 0, es: 'ciudad', esp: 'ciudades', eg: 'f' }, { sg: 'سَيّارَة', pl: 'سَيّارات', g: 'f', h: 0, es: 'coche', esp: 'coches', eg: 'm' },
    { sg: 'شارِع', pl: 'شَوارِع', g: 'm', h: 0, es: 'calle', esp: 'calles', eg: 'f', dip: 1 }, { sg: 'قَلَم', pl: 'أَقْلام', g: 'm', h: 0, es: 'bolígrafo', esp: 'bolígrafos', eg: 'm' },
    { sg: 'مَدْرَسَة', pl: 'مَدارِس', g: 'f', h: 0, es: 'escuela', esp: 'escuelas', eg: 'f', dip: 1 }, { sg: 'وَلَد', pl: 'أَوْلاد', g: 'm', h: 1, es: 'niño', esp: 'niños', eg: 'm' },
    { sg: 'طالِب', pl: 'طُلّاب', g: 'm', h: 1, es: 'estudiante', esp: 'estudiantes', eg: 'm' }, { sg: 'رَجُل', pl: 'رِجال', g: 'm', h: 1, es: 'hombre', esp: 'hombres', eg: 'm' },
    { sg: 'بِنْت', pl: 'بَنات', g: 'f', h: 1, es: 'chica', esp: 'chicas', eg: 'f' }, { sg: 'صَديق', pl: 'أَصْدِقاء', g: 'm', h: 1, es: 'amigo', esp: 'amigos', eg: 'm', dip: 1 }];
  const A = [
    { m: 'كَبير', f: 'كَبيرَة', pl: 'كِبار', es: ['grande', 'grande', 'grandes', 'grandes'] }, { m: 'صَغير', f: 'صَغيرَة', pl: 'صِغار', es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'] },
    { m: 'جَديد', f: 'جَديدَة', pl: 'جُدُد', es: ['nuevo', 'nueva', 'nuevos', 'nuevas'] }, { m: 'طَويل', f: 'طَويلَة', pl: 'طِوال', es: ['largo', 'larga', 'largos', 'largas'], esH: ['alto', 'alta', 'altos', 'altas'] },
    { m: 'جَميل', f: 'جَميلَة', pl: null, es: ['bonito', 'bonita', 'bonitos', 'bonitas'] }, { m: 'قَديم', f: 'قَديمَة', pl: null, es: ['viejo', 'vieja', 'viejos', 'viejas'] }];
  const tan = w => w + 'ٌ';
  const fpl = a => a.f.replace(/َ?ة$/, '') + 'ات';
  function agree(n, plural, a) {
    if (!plural) return n.g === 'f' ? a.f : a.m;
    if (!n.h) return a.f;
    return n.g === 'f' ? fpl(a) : a.pl;
  }
  const rule = (n, plural) => !plural ? `${n.sg} es ${n.g === 'f' ? 'femenino' : 'masculino'}: adjetivo en ${n.g === 'f' ? 'femenino' : 'masculino'} singular.`
    : !n.h ? `${n.pl} es plural de cosa: el adjetivo va en femenino singular.`
    : n.g === 'f' ? `${n.pl} son personas en femenino: adjetivo en plural femenino, ـات.` : `${n.pl} son personas en masculino: adjetivo en plural (aquí, plural roto).`;
  function genArAdj(tier) {
    const kind = pick(tier === 'mas' ? ['agree-pl', 'agree-pl', 'agree-pl', 'plural', 'meaning'] : ['agree-sg', 'agree-sg', 'def', 'plural', 'meaning']);
    if (kind === 'plural' || kind === 'meaning') {
      const n = pick(N), others = shuffle(N.filter(x => x !== n)).slice(0, 3);
      if (kind === 'plural') return { type: 'choice', prompt: `¿Cuál es el plural de «${n.sg}» (${n.es})?`, options: [n.pl, ...others.map(x => x.pl)], answer: n.pl, explain: `${n.sg} → ${n.pl}. La mayoría de plurales árabes son «rotos»: cambian las vocales de dentro y hay que aprenderlos con la palabra.`, _gen: 'aradj' };
      return { type: 'choice', prompt: '¿Qué significa?', sentence: n.pl, options: [n.esp, ...others.map(x => x.esp)], answer: n.esp, explain: `${n.pl} es el plural de ${n.sg} (${n.es}).`, _gen: 'aradj' };
    }
    if (kind === 'def') {
      const n = pick(N), a = pick(A), adj = n.g === 'f' ? a.f : a.m, esA = ((n.h && a.esH) || a.es)[n.eg === 'f' ? 1 : 0];
      const art = n.eg === 'f' ? 'la' : 'el';
      const opts = [`ال${n.sg}ُ ال${adj}ُ`, `ال${n.sg}ُ ${adj}ٌ`, `${n.sg}ٌ ${adj}ٌ`, `${n.sg}ٌ ال${adj}ُ`];
      const which = pick([0, 1, 2]);
      const es = [`${art} ${n.es} ${esA}`, `${art} ${n.es} es ${esA}`, `${n.eg === 'f' ? 'una' : 'un'} ${n.es} ${esA}`][which];
      return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: opts, answer: opts[which], explain: 'Si el adjetivo acompaña al nombre, copia su artículo: البَيْتُ الكَبيرُ (la casa grande). Si no lo lleva, es el predicado: البَيْتُ كَبيرٌ (la casa es grande). Sin artículo los dos: un nombre con su adjetivo.', _gen: 'aradj' };
    }
    const plural = kind === 'agree-pl';
    let n, a;
    do { n = pick(N); a = pick(A); } while (plural && n.h && n.g === 'm' && !a.pl);
    const ans = tan(agree(n, plural, a));
    const cand = [a.m, a.f, a.pl, fpl(a)].filter(Boolean).map(tan);
    const opts = [ans, ...shuffle([...new Set(cand)].filter(x => x !== ans))].slice(0, 4);
    const noun = plural ? (n.dip ? n.pl + 'ُ' : tan(n.pl)) : tan(n.sg);
    const esA = ((n.h && a.esH) || a.es)[(plural ? 2 : 0) + (n.eg === 'f' ? 1 : 0)];
    const tr = plural ? `Aquí hay ${n.esp} ${esA}.` : `Aquí hay ${n.eg === 'f' ? 'una' : 'un'} ${n.es} ${esA}.`;
    return { type: 'gap', sentence: `هُنا ${noun} ___.`, options: opts, answer: ans, tr, explain: rule(n, plural), _gen: 'aradj' };
  }

  /* El dual */
  const D = [
    { sg: 'كِتاب', pl: 'كُتُب', es: 'libro', esp: 'libros' }, { sg: 'بَيْت', pl: 'بُيوت', es: 'casa', esp: 'casas' }, { sg: 'مَدينَة', pl: 'مُدُن', es: 'ciudad', esp: 'ciudades' },
    { sg: 'سَيّارَة', pl: 'سَيّارات', es: 'coche', esp: 'coches' }, { sg: 'وَلَد', pl: 'أَوْلاد', es: 'niño', esp: 'niños' }, { sg: 'بِنْت', pl: 'بَنات', es: 'chica', esp: 'chicas' },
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
    return { type: 'gap', sentence: f.ar, options: [...new Set(opts)], answer: ans, tr: f.es.replace('{p}', n.esp), explain: f.why + tip, _gen: 'ardual' };
  }

  const topics = PRACTICE_TOPICS.ar, at = topics.findIndex(t => t.id === 'pron') + 1;
  topics.splice(at, 0,
    { id: 'arconj', name: 'Conjugación', desc: 'Pasado, presente, futuro y negación', tiers: ['Forma I: verbos básicos como كَتَبَ, شَرِبَ, ذَهَبَ', 'Formas derivadas II, III, IV, V, VI, VIII y X'], gen: cfg => genArConj(cfg.tier) },
    { id: 'aradj', name: 'Adjetivos y plurales', desc: 'Concordancia, artículo y plurales rotos', tiers: ['Masculino y femenino, artículo y plurales más frecuentes', 'Concordancia en plural: personas y cosas'], gen: cfg => genArAdj(cfg.tier) },
    { id: 'ardual', name: 'El dual', desc: 'Dos libros, dos ciudades: las terminaciones del dual', gen: () => genArDual() });
  window.genArConj = genArConj; window.genArAdj = genArAdj; window.genArDual = genArDual;
})();
