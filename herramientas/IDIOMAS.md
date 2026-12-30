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

## Lo que no es solo traducir (pendiente)

- Diccionario: busca y muestra equivalencias en castellano.
- Ejercicios de traducir y contenido que compara con el castellano (falsos amigos, arabismos): revisar uno a uno.
- Ocultar el curso del idioma del propio usuario (p. ej. francés para un francófono).
