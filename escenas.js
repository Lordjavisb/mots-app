/* Cabeceras pintadas de Práctica (la terraza de un café) y Vocabulario (un mercado), una por idioma.
   Las imágenes ya vienen fundidas con el color de fondo de esas pantallas (#EFE6D6) */
const ESC_H = { cafe: 643, marche: 566 };
function escHead(kind, title, es) {
  const l = ['fr', 'pt', 'ar', 'en'].includes(S.lang) ? S.lang : 'fr';
  return `<header class="esc-head"><img class="esc-art" src="art/${kind}-${l}${l === 'en' ? '.2' : ''}.webp" width="1240" height="${ESC_H[kind]}" alt="" decoding="async"></header>
    <h2 class="esc-title"><span ${uiAttr()}>${esc(title)}</span>${typeof rom === 'function' ? rom(title) : ''}${es && es !== title ? `<small lang="es">${esc(es)}</small>` : ''}</h2>`;
}
