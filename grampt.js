/* Mots · Portugués europeo: conjugador, práctica a la carta, básicos y consulta de formas verbales.
   Se carga después de basicos.js y se registra en PRACTICE_TOPICS.pt y BX_PT. */
'use strict';

/* ---------- Conjugador ---------- */
const PT_SUBJ = [{ p: 0, s: 'eu' }, { p: 1, s: 'tu' }, { p: 2, s: 'ele' }, { p: 2, s: 'ela' }, { p: 3, s: 'nós' }, { p: 4, s: 'eles' }, { p: 4, s: 'vocês' }];
const PT_TENSES = {
  pres: { name: 'presente', frames: ['Hoje ', 'Normalmente '], why: 'Presente de indicativo.' },
  perf: { name: 'pretérito perfeito', frames: ['Ontem ', 'Na semana passada '], why: 'Pretérito perfeito: hecho terminado (también «he hecho»).' },
  imp: { name: 'imperfeito', frames: ['Antigamente ', 'Naquela época '], why: 'Imperfeito: costumbre o descripción en el pasado.' },
  fut: { name: 'futuro', frames: ['Amanhã ', 'No próximo ano '], why: 'Futuro: infinitivo + -ei, -ás, -á, -emos, -ão.' },
  cond: { name: 'condicional', frames: ['Com mais tempo ', 'No teu lugar '], why: 'Condicional: infinitivo + -ia, -ias, -ia, -íamos, -iam.' },
  cp: { name: 'presente do conjuntivo', frames: ['É preciso que ', 'Talvez '], why: 'Presente do conjuntivo tras una expresión de necesidad o de duda.' },
  ci: { name: 'imperfeito do conjuntivo', frames: ['Era bom que ', 'Oxalá '], why: 'Imperfeito do conjuntivo: se forma desde «eles» en perfeito (-ram → -sse).' },
  cf: { name: 'futuro do conjuntivo', frames: ['Quando ', 'Se '], why: 'Futuro do conjuntivo: tras «quando» o «se» mirando al futuro.' },
  ip: { name: 'infinitivo pessoal', frames: ['É melhor ', 'Trouxe isto para '], why: 'Infinitivo pessoal: infinitivo + -es, -mos, -em.' }
};
const PT_ORDER = ['pres', 'perf', 'imp', 'fut', 'cond', 'cp', 'ci', 'cf', 'ip'];
/* Presente, perfeito y presente do conjuntivo completos; imperfeito y futuro solo si no son regulares. c: complemento; es: traducción */
const PT_IRR = {
  ser: { pres: 'sou és é somos são', perf: 'fui foste foi fomos foram', imp: 'era eras era éramos eram', cp: 'seja sejas seja sejamos sejam', c: 'pontual', cpl: 'pontuais', es: 'ser' },
  estar: { pres: 'estou estás está estamos estão', perf: 'estive estiveste esteve estivemos estiveram', cp: 'esteja estejas esteja estejamos estejam', c: 'em casa', es: 'estar' },
  ter: { pres: 'tenho tens tem temos têm', perf: 'tive tiveste teve tivemos tiveram', imp: 'tinha tinhas tinha tínhamos tinham', cp: 'tenha tenhas tenha tenhamos tenham', c: 'tempo', es: 'tener' },
  ir: { pres: 'vou vais vai vamos vão', perf: 'fui foste foi fomos foram', imp: 'ia ias ia íamos iam', cp: 'vá vás vá vamos vão', c: 'ao mercado', es: 'ir' },
  fazer: { pres: 'faço fazes faz fazemos fazem', perf: 'fiz fizeste fez fizemos fizeram', fut: 'far', cp: 'faça faças faça façamos façam', c: 'o jantar', es: 'hacer' },
  dizer: { pres: 'digo dizes diz dizemos dizem', perf: 'disse disseste disse dissemos disseram', fut: 'dir', cp: 'diga digas diga digamos digam', c: 'a verdade', es: 'decir' },
  trazer: { pres: 'trago trazes traz trazemos trazem', perf: 'trouxe trouxeste trouxe trouxemos trouxeram', fut: 'trar', cp: 'traga tragas traga tragamos tragam', c: 'o vinho', es: 'traer' },
  poder: { pres: 'posso podes pode podemos podem', perf: 'pude pudeste pôde pudemos puderam', cp: 'possa possas possa possamos possam', c: 'sair mais cedo', es: 'poder' },
  querer: { pres: 'quero queres quer queremos querem', perf: 'quis quiseste quis quisemos quiseram', cp: 'queira queiras queira queiramos queiram', c: 'um café', es: 'querer' },
  saber: { pres: 'sei sabes sabe sabemos sabem', perf: 'soube soubeste soube soubemos souberam', cp: 'saiba saibas saiba saibamos saibam', c: 'a resposta', es: 'saber' },
  ver: { pres: 'vejo vês vê vemos veem', perf: 'vi viste viu vimos viram', cp: 'veja vejas veja vejamos vejam', c: 'o mar', es: 'ver' },
  vir: { pres: 'venho vens vem vimos vêm', perf: 'vim vieste veio viemos vieram', imp: 'vinha vinhas vinha vínhamos vinham', cp: 'venha venhas venha venhamos venham', c: 'de comboio', es: 'venir' },
  'pôr': { pres: 'ponho pões põe pomos põem', perf: 'pus puseste pôs pusemos puseram', imp: 'punha punhas punha púnhamos punham', fut: 'por', inf: 'pôr pores pôr pormos porem', cp: 'ponha ponhas ponha ponhamos ponham', c: 'a mesa', es: 'poner' },
  dar: { pres: 'dou dás dá damos dão', perf: 'dei deste deu demos deram', cp: 'dê dês dê dêmos deem', c: 'um passeio', es: 'dar' },
  ouvir: { pres: 'ouço ouves ouve ouvimos ouvem', cp: 'ouça ouças ouça ouçamos ouçam', c: 'a rádio', es: 'oír' },
  pedir: { pres: 'peço pedes pede pedimos pedem', cp: 'peça peças peça peçamos peçam', c: 'a conta', es: 'pedir' },
  dormir: { pres: 'durmo dormes dorme dormimos dormem', cp: 'durma durmas durma durmamos durmam', c: 'a sesta', es: 'dormir' },
  sair: { pres: 'saio sais sai saímos saem', perf: 'saí saíste saiu saímos saíram', imp: 'saía saías saía saíamos saíam', inf: 'sair saíres sair sairmos saírem', cp: 'saia saias saia saiamos saiam', c: 'com amigos', es: 'salir' },
  ler: { pres: 'leio lês lê lemos leem', cp: 'leia leias leia leiamos leiam', c: 'o jornal', es: 'leer' },
  perder: { pres: 'perco perdes perde perdemos perdem', cp: 'perca percas perca percamos percam', c: 'o comboio', es: 'perder' },
  seguir: { pres: 'sigo segues segue seguimos seguem', cp: 'siga sigas siga sigamos sigam', c: 'a pista', es: 'seguir' },
  vestir: { pres: 'visto vestes veste vestimos vestem', cp: 'vista vistas vista vistamos vistam', c: 'o casaco', es: 'ponerse (ropa)' }
};
const PT_REG = {
  falar: ['com o vizinho', 'hablar'], morar: ['em Lisboa', 'vivir (residir)'], trabalhar: ['ao sábado', 'trabajar'], comprar: ['pão', 'comprar'], apanhar: ['o autocarro', 'coger'], encontrar: ['a chave', 'encontrar'],
  esperar: ['pelo elétrico', 'esperar'], deixar: ['um recado', 'dejar'], telefonar: ['à família', 'telefonear'], arranjar: ['a janela', 'arreglar'], perguntar: ['o caminho', 'preguntar'],
  comer: ['peixe', 'comer'], beber: ['um chá', 'beber'], vender: ['a casa', 'vender'], perceber: ['a pergunta', 'entender'], escrever: ['uma carta', 'escribir'], responder: ['à mensagem', 'responder'], correr: ['no parque', 'correr'],
  abrir: ['a porta', 'abrir'], partir: ['de manhã', 'partir, romper'], assistir: ['ao concerto', 'asistir'], decidir: ['a data', 'decidir']
};
const PT_END = {
  a: { pres: ['o', 'as', 'a', 'amos', 'am'], perf: ['ei', 'aste', 'ou', 'ámos', 'aram'], imp: ['ava', 'avas', 'ava', 'ávamos', 'avam'], cp: ['e', 'es', 'e', 'emos', 'em'] },
  e: { pres: ['o', 'es', 'e', 'emos', 'em'], perf: ['i', 'este', 'eu', 'emos', 'eram'], imp: ['ia', 'ias', 'ia', 'íamos', 'iam'], cp: ['a', 'as', 'a', 'amos', 'am'] },
  i: { pres: ['o', 'es', 'e', 'imos', 'em'], perf: ['i', 'iste', 'iu', 'imos', 'iram'], imp: ['ia', 'ias', 'ia', 'íamos', 'iam'], cp: ['a', 'as', 'a', 'amos', 'am'] }
};
const PT_VERBS = [...Object.keys(PT_IRR), ...Object.keys(PT_REG)];
const ptEs = v => PT_IRR[v] ? PT_IRR[v].es : PT_REG[v][1];
/* Cambios de escritura delante de e / a: ficar → fiquei, chegar → cheguei, começar → comecei */
const ptSpell = (stem, end, g) => g !== 'a' || !/^[eé]/.test(end) ? stem : /c$/.test(stem) ? stem.slice(0, -1) + 'qu' : /g$/.test(stem) ? stem + 'u' : /ç$/.test(stem) ? stem.slice(0, -1) + 'c' : stem;
function ptConj(v, t, p) {
  const irr = PT_IRR[v] || {}, g = v === 'pôr' ? 'e' : v.slice(-2, -1), stem = v.slice(0, -2);
  if (irr[t] && ['pres', 'perf', 'imp', 'cp'].includes(t)) return irr[t].split(' ')[p];
  if (['pres', 'perf', 'imp', 'cp'].includes(t)) return ptSpell(stem, PT_END[g][t][p], g) + PT_END[g][t][p];
  if (t === 'fut') return (irr.fut || v) + ['ei', 'ás', 'á', 'emos', 'ão'][p];
  if (t === 'cond') return (irr.fut || v) + ['ia', 'ias', 'ia', 'íamos', 'iam'][p];
  if (t === 'ip') return irr.inf ? irr.inf.split(' ')[p] : v + ['', 'es', '', 'mos', 'em'][p];
  const eles = ptConj(v, 'perf', 4);                       /* -ram */
  if (t === 'cf') { const b = eles.slice(0, -2); return p === 0 || p === 2 ? b.replace('í', 'i') : p === 3 ? b.replace('í', 'i') + 'mos' : b + ['', 'es', '', '', 'em'][p]; }
  if (t === 'ci') {
    const b = eles.slice(0, -3);
    if (p !== 3) return b + ['sse', 'sses', 'sse', '', 'ssem'][p];
    /* nós lleva acento en la vocal temática: falássemos, comêssemos, fizéssemos, partíssemos */
    const last = b.slice(-1), closed = !PT_IRR[v] || ['ler', 'perder'].includes(v);
    return b.slice(0, -1) + ({ a: 'á', e: closed ? 'ê' : 'é', i: 'í', 'í': 'í', o: 'ô' }[last] || last) + 'ssemos';
  }
  return null;
}
/* Índice inverso: forma conjugada → infinitivo, para traducir al tocar una palabra sin conexión */
let PT_FORMS = null;
function ptLemma(w) {
  if (!PT_FORMS) { PT_FORMS = new Map(); for (const v of PT_VERBS) for (const t of PT_ORDER) for (let p = 0; p < 5; p++) { const f = ptConj(v, t, p); if (f && f !== v && !PT_FORMS.has(f)) PT_FORMS.set(f, v); } }
  const f = String(w).toLowerCase().replace(/-(?:me|te|se|lhe|lhes|nos|vos|o|a|os|as|no|na|nos|nas|mo|to|lho|lha)$/, '');
  const v = PT_FORMS.get(f) || (PT_VERBS.includes(f) ? f : null);
  return v ? { term: v, gloss: ptEs(v), form: f !== v ? w : undefined } : null;
}
function ptGenConj(tenses) {
  const t = pick(tenses), bad = { cp: ['poder', 'querer'], ip: ['poder', 'querer'], cond: ['poder'] }[t] || [];
  const v = pick(PT_VERBS.filter(x => !bad.includes(x))), sj = pick(PT_SUBJ), f = ptConj(v, t, sj.p), T = PT_TENSES[t];
  const irr = PT_IRR[v], c = irr ? (sj.p > 2 && irr.cpl) || irr.c : PT_REG[v][0];
  const tail = t === 'cf' ? ', avisa' : '';
  /* «Oxalá» y «Talvez» van sin «que»; con «eu» no se pide consejo a uno mismo */
  const sentence = `${pick(T.frames)}${sj.s} ___ ${c}${tail}.`;
  const why = T.why + (irr ? ` «${v}» es irregular.` : '') + ` ${v} = ${ptEs(v)}.`;
  if (Math.random() < 0.45) {
    const opts = new Set([f]);
    for (const o of shuffle([...PT_ORDER])) { if (opts.size >= 4) break; opts.add(ptConj(v, o, sj.p)); }
    for (let p = 0; opts.size < 4 && p < 5; p++) opts.add(ptConj(v, t, p));
    return { type: 'gap', prompt: `Elige la forma de «${v}»: ${T.name}.`, sentence, options: [...opts], answer: f, explain: why, _gen: 'conj' };
  }
  return { type: 'gap', prompt: `Conjuga «${v}»: ${T.name}.`, sentence: `${sentence} (${v})`, answer: f, explain: why, _gen: 'conj' };
}

/* ---------- Bancos de gramática ---------- */
/* [frase con ___, respuesta, distractores, explicación, traducción opcional para el enunciado] */
const PT_BANK = {
  'pt-contr': [
    ['O gato está ___ jardim.', 'no', ['na', 'em o', 'ao'], 'Em + o = no.'], ['Moro ___ Porto há dez anos.', 'no', ['em', 'na', 'ao'], 'Oporto lleva artículo: o Porto. Em + o = no.'],
    ['Moro ___ Lisboa.', 'em', ['na', 'no', 'à'], 'Lisboa no lleva artículo: em Lisboa.'], ['Vou ___ praia.', 'à', ['ao', 'a', 'na'], 'A + a = à.'],
    ['Gosto muito ___ mar.', 'do', ['da', 'de', 'o'], 'Gostar de + o = do.'], ['Passei ___ tua rua.', 'pela', ['pelo', 'por a', 'na'], 'Por + a = pela.'],
    ['A carta foi escrita ___ notário.', 'pelo', ['por o', 'do', 'ao'], 'Por + o = pelo.'], ['Encontrei a chave ___ gaveta.', 'numa', ['num', 'em uma a', 'à'], 'Em + uma = numa.'],
    ['Chego ___ oito horas.', 'às', ['as', 'nas', 'aos'], 'A hora: a + as = às.'], ['Telefonei ___ meus pais.', 'aos', ['aos os', 'os', 'nos'], 'A + os = aos.'],
    ['Não acredito ___ história. (en esa)', 'nessa', ['nesta', 'essa', 'dessa'], 'Em + essa = nessa.'], ['Preciso ___ livro. (de aquel)', 'daquele', ['naquele', 'àquele', 'deste'], 'De + aquele = daquele.'],
    ['Vamos ___ museu ao domingo.', 'ao', ['a', 'no', 'à'], 'A + o = ao.'], ['O café ___ Rosa é bom.', 'da', ['de', 'do', 'na'], 'Nombre conocido con artículo: a Rosa; de + a = da.']
  ],
  'pt-pron': [
    ['O livro? Vou comprá-___.', 'lo', ['o', 'no', 'lhe'], 'Tras -r cae la consonante y el pronombre pasa a -lo.'], ['As cartas? Eles escrevem-___ à mão.', 'nas', ['as', 'las', 'lhes'], 'Tras -m: -nas.'],
    ['Telefonaste à tua mãe? — Sim, telefonei-___.', 'lhe', ['a', 'la', 'na'], 'Telefonar a alguém: complemento indirecto.'], ['Não ___ conheço.', 'o', ['lhe', 'lo', 'no'], 'Conhecer alguém: directo; não lo atrae delante.', 'No lo conozco.'],
    ['Já ___ disse. (se lo, a él)', 'lho', ['lhe', 'mo', 'o lhe'], 'Lhe + o = lho.'], ['Dá-___! (me lo)', 'mo', ['me', 'lho', 'to'], 'Me + o = mo.'],
    ['Ela disse que ___ amanhã.', 'me telefona', ['telefona-me', 'me telefonar', 'telefonar-me'], 'Tras que, el pronombre va delante.'], ['___ Marta e sou de Faro.', 'Chamo-me', ['Me chamo', 'Chama-me', 'Me chama'], 'En Portugal no se empieza la frase con el pronombre.'],
    ['Quem ___ essa história?', 'te contou', ['contou-te', 'te contaste', 'contou a ti-te'], 'Un interrogativo atrae el pronombre.'], ['Os documentos? Pu-___ na pasta.', 'los', ['os', 'nos', 'lhes'], 'Pus + os = pu-los.'],
    ['Vocês viram a Ana? — Sim, vimo-___.', 'la', ['a', 'na', 'lhe'], 'Vimos + a = vimo-la.'], ['Isto é para ___.', 'ti', ['tu', 'te', 'contigo'], 'Tras preposición: mim, ti, ele, nós.'],
    ['Queres vir ___?', 'comigo', ['com mim', 'com eu', 'comego'], 'Com + mim = comigo; contigo, connosco.'], ['Ninguém ___ ontem.', 'se queixou', ['queixou-se', 'queixou', 'se queixar'], 'Ninguém atrae el pronombre.']
  ],
  'pt-pass': [
    ['Hoje de manhã ___ um café.', 'bebi', ['tenho bebido', 'bebia', 'beba'], 'Hecho terminado, aunque sea de hoy: perfeito.'], ['Ultimamente ___ muito.', 'tenho trabalhado', ['trabalhei', 'trabalhava', 'trabalharei'], 'Algo que se prolonga hasta ahora: perfeito composto.'],
    ['Quando era criança, ___ na aldeia.', 'vivia', ['vivi', 'tenho vivido', 'vivera-me'], 'Situación habitual: imperfeito.'], ['Quando cheguei, ela já ___.', 'tinha saído', ['saiu', 'saía', 'tem saído'], 'Anterior a otro pasado: mais-que-perfeito.'],
    ['Estava a chover quando ___.', 'saímos', ['saíamos', 'temos saído', 'sairmos'], 'El hecho que irrumpe: perfeito.'], ['___ da notícia ontem, pela rádio.', 'Soube', ['Sabia', 'Tenho sabido', 'Sei'], 'Enterarse: perfeito de saber.'],
    ['Todos os domingos ___ em casa da avó.', 'almoçávamos', ['almoçámos', 'temos almoçado ontem', 'almoçarmos'], 'Costumbre: imperfeito.'], ['O concerto ___ duas horas.', 'durou', ['durava', 'tem durado', 'dura-se'], 'Duración cerrada: perfeito.'],
    ['Já ___ aos Açores?', 'foste', ['ias', 'tens ido', 'fores'], '¿Has ido alguna vez? En portugués, perfeito.'], ['Nesse dia ela ___ um vestido azul.', 'trazia', ['trouxe', 'tem trazido', 'traga'], 'Descripción: imperfeito.'],
    ['Quem ___ esta fotografia?', 'tirou', ['tirava', 'tem tirado', 'tirará-se'], 'Hecho concreto: perfeito.'], ['Nos últimos meses ___ pouco.', 'tem chovido', ['choveu-se', 'chovia-se', 'chova'], 'Repetido hasta ahora: perfeito composto.']
  ],
  'pt-conj': [
    ['Quando ___ a casa, liga-me.', 'chegares', ['chegas', 'chegues', 'chegaste'], 'Quando + futuro: futuro do conjuntivo.'], ['Se ___ tempo, passa por cá.', 'tiveres', ['tens', 'tenhas', 'terás'], 'Se + condición posible: futuro do conjuntivo.'],
    ['Quero que ___ a verdade.', 'digas', ['dizes', 'disseres', 'dirás'], 'Querer que + presente do conjuntivo.'], ['Embora ___ cansado, vou.', 'esteja', ['estou', 'estiver', 'estar'], 'Embora + conjuntivo.'],
    ['Acho que ela ___ razão.', 'tem', ['tenha', 'tiver', 'tivesse'], 'Opinión afirmativa: indicativo.'], ['Não acho que ela ___ razão.', 'tenha', ['tem', 'tiver', 'terá'], 'Opinión negada: conjuntivo.'],
    ['Se eu ___ rico, viajava.', 'fosse', ['for', 'era', 'seja'], 'Hipótesis irreal: imperfeito do conjuntivo.'], ['Talvez ___ amanhã.', 'chova', ['chove', 'chover', 'choverá'], 'Talvez + presente do conjuntivo.'],
    ['Assim que ___ alguma coisa, digo-te.', 'souber', ['sei', 'saiba', 'soube'], 'Assim que, hacia el futuro: futuro do conjuntivo.'], ['Caso ___ ajuda, telefona.', 'precises de', ['precisas de', 'precisares de', 'precisavas de'], 'Caso + presente do conjuntivo.'],
    ['Ainda bem que ___!', 'vieste', ['venhas', 'vieres', 'viesses'], 'Ainda bem que + indicativo.'], ['Faz como ___.', 'quiseres', ['queiras', 'queres', 'quisesses'], 'Como, abierto al futuro: futuro do conjuntivo.'],
    ['Fecha a porta antes que o gato ___.', 'fuja', ['foge', 'fugir', 'fugirá'], 'Antes que + presente do conjuntivo.'], ['Era bom que eles ___ hoje.', 'viessem', ['venham', 'vierem', 'vinham'], 'Principal en imperfecto: imperfeito do conjuntivo.']
  ],
  'pt-inf': [
    ['É melhor nós ___ já.', 'irmos', ['ir-nos', 'vamos', 'formos'], 'Nós: infinitivo + -mos.'], ['Trouxe o mapa para tu ___.', 'veres', ['ver', 'vires', 'vejas'], 'Tu: infinitivo + -es. Vires sería el futuro do conjuntivo.'],
    ['Saíram sem eu ___.', 'dar por isso', ['dou por isso', 'dê por isso', 'dei por isso'], 'Sem + eu + infinitivo.'], ['Antes de eles ___, limpámos tudo.', 'chegarem', ['chegar-lhes', 'cheguem', 'chegam'], 'Eles: infinitivo + -em.'],
    ['Queremos ___ cedo.', 'sair', ['sairmos', 'saiamos', 'saímos'], 'Mismo sujeto: infinitivo sin conjugar.'], ['Apesar de ___ sono, ficámos.', 'termos', ['ter-nos', 'tivermos', 'temos'], 'Apesar de + infinitivo personal.'],
    ['Pedi-lhes para ___.', 'esperarem', ['esperem', 'esperam', 'esperassem-se'], 'Para + infinitivo personal de eles.'], ['Basta ___ o teu nome.', 'escreveres', ['escreves', 'escrevas-te', 'escreva'], 'Basta + infinitivo personal de tu.'],
    ['Fomos multados por ___ depressa.', 'conduzirmos', ['conduzimos', 'conduzamos', 'conduzirem'], 'Por + infinitivo personal de nós.'], ['O facto de vocês não ___ nada é grave.', 'dizerem', ['dizem', 'digam-se', 'disserem'], 'O facto de + infinitivo personal.']
  ],
  'pt-serestar': [
    ['A Marta ___ médica.', 'é', ['está', 'fica', 'anda'], 'Profesión: ser.'], ['O café ___ frio, pede outro.', 'está', ['é', 'anda', 'fica-se'], 'Estado de ahora: estar.'],
    ['Quando soube, ela ___ furiosa.', 'ficou', ['foi', 'era', 'andou'], 'Cambio de estado: ficar.'], ['Ultimamente o Rui ___ triste.', 'anda', ['é', 'fica-se', 'vai-se'], 'Estado que se prolonga: andar.'],
    ['O museu ___ na Baixa.', 'fica', ['anda', 'está-se', 'vai'], 'Situación de un edificio: ficar.'], ['Hoje ___ muito calor.', 'está', ['é', 'faz-se', 'anda'], 'Tiempo atmosférico: estar.'],
    ['Já ___ tarde.', 'é', ['está', 'fica', 'anda'], 'Con tarde y cedo: ser.'], ['A porta ___ aberta.', 'está', ['é', 'tem', 'anda'], 'Resultado: estar + participio.'],
    ['Eles ___ de Braga.', 'são', ['estão', 'ficam', 'andam'], 'Origen: ser.'], ['Não saio, ___ em casa.', 'fico', ['sou', 'ando', 'vou'], 'Quedarse: ficar.'],
    ['Ele ___ a aprender piano.', 'anda', ['é', 'fica de', 'vai de'], 'Actividad que dura un tiempo: andar a.'], ['Que horas ___?', 'são', ['estão', 'há', 'ficam'], 'La hora: ser.']
  ],
  'pt-falsos': [
    ['Este peixe tem um cheiro ___. (raro)', 'esquisito', ['raro-o', 'delicioso', 'requintado'], 'Esquisito = raro.'], ['O carro está na ___. (taller)', 'oficina', ['escritório', 'loja', 'garagem-se'], 'Oficina = taller.'],
    ['Trabalho num ___ no centro. (oficina)', 'escritório', ['oficina', 'escritor', 'balcão'], 'Escritório = oficina.'], ['Um ___ de água, se faz favor. (vaso)', 'copo', ['vaso', 'taça', 'prato'], 'Copo = vaso; vaso = maceta.'],
    ['Qual é o seu ___? (apellido)', 'apelido', ['alcunha', 'sobrenome-te', 'nome próprio'], 'Apelido = apellido; alcunha = apodo.'], ['Ainda não ___ a pergunta. (entendí)', 'percebi', ['apercebi-me', 'recebi', 'entendia-me'], 'Perceber = entender.'],
    ['O corredor é muito ___. (ancho)', 'largo', ['comprido', 'ancho', 'longo'], 'Largo = ancho; comprido = largo.'], ['___ às sete todos os dias. (me despierto)', 'Acordo', ['Concordo', 'Combino', 'Desperdiço'], 'Acordar = despertarse; combinar = quedar.'],
    ['Comi ___ à lagareiro. (pulpo)', 'polvo', ['pó', 'pulmão', 'pulpo'], 'Polvo = pulpo; pó = polvo.'], ['Ela é muito ___: tira sempre boas notas. (lista)', 'esperta', ['pronta', 'lista', 'experta'], 'Esperto = listo; pronto = preparado; a lista = la lista.'],
    ['Estou ___, preciso de lenços. (resfriado)', 'constipado', ['resfriado de', 'embaraçado', 'apaixonado'], 'Constipado = resfriado.'], ['Deixei uma ___ ao empregado. (propina)', 'gorjeta', ['propina', 'conta', 'multa'], 'Gorjeta = propina; propina = tasa universitaria.'],
    ['As crianças ___ no jardim. (juegan)', 'brincam', ['jogam-se', 'saltam-se', 'tocam'], 'Brincar = jugar los niños; jogar, a un juego con reglas.'], ['Que ___ agradável! (lugar)', 'sítio', ['cerco', 'assédio', 'sito'], 'Sítio = lugar.']
  ]
};
function ptItem(topic) {
  const [sentence, answer, wrong, explain, es] = pick(PT_BANK[topic]);
  return { type: 'gap', prompt: es ? `Completa según la traducción: «${es}»` : 'Elige la opción correcta.', sentence, options: shuffle([answer, ...wrong]), answer, explain, _gen: topic };
}

/* ---------- Números, hora y ordinales ---------- */
const PT_U = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove'];
const PT_T = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const PT_C = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
function ptNum(n) {
  if (n < 20) return PT_U[n];
  if (n < 100) return PT_T[Math.floor(n / 10)] + (n % 10 ? ' e ' + PT_U[n % 10] : '');
  if (n === 100) return 'cem';
  if (n < 1000) return PT_C[Math.floor(n / 100)] + (n % 100 ? ' e ' + ptNum(n % 100) : '');
  if (n < 1000000) { const k = Math.floor(n / 1000), r = n % 1000; return (k === 1 ? 'mil' : ptNum(k) + ' mil') + (r ? (r < 100 || r % 100 === 0 ? ' e ' : ' ') + ptNum(r) : ''); }
  const m = Math.floor(n / 1000000), r = n % 1000000; return (m === 1 ? 'um milhão' : ptNum(m) + ' milhões') + (r ? (r % 1000 ? ' ' : ' e ') + ptNum(r) : '');
}
function ptNumEx(cfg) {
  const big = bxTier(cfg) === 'mas';
  const n = big ? pick([101, 115, 200, 250, 300, 500, 999, 100 + rint(900), 1000 + rint(9000), 1974, 2026, 10000, 21000, 100000, 1000000]) : pick([rint(21), 16, 17, 19, 21 + rint(79), 100]);
  const w = ptNum(n), kind = pick(['w', 'd', 'l', 'c', 'c']);
  const why = [16, 17, 19].includes(n % 100) && n < 100 ? 'En Portugal: dezasseis, dezassete, dezanove; en Brasil, con e: dezesseis, dezessete, dezenove.' : n === 100 ? '«Cem» solo para cien justo; a partir de 101, «cento e um».' : n > 20 && n < 100 && n % 10 ? 'Decena y unidad se unen con «e».' : '';
  const ex = why || undefined;
  if (kind === 'w') return { type: 'gap', prompt: 'Escribe el número en letras.', sentence: `${n.toLocaleString(UL.locale)} = ___`, answer: w, explain: ex, _gen: 'b-num' };
  if (kind === 'd') return { type: 'gap', prompt: 'Escribe la cifra.', sentence: w + ' = ___', answer: String(n), accept: [n.toLocaleString('es-ES'), n.toLocaleString(UL.locale)], explain: ex, _gen: 'b-num' };
  if (kind === 'l') return { type: 'listen', prompt: 'Escucha y escribe la cifra.', answer: String(n), accept: [n.toLocaleString('es-ES'), n.toLocaleString(UL.locale)], tr: w, speakText: w, explain: `${n} = ${w}.`, _gen: 'b-num' };
  const near = [n + 10, n - 10, n + 1, n + 20, n + 100].filter(x => x > 0 && x !== n);
  return { type: 'choice', prompt: '¿Qué número es?', sentence: w, options: bxShuffle([String(n), ...bxPickN(near, 3).map(String)]), answer: String(n), explain: ex, _gen: 'b-num' };
}
const ptHour = h => h === 1 ? 'uma' : h === 2 ? 'duas' : h === 21 ? 'vinte e uma' : h === 22 ? 'vinte e duas' : ptNum(h);
function ptTime(h, m) {
  const S = x => x === 1 ? 'É ' : 'São ';
  if (m === 0) return S(h) + ptHour(h) + (h === 1 ? ' hora' : ' horas');
  if (m === 30) return S(h) + ptHour(h) + ' e meia';
  if (m === 15) return S(h) + ptHour(h) + ' e um quarto';
  if (m === 45) return S(h + 1) + ptHour(h + 1) + ' menos um quarto';
  return m < 30 ? S(h) + ptHour(h) + ' e ' + ptNum(m) : S(h + 1) + ptHour(h + 1) + ' menos ' + ptNum(60 - m);
}
function ptTimeEx(cfg) {
  const more = bxTier(cfg) === 'mas', mins = more ? [5, 10, 20, 25, 35, 40, 50, 55] : [0, 15, 30, 45];
  const rnd = () => { const m = pick(mins); return [1 + rint(m > 30 ? 10 : 11), m]; }, [h, m] = rnd(), right = ptTime(h, m) + '.';
  const pool = [ptTime(h === 11 ? 10 : h + 1, m) + '.', ptTime(h, (m + 30) % 60) + '.']; for (let k = 0; k < 10; k++) pool.push(ptTime(...rnd()) + '.');
  const why = m > 30 ? 'Pasada la media se cuenta hacia la hora siguiente con «menos». También se oye «um quarto para as…».' : h === 1 ? 'Con la una, en singular: é uma hora.' : h === 2 ? 'Las horas son femeninas: duas horas.' : undefined;
  if (more && Math.random() < 0.35) {
    const H = 13 + rint(10), M = pick([5, 10, 15, 20, 30, 40, 45, 50]);
    return { type: 'choice', prompt: 'Horario oficial (24 horas): ¿qué hora es?', sentence: `São ${ptHour(H)} e ${ptNum(M)}.`, options: bxShuffle([digital(H, M), digital(H - 12, M), digital(H - 1, M), digital(H, (M + 15) % 60)]), answer: digital(H, M), explain: 'En estaciones y avisos se usan las 24 horas y los minutos tal cual.', _gen: 'b-time' };
  }
  if (Math.random() < 0.6) return { type: 'choice', prompt: '¿Qué hora marca el reloj?', pic: clockSvg(h, m), options: bxOpts(right, pool), answer: right, explain: why, _gen: 'b-time' };
  return { type: 'choice', prompt: '¿Qué hora es?', sentence: right, options: bxShuffle([...new Set([digital(h, m), digital(h === 11 ? 10 : h + 1, m), digital(h, (m + 30) % 60), digital(h, (m + 5) % 60)])]), answer: digital(h, m), explain: why, _gen: 'b-time' };
}
const PT_ORD = ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo'];
const PT_ORDT = ['', '', 'vigésimo', 'trigésimo', 'quadragésimo', 'quinquagésimo'];
const ptOrd = n => n <= 10 ? PT_ORD[n] : n < 20 ? 'décimo ' + PT_ORD[n - 10] : n === 100 ? 'centésimo' : PT_ORDT[Math.floor(n / 10)] + (n % 10 ? ' ' + PT_ORD[n % 10] : '');
function ptOrdEx(cfg) {
  const n = bxTier(cfg) === 'mas' ? pick([11, 12, 13, 15, 18, 20, 21, 25, 30, 42, 50, 100]) : 1 + rint(10), w = ptOrd(n);
  const why = n > 10 && n < 100 && n % 10 ? 'Los compuestos se escriben en dos palabras y las dos concuerdan: décima primeira.' : 'Concuerda en género: primeira, segunda… De ahí segunda-feira, terça-feira.';
  if (Math.random() < 0.5) return { type: 'gap', prompt: 'Escribe el ordinal en letras (masculino).', sentence: `${UL.ord(n)} → ___`, answer: w, explain: why, _gen: 'b-ord' };
  return { type: 'choice', prompt: `¿Cómo se dice «${UL.ord(n)}»?`, options: bxOpts(w, [n + 1, n + 2, n > 2 ? n - 1 : 5, 7].filter(x => x !== n && (x <= 59)).map(ptOrd)), answer: w, explain: why, _gen: 'b-ord' };
}

/* ---------- Vocabulario básico: [palabra con artículo, castellano] ---------- */
const ptL = s => s.split(';').map(x => x.split('=').map(y => y.trim()));
const BX_PT = {
  dias: { base: ptL('segunda-feira=lunes;terça-feira=martes;quarta-feira=miércoles;quinta-feira=jueves;sexta-feira=viernes;sábado=sábado;domingo=domingo;janeiro=enero;fevereiro=febrero;março=marzo;abril=abril;maio=mayo;junho=junio;julho=julio;agosto=agosto;setembro=septiembre;outubro=octubre;novembro=noviembre;dezembro=diciembre;a primavera=la primavera;o verão=el verano;o outono=el otoño;o inverno=el invierno'),
    mas: ptL('ontem=ayer;hoje=hoy;amanhã=mañana (el día siguiente);anteontem=anteayer;depois de amanhã=pasado mañana;a semana=la semana;o mês=el mes;o ano=el año;o fim de semana=el fin de semana;na próxima semana=la semana que viene;no mês passado=el mes pasado;a manhã=la mañana;a tarde=la tarde;a noite=la noche;a madrugada=la madrugada;o feriado=el día festivo') },
  colores: { base: ptL('vermelho=rojo;azul=azul;verde=verde;amarelo=amarillo;preto=negro;branco=blanco;cinzento=gris;cor de laranja=naranja;cor-de-rosa=rosa;roxo=morado;castanho=marrón;bege=beis'), mas: ptL('azul-claro=azul claro;verde-escuro=verde oscuro;dourado=dorado;prateado=plateado;bordô=granate;turquesa=turquesa;louro=rubio;ruivo=pelirrojo') },
  saludos: { base: ptL('bom dia=buenos días;boa tarde=buenas tardes;boa noite=buenas noches;olá=hola;adeus=adiós;até logo=hasta luego;até amanhã=hasta mañana;obrigado=gracias (hombre);obrigada=gracias (mujer);de nada=de nada;se faz favor=por favor;desculpe=disculpe;sim=sí;não=no;tudo bem?=¿qué tal?;como está?=¿cómo está usted?'), mas: ptL('muito prazer=mucho gusto;com licença=con permiso;bom apetite=que aproveche;parabéns=felicidades, enhorabuena;as melhoras=que te mejores;boa viagem=buen viaje;boa sorte=buena suerte;saúde!=¡salud!;bem-vindo=bienvenido;com certeza=por supuesto;não faz mal=no pasa nada;até já=hasta ahora') },
  preguntas: { base: ptL('quem=quién;o que=qué;onde=dónde;quando=cuándo;porque=por qué;como=cómo;quanto=cuánto;qual=cuál'), mas: ptL('de onde=de dónde;desde quando=desde cuándo;a que horas=a qué hora;quanto tempo=cuánto tiempo;para quê=para qué;com quem=con quién;de quem=de quién;quantas vezes=cuántas veces') },
  familia: { base: ptL('o pai=el padre;a mãe=la madre;os pais=los padres;o irmão=el hermano;a irmã=la hermana;o filho=el hijo;a filha=la hija;o avô=el abuelo;a avó=la abuela;o tio=el tío;a tia=la tía;o primo=el primo;a prima=la prima;o marido=el marido;a mulher=la mujer;a criança=el niño, la niña'), mas: ptL('o sobrinho=el sobrino;a sobrinha=la sobrina;o neto=el nieto;a neta=la nieta;o sogro=el suegro;a sogra=la suegra;o cunhado=el cuñado;a cunhada=la cuñada;o genro=el yerno;a nora=la nuera;os gémeos=los gemelos;o padrinho=el padrino;o afilhado=el ahijado;o padrasto=el padrastro') },
  cuerpo: { base: ptL('a cabeça=la cabeza;o cabelo=el pelo;o olho=el ojo;o nariz=la nariz;a boca=la boca;a orelha=la oreja;a mão=la mano;o braço=el brazo;a perna=la pierna;o pé=el pie;as costas=la espalda;a barriga=la tripa;o coração=el corazón;o dente=el diente;a cara=la cara'), mas: ptL('o ombro=el hombro;o joelho=la rodilla;o pescoço=el cuello;a garganta=la garganta;o dedo=el dedo;a unha=la uña;o cotovelo=el codo;o peito=el pecho;o tornozelo=el tobillo;o pulso=la muñeca;os lábios=los labios;a testa=la frente;a pele=la piel;o estômago=el estómago') },
  comida: { base: ptL('o pão=el pan;a água=el agua;o leite=la leche;o café=el café;o chá=el té;o vinho=el vino;a carne=la carne;o peixe=el pescado;o frango=el pollo;o ovo=el huevo;o queijo=el queso;o arroz=el arroz;a massa=la pasta;a maçã=la manzana;a laranja=la naranja;a banana=el plátano;os legumes=la verdura;a salada=la ensalada;a sopa=la sopa;o açúcar=el azúcar;o sal=la sal;a manteiga=la mantequilla'), mas: ptL('a batata=la patata;o tomate=el tomate;a cebola=la cebolla;o alho=el ajo;a cenoura=la zanahoria;o feijão=las alubias;o morango=la fresa;a uva=la uva;a pera=la pera;o presunto=el jamón curado;o fiambre=el jamón cocido;o azeite=el aceite de oliva;a pimenta=la pimienta;a farinha=la harina;o marisco=el marisco;o bacalhau=el bacalao;o polvo=el pulpo;o limão=el limón') },
  ropa: { base: ptL('a camisa=la camisa;as calças=los pantalones;a saia=la falda;o vestido=el vestido;a camisola=el jersey;o casaco=la chaqueta, el abrigo;os sapatos=los zapatos;as meias=los calcetines;o chapéu=el sombrero;a t-shirt=la camiseta;as calças de ganga=los vaqueros'), mas: ptL('o cachecol=la bufanda;as luvas=los guantes;o cinto=el cinturón;a gravata=la corbata;o fato=el traje;as botas=las botas;o fato de banho=el bañador;o pijama=el pijama;a carteira=el bolso, la cartera;os óculos=las gafas;o boné=la gorra;os ténis=las zapatillas de deporte') },
  casa: { base: ptL('a casa=la casa;o apartamento=el piso;o quarto=el dormitorio;a cozinha=la cocina;a casa de banho=el cuarto de baño;a sala=el salón;a porta=la puerta;a janela=la ventana;a mesa=la mesa;a cadeira=la silla;a cama=la cama;o sofá=el sofá;o armário=el armario;a escada=la escalera'), mas: ptL('o teto=el techo;a parede=la pared;o chão=el suelo;o telhado=el tejado;a gaveta=el cajón;a prateleira=el estante;o forno=el horno;o frigorífico=la nevera;o lava-loiça=el fregadero;o chuveiro=la ducha;a banheira=la bañera;o corredor=el pasillo;a varanda=el balcón;o tapete=la alfombra;a chave=la llave') },
  tiempo: { base: ptL('está calor=hace calor;está frio=hace frío;está sol=hace sol;está vento=hace viento;está bom tempo=hace buen tiempo;está mau tempo=hace mal tiempo;chove=llueve;neva=nieva;há nuvens=hay nubes;o tempo=el tiempo'), mas: ptL('há nevoeiro=hay niebla;a trovoada=la tormenta;a chuva=la lluvia;a neve=la nieve;o granizo=el granizo;a onda de calor=la ola de calor;a geada=la helada;o aguaceiro=el chaparrón;o céu está nublado=el cielo está nublado;o arco-íris=el arcoíris;a previsão=el pronóstico') }
};
const BX_PT_PROF = { base: [['médico', 'médica', 'médico'], ['enfermeiro', 'enfermeira', 'enfermero'], ['professor', 'professora', 'profesor'], ['advogado', 'advogada', 'abogado'], ['engenheiro', 'engenheira', 'ingeniero'], ['empregado de mesa', 'empregada de mesa', 'camarero'], ['vendedor', 'vendedora', 'vendedor'], ['cozinheiro', 'cozinheira', 'cocinero'], ['estudante', 'estudante', 'estudiante'], ['jornalista', 'jornalista', 'periodista']],
  mas: [['polícia', 'polícia', 'policía'], ['padeiro', 'padeira', 'panadero'], ['ator', 'atriz', 'actor'], ['cabeleireiro', 'cabeleireira', 'peluquero'], ['agricultor', 'agricultora', 'agricultor'], ['farmacêutico', 'farmacêutica', 'farmacéutico'], ['eletricista', 'eletricista', 'electricista'], ['arquiteto', 'arquiteta', 'arquitecto'], ['cantor', 'cantora', 'cantante'], ['diretor', 'diretora', 'director']] };
/* [país con artículo o sin él, gentilicio m., f., castellano] */
const BX_PT_PAIS = { base: [['Portugal', 'português', 'portuguesa', 'Portugal'], ['a Espanha', 'espanhol', 'espanhola', 'España'], ['a França', 'francês', 'francesa', 'Francia'], ['a Alemanha', 'alemão', 'alemã', 'Alemania'], ['a Itália', 'italiano', 'italiana', 'Italia'], ['a Inglaterra', 'inglês', 'inglesa', 'Inglaterra'], ['o Brasil', 'brasileiro', 'brasileira', 'Brasil'], ['Angola', 'angolano', 'angolana', 'Angola'], ['Marrocos', 'marroquino', 'marroquina', 'Marruecos']],
  mas: [['Moçambique', 'moçambicano', 'moçambicana', 'Mozambique'], ['Cabo Verde', 'cabo-verdiano', 'cabo-verdiana', 'Cabo Verde'], ['a Suíça', 'suíço', 'suíça', 'Suiza'], ['a Grécia', 'grego', 'grega', 'Grecia'], ['a China', 'chinês', 'chinesa', 'China'], ['o Japão', 'japonês', 'japonesa', 'Japón'], ['os Estados Unidos', 'americano', 'americana', 'Estados Unidos'], ['a Polónia', 'polaco', 'polaca', 'Polonia'], ['a Argentina', 'argentino', 'argentina', 'Argentina'], ['o México', 'mexicano', 'mexicana', 'México']] };
const ptBare = w => w.replace(/^(?:os|as|o|a) (?!que)/, '');
function vocabPt(items, gid, opts = {}) {
  const [w, es] = pick(items), g = /^(o|os) (?!que)/.test(w) ? 'masculino' : /^(a|as) (?!que)/.test(w) ? 'femenino' : '';
  const note = [g ? `«${ptBare(w)}» es ${g}.` : '', opts.note ? opts.note(w) : ''].filter(Boolean).join(' ') || undefined;
  const kind = pick(['meaning', 'say', 'type', 'match', opts.noListen ? 'type' : 'listen']);
  if (kind === 'meaning') return { type: 'choice', prompt: '¿Qué significa?', sentence: w, options: bxOpts(es, items.map(x => x[1])), answer: es, explain: note, _gen: gid };
  if (kind === 'say') return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(w, items.map(x => x[0])), answer: w, explain: note, _gen: gid };
  if (kind === 'type') return { type: 'translate', prompt: es, answer: w, accept: ptBare(w) !== w ? [ptBare(w)] : [], explain: note, _gen: gid };
  if (kind === 'listen') return { type: 'listen', answer: w, tr: es, explain: note, _gen: gid };
  return { type: 'match', pairs: bxPickN(items, Math.min(5, items.length)).map(x => [x[0], x[1]]), _gen: gid };
}
const PT_DAYS = BX_PT.dias.base.slice(0, 7), PT_MONTHS = BX_PT.dias.base.slice(7, 19);
function ptDiasEx(cfg) {
  const r = Math.random();
  if (r < 0.35) { const seq = Math.random() < 0.6 ? PT_DAYS : PT_MONTHS, i = rint(seq.length), nx = seq[(i + 1) % seq.length][0]; return { type: 'choice', prompt: `¿Qué ${seq === PT_DAYS ? 'día' : 'mes'} va después?`, sentence: seq[i][0], options: bxOpts(nx, seq.map(x => x[0])), answer: nx, explain: seq === PT_DAYS ? 'La semana se numera desde el domingo: segunda (2.ª) es lunes.' : 'Los meses se escriben en minúscula.', _gen: 'b-dias' }; }
  if (bxTier(cfg) === 'mas' && r < 0.6) { const d = pick([1, 2, 5, 10, 13, 25, 31]), [mo, es] = pick(PT_MONTHS); return { type: 'translate', prompt: `el ${d} de ${es}`, answer: `${d} de ${mo}`, accept: [`{o |}{dia |}${d === 1 ? '{um|primeiro|1}' : `{${d}|${ptNum(d)}}`} de ${mo}`], explain: 'Las fechas van con el número cardinal; el día 1 admite «um» y «primeiro».', _gen: 'b-dias' }; }
  return vocabPt(tierItems(BX_PT.dias, cfg), 'b-dias');
}
const PT_COL_F = { vermelho: 'vermelha', amarelo: 'amarela', preto: 'preta', branco: 'branca', cinzento: 'cinzenta', roxo: 'roxa', castanho: 'castanha', dourado: 'dourada', prateado: 'prateada' };
function ptColEx(cfg) {
  if (Math.random() < 0.4) { const n = pick(['uma saia', 'uma casa', 'uma porta', 'uma camisa', 'uma mala']), c = pick([...Object.keys(PT_COL_F), 'azul', 'verde', 'cor-de-rosa']), f = PT_COL_F[c] || c; return { type: 'gap', prompt: `Concuerda el color «${c}».`, sentence: `${cap(n)} ___.`, answer: f, explain: PT_COL_F[c] ? `Femenino en -a: ${f}.` : `«${c}» no cambia en femenino.`, _gen: 'b-col' }; }
  return vocabPt(tierItems(BX_PT.colores, cfg), 'b-col');
}
const PT_SIT = { base: [['Entras en una tienda a las diez de la mañana.', 'bom dia'], ['Te vas a dormir.', 'boa noite'], ['Te despides de alguien a quien verás mañana.', 'até amanhã'], ['Te dan las gracias.', 'de nada'], ['Eres mujer y das las gracias.', 'obrigada'], ['Interrumpes a un desconocido.', 'desculpe'], ['Entras en una tienda a las cuatro de la tarde.', 'boa tarde']],
  mas: [['Alguien empieza a comer.', 'bom apetite'], ['Te presentan a alguien.', 'muito prazer'], ['Una amiga cumple años.', 'parabéns'], ['Un compañero está enfermo.', 'as melhoras'], ['Quieres pasar entre la gente.', 'com licença'], ['Alguien te pisa y se disculpa.', 'não faz mal'], ['Un amigo se va de viaje.', 'boa viagem']] };
function ptSalEx(cfg) {
  if (Math.random() < 0.45) { const l = PT_SIT[bxTier(cfg)], [s, a] = pick(l); return { type: 'choice', prompt: '¿Qué dices? ' + s, options: bxOpts(a, l.map(x => x[1])), answer: a, _gen: 'b-sal' }; }
  return vocabPt(tierItems(BX_PT.saludos, cfg), 'b-sal');
}
const PT_Q = { base: [['___ moras? — Em Lisboa.', 'onde'], ['___ é ele? — É o meu irmão.', 'quem'], ['___ chegas? — Amanhã.', 'quando'], ['___ choras? — Porque estou triste.', 'porque'], ['___ te chamas? — Rui.', 'como'], ['___ custa? — Dez euros.', 'quanto'], ['___ fazes hoje? — Nada.', 'o que'], ['___ é a tua mala? — A azul.', 'qual']],
  mas: [['___ és? — De Madrid.', 'de onde'], ['___ estudas português? — Desde maio.', 'desde quando'], ['___ parte o comboio? — Às oito.', 'a que horas'], ['___ vieste? — Com a Marta.', 'com quem'], ['___ é este casaco? — É da Ana.', 'de quem'], ['___ ficas no Porto? — Uma semana.', 'quanto tempo']] };
function ptPregEx(cfg) {
  if (Math.random() < 0.65) { const l = PT_Q[bxTier(cfg)], [s, a] = pick(l); return { type: 'gap', prompt: 'Completa con la palabra interrogativa.', sentence: s, options: bxOpts(a, l.map(x => x[1])), answer: a, _gen: 'b-preg' }; }
  return vocabPt(tierItems(BX_PT.preguntas, cfg), 'b-preg', { noListen: true });
}
function ptProfEx(cfg) {
  const items = tierItems(BX_PT_PROF, cfg), [m, f, es] = pick(items);
  if (Math.random() < 0.45 && m !== f) return { type: 'gap', prompt: 'Escribe el femenino.', sentence: `${m} (${es}) → ___`, answer: f, explain: m === 'ator' ? 'Irregular: ator → atriz.' : /or$/.test(m) ? '-or → -ora.' : '-o → -a.', _gen: 'b-prof' };
  return vocabPt(items.map(x => [x[0], x[2]]), 'b-prof', { note: w => { const it = items.find(x => x[0] === w); return it && it[1] !== it[0] ? `Femenino: ${it[1]}.` : 'Igual en masculino y femenino.'; } });
}
function ptPaisEx(cfg) {
  const items = tierItems(BX_PT_PAIS, cfg), [p, m, f, es] = pick(items), r = Math.random();
  if (r < 0.35) { const a = /^os /.test(p) ? 'nos' : /^o /.test(p) ? 'no' : /^a /.test(p) ? 'na' : 'em'; return { type: 'gap', prompt: 'Completa con em, no, na o nos.', sentence: `Moro ___ ${ptBare(p)}.`, options: ['em', 'no', 'na', 'nos'], answer: a, explain: a === 'em' ? `${p} no lleva artículo: em ${p}.` : `Lleva artículo (${p}): ${a} ${ptBare(p)}.`, _gen: 'b-pais' }; }
  if (r < 0.65) return { type: 'gap', prompt: `Escribe la nacionalidad de una mujer de ${es}.`, sentence: 'Ela é ___.', answer: f, explain: `${m} → ${f}.`, _gen: 'b-pais' };
  return { type: 'choice', prompt: `¿Cómo se dice «${es}»?`, options: bxOpts(p, items.map(x => x[0])), answer: p, explain: `Gentilicio: ${m}, ${f}.`, _gen: 'b-pais' };
}
const PT_PLACE = { sur: 'em cima da', dans: 'dentro da', sous: 'debaixo da', devant: 'em frente da', derriere: 'atrás da', cote: 'ao lado da', entre: 'entre as', audessus: 'por cima da' };
const PT_PLACE_MAS = [['A farmácia fica ___ do banco. (enfrente)', 'em frente'], ['A estação fica ___ do centro. (lejos)', 'longe'], ['Moro ___ do metro. (cerca)', 'perto'], ['A casa de banho é ___ do corredor. (al fondo)', 'ao fundo'], ['Vire ___ depois do semáforo. (a la izquierda)', 'à esquerda'], ['A estátua fica ___ da praça. (en medio)', 'no meio']];
function ptPrepEx(cfg) {
  const more = bxTier(cfg) === 'mas';
  if (more && Math.random() < 0.55) { const [s, a] = pick(PT_PLACE_MAS); return { type: 'gap', prompt: 'Completa con la expresión de lugar.', sentence: s, options: bxOpts(a, PT_PLACE_MAS.map(x => x[1])), answer: a, explain: 'Estas expresiones llevan «de», que se une al artículo: do, da.', _gen: 'b-prep' }; }
  const keys = Object.keys(PT_PLACE).filter(k => more || k !== 'audessus'), k = pick(keys);
  return { type: 'choice', prompt: '¿Dónde está la pelota?', pic: placeSvg(k), sentence: `A bola está ___ ${k === 'entre' ? 'caixas' : k === 'sous' ? 'mesa' : 'caixa'}.`, options: bxOpts(PT_PLACE[k], keys.map(x => PT_PLACE[x])), answer: PT_PLACE[k], explain: `${PT_PLACE[k].replace(/ d?as?$/, '')} = ${PLACE_ES[k]}.`, _gen: 'b-prep' };
}

/* ---------- Registro ---------- */
PRACTICE_TOPICS.pt = [
  { id: 'conj', name: 'Conjugación', desc: 'Nueve tiempos, con futuro do conjuntivo e infinitivo pessoal', gen: cfg => ptGenConj(cfg.tenses && cfg.tenses.length ? cfg.tenses : ['pres']) },
  { id: 'pt-contr', name: 'Contracciones y artículos', desc: 'no, da, ao, pelo, numa, naquele…', gen: () => ptItem('pt-contr') },
  { id: 'pt-pron', name: 'Pronombres y su lugar', desc: 'disse-me, não me disse, comprá-lo, lho', gen: () => ptItem('pt-pron') },
  { id: 'pt-pass', name: 'Los pasados', desc: 'fiz, fazia, tenho feito, tinha feito', gen: () => ptItem('pt-pass') },
  { id: 'subj', name: 'Conjuntivo', desc: 'que venha, se viesse, quando vier', gen: () => ptItem('pt-conj') },
  { id: 'pt-inf', name: 'Infinitivo pessoal', desc: 'para eu ver, para nós vermos', gen: () => ptItem('pt-inf') },
  { id: 'pt-serestar', name: 'Ser, estar, ficar, andar', desc: 'Cuatro verbos para «ser» y «estar»', gen: () => ptItem('pt-serestar') },
  { id: 'pt-falsos', name: 'Falsos amigos', desc: 'esquisito, oficina, polvo, largo…', gen: () => ptItem('pt-falsos') },
  ...[
    { id: 'b-num', name: 'Números', desc: 'Del 0 al 100 / cifras grandes', gen: ptNumEx },
    { id: 'b-time', name: 'La hora', desc: 'Reloj de agujas / horario de 24 horas', gen: ptTimeEx },
    { id: 'b-dias', name: 'Días, meses y fechas', desc: 'La semana numerada, meses / fechas y expresiones de tiempo', gen: ptDiasEx },
    { id: 'b-col', name: 'Colores', desc: 'Los colores / matices', gen: ptColEx },
    { id: 'b-sal', name: 'Saludos y cortesía', desc: 'Lo básico / qué decir en cada situación', gen: ptSalEx },
    { id: 'b-preg', name: 'Palabras para preguntar', desc: 'quem, onde, quando… / de onde, desde quando…', gen: ptPregEx },
    ...[['familia', 'b-fam', 'Familia', 'La familia cercana / la política'], ['cuerpo', 'b-cuerpo', 'El cuerpo', 'Lo principal / más detalle'], ['comida', 'b-comida', 'Comida y bebida', 'Lo básico / la compra completa'], ['ropa', 'b-ropa', 'Ropa', 'Prendas básicas / complementos'], ['casa', 'b-casa', 'La casa', 'Habitaciones y muebles / partes y aparatos'], ['tiempo', 'b-tiempo', 'El tiempo que hace', 'está calor, chove… / fenómenos']]
      .map(([k, id, name, desc]) => ({ id, name, desc, gen: c => vocabPt(tierItems(BX_PT[k], c), id) })),
    { id: 'b-prof', name: 'Profesiones', desc: 'Las más comunes y su femenino', gen: ptProfEx },
    { id: 'b-pais', name: 'Países y nacionalidades', desc: 'Con su femenino y em / no / na', gen: ptPaisEx },
    { id: 'b-ord', name: 'Ordinales', desc: 'primeiro… décimo / vigésimo primeiro', gen: ptOrdEx },
    { id: 'b-prep', name: 'Dónde está', desc: 'em cima, debaixo, atrás… / longe, ao fundo', gen: ptPrepEx }
  ].map(t => Object.assign({ basic: true }, t))
];
/* Contrarreloj */
const PT_RELOJ = { A1: ['pres'], A2: ['pres', 'perf', 'imp'], B1: ['perf', 'imp', 'fut', 'cond', 'cp'], B2: ['perf', 'cp', 'ci', 'cf', 'ip'], C1: ['perf', 'cond', 'cp', 'ci', 'cf', 'ip'] };
function ptRelojQ(level) {
  const tenses = PT_RELOJ[level] || ['pres'];
  for (let k = 0; k < 40; k++) {
    const t = pick(tenses), v = pick(PT_VERBS), sj = pick(PT_SUBJ), right = ptConj(v, t, sj.p), c = new Set();
    for (let p = 0; p < 5; p++) if (p !== sj.p) c.add(ptConj(v, t, p));
    ['pres', 'perf', 'imp', ...tenses].forEach(x => { if (x !== t) c.add(ptConj(v, x, sj.p)); });
    c.delete(right); const others = sample([...c], 3); if (others.length < 3) continue;
    return { prompt: `<span lang="pt"><b>${esc(sj.s)}</b> · ${esc(v)}</span> · ${esc(PT_TENSES[t].name)}`, options: shuffle([right, ...others]), answer: right, lang: 'pt', show: `${sj.s} ${right} (${v}, ${PT_TENSES[t].name})` };
  }
  return ptRelojQ('A1');
}
/* Traducción sin conexión: listas básicas, vocabulario de los juegos, y formas verbales */
function ptLocal(w) {
  const f = fold(w), eq = t => fold(t) === f || fold(ptBare(t)) === f;
  for (const g of Object.values(BX_PT)) for (const [t, es] of [...g.base, ...g.mas]) if (eq(t)) return { term: t, gloss: es };
  const d = typeof GM !== 'undefined' && GM.data.pt;
  if (d) for (const l of Object.values(d.themes)) for (const t of l) for (const x of t.words) if (eq(x[0])) return { term: x[0], gloss: x[1] };
  return ptLemma(w);
}
