/* Escenas dibujadas de Práctica (la terraza de un café) y Vocabulario (un mercado), una por idioma */
const ESC_PAL = {
  fr: { wall: '#EADCC3', wall2: '#DCC9A6', awn: '#2F4B8C', awn2: '#C8553D', awn3: '#C9952B', roof: '#7A8794', door: '#5E6B7A', sky: '#DDE8EC' },
  pt: { wall: '#F1E8D8', wall2: '#E3D2B4', awn: '#8E4A14', awn2: '#E9B93A', awn3: '#2E6B4F', roof: '#C46A4A', door: '#2F4B8C', sky: '#DCEAF0' },
  ar: { wall: '#EAD3B4', wall2: '#D9B98F', awn: '#2E6B4F', awn2: '#C8553D', awn3: '#C9952B', roof: '#C9A06A', door: '#4E6BB0', sky: '#F3E1C6' }
};
/* Toldo a rayas con el borde ondulado */
function escAwning(x, y, w, n, a, b = '#FBF7EE', h = 18) {
  const s = w / n; let o = '';
  for (let i = 0; i < n; i++) { const c = i % 2 ? b : a, X = x + i * s; o += `<path d="M${X} ${y}h${s}v${h}a${s / 2} ${s / 2.4} 0 0 1 ${-s} 0Z" fill="${c}"/>`; }
  return `<path d="M${x} ${y + h}h${w}v7h${-w}z" fill="#1B2333" opacity=".08"/>${o}<rect x="${x}" y="${y}" width="${w}" height="3" fill="#1B2333" opacity=".12"/>`;
}
const escTable = (x, y, c) => `<ellipse cx="${x}" cy="${y + 31}" rx="24" ry="3" fill="#1B2333" opacity=".08"/><path d="M${x} ${y + 2}v28M${x - 9} ${y + 31}q9-7 18 0" stroke="#5E574D" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="${x - 17}" y="${y - 1}" width="34" height="4" rx="2" fill="#5E574D"/><path d="M${x - 27} ${y - 6}v36M${x - 27} ${y + 14}h11v16" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 27} ${y - 6}v36M${x + 27} ${y + 14}h-11v16" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x - 8} ${y - 7}h8v4a3 3 0 0 1-3 2h-2a3 3 0 0 1-3-2z" fill="#FFFDF8" stroke="#C9BBA0" stroke-width=".8"/><path d="M${x - 5} ${y - 10}q-2-2 0-4M${x - 2} ${y - 10}q-2-2 0-4" stroke="#B4A58C" fill="none"/><rect x="${x + 4}" y="${y - 3}" width="9" height="2" fill="#E9C46A"/>`;
function escHouses(p, lang, y0) {
  const win = (x, y) => lang === 'ar' ? `<path d="M${x} ${y + 13}v-8a4 4 0 0 1 8 0v8z" fill="${p.door}"/>` : `<rect x="${x}" y="${y}" width="8" height="13" fill="#A9BFCF"/><path d="M${x - 3} ${y}h3v13h-3zM${x + 8} ${y}h3v13h-3z" fill="${p.door}" opacity=".7"/>`;
  const hs = [[-6, 62, p.wall2, 40], [56, 74, p.wall, 58], [130, 66, '#E3C9A8', 46], [196, 80, p.wall2, 62], [276, 64, p.wall, 44], [340, 80, '#E3C9A8', 56]];
  return hs.map(([x, w, c, h], i) => {
    const y = y0 - h;
    const top = lang === 'ar' ? (i % 2 ? `<path d="M${x + w / 2 - 12} ${y}a12 12 0 0 1 24 0z" fill="#F4EBDC"/>` : `<path d="${Array.from({ length: Math.floor(w / 10) }, (_, k) => `M${x + 2 + k * 10} ${y - 4}h5v4h-5z`).join('')}" fill="${c}"/>`)
      : `<path d="M${x - 2} ${y}l6-10h${w - 8}l6 10z" fill="${p.roof}"/>` + (lang === 'fr' ? `<rect x="${x + w - 18}" y="${y - 17}" width="6" height="9" fill="#C97456"/>` : '');
    let ws = ''; for (let X = x + 11; X < x + w - 14; X += 20) ws += win(X, y + 9) + (h > 50 ? win(X, y + 29) : '');
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${top}${ws}`;
  }).join('');
}
function escena(kind, lang) {
  const p = ESC_PAL[lang] || ESC_PAL.fr;
  const wrap = (sky, inner) => `<svg class="esc-art" viewBox="0 0 412 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-200" width="812" height="150" fill="${sky}"/>${inner}</svg>`;
  if (kind === 'cafe') {
    const sign = { fr: 'Café', pt: 'Café', ar: 'مقهى' }[lang] || 'Café';
    const frieze = lang === 'pt' ? `<g fill="none" stroke="#4E6BB0" stroke-width="1.2" opacity=".55">${Array.from({ length: 22 }, (_, i) => `<path d="M${46 + i * 15} 92l7 7-7 7-7-7zM${46 + i * 15} 96v6M${43 + i * 15} 99h6"/>`).join('')}</g>` : '';
    const window = lang === 'ar'
      ? `<path d="M66 122V76a22 20 0 0 1 44 0v46zM302 122V76a22 20 0 0 1 44 0v46z" fill="#5E4A38"/><path d="M71 122V78a17 16 0 0 1 34 0v44zM307 122V78a17 16 0 0 1 34 0v44z" fill="#F1D9A0"/><path d="M184 122V72a22 22 0 0 1 44 0v50z" fill="${p.door}"/>`
      : `<rect x="58" y="68" width="78" height="38" fill="#F6E7BF" stroke="${p.door}" stroke-width="4"/><path d="M97 68v38" stroke="${p.door}" stroke-width="3"/><rect x="276" y="68" width="78" height="38" fill="#F6E7BF" stroke="${p.door}" stroke-width="4"/><path d="M315 68v38" stroke="${p.door}" stroke-width="3"/><rect x="186" y="66" width="40" height="58" fill="${p.door}"/><rect x="192" y="72" width="28" height="30" fill="#F6E7BF"/>`;
    return wrap(p.sky, `<rect x="-200" y="0" width="812" height="124" fill="${p.wall2}"/><rect x="34" y="0" width="344" height="124" fill="${p.wall}"/>${frieze}${window}
      <rect x="146" y="12" width="120" height="24" rx="4" fill="#3F3A33"/><text x="206" y="${lang === 'ar' ? 31 : 30}" text-anchor="middle" fill="#F6E7BF" font-size="${lang === 'ar' ? 20 : 18}" font-weight="600" font-family="${lang === 'ar' ? 'Amiri' : 'Newsreader'},Georgia,serif">${sign}</text>
      ${escAwning(44, 42, 324, 18, p.awn)}
      <rect x="-200" y="122" width="812" height="28" fill="#EFE6D6"/><path d="M-200 122h812" stroke="#C9BBA0" stroke-width="2"/>
      ${escTable(78, 104, p.awn)}${escTable(334, 104, p.awn)}
      <path d="M158 126v-14M158 112q-10-2-9-12 8 0 9 9 1-10 9-10 1 11-9 13" stroke="#5F8A5A" fill="#7F9A78" stroke-width="1"/><path d="M152 126h12l-2 11h-8zM248 126h12l-2 11h-8z" fill="#B4553C"/><path d="M254 126v-14M254 112q-10-2-9-12 8 0 9 9 1-10 9-10 1 11-9 13" stroke="#5F8A5A" fill="#7F9A78" stroke-width="1"/>`);
  }
  const crate = (x, y, cs) => `<rect x="${x}" y="${y}" width="30" height="12" fill="#B98A5E"/><path d="M${x} ${y + 6}h30" stroke="#8C6A4E"/>${cs.map((c, i) => `<circle cx="${x + 5 + i * 6.6}" cy="${y - 1}" r="4" fill="${c}"/>`).join('')}`;
  const stall = (x, c, a, b) => `<path d="M${x + 5} 78v52M${x + 95} 78v52" stroke="#7A5A44" stroke-width="3"/><rect x="${x + 2}" y="110" width="96" height="22" fill="#C9A06A"/><path d="M${x + 2} 117h96M${x + 2} 124h96" stroke="#A2734F"/>${crate(x + 6, 100, a)}${crate(x + 38, 100, b)}${crate(x + 68, 100, a.slice().reverse())}${escAwning(x - 4, 64, 108, 8, c, '#FBF7EE', 16)}`;
  const R = '#C8553D', G = '#7F9A78', Y = '#E9C46A', O = '#E08E45', V = '#7B5A8C';
  return wrap(p.sky, `<circle cx="352" cy="24" r="12" fill="#F1CE73"/>${escHouses(p, lang, 112)}<rect x="-200" y="112" width="812" height="38" fill="#EFE6D6"/>
    ${stall(16, p.awn, [R, R, R, R], [G, G, G, G])}${stall(156, p.awn2, [Y, Y, Y, Y], [O, O, O, O])}${stall(296, p.awn3, [G, R, G, R], [V, V, V, V])}`);
}
/* Cabecera: la escena, y debajo el título en el idioma con el castellano */
function escHead(kind, title, es) {
  const l = S.lang;
  return `<header class="esc-head">${escena(kind, l)}<svg class="esc-wave" viewBox="0 0 412 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8C70 -4 150 18 230 8S360 0 412 7V16H0Z" fill="var(--ground)"/></svg></header>
    <h2 class="esc-title"><span ${uiAttr()}>${esc(title)}</span>${typeof rom === 'function' ? rom(title) : ''}${es && es !== title ? `<small lang="es">${esc(es)}</small>` : ''}</h2>`;
}
