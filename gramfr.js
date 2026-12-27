/* Mots · Práctica a la carta de francés: más temas de gramática.
   Pronombres de complemento, comparativos, negación, preposiciones de lugar y tiempo, y relativos.
   Cada ejercicio es un hueco con cuatro opciones; cuando la frase admite varias lecturas, el enunciado da la traducción. */
'use strict';


/* [frase con ___, respuesta, distractores, explicación, traducción opcional que va en el enunciado] */
const GF_BANK = {
  'fr-pron': [
    ['Tu vois Marie ? — Oui, je ___ vois tous les jours.', 'la', ['lui', 'le', 'en'], 'Voir algo o a alguien: complemento directo. Marie es femenino singular: «la».'],
    ['Tu as les clés ? — Oui, je ___ ai.', 'les', ['leur', 'en', 'y'], 'Les clés, complemento directo plural y definido: «les».'],
    ['Tu parles à ton père ? — Oui, je ___ parle souvent.', 'lui', ['le', 'leur', 'y'], 'Parler à quelqu\u2019un: complemento indirecto de persona. Singular: «lui», sea hombre o mujer.'],
    ['Vous écrivez à vos grands-parents ? — Oui, nous ___ écrivons.', 'leur', ['les', 'lui', 'en'], 'Écrire à quelqu\u2019un, persona en plural: «leur» (sin -s, es pronombre).'],
    ['Tu vas à Lyon demain ? — Oui, j\u2019___ vais en train.', 'y', ['en', 'la', 'lui'], 'Un lugar introducido por «à» se sustituye por «y».'],
    ['Tu veux du café ? — Oui, j\u2019___ veux bien.', 'en', ['le', 'y', 'lui'], 'Con un partitivo (du café) el pronombre es «en».'],
    ['Il a combien de frères ? — Il ___ a deux.', 'en', ['les', 'y', 'leur'], 'Con una cantidad (deux), «en» sustituye al nombre y la cifra se queda.'],
    ['Tu penses à ton examen ? — Oui, j\u2019___ pense tout le temps.', 'y', ['lui', 'en', 'le'], 'Penser à + cosa: «y». Si fuera una persona, se diría «je pense à lui».'],
    ['Tu connais ce restaurant ? — Non, je ne ___ connais pas.', 'le', ['lui', 'en', 'la'], 'Connaître algo: complemento directo, masculino singular: «le».'],
    ['Elle aime ses voisins ? — Oui, elle ___ aime beaucoup.', 'les', ['leur', 'lui', 'en'], 'Aimer quelqu\u2019un: complemento directo plural: «les».'],
    ['Tu téléphones à Sophie ce soir ? — Oui, je ___ téléphone à 20 h.', 'lui', ['la', 'leur', 'y'], 'Téléphoner à quelqu\u2019un es indirecto: «lui», aunque en español digamos «la llamo».'],
    ['Le livre ? Je ___ ai lu hier.', 'l\u2019', ['le', 'lui', 'en'], '«Le» se apostrofa ante vocal o h muda: «je l\u2019ai lu».'],
    ['Tu reviens de la plage ? — Oui, j\u2019___ reviens.', 'en', ['y', 'la', 'lui'], 'Un lugar del que se viene (de la plage) se sustituye por «en».'],
    ['Il obéit à ses parents ? — Oui, il ___ obéit.', 'leur', ['les', 'lui', 'y'], 'Obéir à quelqu\u2019un es indirecto; en plural: «leur».'],
    ['Tu as acheté des pommes ? — Oui, j\u2019___ ai acheté un kilo.', 'en', ['les', 'y', 'l\u2019'], 'Con una cantidad (un kilo) se usa «en».'],
    ['Tu m\u2019attends ? — Oui, je ___ attends devant la gare.', 't\u2019', ['l\u2019', 'lui', 'y'], 'Attendre quelqu\u2019un es directo. Si te preguntan por «me», respondes con «te», que ante vocal se apostrofa: je t\u2019attends.'],
    ['Il vous a invités ? — Oui, il ___ a invités à dîner.', 'nous', ['vous', 'les', 'leur'], 'Si te preguntan por «vous» (vosotros), respondes con «nous».'],
    ['Tu crois à cette histoire ? — Non, je n\u2019___ crois pas.', 'y', ['en', 'la', 'lui'], 'Croire à quelque chose: «y».'],
    ['Tu as besoin de ton ordinateur ? — Oui, j\u2019___ ai besoin.', 'en', ['y', 'le', 'lui'], 'Avoir besoin de quelque chose: «en» sustituye a «de + cosa».'],
    ['Tu dis la vérité à tes amis ? — Oui, je ___ dis toujours la vérité.', 'leur', ['les', 'lui', 'en'], 'Dire quelque chose à quelqu\u2019un: la persona es indirecta: «leur».']
  ],
  'fr-comp': [
    ['Paris est ___ grand que Lyon.', 'plus', ['plus de', 'mieux', 'le plus'], 'Adjetivo comparado: plus / moins / aussi + adjetivo + que.'],
    ['Ce café est ___ que l\u2019autre.', 'meilleur', ['plus bon', 'mieux', 'le meilleur'], 'Bon tiene comparativo irregular: «meilleur» (nunca «plus bon»).'],
    ['Elle chante ___ que moi.', 'mieux', ['meilleur', 'plus bien', 'plus bon'], 'Con un verbo se compara el adverbio bien: «mieux».'],
    ['Le train est aussi rapide ___ l\u2019avion sur ce trajet.', 'que', ['comme', 'de', 'à'], 'El segundo término siempre va con «que»: aussi… que, plus… que.'],
    ['C\u2019est ___ restaurant de la ville.', 'le meilleur', ['le plus bon', 'le mieux', 'meilleur'], 'Superlativo de bon: «le meilleur».'],
    ['Il a ___ livres que toi.', 'plus de', ['plus', 'plus des', 'autant'], 'Con un nombre: plus de / moins de / autant de + nombre.'],
    ['J\u2019ai ___ temps que l\u2019année dernière : je travaille beaucoup plus.', 'moins de', ['moins', 'moins que', 'aussi'], 'Cantidad menor de un nombre: «moins de».'],
    ['Marc est ___ âgé que son frère : ils sont jumeaux.', 'aussi', ['autant', 'plus', 'si'], 'Igualdad con un adjetivo: «aussi… que».'],
    ['C\u2019est la ville ___ plus belle du monde.', 'la', ['le', 'plus', 'de'], 'Superlativo detrás del nombre: se repite el artículo: la ville la plus belle.'],
    ['C\u2019est le plus grand musée ___ France.', 'de', ['en', 'dans', 'à'], 'El ámbito del superlativo va con «de»: le plus grand de France.'],
    ['Ma sœur a autant ___ amis que moi.', 'd\u2019', ['de', 'que', 'des'], 'Autant de + nombre; ante vocal, d\u2019.'],
    ['Aujourd\u2019hui, il fait ___ froid qu\u2019hier : 2 degrés au lieu de 10.', 'plus', ['moins', 'aussi', 'autant'], 'Hace más frío: «plus froid».'],
    ['Ce film est ___ intéressant que le livre : je me suis ennuyé.', 'moins', ['plus', 'aussi', 'mieux'], 'Inferioridad con adjetivo: «moins… que».'],
    ['Il travaille ___ que son collègue : dix heures par jour, contre huit.', 'plus', ['plus de', 'meilleur', 'mieux'], 'Con un verbo, la cantidad se compara con plus / moins / autant, sin «de».'],
    ['Ce vin est le ___ de la région.', 'meilleur', ['mieux', 'plus bon', 'bon'], 'Le meilleur: superlativo irregular de bon.'],
    ['Elle parle français ___ bien que sa mère.', 'aussi', ['autant', 'si', 'plus de'], 'Con un adverbio también se usa «aussi»: aussi bien que.']
  ],
  'fr-neg': [
    ['Je ne mange ___ de viande.', 'jamais', ['plus', 'rien', 'personne'], '«Nunca»: ne… jamais.', 'Nunca como carne.'],
    ['Il n\u2019habite ___ ici.', 'plus', ['pas encore', 'jamais', 'rien'], '«Ya no»: ne… plus.', 'Ya no vive aquí.'],
    ['Je n\u2019ai vu ___.', 'personne', ['rien', 'aucune', 'jamais'], '«Nadie»: ne… personne, que va detrás del participio.', 'No he visto a nadie.'],
    ['Elle n\u2019a ___ dit.', 'rien', ['personne', 'aucune', 'que'], '«Nada»: ne… rien, que va delante del participio.', 'No ha dicho nada.'],
    ['Il n\u2019est ___ arrivé.', 'pas encore', ['plus', 'jamais', 'rien'], '«Todavía no»: ne… pas encore.', 'Todavía no ha llegado.'],
    ['Je n\u2019ai ___ idée.', 'aucune', ['rien', 'pas', 'personne'], '«Ninguna» + nombre: ne… aucun / aucune, que concuerda con el nombre (une idée).', 'No tengo ni idea.'],
    ['Il ne boit ___ de l\u2019eau.', 'que', ['pas', 'rien', 'plus'], '«Solo»: ne… que; no es una negación, así que el partitivo no cambia (de l\u2019eau).', 'Solo bebe agua.'],
    ['___ n\u2019a appelé.', 'Personne', ['Rien', 'Aucune', 'Jamais'], 'Como sujeto: Personne ne… / Rien ne…', 'No ha llamado nadie.'],
    ['___ n\u2019a changé dans ce quartier.', 'Rien', ['Personne', 'Jamais', 'Aucune'], '«Nada» como sujeto: Rien ne…', 'Nada ha cambiado en este barrio.'],
    ['Je n\u2019aime ___ le thé ni le café.', 'ni', ['pas', 'que', 'plus'], '«Ni… ni»: ne… ni… ni…', 'No me gusta ni el té ni el café.'],
    ['Je préfère ___ sortir ce soir.', 'ne pas', ['ne', 'pas', 'ne plus'], 'Con un infinitivo, las dos partes van juntas delante: ne pas sortir.', 'Prefiero no salir esta noche.'],
    ['Je n\u2019ai plus ___ argent.', 'd\u2019', ['du', 'de l\u2019', 'des'], 'Tras una negación, el partitivo pasa a «de» (d\u2019 ante vocal).', 'Ya no tengo dinero.'],
    ['Il n\u2019est ___ allé à Lyon.', 'jamais', ['personne', 'rien', 'aucune'], '«Nunca» va entre el auxiliar y el participio: il n\u2019est jamais allé.', 'Nunca ha estado en Lyon.'],
    ['Nous ___ travaillons pas le dimanche.', 'ne', ['n\u2019', 'pas', 'non'], 'La primera parte es «ne»; ante vocal sería n\u2019.', 'No trabajamos los domingos.']
  ],
  'fr-prep': [
    ['Je vais ___ Espagne cet été.', 'en', ['au', 'à', 'dans'], 'Países femeninos (casi todos los acabados en -e): «en».'],
    ['Il habite ___ Portugal.', 'au', ['en', 'à', 'aux'], 'Países masculinos: «au».'],
    ['Nous partons ___ États-Unis.', 'aux', ['au', 'en', 'à'], 'Países en plural: «aux».'],
    ['Elle travaille ___ Madrid.', 'à', ['en', 'au', 'chez'], 'Ciudades: «à».'],
    ['Ils vivent ___ Pays-Bas.', 'aux', ['au', 'en', 'à'], 'Les Pays-Bas es plural: «aux».'],
    ['Elle part ___ Japon.', 'au', ['en', 'à', 'aux'], 'Le Japon es masculino: «au».'],
    ['Je suis né ___ 1990.', 'en', ['à', 'dans', 'au'], 'Años: «en».'],
    ['Le magasin ouvre ___ 9 heures.', 'à', ['en', 'dans', 'pour'], 'La hora exacta: «à».', 'La tienda abre a las 9.'],
    ['Mon anniversaire est ___ mai.', 'en', ['au', 'à', 'dans'], 'Meses: «en mai» (o «au mois de mai»).'],
    ['___ printemps, il pleut souvent.', 'Au', ['En', 'Dans', 'À'], 'Estaciones: en été, en automne, en hiver… pero «au printemps».'],
    ['J\u2019habite ici ___ trois ans.', 'depuis', ['pendant', 'il y a', 'pour'], 'Algo que empezó y sigue: «depuis».', 'Vivo aquí desde hace tres años.'],
    ['Il a vécu à Paris ___ deux ans, puis il est parti.', 'pendant', ['depuis', 'il y a', 'dans'], 'Duración cerrada en el pasado: «pendant».', 'Vivió en París durante dos años y luego se fue.'],
    ['Le train part ___ dix minutes.', 'dans', ['en', 'il y a', 'depuis'], 'Plazo hasta un momento futuro: «dans».', 'El tren sale dentro de diez minutos.'],
    ['Je l\u2019ai vu ___ deux jours.', 'il y a', ['depuis', 'dans', 'pendant'], 'Momento del pasado contado hacia atrás: «il y a».', 'Lo vi hace dos días.'],
    ['J\u2019ai lu ce livre ___ deux heures.', 'en', ['dans', 'pendant', 'depuis'], 'Tiempo que se tarda en hacer algo: «en».', 'Leí este libro en dos horas.'],
    ['Le chat dort ___ la table.', 'sous', ['sur', 'dans', 'chez'], 'Debajo: «sous».', 'El gato duerme debajo de la mesa.'],
    ['Le café est ___ la gare.', 'en face de', ['à côté de', 'sous', 'chez'], 'Enfrente de: «en face de».', 'El café está enfrente de la estación.'],
    ['La pharmacie est ___ la banque.', 'à côté de', ['en face de', 'sur', 'chez'], 'Al lado de: «à côté de».', 'La farmacia está al lado del banco.'],
    ['Ce soir, je dors ___ mes parents.', 'chez', ['à', 'dans', 'en'], 'En casa de alguien: «chez».', 'Esta noche duermo en casa de mis padres.']
  ],
  'fr-rel': [
    ['La femme ___ parle avec Paul est ma tante.', 'qui', ['que', 'dont', 'où'], 'El relativo es sujeto del verbo que sigue (parle): «qui».'],
    ['Le film ___ nous avons vu était génial.', 'que', ['qui', 'dont', 'où'], 'El relativo es complemento directo (nous avons vu le film): «que».'],
    ['C\u2019est le livre ___ je t\u2019ai parlé.', 'dont', ['que', 'qui', 'où'], 'Parler de quelque chose: el relativo que sustituye a «de + nombre» es «dont».'],
    ['La ville ___ je suis né est petite.', 'où', ['que', 'dont', 'qui'], 'Lugar: «où».'],
    ['Le jour ___ il est arrivé, il pleuvait.', 'où', ['que', 'qui', 'dont'], 'En francés, «où» también sirve para el tiempo: le jour où, l\u2019année où.'],
    ['C\u2019est un ami ___ je connais depuis l\u2019enfance.', 'que', ['qui', 'dont', 'où'], 'Je connais cet ami: complemento directo: «que».'],
    ['Voici la maison ___ le toit est rouge.', 'dont', ['que', 'où', 'qui'], 'Le toit de la maison: el complemento con «de» se convierte en «dont».'],
    ['L\u2019homme ___ habite en face est médecin.', 'qui', ['que', 'dont', 'où'], 'Sujeto de habite: «qui».'],
    ['C\u2019est un projet ___ elle est très fière.', 'dont', ['que', 'qui', 'où'], 'Être fier de quelque chose: «dont».'],
    ['Les élèves ___ le professeur félicite sont contents.', 'que', ['qui', 'dont', 'où'], 'El sujeto de félicite es le professeur; los alumnos son el complemento directo: «que».'],
    ['Le stylo avec ___ j\u2019écris est bleu.', 'lequel', ['laquelle', 'que', 'qui'], 'Tras una preposición, para cosas: lequel / laquelle; stylo es masculino.'],
    ['La raison pour ___ il est parti est simple.', 'laquelle', ['lequel', 'que', 'dont'], 'Pour + relativo, raison es femenino: «laquelle».'],
    ['Ce ___ me plaît ici, c\u2019est le calme.', 'qui', ['que', 'dont', 'où'], 'Ce qui: sujeto (me plaît).'],
    ['Ce ___ tu dis est vrai.', 'que', ['qui', 'dont', 'où'], 'Ce que: complemento directo (tu dis quelque chose).'],
    ['Ce ___ j\u2019ai besoin, c\u2019est de repos.', 'dont', ['que', 'qui', 'où'], 'Avoir besoin de: «ce dont».'],
    ['L\u2019entreprise ___ je travaille est à Lyon.', 'où', ['que', 'dont', 'qui'], 'Lugar donde se trabaja: «où».']
  ]
};

function gfItem(topic) {
  const [sentence, answer, wrong, explain, es] = pick(GF_BANK[topic]);
  const options = shuffle([...new Set([answer, ...wrong])]).slice(0, 4);
  return { type: 'gap', prompt: es ? `Completa según la traducción: «${es}»` : 'Elige la opción correcta.', sentence, options, answer, explain, _gen: topic };
}

if (typeof PRACTICE_TOPICS !== 'undefined') {
  const add = [
    { id: 'fr-pron', name: 'Pronombres de complemento', desc: 'le, la, lui, leur, y, en', gen: () => gfItem('fr-pron') },
    { id: 'fr-comp', name: 'Comparativos y superlativos', desc: 'plus… que, meilleur, mieux, le plus…', gen: () => gfItem('fr-comp') },
    { id: 'fr-neg', name: 'La negación', desc: 'ne… pas, plus, jamais, rien, personne, que', gen: () => gfItem('fr-neg') },
    { id: 'fr-prep', name: 'Preposiciones de lugar y tiempo', desc: 'en, au, aux, depuis, pendant, il y a, dans…', gen: () => gfItem('fr-prep') },
    { id: 'fr-rel', name: 'Pronombres relativos', desc: 'qui, que, dont, où, lequel…', gen: () => gfItem('fr-rel') }
  ];
  const fr = PRACTICE_TOPICS.fr;
  let at = fr.findIndex(t => t.basic); if (at < 0) at = fr.length;
  for (const t of add) if (!fr.some(x => x.id === t.id)) fr.splice(at++, 0, t);
}
