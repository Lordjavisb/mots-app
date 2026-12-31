/* Mots · Inglés británico: conjugador, práctica a la carta, básicos y consulta de formas verbales.
   Se carga después de grampt.js y se registra en PRACTICE_TOPICS.en y BX_EN. */
'use strict';

/* ---------- Conjugador ---------- */
const EN_SUBJ = [{ p: 0, s: 'I' }, { p: 1, s: 'you' }, { p: 2, s: 'he' }, { p: 2, s: 'she' }, { p: 3, s: 'we' }, { p: 3, s: 'they' }];
const EN_TENSES = {
  pres: { name: 'present simple', at: ['every day', 'on Mondays'], why: 'Present simple: hábito. Con he, she e it, el verbo lleva -s.' },
  cont: { name: 'present continuous', at: ['right now', 'at the moment'], why: 'Present continuous: am / is / are + -ing, algo que ocurre ahora.' },
  past: { name: 'past simple', at: ['yesterday', 'last week'], why: 'Past simple: hecho terminado en un momento concreto.' },
  pcont: { name: 'past continuous', at: ['at eight o’clock last night', 'when the phone rang'], why: 'Past continuous: was / were + -ing, algo que estaba en curso.' },
  perf: { name: 'present perfect', at: ['twice this week', 'recently'], why: 'Present perfect: have / has + participio, un pasado que llega hasta ahora.' },
  fut: { name: 'will', at: ['tomorrow', 'next year'], why: 'Will + infinitivo sin «to», igual para todas las personas.' },
  going: { name: 'be going to', at: ['tonight', 'this weekend'], why: 'Am / is / are going to + infinitivo: un plan ya pensado.' },
  cond: { name: 'would', at: ['if it were possible', 'in an ideal world'], why: 'Would + infinitivo sin «to»: condicional.' },
  pperf: { name: 'past perfect', at: ['before the police arrived', 'by midnight'], why: 'Past perfect: had + participio, un pasado anterior a otro.' }
};
const EN_ORDER = ['pres', 'cont', 'past', 'pcont', 'perf', 'fut', 'going', 'cond', 'pperf'];
/* [pasado, participio, complemento, castellano] */
const EN_IRR = {
  go: ['went', 'gone', 'to the market', 'ir'], have: ['had', 'had', 'lunch with Tom', 'tener, tomar'], do: ['did', 'done', 'the shopping', 'hacer'], make: ['made', 'made', 'dinner', 'hacer, preparar'],
  take: ['took', 'taken', 'the train', 'coger, tomar'], write: ['wrote', 'written', 'a report', 'escribir'], drive: ['drove', 'driven', 'to work', 'conducir'], eat: ['ate', 'eaten', 'in the garden', 'comer'],
  drink: ['drank', 'drunk', 'tea with Ann', 'beber'], see: ['saw', 'seen', 'the doctor', 'ver'], speak: ['spoke', 'spoken', 'to the neighbours', 'hablar'], buy: ['bought', 'bought', 'fresh bread', 'comprar'],
  bring: ['brought', 'brought', 'the keys', 'traer'], think: ['thought', 'thought', 'about the case', 'pensar'], sleep: ['slept', 'slept', 'on the sofa', 'dormir'], leave: ['left', 'left', 'the office early', 'salir, dejar'],
  meet: ['met', 'met', 'the manager', 'conocer, quedar con'], pay: ['paid', 'paid', 'in cash', 'pagar'], sell: ['sold', 'sold', 'old books', 'vender'], tell: ['told', 'told', 'the truth', 'contar, decir'],
  give: ['gave', 'given', 'them advice', 'dar'], run: ['ran', 'run', 'in the park', 'correr'], swim: ['swam', 'swum', 'in the river', 'nadar'], sing: ['sang', 'sung', 'in a choir', 'cantar'],
  wear: ['wore', 'worn', 'a hat', 'llevar puesto'], ride: ['rode', 'ridden', 'a bike', 'montar en'], read: ['read', 'read', 'the paper', 'leer'], find: ['found', 'found', 'new clues', 'encontrar'],
  wake: ['woke', 'woken', 'up late', 'despertarse'], fly: ['flew', 'flown', 'to Madrid', 'volar']
};
const EN_REG = {
  work: ['at the bank', 'trabajar'], play: ['cards', 'jugar'], study: ['English', 'estudiar'], watch: ['the news', 'ver (la tele)'], help: ['the neighbours', 'ayudar'], cook: ['for the family', 'cocinar'],
  carry: ['the boxes', 'llevar, cargar'], stop: ['at the corner', 'pararse'], travel: ['by train', 'viajar'], ask: ['a lot of questions', 'preguntar'], call: ['the office', 'llamar'], clean: ['the kitchen', 'limpiar'],
  try: ['a new recipe', 'probar'], walk: ['to the station', 'andar'], finish: ['the work', 'terminar'], open: ['the shop', 'abrir']
};
const EN_VERBS = [...Object.keys(EN_IRR), ...Object.keys(EN_REG)];
const enInfo = v => EN_IRR[v] ? { past: EN_IRR[v][0], pp: EN_IRR[v][1], c: EN_IRR[v][2], es: EN_IRR[v][3] } : { past: enEd(v), pp: enEd(v), c: EN_REG[v][0], es: EN_REG[v][1] };
const EN_DOUBLE = /^(?:stop|travel|run|swim|get|sit|begin|win|put|cut|hit|drop|forget)$/;
function enEd(v) { return /e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : (EN_DOUBLE.test(v) ? v + v.slice(-1) : v) + 'ed'; }
function enIng(v) { return /[^e]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : (EN_DOUBLE.test(v) ? v + v.slice(-1) : v) + 'ing'; }
function enS(v) { return v === 'have' ? 'has' : /(?:s|sh|ch|x|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's'; }
const EN_BE = ['am', 'are', 'is', 'are'];
function enConj(v, t, p) {
  const i = enInfo(v);
  return t === 'pres' ? (p === 2 ? enS(v) : v) : t === 'cont' ? `${EN_BE[p]} ${enIng(v)}` : t === 'past' ? i.past : t === 'pcont' ? `${p === 0 || p === 2 ? 'was' : 'were'} ${enIng(v)}`
    : t === 'perf' ? `${p === 2 ? 'has' : 'have'} ${i.pp}` : t === 'fut' ? 'will ' + v : t === 'going' ? `${EN_BE[p]} going to ${v}` : t === 'cond' ? 'would ' + v : 'had ' + i.pp;
}
/* Índice inverso: forma flexionada → infinitivo, para traducir al tocar una palabra sin conexión */
let EN_FORMS = null;
const EN_AUX = { am: ['be', 'ser, estar'], is: ['be', 'ser, estar'], are: ['be', 'ser, estar'], was: ['be', 'ser, estar'], were: ['be', 'ser, estar'], been: ['be', 'ser, estar'], did: ['do', 'hacer; auxiliar de pasado'], does: ['do', 'hacer; auxiliar de presente'], has: ['have', 'tener; haber'], had: ['have', 'tener; haber'] };
/* Otros irregulares frecuentes en los casos: solo para reconocer la forma */
const EN_MORE = {};
('steal stole stolen robar|break broke broken romper|come came come venir|know knew known saber, conocer|hide hid hidden esconder|keep kept kept guardar, seguir|say said said decir|get got got conseguir, llegar a|hold held held sujetar|hear heard heard oír|fall fell fallen caerse|feel felt felt sentir|lose lost lost perder|send sent sent enviar|spend spent spent gastar, pasar|stand stood stood estar de pie|sit sat sat sentarse|begin began begun empezar|win won won ganar|throw threw thrown lanzar|catch caught caught atrapar|teach taught taught enseñar|learn learnt learnt aprender|build built built construir|lead led led conducir, llevar|ring rang rung llamar, sonar|understand understood understood entender|become became become convertirse en|choose chose chosen elegir|draw drew drawn dibujar|drop dropped dropped dejar caer|grow grew grown crecer|hang hung hung colgar|rise rose risen subir|shake shook shaken agitar, temblar|show showed shown mostrar|sink sank sunk hundirse|swear swore sworn jurar|weep wept wept llorar|withdraw withdrew withdrawn retirar|forget forgot forgotten olvidar|fight fought fought pelear|hit hit hit golpear|put put put poner|cut cut cut cortar')
  .split('|').forEach(r => { const [inf, a, b, ...es] = r.split(' '), g = es.join(' '); for (const x of [a, b, enS(inf), enIng(inf)]) if (x !== inf) EN_MORE[x] = EN_MORE[x] || [inf, g]; });
function enLemma(w) {
  if (!EN_FORMS) { EN_FORMS = new Map(); for (const v of EN_VERBS) { const i = enInfo(v); for (const f of [enS(v), enIng(v), i.past, i.pp]) if (f !== v && !EN_FORMS.has(f)) EN_FORMS.set(f, v); } }
  const f = String(w).toLowerCase().replace(/[’']/g, "'");
  if (EN_AUX[f]) return { term: EN_AUX[f][0], gloss: EN_AUX[f][1], form: w };
  if (EN_MORE[f]) return { term: EN_MORE[f][0], gloss: EN_MORE[f][1], form: w };
  const v = EN_FORMS.get(f) || (EN_VERBS.includes(f) ? f : null);
  return v ? { term: v, gloss: enInfo(v).es, form: f !== v ? w : undefined } : null;
}
function enGenConj(tenses) {
  const t = pick(tenses), T = EN_TENSES[t], sj = pick(EN_SUBJ);
  const v = pick(EN_VERBS), i = enInfo(v), f = enConj(v, t, sj.p);
  const sentence = `${cap(sj.s)} ___ ${i.c} ${pick(T.at)}.`;
  const why = `${UL.t(T.why)}${EN_IRR[v] ? ' ' + UL.t(`«${v}» es irregular: ${v}, ${i.past}, ${i.pp}.`) : ''} ${UL.mono('en') ? '' : `${v} = ${i.es}.`}`.trim();
  if (Math.random() < 0.45) {
    const opts = new Set([f]);
    for (let p = 0; opts.size < 2 && p < 4; p++) opts.add(enConj(v, t, p));
    for (const o of shuffle([...EN_ORDER])) { if (opts.size >= 4) break; opts.add(enConj(v, o, sj.p)); }
    /* Con estas marcas de tiempo, más de un tiempo podría encajar: el enunciado siempre nombra el que se pide */
    return { type: 'gap', prompt: `Elige la forma de «${v}»: ${T.name}.`, sentence, options: shuffle([...opts]), answer: f, explain: why, _gen: 'conj' };
  }
  return { type: 'gap', prompt: `Conjuga «${v}»: ${T.name}.`, sentence: `${sentence} (${v})`, answer: f, explain: why, _gen: 'conj' };
}

/* ---------- Bancos de gramática ---------- */
/* [frase con ___, respuesta, distractores, explicación, traducción opcional para el enunciado] */
const EN_BANK = {
  'en-art': [
    ['She is ___ engineer.', 'an', ['a', 'the', '—'], 'Profesión: siempre con a / an. An ante sonido vocálico.'], ['He works at ___ university.', 'a', ['an', '—', 'any'], 'University empieza por sonido «yu», que es consonántico: a university.'],
    ['I love ___ music.', '—', ['the', 'a', 'some of'], 'En general, sin artículo: I love music.'], ['___ life is short.', '—', ['The', 'A', 'An'], 'Los nombres abstractos en general van sin artículo.'],
    ['Close ___ door, please.', 'the', ['a', '—', 'an'], 'Se sabe qué puerta es: the.'], ['We had lunch at ___ home.', '—', ['the', 'a', 'our the'], 'At home, at work, at school: sin artículo.'],
    ['It takes half ___ hour.', 'an', ['a', '—', 'the'], 'La h de hour es muda: an hour; half an hour.'], ['She plays ___ piano.', 'the', ['a', 'an', 'at'], 'Instrumentos musicales: play the piano.'],
    ['He went to ___ bed at ten.', '—', ['the', 'a', 'his the'], 'Go to bed: sin artículo.'], ['___ Thames is brown today.', 'The', ['—', 'A', 'An'], 'Los ríos llevan the.'], ['What ___ day!', 'a', ['—', 'the', 'an'], 'What a + nombre contable singular.', '¡Qué día!']
  ],
  'en-quant': [
    ['There isn’t ___ milk.', 'any', ['some', 'many', 'no'], 'En negativa, any. «No» haría doble negación.'], ['How ___ money have you got?', 'much', ['many', 'any', 'lot'], 'Money es incontable: how much.'],
    ['How ___ keys are there?', 'many', ['much', 'any', 'lot'], 'Keys es contable plural: how many.'], ['Would you like ___ tea?', 'some', ['any', 'many', 'a few'], 'En ofrecimientos se usa some.'],
    ['I have ___ friends in Leeds.', 'a few', ['a little', 'much', 'any'], 'A few + contable plural: unos pocos.'], ['We’ve got ___ time.', 'a little', ['a few', 'many', 'few'], 'A little + incontable: un poco de.'],
    ['He has ___ friends. He’s lonely.', 'few', ['a few', 'little', 'much'], 'Few, sin a, tiene sentido negativo: pocos.'], ['There are too ___ people.', 'many', ['much', 'few of', 'lot'], 'Too many + contable.'],
    ['She gave me ___ good advice.', 'some', ['an', 'many', 'a'], 'Advice es incontable: some advice, a piece of advice.'], ['___ of the windows were open.', 'None', ['No', 'Any', 'Nothing'], 'None of + plural: ninguna de.']
  ],
  'en-aux': [
    ['Where ___ she live?', 'does', ['do', 'is', 'has'], 'Tercera persona: does + infinitivo.'], ['___ you see the driver last night?', 'Did', ['Do', 'Were', 'Have'], 'Pregunta en pasado: did + infinitivo.'],
    ['Who ___ the window?', 'broke', ['did break', 'did broke', 'does break'], 'Who es el sujeto: sin auxiliar.', '¿Quién rompió la ventana?'], ['Who ___ she call?', 'did', ['was', 'has', 'does she'], 'Who es el objeto: con auxiliar.', '¿A quién llamó?'],
    ['He ___ like fish.', 'doesn’t', ['don’t', 'isn’t', 'hasn’t'], 'Tercera persona en negativa: doesn’t + infinitivo.'], ['You’re Spanish, ___?', 'aren’t you', ['isn’t it', 'don’t you', 'are you'], 'La coletilla repite el auxiliar con el signo contrario.'],
    ['She can’t drive, ___?', 'can she', ['can’t she', 'does she', 'is she'], 'Frase negativa, coletilla afirmativa.'], ['Do you know where ___?', 'he lives', ['does he live', 'lives he', 'he does live'], 'Pregunta indirecta: orden de afirmativa.'],
    ['What ___ like?', 'is he', ['does he', 'he is', 'has he'], 'What is he like? = ¿Cómo es (de carácter)?'], ['I don’t smoke, and ___ my wife.', 'neither does', ['so does', 'neither is', 'nor is'], 'Neither + auxiliar + sujeto: tampoco.']
  ],
  'en-perf': [
    ['I ___ him yesterday.', 'saw', ['have seen', 'had saw', 'have saw'], 'Con yesterday, past simple.'], ['She ___ here since 2019.', 'has worked', ['works', 'worked', 'is working'], 'Desde un punto hasta ahora: present perfect.'],
    ['I’ve known him ___ ten years.', 'for', ['since', 'during', 'from'], 'Duración: for. Punto de inicio: since.'], ['Have you ___ been to Wales?', 'ever', ['never', 'yet', 'already'], 'Ever: alguna vez.'],
    ['He hasn’t called ___.', 'yet', ['already', 'still', 'ever'], 'Yet, al final y en negativa: todavía no.'], ['We ___ in Leeds when I was a child.', 'lived', ['have lived', 'have been living', 'are living'], 'Época terminada: past simple.'],
    ['Somebody ___ my bike! Look, it’s gone.', 'has stolen', ['stole by', 'had stole', 'steals'], 'Hecho reciente con resultado visible: present perfect.'], ['How long ___ here?', 'have you been', ['are you', 'do you be', 'were you being'], '¿Cuánto tiempo llevas?: present perfect.'],
    ['When ___ the letter?', 'did you get', ['have you got', 'have you gotten', 'you got'], 'When pide un momento concreto: past simple.'], ['I’ve ___ finished.', 'just', ['yet', 'ever', 'ago'], 'Have just + participio: acabar de.'], ['He left two hours ___.', 'ago', ['before of', 'since', 'for'], 'Ago va detrás de la cantidad de tiempo.']
  ],
  'en-modal': [
    ['You ___ smoke in here. It’s forbidden.', 'mustn’t', ['don’t have to', 'needn’t', 'may'], 'Mustn’t prohíbe; don’t have to quita la obligación.'], ['It’s optional. You ___ come.', 'don’t have to', ['mustn’t', 'can’t', 'haven’t'], 'Don’t have to: no hace falta.'],
    ['You ___ see a doctor.', 'should', ['ought', 'should to', 'must to'], 'Consejo: should + infinitivo sin to.'], ['He ___ swim when he was three.', 'could', ['can', 'was able', 'may'], 'Habilidad en el pasado: could.'],
    ['That ___ be Tom. He’s in Spain!', 'can’t', ['mustn’t', 'shouldn’t to', 'may'], 'Deducción negativa: can’t be.'], ['The lights are on. She ___ be home.', 'must', ['can', 'has', 'should to'], 'Deducción casi segura: must be.'],
    ['He ___ have taken the wrong train.', 'might', ['can', 'must to', 'ought'], 'Posibilidad en el pasado: might have + participio.'], ['You ___ have told me!', 'should', ['must to', 'would to', 'can'], 'Reproche: should have + participio.'],
    ['I ___ get up early tomorrow.', 'have to', ['must to', 'have', 'should to'], 'Obligación externa: have to.'], ['You’d ___ leave now.', 'better', ['rather to', 'best to', 'prefer'], 'Had better + infinitivo: más vale que.']
  ],
  'en-cond': [
    ['If it ___, we’ll stay in.', 'rains', ['will rain', 'would rain', 'rained'], 'Primera condicional: if + presente, will.'], ['If I ___ you, I’d tell her.', 'were', ['am', 'would be', 'will be'], 'Consejo: if I were you.'],
    ['If I had money, I ___ it.', '’d buy', ['’ll buy', 'bought', 'buy'], 'Segunda condicional: if + pasado, would.'], ['If you ___ me, I would have helped.', 'had asked', ['asked', 'would ask', 'have asked'], 'Tercera condicional: if + past perfect.'],
    ['I wish I ___ more time.', 'had', ['have', 'would have', 'will have'], 'Wish + pasado: deseo sobre el presente.'], ['I wish I ___ it.', 'hadn’t said', ['didn’t say', 'haven’t said', 'wouldn’t say'], 'Wish + past perfect: lamento del pasado.', 'Ojalá no lo hubiera dicho.'],
    ['Call me when you ___.', 'arrive', ['will arrive', 'would arrive', 'arrived'], 'Tras when, con sentido de futuro, presente.'], ['We’ll go unless it ___.', 'rains', ['doesn’t rain', 'won’t rain', 'will rain'], 'Unless = a no ser que; ya es negativo.'],
    ['It’s time we ___.', 'left', ['leave', 'will leave', 'are leaving'], 'It’s time + sujeto + pasado.']
  ],
  'en-ger': [
    ['I enjoy ___.', 'cooking', ['to cook', 'cook', 'to cooking'], 'Enjoy + -ing.'], ['I want you ___ here.', 'to stay', ['stay', 'that you stay', 'staying'], 'Want + persona + to: quiero que te quedes.'],
    ['She left without ___ goodbye.', 'saying', ['say', 'to say', 'said'], 'Tras preposición, -ing.'], ['He agreed ___.', 'to help', ['helping', 'help', 'that help'], 'Agree + to.'],
    ['They made him ___.', 'sign', ['to sign', 'signing', 'signed'], 'Make + persona + infinitivo sin to.'], ['Stop ___! I can’t hear.', 'talking', ['to talk', 'talk', 'talked'], 'Stop + -ing: dejar de.'],
    ['I’m looking forward to ___ you.', 'seeing', ['see', 'saw', 'be seeing you'], 'Aquí to es preposición: + -ing.'], ['He admitted ___ the keys.', 'taking', ['to take', 'take', 'to have take'], 'Admit + -ing.'],
    ['I used to ___ there.', 'live', ['living', 'lived', 'be live'], 'Used to + infinitivo: antes solía.'], ['I’m used to ___ early.', 'getting up', ['get up', 'got up', 'gets up'], 'Be used to + -ing: estar acostumbrado a.'], ['Remember ___ the door when you leave.', 'to lock', ['locking', 'lock', 'locked'], 'Remember to: acordarse de hacer algo.']
  ],
  'en-prep': [
    ['The meeting is ___ Monday.', 'on', ['in', 'at', 'the'], 'Días: on.'], ['She was born ___ 1990.', 'in', ['on', 'at', 'the'], 'Años y meses: in.'], ['I’ll see you ___ six.', 'at', ['in', 'on', 'to'], 'Horas: at.'],
    ['It depends ___ the weather.', 'on', ['of', 'from', 'in'], 'Depend on: depender de.'], ['Listen ___ me!', 'to', ['—', 'at', 'for'], 'Listen to + persona.'], ['He’s good ___ chess.', 'at', ['in', 'on', 'for'], 'Good at: se le da bien.'],
    ['I’m waiting ___ the bus.', 'for', ['—', 'to', 'at'], 'Wait for: esperar algo.'], ['She arrived ___ London at noon.', 'in', ['to', 'at', '—'], 'Arrive in + ciudad; arrive at + edificio.'], ['He entered ___ the room.', '—', ['in', 'into', 'to'], 'Enter no lleva preposición.'],
    ['I agree ___ you.', 'with', ['to', 'of', '—'], 'Agree with: estar de acuerdo con.'], ['She’s married ___ a doctor.', 'to', ['with', 'of', 'by'], 'Married to.'], ['Finish it ___ Friday at the latest.', 'by', ['until', 'to', 'since'], 'By: plazo límite. Until: hasta, de forma continuada.']
  ],
  'en-phrasal': [
    ['Can you ___ the light? It’s dark. (encender)', 'turn on', ['turn off', 'turn up', 'turn into'], 'Turn on = encender. Turn off = apagar.'], ['I’m going to ___ smoking. (dejar)', 'give up', ['give in', 'give back', 'give out'], 'Give up + -ing: dejar de.'],
    ['We need to ___ who did it. (averiguar)', 'find out', ['find', 'look out', 'work off'], 'Find out = averiguar.'], ['They ___ the meeting. (cancelaron)', 'called off', ['called on', 'called up', 'called for'], 'Call off = cancelar.'],
    ['She ___ her coat and left. (se puso)', 'put on', ['put off', 'put up', 'put out'], 'Put on = ponerse. Take off = quitarse.'], ['Don’t ___ it ___. Do it today. (aplaces)', 'put / off', ['put / on', 'take / off', 'give / up'], 'Put off = aplazar.'],
    ['Who ___ the children? (cuida de)', 'looks after', ['looks for', 'looks at', 'looks up'], 'Look after = cuidar. Look for = buscar.'], ['We’ve ___ milk. (nos hemos quedado sin)', 'run out of', ['run over', 'run away from', 'run into'], 'Run out of = quedarse sin.'],
    ['I ___ an old friend. (me encontré con)', 'ran into', ['ran over', 'ran out', 'ran up'], 'Run into = encontrarse por casualidad.'], ['He ___ the whole story. (se inventó)', 'made up', ['made out', 'made off', 'did up'], 'Make up = inventar.'], ['I can’t ___ this noise. (soportar)', 'put up with', ['put on with', 'get up with', 'stand with'], 'Put up with = aguantar.']
  ],
  'en-falsos': [
    ['He’s ___ in Madrid at the moment. (actualmente)', 'currently', ['actually', 'presently of', 'recently'], 'Actually = en realidad. Currently = actualmente.'], ['She’s very ___. She never gets angry. (sensata)', 'sensible', ['sensitive', 'sensual', 'sentimental'], 'Sensible = sensato. Sensitive = sensible.'],
    ['I borrowed it from the ___. (biblioteca)', 'library', ['bookshop', 'librarian', 'bookcase'], 'Library = biblioteca. Bookshop = librería.'], ['Two hundred people ___ the wedding. (asistieron a)', 'attended', ['assisted', 'assisted to', 'helped'], 'Attend = asistir. Assist = ayudar.'],
    ['My ___ live in Seville: my mum and dad. (padres)', 'parents', ['relatives', 'fathers', 'familiars'], 'Parents = padres. Relatives = parientes.'], ['She has a ___. She keeps sneezing. (resfriado)', 'cold', ['constipation', 'constipated', 'catarrh of'], 'Constipated = estreñido. To have a cold = estar resfriado.'],
    ['I was so ___! I forgot his name. (avergonzada)', 'embarrassed', ['pregnant', 'ashamed of', 'embarrassing'], 'Embarrassed = avergonzado. Pregnant = embarazada.'], ['Did you ___ who he was? (te diste cuenta de)', 'realise', ['make', 'notice of', 'perform'], 'Realise = darse cuenta. Carry out = realizar.'],
    ['The film was a great ___. (éxito)', 'success', ['exit', 'event', 'succeed'], 'Exit = salida. Success = éxito.'], ['I ___ to help, but I couldn’t. (intenté)', 'tried', ['pretended', 'intended', 'proved'], 'Pretend = fingir. Try = intentar.'],
    ['Put it in the ___. (carpeta)', 'folder', ['carpet', 'file cabinet of', 'portfolio-case'], 'Carpet = moqueta, alfombra. Folder = carpeta.'], ['___, the train was on time. (al final)', 'In the end', ['Eventually not', 'At the end', 'Finally of'], 'In the end = al final, tras todo. At the end (of) = al final de algo.']
  ]
};
function enItem(topic) {
  const [sentence, answer, wrong, explain, es] = pick(UL.bank(topic) || EN_BANK[topic]);
  return { type: 'gap', prompt: es && !UL.mono('en') ? `Completa según la traducción: «${es}»` : wrong.includes('—') || answer === '—' ? 'Elige la opción correcta (— significa «nada»).' : 'Elige la opción correcta.', sentence, options: shuffle([answer, ...wrong]), answer, explain, _gen: topic };
}

/* ---------- Números, hora y ordinales ---------- */
const EN_U = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_T = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function enNum(n) {
  if (n < 20) return EN_U[n];
  if (n < 100) return EN_T[Math.floor(n / 10)] + (n % 10 ? '-' + EN_U[n % 10] : '');
  if (n < 1000) return EN_U[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + enNum(n % 100) : '');
  if (n < 1e6) { const r = n % 1000; return enNum(Math.floor(n / 1000)) + ' thousand' + (r ? (r < 100 ? ' and ' : ' ') + enNum(r) : ''); }
  const r = n % 1e6; return enNum(Math.floor(n / 1e6)) + ' million' + (r ? ' ' + enNum(r) : '');
}
const enFig = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
function enNumEx(cfg) {
  const big = bxTier(cfg) === 'mas';
  const n = big ? pick([100 + rint(900), 1000 + rint(9000), pick([1500, 2026, 10000, 21000, 100000, 1000000, 2500000])]) : pick([rint(21), 13 + rint(7), 20 + rint(80), pick([13, 30, 14, 40, 15, 50, 100])]);
  const w = enNum(n), kind = pick(['toWords', 'toDigits', 'listen', 'choice']);
  const why = n > 1000 ? 'Los millares se separan con coma: 1,500. El punto es para los decimales.' : n > 100 && n % 100 ? 'En inglés británico, and entre las centenas y lo demás: two hundred and five.' : n >= 13 && n < 20 ? '-teen lleva la fuerza al final: thirTEEN; las decenas, al principio: THIRty.' : n === 40 ? 'Forty se escribe sin u.' : n > 20 && n % 10 ? 'De 21 a 99, con guion.' : '';
  if (kind === 'toWords') return { type: 'gap', prompt: 'Escribe el número en letras.', sentence: `${enFig(n)} = ___`, answer: w, accept: [w.replace(/^one (hundred|thousand|million)/, 'a $1'), w.replace(/ and /g, ' ')], explain: why, _gen: 'b-num' };
  if (kind === 'toDigits') return { type: 'gap', prompt: 'Escribe la cifra.', sentence: w + ' = ___', answer: String(n), accept: [enFig(n), n.toLocaleString('es-ES')], explain: why, _gen: 'b-num' };
  if (kind === 'listen') return { type: 'listen', prompt: 'Escucha y escribe la cifra.', answer: String(n), accept: [enFig(n)], tr: w, speakText: w, explain: `${enFig(n)} = ${w}.`, _gen: 'b-num' };
  const near = [n + 10, n - 10, n + 1, n >= 13 && n < 20 ? (n - 10) * 10 : n + 20, n + 100].filter(x => x > 0 && x !== n);
  return { type: 'choice', prompt: '¿Qué número es?', sentence: w, options: bxOpts(enFig(n), near.map(enFig)), answer: enFig(n), explain: why, _gen: 'b-num' };
}
function enTime(h, m) {
  const nx = h === 12 ? 1 : h + 1;
  return "It's " + (m === 0 ? `${enNum(h)} o'clock` : m === 15 ? `quarter past ${enNum(h)}` : m === 30 ? `half past ${enNum(h)}` : m === 45 ? `quarter to ${enNum(nx)}` : m < 30 ? `${enNum(m)} past ${enNum(h)}` : `${enNum(60 - m)} to ${enNum(nx)}`);
}
function enTimeEx(cfg) {
  const more = bxTier(cfg) === 'mas', mins = more ? [5, 10, 20, 25, 35, 40, 50, 55] : [0, 15, 30, 45], h = 1 + rint(12), m = pick(mins);
  if (more && Math.random() < .35) {
    const H = 1 + rint(11), pm = Math.random() < .5, M = pick([0, 15, 30, 45]), t = `${H}${M ? '.' + String(M).padStart(2, '0') : ''} ${pm ? 'pm' : 'am'}`, r = digital(pm ? H + 12 : H, M);
    return { type: 'choice', prompt: '¿Qué hora es en formato de 24 horas?', sentence: t, options: bxOpts(r, [digital(pm ? H : H + 12, M), digital((pm ? H + 12 : H) === 23 ? 22 : (pm ? H + 13 : H + 1), M), digital(H, (M + 15) % 60), digital(H + 12, (M + 30) % 60)]), answer: r, explain: 'Am: de medianoche a mediodía. Pm: de mediodía a medianoche.', _gen: 'b-time' };
  }
  const right = enTime(h, m) + '.', pool = [];
  for (let k = 0; k < 10; k++) pool.push(enTime(1 + rint(12), pick(mins)) + '.');
  pool.push(enTime(h === 12 ? 1 : h + 1, m) + '.', enTime(h === 1 ? 12 : h - 1, m) + '.');
  const why = m === 30 ? 'Half past seven = las siete y media (siete pasadas y media).' : m > 30 ? 'Pasada la media, to y la hora siguiente: quarter to four = cuatro menos cuarto.' : m ? 'Hasta la media, past y la hora en curso; los minutos van delante.' : 'O’clock solo con horas en punto.';
  if (Math.random() < .6) return { type: 'choice', prompt: '¿Qué hora marca el reloj?', pic: clockSvg(h, m), options: bxOpts(right, pool), answer: right, explain: why, _gen: 'b-time' };
  const r = digital(h, m);
  return { type: 'choice', prompt: '¿Qué hora es?', sentence: right, options: bxOpts(r, [digital(h === 12 ? 1 : h + 1, m), digital(h === 1 ? 12 : h - 1, m), digital(h, (60 - m) % 60 || 30), digital(h, (m + 30) % 60)]), answer: r, explain: why, _gen: 'b-time' };
}
const EN_ORD = { 1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth', 9: 'ninth', 12: 'twelfth' };
const enOrd = n => EN_ORD[n] || (n < 20 ? EN_U[n] + 'th' : n % 10 ? EN_T[Math.floor(n / 10)] + '-' + enOrd(n % 10) : EN_T[Math.floor(n / 10)].replace(/y$/, 'ieth'));
const enSuf = n => n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
function enOrdEx(cfg) {
  const n = bxTier(cfg) === 'mas' ? 11 + rint(40) : 1 + rint(10), w = enOrd(n), why = `${n}${enSuf(n)} = ${w}. Las fechas se dicen con ordinal: the ${w} of May.`;
  if (n < 32 && Math.random() < .3) return { type: 'choice', prompt: '¿Cómo se abrevia?', sentence: w, options: bxOpts(n + enSuf(n), ['th', 'st', 'nd', 'rd'].map(s => n + s)), answer: n + enSuf(n), explain: why, _gen: 'b-ord' };
  if (Math.random() < .5) return { type: 'gap', prompt: 'Escribe el ordinal en letras.', sentence: `${n}${enSuf(n)} → ___`, answer: w, explain: why, _gen: 'b-ord' };
  return { type: 'choice', prompt: UL.mono('en') ? `¿Cómo se lee ${UL.ord(n)}?` : `¿Cómo se dice «${n}.º»?`, options: bxOpts(w, [n + 1, n + 2, n > 1 ? n - 1 : 4, n + 10].map(enOrd).concat(enNum(n))), answer: w, explain: why, _gen: 'b-ord' };
}

/* ---------- Vocabulario básico: [palabra, castellano] ---------- */
const enL = s => s.split(';').map(x => x.split('=').map(y => y.trim()));
const BX_EN = {
  dias: { base: enL('Monday=lunes;Tuesday=martes;Wednesday=miércoles;Thursday=jueves;Friday=viernes;Saturday=sábado;Sunday=domingo;January=enero;February=febrero;March=marzo;April=abril;May=mayo;June=junio;July=julio;August=agosto;September=septiembre;October=octubre;November=noviembre;December=diciembre;spring=la primavera;summer=el verano;autumn=el otoño;winter=el invierno'),
    mas: enL('yesterday=ayer;today=hoy;tomorrow=mañana (el día siguiente);the day before yesterday=anteayer;the day after tomorrow=pasado mañana;a week=una semana;a month=un mes;a year=un año;the weekend=el fin de semana;a fortnight=dos semanas, una quincena;next week=la semana que viene;last month=el mes pasado;the morning=la mañana;the afternoon=la tarde (hasta las seis);the evening=la tarde-noche;a bank holiday=un día festivo') },
  colores: { base: enL('red=rojo;blue=azul;green=verde;yellow=amarillo;black=negro;white=blanco;grey=gris;orange=naranja;pink=rosa;purple=morado;brown=marrón;beige=beis'), mas: enL('light blue=azul claro;dark green=verde oscuro;navy blue=azul marino;golden=dorado;silver=plateado;burgundy=granate;turquoise=turquesa;blonde=rubio;ginger=pelirrojo;striped=a rayas') },
  saludos: { base: enL('good morning=buenos días;good afternoon=buenas tardes;good evening=buenas noches (al llegar);good night=buenas noches (al despedirse);hello=hola;goodbye=adiós;see you later=hasta luego;see you tomorrow=hasta mañana;thank you=gracias;you’re welcome=de nada;please=por favor;excuse me=perdone (para llamar la atención);sorry=lo siento;how are you?=¿cómo estás?'), mas: enL('nice to meet you=encantado;enjoy your meal=que aproveche;congratulations=enhorabuena;get well soon=que te mejores;have a good trip=buen viaje;good luck=buena suerte;cheers!=¡salud!, gracias;bless you!=¡Jesús! (al estornudar);welcome=bienvenido;never mind=no importa;of course=por supuesto;take care=cuídate') },
  preguntas: { base: enL('who=quién;what=qué;where=dónde;when=cuándo;why=por qué;how=cómo;which=cuál;whose=de quién'), mas: enL('how much=cuánto;how many=cuántos;how long=cuánto tiempo;how often=con qué frecuencia;how old=cuántos años;how far=a qué distancia;what time=a qué hora;what kind of=qué tipo de') },
  familia: { base: enL('the father=el padre;the mother=la madre;the parents=los padres;the brother=el hermano;the sister=la hermana;the son=el hijo;the daughter=la hija;the grandfather=el abuelo;the grandmother=la abuela;the uncle=el tío;the aunt=la tía;the cousin=el primo, la prima;the husband=el marido;the wife=la mujer, la esposa;the children=los hijos, los niños'), mas: enL('the nephew=el sobrino;the niece=la sobrina;the grandson=el nieto;the granddaughter=la nieta;the father-in-law=el suegro;the mother-in-law=la suegra;the brother-in-law=el cuñado;the sister-in-law=la cuñada;the stepfather=el padrastro;the twins=los gemelos;the relatives=los parientes;the godfather=el padrino') },
  cuerpo: { base: enL('the head=la cabeza;the hair=el pelo;the eye=el ojo;the nose=la nariz;the mouth=la boca;the ear=la oreja;the hand=la mano;the arm=el brazo;the leg=la pierna;the foot=el pie;the back=la espalda;the stomach=el estómago;the heart=el corazón;the tooth=el diente;the face=la cara'), mas: enL('the shoulder=el hombro;the knee=la rodilla;the neck=el cuello;the throat=la garganta;the finger=el dedo (de la mano);the toe=el dedo (del pie);the elbow=el codo;the chest=el pecho;the ankle=el tobillo;the wrist=la muñeca;the lips=los labios;the skin=la piel;the bone=el hueso') },
  comida: { base: enL('bread=pan;water=agua;milk=leche;coffee=café;tea=té;wine=vino;meat=carne;fish=pescado;chicken=pollo;an egg=un huevo;cheese=queso;rice=arroz;pasta=pasta;an apple=una manzana;an orange=una naranja;a banana=un plátano;vegetables=verduras;salad=ensalada;soup=sopa;sugar=azúcar;salt=sal;butter=mantequilla'), mas: enL('a potato=una patata;a tomato=un tomate;an onion=una cebolla;garlic=ajo;a carrot=una zanahoria;beans=alubias;a strawberry=una fresa;grapes=uvas;a pear=una pera;ham=jamón;bacon=beicon;olive oil=aceite de oliva;pepper=pimienta;flour=harina;seafood=marisco;beef=carne de vaca;pork=carne de cerdo;a lemon=un limón') },
  ropa: { base: enL('a shirt=una camisa;trousers=pantalones;a skirt=una falda;a dress=un vestido;a jumper=un jersey;a jacket=una chaqueta;a coat=un abrigo;shoes=zapatos;socks=calcetines;a hat=un sombrero;a T-shirt=una camiseta;jeans=vaqueros'), mas: enL('a scarf=una bufanda;gloves=guantes;a belt=un cinturón;a tie=una corbata;a suit=un traje;boots=botas;a swimsuit=un bañador;pyjamas=pijama;a handbag=un bolso;glasses=gafas;a cap=una gorra;trainers=zapatillas de deporte') },
  casa: { base: enL('a house=una casa;a flat=un piso;the bedroom=el dormitorio;the kitchen=la cocina;the bathroom=el cuarto de baño;the living room=el salón;the door=la puerta;the window=la ventana;the table=la mesa;a chair=una silla;the bed=la cama;the sofa=el sofá;the wardrobe=el armario;the stairs=la escalera'), mas: enL('the ceiling=el techo;the wall=la pared;the floor=el suelo;the roof=el tejado;a drawer=un cajón;a shelf=un estante;the oven=el horno;the fridge=la nevera;the sink=el fregadero;the shower=la ducha;the bath=la bañera;the corridor=el pasillo;the carpet=la moqueta;the key=la llave;the cellar=el sótano') },
  tiempo: { base: enL('it’s hot=hace calor;it’s cold=hace frío;it’s sunny=hace sol;it’s windy=hace viento;it’s cloudy=está nublado;it’s raining=está lloviendo;it’s snowing=está nevando;it’s warm=hace una temperatura agradable;the weather=el tiempo'), mas: enL('it’s foggy=hay niebla;a storm=una tormenta;the rain=la lluvia;the snow=la nieve;hail=granizo;a heatwave=una ola de calor;frost=escarcha, helada;a shower=un chaparrón;drizzle=llovizna;a rainbow=un arcoíris;the forecast=el pronóstico') }
};
const BX_EN_PROF = { base: enL('doctor=médico;nurse=enfermero;teacher=profesor;lawyer=abogado;engineer=ingeniero;waiter=camarero;shop assistant=dependiente;cook=cocinero;student=estudiante;journalist=periodista'), mas: enL('police officer=policía;baker=panadero;actor=actor;hairdresser=peluquero;farmer=agricultor;chemist=farmacéutico;electrician=electricista;architect=arquitecto;singer=cantante;manager=encargado, director;plumber=fontanero;accountant=contable;estate agent=agente inmobiliario;locksmith=cerrajero') };
/* [país, gentilicio, castellano] */
const BX_EN_PAIS = { base: [['Spain', 'Spanish', 'España'], ['England', 'English', 'Inglaterra'], ['France', 'French', 'Francia'], ['Germany', 'German', 'Alemania'], ['Italy', 'Italian', 'Italia'], ['Ireland', 'Irish', 'Irlanda'], ['Portugal', 'Portuguese', 'Portugal'], ['Scotland', 'Scottish', 'Escocia'], ['the United States', 'American', 'Estados Unidos'], ['Morocco', 'Moroccan', 'Marruecos']],
  mas: [['Wales', 'Welsh', 'Gales'], ['the Netherlands', 'Dutch', 'Países Bajos'], ['Switzerland', 'Swiss', 'Suiza'], ['Greece', 'Greek', 'Grecia'], ['China', 'Chinese', 'China'], ['Japan', 'Japanese', 'Japón'], ['Poland', 'Polish', 'Polonia'], ['Turkey', 'Turkish', 'Turquía'], ['Denmark', 'Danish', 'Dinamarca'], ['Brazil', 'Brazilian', 'Brasil'], ['Saudi Arabia', 'Saudi', 'Arabia Saudí']] };
const enBare = w => String(w).replace(/^(?:the|an|a) /i, '');
function vocabEn(items, gid, opts = {}) {
  /* En inglés explicado en inglés, cada palabra lleva una definición en lugar de su traducción */
  const mono = UL.mono('en'); if (mono) items = items.map(x => [x[0], UL.def(x[0], x[1])]);
  const [w, es] = pick(items), note = opts.note ? opts.note(w) : undefined;
  const kind = pick(['meaning', 'say', 'type', 'match', opts.noListen ? 'type' : 'listen']);
  if (kind === 'meaning') return { type: 'choice', prompt: '¿Qué significa?', sentence: w, options: bxOpts(es, items.map(x => x[1])), answer: es, explain: note, _gen: gid };
  if (kind === 'say') return mono ? { type: 'choice', prompt: 'Lee la definición y elige la palabra.', sentence: es, options: bxOpts(w, items.map(x => x[0])), answer: w, explain: note, _gen: gid } : { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(w, items.map(x => x[0])), answer: w, explain: note, _gen: gid };
  const alt = [`{the |a |an |}${enBare(w)}`];
  if (kind === 'type') return mono ? { type: 'gap', prompt: 'Lee la definición y escribe la palabra.', sentence: es + ': ___', answer: w, accept: alt, explain: note, _gen: gid } : { type: 'translate', prompt: es, answer: w, accept: alt, explain: note, _gen: gid };
  if (kind === 'listen') return { type: 'listen', answer: w, accept: alt, tr: mono ? '' : es, explain: note, _gen: gid };
  return { type: 'match', pairs: bxPickN(items, Math.min(5, items.length)).map(x => [x[0], x[1]]), _gen: gid };
}
const EN_DAYS = BX_EN.dias.base.slice(0, 7), EN_MONTHS = BX_EN.dias.base.slice(7, 19);
function enDiasEx(cfg) {
  const r = Math.random(), mas = bxTier(cfg) === 'mas';
  if (r < .35) { const seq = Math.random() < .6 ? EN_DAYS : EN_MONTHS, i = rint(seq.length), nx = seq[(i + 1) % seq.length][0]; return { type: 'choice', prompt: `¿Qué ${seq === EN_DAYS ? 'día' : 'mes'} va después?`, sentence: seq[i][0], options: bxOpts(nx, seq.map(x => x[0])), answer: nx, explain: 'Días y meses se escriben siempre con mayúscula.', _gen: 'b-dias' }; }
  if (mas && r < .6 && !UL.mono('en')) { const d = pick([1, 2, 3, 10, 13, 21, 22, 25, 30]), [mo, es] = pick(EN_MONTHS); return { type: 'translate', prompt: `el ${d} de ${es}`, answer: `${d} ${mo}`, accept: [`{the |}{${d}|${d}${enSuf(d)}|${enOrd(d)}} {of |}${mo}`, `${mo} {the |}{${d}|${d}${enSuf(d)}|${enOrd(d)}}`], explain: `Se escribe «${d} ${mo}» y se lee «the ${enOrd(d)} of ${mo}».`, _gen: 'b-dias' }; }
  return vocabEn(tierItems(BX_EN.dias, cfg), 'b-dias');
}
const EN_SIT = { base: [['Entras en una tienda a las diez de la mañana.', 'good morning'], ['Te vas a dormir.', 'good night'], ['Te despides de alguien a quien verás mañana.', 'see you tomorrow'], ['Te dan las gracias.', 'you’re welcome'], ['Quieres llamar la atención de un desconocido.', 'excuse me'], ['Llegas a una cena a las ocho de la tarde.', 'good evening'], ['Pisas a alguien sin querer.', 'sorry']],
  mas: [['Te presentan a alguien.', 'nice to meet you'], ['Alguien estornuda.', 'bless you!'], ['Una amiga ha aprobado el examen.', 'congratulations'], ['Un compañero está enfermo.', 'get well soon'], ['Un amigo se va de viaje.', 'have a good trip'], ['Alguien se disculpa por algo sin importancia.', 'never mind'], ['Levantas la copa.', 'cheers!']] };
function enSalEx(cfg) {
  if (Math.random() < .45) { const l = EN_SIT[bxTier(cfg)], [s, a] = pick(l); return { type: 'choice', prompt: '¿Qué dices? ' + s, options: bxOpts(a, l.map(x => x[1])), answer: a, _gen: 'b-sal' }; }
  return vocabEn(tierItems(BX_EN.saludos, cfg), 'b-sal');
}
const EN_Q = { base: [['___ do you live? — In London.', 'where'], ['___ is he? — He’s my brother.', 'who'], ['___ do you start? — On Monday.', 'when'], ['___ are you sad? — Because I’m tired.', 'why'], ['___ are you? — Fine, thanks.', 'how'], ['___ are you doing? — Nothing.', 'what'], ['___ bag is this? — It’s Ann’s.', 'whose'], ['___ one do you want, the red one or the blue one?', 'which']],
  mas: [['___ is it? — Ten pounds.', 'how much'], ['___ brothers have you got? — Two.', 'how many'], ['___ are you? — I’m thirty.', 'how old'], ['___ do you see her? — Once a week.', 'how often'], ['___ does the film last? — Two hours.', 'how long'], ['___ does it open? — At nine.', 'what time'], ['___ is the station? — Two miles.', 'how far']] };
function enPregEx(cfg) {
  if (Math.random() < .65) { const l = EN_Q[bxTier(cfg)], [s, a] = pick(l); return { type: 'gap', prompt: 'Completa con la palabra interrogativa.', sentence: s, options: bxOpts(a, l.map(x => x[1])), answer: a, _gen: 'b-preg' }; }
  return vocabEn(tierItems(BX_EN.preguntas, cfg), 'b-preg', { noListen: true });
}
const enAn = w => /^[aeio]/i.test(w) ? 'an' : 'a';
function enProfEx(cfg) {
  const items = tierItems(BX_EN_PROF, cfg);
  if (Math.random() < .4) { const [w, es] = pick(items); return { type: 'gap', prompt: UL.mono('en') ? 'Completa con a o an.' : `Completa con a o an (${es}).`, sentence: `She's ___ ${w}.`, options: ['a', 'an', '—'], answer: enAn(w), explain: `La profesión lleva siempre artículo: she's ${enAn(w)} ${w}. An, ante sonido vocálico.`, _gen: 'b-prof' }; }
  return vocabEn(items, 'b-prof', { note: () => 'Vale para hombre y mujer.' });
}
function enPaisEx(cfg) {
  const items = tierItems(BX_EN_PAIS, cfg), [p, g, es] = pick(items), r = Math.random();
  if (r < .4) return { type: 'gap', prompt: UL.mono('en') ? 'Escribe la nacionalidad.' : `Escribe la nacionalidad (${es}).`, sentence: `She's from ${p}. She's ___.`, answer: g, explain: `${p} → ${g}. Las nacionalidades y los idiomas van con mayúscula.`, _gen: 'b-pais' };
  if (r < .7) return UL.mono('en') ? { type: 'choice', prompt: '¿De qué país es?', sentence: `She's ${g}.`, options: bxOpts(p, items.map(x => x[0])), answer: p, explain: `${p} → ${g}.`, _gen: 'b-pais' } : { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(p, items.map(x => x[0])), answer: p, explain: `Gentilicio: ${g}.`, _gen: 'b-pais' };
  return { type: 'match', pairs: bxPickN(items, 5).map(x => [x[0], x[1]]), _gen: 'b-pais' };
}
const EN_PLACE = { sur: 'on', dans: 'in', sous: 'under', devant: 'in front of', derriere: 'behind', cote: 'next to', entre: 'between', audessus: 'above' };
const EN_PLACE_MAS = [['The chemist’s is ___ the bank. (enfrente de)', 'opposite'], ['The station is ___ the centre. (lejos de)', 'far from'], ['I live ___ the park. (cerca de)', 'near'], ['The toilet is ___ the corridor. (al final de)', 'at the end of'], ['Turn left ___ the traffic lights. (en)', 'at'], ['The statue is ___ the square. (en medio de)', 'in the middle of'], ['The shop is ___ the corner. (a la vuelta de)', 'round']];
function enPrepEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  if (more && Math.random() < .55) { const [s, a] = pick(EN_PLACE_MAS); return { type: 'gap', prompt: 'Completa con la expresión de lugar.', sentence: s, options: bxOpts(a, EN_PLACE_MAS.map(x => x[1])), answer: a, _gen: 'b-prep' }; }
  const keys = Object.keys(EN_PLACE).filter(k => more || k !== 'audessus'), k = pick(keys);
  return { type: 'choice', prompt: '¿Dónde está la pelota?', pic: placeSvg(k), sentence: `The ball is ___ the ${k === 'entre' ? 'boxes' : k === 'sous' ? 'table' : 'box'}.`, options: bxOpts(EN_PLACE[k], keys.map(x => EN_PLACE[x])), answer: EN_PLACE[k], explain: UL.mono('en') ? '' : `${EN_PLACE[k]} = ${PLACE_ES[k]}.`, _gen: 'b-prep' };
}

/* ---------- Registro ---------- */
PRACTICE_TOPICS.en = [
  { id: 'conj', name: 'Tiempos verbales', desc: 'Nueve tiempos, con los verbos irregulares', gen: cfg => enGenConj(cfg.tenses && cfg.tenses.length ? cfg.tenses : ['pres']) },
  { id: 'en-aux', name: 'Preguntas y auxiliares', desc: 'do, did, who broke…, aren’t you?', gen: () => enItem('en-aux') },
  { id: 'en-perf', name: '¿Pasado o perfecto?', desc: 'I saw, I have seen, since, for, yet', gen: () => enItem('en-perf') },
  { id: 'en-modal', name: 'Modales', desc: 'must, should, can’t be, might have', gen: () => enItem('en-modal') },
  { id: 'en-cond', name: 'Condicionales y wish', desc: 'if it rains, if I were, if I had known', gen: () => enItem('en-cond') },
  { id: 'en-ger', name: '¿To o -ing?', desc: 'enjoy cooking, want to go, used to', gen: () => enItem('en-ger') },
  { id: 'en-prep', name: 'Preposiciones', desc: 'on Monday, depend on, arrive in', gen: () => enItem('en-prep') },
  { id: 'en-art', name: 'Artículos', desc: 'a, an, the o nada', gen: () => enItem('en-art') },
  { id: 'en-quant', name: 'Cantidades', desc: 'some, any, much, many, few', gen: () => enItem('en-quant') },
  { id: 'en-phrasal', name: 'Phrasal verbs', desc: 'find out, give up, run into…', gen: () => enItem('en-phrasal') },
  { id: 'en-falsos', name: 'Falsos amigos', desc: 'actually, library, embarrassed…', gen: () => enItem('en-falsos') },
  ...[
    { id: 'b-num', name: 'Números', desc: 'Del 0 al 100 / cifras grandes', gen: enNumEx },
    { id: 'b-time', name: 'La hora', desc: 'Reloj de agujas / minutos, am y pm', gen: enTimeEx },
    { id: 'b-dias', name: 'Días, meses y fechas', desc: 'La semana y los meses / fechas y expresiones de tiempo', gen: enDiasEx },
    { id: 'b-col', name: 'Colores', desc: 'Los colores / matices', gen: c => vocabEn(tierItems(BX_EN.colores, c), 'b-col') },
    { id: 'b-sal', name: 'Saludos y cortesía', desc: 'Lo básico / qué decir en cada situación', gen: enSalEx },
    { id: 'b-preg', name: 'Palabras para preguntar', desc: 'who, where, when… / how much, how often…', gen: enPregEx },
    ...[['familia', 'b-fam', 'Familia', 'La familia cercana / la política'], ['cuerpo', 'b-cuerpo', 'El cuerpo', 'Lo principal / más detalle'], ['comida', 'b-comida', 'Comida y bebida', 'Lo básico / la compra completa'], ['ropa', 'b-ropa', 'Ropa', 'Prendas básicas / complementos'], ['casa', 'b-casa', 'La casa', 'Habitaciones y muebles / partes y aparatos'], ['tiempo', 'b-tiempo', 'El tiempo que hace', 'it’s cold, it’s raining… / fenómenos']]
      .map(([k, id, name, desc]) => ({ id, name, desc, gen: c => vocabEn(tierItems(BX_EN[k], c), id) })),
    { id: 'b-prof', name: 'Profesiones', desc: 'Las más comunes, con a / an', gen: enProfEx },
    { id: 'b-pais', name: 'Países y nacionalidades', desc: 'Spain, Spanish…', gen: enPaisEx },
    { id: 'b-ord', name: 'Ordinales', desc: 'first… tenth / twenty-first', gen: enOrdEx },
    { id: 'b-prep', name: 'Dónde está', desc: 'on, in, under, behind… / opposite, far from', gen: enPrepEx }
  ].map(t => Object.assign({ basic: true }, t))
];
/* Contrarreloj */
const EN_RELOJ = { A1: ['pres', 'cont'], A2: ['pres', 'cont', 'past', 'going'], B1: ['past', 'pcont', 'perf', 'fut', 'cond'], B2: ['past', 'pcont', 'perf', 'cond', 'pperf'], C1: ['past', 'pcont', 'perf', 'cond', 'pperf'] };
function enRelojQ(level) {
  const tenses = EN_RELOJ[level] || ['pres'];
  for (let k = 0; k < 40; k++) {
    const t = pick(tenses), v = pick(EN_VERBS), sj = pick(EN_SUBJ), right = enConj(v, t, sj.p), c = new Set();
    for (let p = 0; p < 4; p++) c.add(enConj(v, t, p));
    ['pres', 'cont', 'past', ...tenses].forEach(x => { if (x !== t) c.add(enConj(v, x, sj.p)); });
    c.delete(right); const others = sample([...c], 3); if (others.length < 3) continue;
    return { prompt: `<span lang="en"><b>${esc(sj.s)}</b> · ${esc(v)}</span> · <span lang="en">${esc(EN_TENSES[t].name)}</span>`, options: shuffle([right, ...others]), answer: right, lang: 'en', show: `${sj.s} ${right} (${v}, ${EN_TENSES[t].name})` };
  }
  return enRelojQ('A1');
}
/* Traducción sin conexión: palabras gramaticales, listas básicas, vocabulario de los juegos y formas verbales */
const EN_FN = Object.fromEntries(enL('the=el, la, los, las;a=un, una;an=un, una;and=y;or=o;but=pero;of=de;to=a, para;in=en, dentro de;on=en, sobre;at=en, a;for=para, durante;from=de, desde;with=con;without=sin;by=por, junto a;about=sobre, acerca de;not=no;no=no; ningún;yes=sí;this=este, esta;that=ese, esa; que;these=estos, estas;those=esos, esas;my=mi;your=tu, su;his=su (de él);her=su (de ella); la;its=su (de ello);our=nuestro;their=su (de ellos);me=me, mí;him=lo, le, él;us=nos;them=los, les, ellos;i=yo;you=tú, vosotros, usted;he=él;she=ella;it=ello, eso;we=nosotros;they=ellos, ellas;there=allí;here=aquí;very=muy;too=también; demasiado;also=también;only=solo;because=porque;if=si;so=así que; tan;then=entonces, luego;than=que (comparación);as=como;can=poder;will=(futuro);would=(condicional);should=debería;must=deber;never=nunca;always=siempre;every=cada;some=algunos, algo de;any=alguno, ninguno;all=todo;nobody=nadie;somebody=alguien;nothing=nada;something=algo;before=antes;after=después;until=hasta;while=mientras'.replace(/; (?=[a-záéí(])/g, ', ')).filter(x => x.length === 2));
function enLocal(w) {
  const r = enLocalEs(w); if (!UL.mono('en') || (r && /^= /.test(r.gloss))) return r;
  const f = String(w).toLowerCase(), t = [f, 'the ' + f, 'a ' + f, 'an ' + f, 'to ' + f].find(x => UL.def(x, ''));
  if (t) return { term: t, gloss: UL.def(t, '') };
  if (!r) return null;
  const g = UL.def(r.term, UL.def('to ' + r.term, '')) || (r.form ? `form of “${r.term}”` : '');
  return g ? { ...r, gloss: g } : null;
}
function enLocalEs(w) {
  const ctr = enExpand(String(w).toLowerCase().replace(/[’]/g, "'"));
  if (/['’]/.test(w) && ctr.includes(' ')) return { term: String(w).toLowerCase(), gloss: `= ${ctr}${/ not$|^cannot/.test(ctr) ? ' (negación)' : ''}` };
  const f = fold(w).replace(/[’']s$/, ''), eq = t => fold(t) === f || fold(enBare(t)) === f;
  if (EN_FN[f]) return { term: f === 'i' ? 'I' : f, gloss: EN_FN[f] };
  const lists = [...Object.values(BX_EN), BX_EN_PROF].flatMap(g => [...g.base, ...g.mas]);
  for (const s of [f, f.replace(/ies$/, 'y'), f.replace(/es$/, ''), f.replace(/s$/, '')]) {
    const eqs = t => fold(t) === s || fold(enBare(t)) === s;
    for (const [t, es] of lists) if (eqs(t)) return { term: t, gloss: es, form: s !== f ? w : undefined };
    const d = typeof GM !== 'undefined' && GM.data.en;
    if (d) for (const l of Object.values(d.themes)) for (const t of l) for (const x of t.words) if (eqs(x[0])) return { term: x[0], gloss: x[1], form: s !== f ? w : undefined };
  }
  return enLemma(w);
}
/* ---------- Corrección: contracciones y grafías ----------
   «I'm» y «I am» valen lo mismo; «color» y «colour», también. Se aplica por igual a la respuesta y a la solución. */
const EN_SPELL = { color: 'colour', colors: 'colours', favorite: 'favourite', center: 'centre', theater: 'theatre', neighbor: 'neighbour', neighbors: 'neighbours', realize: 'realise', realized: 'realised', recognize: 'recognise', recognized: 'recognised', apologize: 'apologise', apologized: 'apologised', organize: 'organise', organized: 'organised', gray: 'grey', honor: 'honour', traveling: 'travelling', traveled: 'travelled', jewelry: 'jewellery', okay: 'ok' };
function enExpand(s) {
  /* Se perdona el apóstrofo olvidado (dont, cant), que no cambia el sentido */
  s = s.replace(/\b(do|does|did|is|are|was|were|have|has|had|could|would|should|must)nt\b/g, "$1n't").replace(/\bcant\b/g, "can't");
  return s.replace(/\bcan't\b|\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/\b(\w+)n't\b/g, '$1 not')
    .replace(/\bi'm\b/g, 'i am').replace(/\blet's\b/g, 'let us').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d better\b/g, ' had better').replace(/'d been\b/g, ' had been').replace(/'d\b/g, ' would')
    .replace(/\b(he|she|it|that|what|where|who|there|here|how|when|why|everybody|everyone|somebody|someone|nobody)'s (got|been|gone|done|taken|left|made|never|already|just)\b/g, '$1 has $2')
    .replace(/\b(he|she|it|that|what|where|who|there|here|how|when|why|everybody|everyone|somebody|someone|nobody)'s\b/g, '$1 is')
    .replace(/[a-z]+/g, w => EN_SPELL[w] || w).replace(/ {2,}/g, ' ').trim();
}
