# Idiomas del usuario

El castellano es el idioma original: se sigue escribiendo directamente en el código y en los JSON, sin claves.
Los demás idiomas son catálogos «texto en castellano → traducción» en `i18n/<código>/`. Lo que falte se ve en castellano.

## Traducir a un idioma

1. `npm i --no-save acorn` (solo la primera vez)
2. `node herramientas/i18n.mjs pendiente en` crea en `herramientas/pendiente/en/` los textos que faltan, con el valor vacío.
3. Rellenar los valores. `=` significa «se queda igual». Vacío significa «pendiente».
   - Los huecos `{0}`, `{1}`… son datos: tienen que estar todos, pero pueden cambiar de orden.
   - `campo|texto` es una clave para un texto que en ese archivo existe también en el idioma que se estudia; se traduce solo el texto.
   - No se tocan las palabras del idioma estudiado que aparezcan dentro de una explicación.
4. `node herramientas/i18n.mjs unir en` los pasa a `i18n/en/` y rehace `indice.json`.
5. `node herramientas/i18n.mjs estado en` dice qué falta y qué ha quedado obsoleto.
6. Probar con `?ui=en`. Cuando esté listo, `ready: true` en `LANGS` (i18n.js): aparece el selector en Ajustes.

Al añadir o cambiar un caso o una lección no hay que hacer nada especial: el texto nuevo sale como pendiente en `estado`.

## Al escribir código

- Los JSON de contenido se leen con `UL.json(respuesta, ruta)`, no con `respuesta.json()`.
- Fechas y horas, con `UL.locale`.
- El texto en otro idioma lleva `lang`; el que escribe el usuario, `data-notr`. Así no se traduce por error.
- No comparar con el texto visible (`textContent === 'Cerrar'`): usar un atributo `data-`.
- Para textos fuera de la página (compartir), `UL.t('…')`.
- `node herramientas/i18n.mjs pseudo` y `?ui=zz` marcan con ⟦ ⟧ todo lo traducible: lo que salga sin marcar no lo recoge el catálogo.

## Lo que no es solo traducir

- Las explicaciones se adaptan al idioma de quien aprende: no se copia el contraste con el castellano. Ejemplo: a un hispanohablante no hay que explicarle el género; a un anglófono, sí, y también `depuis` + presente o que no existe `do`. Los falsos amigos se eligen de nuevo.
- Pistas dentro de una frase del idioma estudiado, «Le chat est ___ la table. (debajo de)»: la clave es `()|debajo de` y solo se cambia el paréntesis.
- Si el enunciado es ambiguo en el otro idioma se marca, p. ej. “you (tu)” / “you (vous)”.
- `courses` en `LANGS` (i18n.js): cursos ya traducidos a ese idioma. Los demás salen en la pizarra como «próximamente»; `UL.offers('ar')` lo consulta. Quien ya hubiera empezado un curso lo conserva.
- Diccionario: `HL` (index.html) es el idioma de las equivalencias. Para uno nuevo hace falta su Wikcionario (`wiktHome`).

## Inglés (en)

Hecho: la aplicación, el curso de francés completo (lecciones, teoría, vocabulario, práctica) y sus casos. Falta: cursos de árabe, portugués y sus casos.
Convenciones: ortografía británica, comillas “ ”, *score* de la nota, *streak* racha, *tokens* fichas, *stop* parada, *case files* registro, *clue* pista de un caso, *hint* ayuda.
- En `app.json`, `{0!}` en la traducción indica que ese hueco es una palabra del idioma estudiado y no se traduce («Conjuga «comer»…»).
- En `app.json`, una traducción que empieza por `~` (`"la {0}": "~the {0}"`) es una frase que el código compone con `UL.t` o `UL.ph`; no se busca en la página. `UL.np(nombre, adjetivo)` los pone en el orden de cada idioma y `UL.ord(n)` escribe el ordinal en cifra.
- `lexico-ar.json` (diccionario árabe) también se traduce como contenido.
- Estado del inglés: completo, incluido el curso de inglés explicado en inglés.

## Curso en el propio idioma (inglés en inglés, francés en francés)

Para quien usa la app en un idioma que no es el suyo y quiere mejorarlo. Lo decide `UL.mono(curso)`; `mono()` en i18n.js y en i18n.mjs hacen el mismo recorte:

- Desaparecen las traducciones (`tr`, `introEs`…) y los botones que las muestran. `estado` ya no las cuenta.
- Los pares [palabra, traducción] llevan una definición: `glosas-en.json`, `{ "a baker": "someone who makes bread" }`. No debe contener la propia palabra ni repetirse dentro del mismo grupo.
- Los ejercicios de traducir pasan a ordenar la frase (o a escucharla, si es corta).
- Las explicaciones no comparan con ningún otro idioma.
- En los generadores, `UL.def(palabra, castellano)` da la definición.

## Francés como idioma de usuario (en curso)

Hecho: la aplicación, el diccionario (Wikcionario francés, `HL === 'fr'`) y el curso de inglés completo con sus casos. Faltan portugués, árabe y francés en francés (modo propio idioma, necesita `glosas-fr.json`); al terminar cada uno se añade a `courses`.
Convenciones: tratamiento de «tu»; comillas « » y signos dobles con espacio duro; `1er`, `2e`; miles con espacio fino; horas `9 h 10`. No se concuerda en género con el jugador.
Términos: pista → coup de pouce, indicio → indice, caso → enquête, formación → formation, práctica → entraînement, parada → étape, racha → série, ficha (moneda) → jeton, plano → plan, recorrido → parcours, libreta → carnet, infinitivo sin to → base verbale, posavasos → sous-bock.

- `bancos.json`: preguntas de los generadores escritas para un idioma de usuario, `{ "en-falsos": [[frase, respuesta, [otras], explicación]] }`. Sustituyen a las del código (`UL.bank`). Los falsos amigos del francés están ahí.
- `UL.first`: curso con el que empieza quien abre la app por primera vez (el primero de `courses`).
- `pendiente` no detecta algunos textos que mezclan castellano con palabras del idioma estudiado; conviene recorrer lecciones, teoría y práctica con `?ui=` buscando castellano.
