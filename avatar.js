/* ---------- Tu avatar: la cara de tu investigador ----------
   Una cabeza en SVG montada por piezas. Está viva: respira, parpadea, mira a los lados, levanta las cejas,
   asiente y sonríe de vez en cuando; reacciona a tus aciertos y fallos. Se respeta «reducir movimiento».
   Tocarla abre tu ficha, que es también el acceso rápido a los ajustes. */
const AV_KEY = 'mots.avatar';
const AV_OPTS = {
  skin: ['#F6D7C3', '#EBC09F', '#D9A27C', '#B97D57', '#8D5A3B', '#5E3B27'],
  hairColor: ['#1E1A19', '#3E2A20', '#6B4530', '#B88A4E', '#A2462B', '#B9B4AE'],
  hair: ['corto', 'largo', 'rizado', 'mono', 'rapado', 'panuelo'],
  beard: ['no', 'bigote', 'perilla', 'barba'],
  glasses: ['no', 'redondas', 'cuadradas'],
  earrings: ['no', 'si'],
  top: ['camiseta', 'camisa', 'corbata', 'jersey', 'mariniere', 'gabardina', 'chilaba'],
  shirt: ['#1F3F94', '#2E6B4F', '#8A3B2E', '#5A4A7A', '#3A3F47', '#C9952B'],
  neck: ['no', 'bufanda', 'foulard', 'pajarita', 'collar'],
  hat: ['no', 'gorra', 'fedora', 'sherlock', 'boina', 'kufiya', 'tarbush', 'cordobes', 'panama', 'ushanka', 'nonla', 'lana'],
  bg: ['#E3E8F4', '#E6F1EA', '#F7E6D6', '#EFE3F3', '#F4F1EA']
};
const AV_LABELS = {
  hair: { corto: 'Corto', largo: 'Largo', rizado: 'Rizado', mono: 'Moño', rapado: 'Rapado', panuelo: 'Pañuelo' },
  beard: { no: 'Sin barba', bigote: 'Bigote', perilla: 'Perilla', barba: 'Barba' },
  glasses: { no: 'Sin gafas', redondas: 'Redondas', cuadradas: 'Cuadradas' },
  earrings: { no: 'Sin pendientes', si: 'Pendientes' },
  top: { camiseta: 'Camiseta', camisa: 'Camisa', corbata: 'Camisa y corbata', jersey: 'Jersey de cuello alto', mariniere: 'Marinière (Francia)', gabardina: 'Gabardina', chilaba: 'Chilaba (Magreb)' },
  neck: { no: 'Nada', bufanda: 'Bufanda', foulard: 'Fular', pajarita: 'Pajarita', collar: 'Collar' },
  hat: { no: 'Nada', gorra: 'Gorra de periodista', fedora: 'Sombrero de detective', sherlock: 'Gorra de Sherlock', boina: 'Boina (Francia)', kufiya: 'Kufiya con agal (Oriente Medio)', tarbush: 'Tarbush (Magreb y Egipto)', cordobes: 'Sombrero cordobés (España)', panama: 'Panamá (Ecuador)', ushanka: 'Ushanka (Rusia)', nonla: 'Nón lá (Vietnam)', lana: 'Gorro de lana' }
};
function avLoad() { try { return JSON.parse(localStorage.getItem(AV_KEY)); } catch (e) { return null; } }
function avSave(a) { try { localStorage.setItem(AV_KEY, JSON.stringify(a)); } catch (e) { /* sin almacenamiento */ } }
const avDefault = () => ({ skin: AV_OPTS.skin[1], hairColor: AV_OPTS.hairColor[1], hair: 'corto', beard: 'no', glasses: 'no', earrings: 'no', top: 'camiseta', shirt: AV_OPTS.shirt[0], hat: 'no', neck: 'no', bg: AV_OPTS.bg[0], name: '' });
const avCur = () => { const a = Object.assign(avDefault(), avLoad() || {}); if (a.hat === 'sombrero') a.hat = 'fedora'; return a; };
const avName = () => ((avLoad() || {}).name || '').trim();
/* Oscurece un color #rrggbb */
function avShade(hex, k = 0.75) { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(c * k).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); }

let AV_UID = 0;
const AV_INK = '#2A1E19';
function avBody(a, uid) {
  const c = a.shirt, d = avShade(c, .8), shape = 'M15 100C17 85 33 78 50 78S83 85 85 100Z';
  const shadow = `<path d="M50 78C67 78 83 85 85 100H67C66 91 60 84 50 82Z" fill="#000" opacity=".13"/>`;
  const neckShade = `<path d="M40 79Q50 86 60 79" fill="none" stroke="#000" stroke-width="3" opacity=".12"/>`;
  let body;
  switch (a.top) {
    case 'camisa': body = `<path d="${shape}" fill="${c}"/>${shadow}<path d="M40 79L50 89L44 95Z M60 79L50 89L56 95Z" fill="#F4F1EA"/><g fill="${d}"><circle cx="50" cy="93" r="1.2"/><circle cx="50" cy="98" r="1.2"/></g>`; break;
    case 'corbata': body = `<path d="${shape}" fill="${c}"/>${shadow}<path d="M40 79L50 89L44 95Z M60 79L50 89L56 95Z" fill="#F4F1EA"/><path d="M48 88H52L53.5 97L50 100L46.5 97Z" fill="#8A3B2E"/><path d="M48 88H52L51 91H49Z" fill="#6E2C22"/>`; break;
    case 'jersey': body = `<path d="${shape}" fill="${c}"/>${shadow}<rect x="40.5" y="74" width="19" height="9" rx="3.5" fill="${d}"/><path d="M42 77H58M42 80H58" stroke="#000" stroke-width=".7" opacity=".15"/>`; break;
    case 'mariniere': body = `<clipPath id="avb${uid}"><path d="${shape}"/></clipPath><path d="${shape}" fill="#F4F1EA"/><g clip-path="url(#avb${uid})" fill="${c}"><rect x="0" y="85" width="100" height="3"/><rect x="0" y="91" width="100" height="3"/><rect x="0" y="97" width="100" height="3"/></g>${shadow}<path d="M38 80Q50 85 62 80" fill="none" stroke="${c}" stroke-width="1.6"/>`; break;
    case 'gabardina': body = `<path d="${shape}" fill="#B8975F"/>${shadow}<path d="M44 80L50 92L56 80Z" fill="${c}"/><path d="M40 80L50 95L44 100L35 86Z M60 80L50 95L56 100L65 86Z" fill="#A4844E"/><circle cx="41" cy="96" r="1.3" fill="#6E5832"/><circle cx="59" cy="96" r="1.3" fill="#6E5832"/>`; break;
    case 'chilaba': body = `<path d="M27 86Q50 70 73 86Q62 81 50 81Q38 81 27 86Z" fill="${d}"/><path d="${shape}" fill="${c}"/>${shadow}<path d="M43 79L50 93L57 79" fill="none" stroke="#D8B24A" stroke-width="1.6"/><path d="M50 93V100" stroke="#D8B24A" stroke-width="1.6" stroke-dasharray="1.6 1.4"/>`; break;
    default: body = `<path d="${shape}" fill="${c}"/>${shadow}<path d="M42 80Q50 87 58 80" fill="none" stroke="${d}" stroke-width="2.2"/>`;
  }
  const neck = {
    bufanda: `<path d="M33 79Q50 89 67 79L69 85Q50 96 31 85Z" fill="#A2462B"/><path d="M38 83Q50 90 62 83" stroke="#E7C9A0" stroke-width="1.2" fill="none" opacity=".8"/><path d="M55 86L60 100H51L51 88Z" fill="#8E3B24"/><path d="M52 95H59.5" stroke="#E7C9A0" stroke-width="1.2"/>`,
    foulard: `<path d="M41 79Q50 87 59 79L55 88Q50 92 45 88Z" fill="#C9952B"/><g fill="#7A2F25"><circle cx="47" cy="84" r=".9"/><circle cx="52" cy="85" r=".9"/><circle cx="50" cy="88.5" r=".9"/></g>`,
    pajarita: `<path d="M42.5 79.5L50 82.5L42.5 86Z M57.5 79.5L50 82.5L57.5 86Z" fill="#7A2F25"/><circle cx="50" cy="82.7" r="1.8" fill="#5E231C"/>`,
    collar: `<path d="M41 80Q50 90 59 80" fill="none" stroke="#D8B24A" stroke-width="1.3"/><circle cx="50" cy="87.5" r="2" fill="#D8B24A"/><circle cx="50" cy="87.5" r=".9" fill="#2E6B4F"/>`
  }[a.neck] || '';
  return body + neckShade + neck;
}
function avHat(a, uid) {
  switch (a.hat) {
    case 'gorra': return `<path d="M23 41C24 18 76 16 78 38C70 33 33 34 23 41Z" fill="#6E6457"/><path d="M50 19V36M36 23Q38 30 34 38M64 22Q63 30 67 37" stroke="#5A5246" stroke-width="1" fill="none"/><path d="M58 37C70 35 83 37 85 42C77 42 66 41 58 40Z" fill="#5A5246"/><circle cx="50" cy="19.5" r="2.2" fill="#5A5246"/>`;
    case 'fedora': return `<path d="M31 38C30 24 35 14 50 14C65 14 70 24 69 38Z" fill="#4A433C"/><path d="M58 15C64 18 67.5 26 68.2 37H62C62 28 61 20 58 15Z" fill="#000" opacity=".15"/><path d="M41 17Q50 24 59 17" fill="none" stroke="#38322C" stroke-width="2.2" stroke-linecap="round"/><path d="M31 32Q50 37 69 32L69 38Q50 43 31 38Z" fill="#7A2F25"/><path d="M12 39Q22 33 31 37Q50 42 69 37Q78 33 88 39Q80 46 50 46Q20 46 12 39Z" fill="#3B3530"/>`;
    case 'sherlock': return `<clipPath id="avc${uid}"><path d="M23 45C22 14 78 14 77 45Z"/></clipPath><path d="M23 45C22 14 78 14 77 45Z" fill="#8C7A5B"/><g clip-path="url(#avc${uid})" stroke="#6E5E43" stroke-width="1.4" opacity=".75" fill="none"><path d="M26 36L66 18M24 43L74 22M34 45L77 29M50 45L77 36M26 27L56 45M30 20L70 44M44 16L77 38"/></g><path d="M23 42Q18 54 25 60L31 46Z M77 42Q82 54 75 60L69 46Z" fill="#7A6A4E"/><path d="M36 44Q50 52 64 44Q50 48 36 44Z" fill="#6E5E43"/><path d="M44 17Q50 11 56 17Q50 20 44 17Z" fill="#5E5038"/>`;
    case 'boina': return `<path d="M22 41C17 27 38 17 56 19C76 21 84 33 75 41Q50 35 22 41Z" fill="#23283B"/><path d="M60 20C74 23 82 32 75 41Q71 38 66 37C70 31 68 25 60 20Z" fill="#000" opacity=".2"/><path d="M24 41Q50 35 75 41" fill="none" stroke="#151826" stroke-width="2.6" stroke-linecap="round"/><path d="M53 19.5L54 14.5" stroke="#23283B" stroke-width="2.2" stroke-linecap="round"/>`;
    case 'kufiya': return `<clipPath id="avk${uid}"><path d="M23 54C21 22 79 22 77 54C74 40 63 35 50 35C37 35 26 40 23 54Z"/></clipPath><path d="M23 54C21 22 79 22 77 54C74 40 63 35 50 35C37 35 26 40 23 54Z" fill="#F3EFE7"/><g clip-path="url(#avk${uid})" stroke="#B0362C" stroke-width="1.1" opacity=".8"><path d="M20 30H80M20 36H80M20 42H80M30 20V56M40 20V56M50 20V56M60 20V56M70 20V56" stroke-dasharray="2 2.2"/></g><path d="M25 37Q50 27 75 37" fill="none" stroke="#1E1A19" stroke-width="3" stroke-linecap="round"/><path d="M24 42Q50 32 76 42" fill="none" stroke="#1E1A19" stroke-width="3" stroke-linecap="round"/>`;
    case 'tarbush': return `<path d="M34 35L37.5 13H62.5L66 35Q50 39 34 35Z" fill="#A8302A"/><path d="M57 13H62.5L66 35Q62 36.5 58 37Z" fill="#000" opacity=".16"/><ellipse cx="50" cy="13" rx="12.5" ry="2.6" fill="#8C2722"/><path d="M50 13Q59 14 61 25" fill="none" stroke="#1E1A19" stroke-width="1.8"/><path d="M59.5 24L62.5 24L63.5 30L58.5 30Z" fill="#1E1A19"/>`;
    case 'cordobes': return `<path d="M33 37V20Q50 17 67 20V37Z" fill="#2B2522"/><path d="M60 19V37H67V20Z" fill="#000" opacity=".2"/><path d="M33 31Q50 33 67 31V36Q50 38 33 36Z" fill="#141110"/><path d="M14 38Q50 31 86 38Q86 43 50 44Q14 43 14 38Z" fill="#2B2522"/><path d="M14 38Q50 31 86 38" fill="none" stroke="#45403C" stroke-width="1"/>`;
    case 'panama': return `<path d="M32 37C31 24 36 17 50 17C64 17 69 24 68 37Z" fill="#E7D7AE"/><path d="M41 19Q50 25 59 19" fill="none" stroke="#C9B582" stroke-width="1.8"/><path d="M32 31Q50 35 68 31V36Q50 40 32 36Z" fill="#2A2A2A"/><path d="M14 39Q24 34 32 36Q50 40 68 36Q76 34 86 39Q80 45 50 45Q20 45 14 39Z" fill="#DCC99B"/><path d="M20 40Q50 46 80 40" fill="none" stroke="#C9B582" stroke-width=".8" stroke-dasharray="1.5 1.5"/>`;
    case 'ushanka': return `<path d="M21 46C19 15 81 15 79 46Z" fill="#5C4433"/><path d="M19 42Q12 58 21 70L31 46Z M81 42Q88 58 79 70L69 46Z" fill="#8A6A50"/><path d="M21 36Q50 25 79 36V45Q50 36 21 45Z" fill="#8A6A50"/><path d="M24 38Q50 30 76 38" fill="none" stroke="#A88A6D" stroke-width="1" stroke-dasharray="1.2 1.6"/>`;
    case 'nonla': return `<path d="M8 41L50 5L92 41Q50 48 8 41Z" fill="#E6D29C"/><path d="M50 5L92 41Q80 43 70 44Z" fill="#000" opacity=".1"/><g stroke="#BFA66A" stroke-width=".8" fill="none"><path d="M50 5L20 43M50 5L35 45M50 5V46M50 5L65 45M50 5L80 43"/><path d="M28 28Q50 32 72 28M18 36Q50 41 82 36"/></g><path d="M26 44Q32 70 46 79M74 44Q68 70 54 79" fill="none" stroke="#8A3B2E" stroke-width=".9"/>`;
    case 'lana': return `<path d="M23 46C21 16 79 16 77 46Z" fill="${a.shirt}"/><path d="M62 22C70 27 74 34 75 39L69 38C68 32 66 27 62 22Z" fill="#000" opacity=".13"/><path d="M22 39Q50 31 78 39V48Q50 40 22 48Z" fill="${avShade(a.shirt, .78)}"/><path d="M30 37V45M38 35V43M46 34V42M54 34V42M62 35V43M70 37V45" stroke="#000" stroke-width=".8" opacity=".18"/><circle cx="50" cy="15" r="5" fill="#F4F1EA"/>`;
  }
  return '';
}
function avBeard(a, hc) {
  const mus = `<path d="M41 63.5Q46 60 50 62Q54 60 59 63.5Q54 66 50 64.5Q46 66 41 63.5Z" fill="${hc}"/>`;
  if (a.beard === 'bigote') return mus;
  if (a.beard === 'perilla') return mus + `<path d="M45 73Q50 70 55 73Q55 80 50 81Q45 80 45 73Z" fill="${hc}"/>`;
  if (a.beard === 'barba') return `<path d="M26 54C26 80 38 86 50 86C62 86 74 80 74 54C71 70 62 73 50 73C38 73 29 70 26 54Z" fill="${hc}"/><path d="M30 64Q36 78 50 80" fill="none" stroke="#fff" stroke-width="1.2" opacity=".12"/>` + mus;
  return '';
}
/* mood: neutral | ok (sonríe) | yay (encantado) | ko (enfadado). cls añade una reacción (hop, shake) */
function avatarSvg(a, mood = 'neutral', size = 40, cls = '') {
  a = Object.assign(avDefault(), a || {});
  if (a.hat === 'sombrero') a.hat = 'fedora';
  const uid = ++AV_UID, hc = a.hairColor, sk = a.skin, skD = avShade(sk, .86), skDD = avShade(sk, .7);
  const kuf = a.hat === 'kufiya', scarf = a.hair === 'panuelo' && !kuf, covered = scarf || kuf, earsHid = covered || a.hat === 'ushanka';
  const browC = covered ? avShade(hc === '#B9B4AE' ? '#6B4530' : hc, 1) : hc;
  const hi = `<path d="M33 33Q42 26 55 26" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".16"/>`;
  const back = kuf ? `<path d="M21 50C19 24 81 24 79 50C80 70 85 86 90 100H10C15 86 20 70 21 50Z" fill="#ECE6DA"/><path d="M21 56C21 76 16 90 12 100H22C26 88 28 74 27 60Z M79 56C79 76 84 90 88 100H78C74 88 72 74 73 60Z" fill="#B0362C" opacity=".18"/>`
    : {
      largo: `<path d="M24 46C21 84 30 92 35 82H65C70 92 79 84 76 46Z" fill="${hc}"/><path d="M68 50C72 66 72 80 66 86C76 86 78 70 76 50Z" fill="#000" opacity=".14"/>`,
      rizado: `<g fill="${hc}"><circle cx="25" cy="50" r="7"/><circle cx="75" cy="50" r="7"/><circle cx="26" cy="62" r="6"/><circle cx="74" cy="62" r="6"/></g>`,
      panuelo: `<path d="M20 56C18 20 82 20 80 56C80 82 70 98 50 99C30 98 20 82 20 56Z" fill="${a.shirt}"/><path d="M68 30C78 40 80 60 76 78C72 90 64 96 56 98C68 88 74 70 72 52C71 42 70 36 68 30Z" fill="#000" opacity=".14"/>`
    }[a.hair] || '';
  const top = kuf ? '' : {
    corto: `<path d="M24 50C22 14 78 14 76 50C73 40 66 35 58 34C54 38 44 40 34 38C29 41 26 45 24 50Z" fill="${hc}"/>${hi}`,
    largo: `<path d="M23 54C21 13 79 13 77 54C73 39 63 33 50 34C37 33 27 39 23 54Z" fill="${hc}"/><path d="M50 18Q47 26 50 34" stroke="#000" stroke-width="1" opacity=".18" fill="none"/>${hi}`,
    rizado: `<g fill="${hc}"><circle cx="31" cy="34" r="8.5"/><circle cx="41" cy="26" r="8.5"/><circle cx="54" cy="24" r="8.5"/><circle cx="66" cy="29" r="8.5"/><circle cx="73" cy="40" r="7"/><circle cx="27" cy="42" r="7"/></g><g fill="#fff" opacity=".14"><circle cx="39" cy="23" r="2.5"/><circle cx="52" cy="21" r="2.5"/><circle cx="29" cy="31" r="2.2"/></g>`,
    mono: `${a.hat === 'no' ? `<circle cx="50" cy="15" r="8" fill="${hc}"/><circle cx="47" cy="12" r="2.2" fill="#fff" opacity=".15"/>` : ''}<path d="M24 50C22 15 78 15 76 50C72 38 62 33 50 34C38 33 28 38 24 50Z" fill="${hc}"/><path d="M50 19V33" stroke="#000" stroke-width="1" opacity=".15"/>${hi}`,
    rapado: `<path d="M26 47C25 18 75 18 74 47C70 37 61 34 50 34C39 34 30 37 26 47Z" fill="${hc}" opacity=".55"/>`,
    panuelo: `<path d="M27 50C27 28 73 28 73 50C70 40 61 36 50 36C39 36 30 40 27 50Z" fill="${a.shirt}"/><path d="M30 40Q50 30 70 40" fill="none" stroke="#000" stroke-width="1" opacity=".15"/>`
  }[a.hair];
  const ears = earsHid ? '' : `<g><circle cx="26" cy="54" r="5" fill="${sk}"/><circle cx="74" cy="54" r="5" fill="${skD}"/><path d="M25 52Q27.5 54 25.5 57M75 52Q72.5 54 74.5 57" fill="none" stroke="${skDD}" stroke-width="1" opacity=".6"/></g>${a.earrings === 'si' ? '<circle cx="26" cy="60.5" r="1.8" fill="#D8B24A"/><circle cx="74" cy="60.5" r="1.8" fill="#D8B24A"/>' : ''}`;
  const rx = covered ? 21 : 24, ry = covered ? 24 : 27;
  const glasses = a.glasses === 'redondas'
    ? `<g fill="none" stroke="${AV_INK}" stroke-width="1.8"><circle cx="41" cy="53" r="7"/><circle cx="59" cy="53" r="7"/><path d="M48 52.5Q50 51 52 52.5"/></g><path d="M36 49L39 47" stroke="#fff" stroke-width="1.2" opacity=".55"/>`
    : a.glasses === 'cuadradas' ? `<g fill="none" stroke="${AV_INK}" stroke-width="1.8"><rect x="33" y="47.5" width="15" height="11" rx="2.5"/><rect x="52" y="47.5" width="15" height="11" rx="2.5"/><path d="M48 52h4"/></g><path d="M36 50L39 48.5" stroke="#fff" stroke-width="1.2" opacity=".55"/>` : '';
  const brows = `<g stroke="${browC}" stroke-width="2.4" stroke-linecap="round" fill="none" class="av-brows">
      <g class="b-neutral"><path d="M36 44Q41 42 45 44"/><path d="M55 44Q59 42 64 44"/></g>
      <g class="b-yay"><path d="M36 42Q41 39 45 41.5"/><path d="M55 41.5Q59 39 64 42"/></g>
      <g class="b-ko"><path d="M36 42.5L45.5 46.5"/><path d="M54.5 46.5L64 42.5"/></g></g>`;
  const eye = x => `<ellipse cx="${x}" cy="53" rx="4.2" ry="4.7" fill="#fff"/>`;
  const pup = x => `<circle cx="${x}" cy="53.4" r="2.9" fill="#4A3426"/><circle cx="${x}" cy="53.4" r="1.6" fill="#140F0D"/><circle cx="${x + 1}" cy="52" r=".9" fill="#fff"/>`;
  return `<svg class="av ${cls}" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${esc(avName() ? 'Avatar de ' + avName() : 'Tu avatar')}" style="--avbg:${a.bg}">
    <defs><filter id="avg${uid}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .1 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
    <g class="av-all"><g class="av-body">${avBody(a, uid)}</g>
    <g class="av-head">${back}<path d="M43.5 68V81Q50 85 56.5 81V68Z" fill="${sk}"/><path d="M43.5 72Q50 79 56.5 72V76Q50 82 43.5 76Z" fill="${skDD}" opacity=".45"/>${ears}
      <ellipse cx="50" cy="54" rx="${rx}" ry="${ry}" fill="${sk}"/>
      <path d="M${50 + rx * .45} ${54 - ry * .93}C${50 + rx * 1.12} ${54 - ry * .4} ${50 + rx * 1.1} ${54 + ry * .55} ${50 + rx * .25} ${54 + ry * .99}C${50 + rx * .8} ${54 + ry * .5} ${50 + rx * .9} ${54 - ry * .4} ${50 + rx * .45} ${54 - ry * .93}Z" fill="${skD}" opacity=".7"/>
      <ellipse class="av-flush" cx="37" cy="62" rx="4.5" ry="3.2" fill="#E8836B" opacity=".25"/><ellipse class="av-flush" cx="63" cy="62" rx="4.5" ry="3.2" fill="#E8836B" opacity=".25"/>
      <path d="M50.5 55.5Q47.6 60.5 50.8 61.6" fill="none" stroke="${skDD}" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>
      ${avBeard(a, covered ? browC : hc)}${top}${brows}
      <g class="av-eyes">${eye(41)}${eye(59)}<g class="av-pupils">${pup(41)}${pup(59)}</g></g>
      <g class="av-eyes-yay" fill="none" stroke="${AV_INK}" stroke-width="2.3" stroke-linecap="round"><path d="M37 54.5Q41 49.5 45 54.5"/><path d="M55 54.5Q59 49.5 63 54.5"/></g>
      <g class="av-mouth" fill="none" stroke="${AV_INK}" stroke-width="2.2" stroke-linecap="round">
        <path class="m-neutral" d="M44.5 66.5Q50 69 55.5 66.5"/>
        <path class="m-ok" d="M42 64.5Q50 73 58 64.5"/>
        <g class="m-yay"><path d="M41 63.5Q50 77 59 63.5Z" fill="#5A2A22"/><path d="M43 64.2H57Q56 66.5 50 66.6Q44 66.5 43 64.2Z" fill="#fff" stroke="none"/><path d="M45.5 71.2Q50 68.8 54.5 71.2Q50 74.5 45.5 71.2Z" fill="#D9675A" stroke="none"/></g>
        <path class="m-ko" d="M43.5 69Q50 63.5 56.5 69"/>
      </g>${glasses}${avHat(a, uid)}
      <g class="av-angry" stroke="#C4382D" stroke-width="2" stroke-linecap="round" fill="none"><path d="M76 24.5Q79 27.5 76 30.5M83 24.5Q80 27.5 83 30.5M76.5 24Q79.5 27 82.5 24M76.5 31Q79.5 28 82.5 31"/></g>
      <g class="av-spark" fill="#E0A82E"><path d="M16 30L17.4 34L21.5 35.4L17.4 36.8L16 41L14.6 36.8L10.5 35.4L14.6 34Z"/><path d="M85 22L86 25L89 26L86 27L85 30L84 27L81 26L84 25Z"/></g>
    </g></g><circle cx="50" cy="50" r="50" filter="url(#avg${uid})" pointer-events="none"/></svg>`;
}
/* Todas las cabezas visibles reaccionan a la vez */
function avatarReact(mood) {
  document.querySelectorAll('.av:not(.av-still)').forEach(el => {
    el.dataset.mood = mood;
    el.classList.remove('hop', 'shake'); void el.getBoundingClientRect();
    el.classList.add(mood === 'ko' ? 'shake' : 'hop');
    clearTimeout(el._t); el._t = setTimeout(() => { el.dataset.mood = 'neutral'; el.classList.remove('hop', 'shake'); }, 1800);
  });
}
/* Vida propia: cada pocos segundos, un gesto al azar en las cabezas a la vista */
/* En los momentos importantes la cabeza sale de su círculo, se hace grande un instante y vuelve */
function avPop(mood) {
  if (motionOff() || !pref('avReact')) return;
  const src = document.querySelector('#modeAv .av-btn');
  if (!src || !src.offsetParent) return;
  const off = src.getBoundingClientRect().bottom < 0;
  const r = src.getBoundingClientRect(), S0 = 120, k = r.width / S0;
  let el = document.getElementById('avPop');
  if (!el) { el = document.createElement('div'); el.id = 'avPop'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); }
  if (el._anim) { el._anim.onfinish = el._anim.oncancel = null; el._anim.cancel(); }
  el.innerHTML = avatarSvg(avCur(), mood, S0, 'av-still');
  el.style.cssText = `left:${r.right - S0}px;top:${Math.max(8, r.top)}px;width:${S0}px;height:${S0}px;background:${avCur().bg}`;
  if (!off) src.style.visibility = 'hidden';
  const sc = x => `translate(0,0) scale(${x})`, big = `translate(-11px, 14px) scale(1)`;
  el._anim = el.animate([
    { transform: sc(k), offset: 0 },
    { transform: `translate(-13px, 18px) scale(1.1)`, offset: 0.16, easing: 'ease-out' },
    { transform: big, offset: 0.24 },
    { transform: mood === 'ko' ? `translate(-18px, 14px) scale(1) rotate(-4deg)` : `translate(-11px, 8px) scale(1.03)`, offset: 0.4 },
    { transform: mood === 'ko' ? `translate(-5px, 14px) scale(1) rotate(4deg)` : big, offset: 0.52 },
    { transform: big, offset: 0.78 },
    { transform: sc(k), offset: 1, easing: 'ease-in' }
  ], { duration: 1900, fill: 'both' });
  el._anim.onfinish = el._anim.oncancel = () => { src.style.visibility = ''; el.style.display = 'none'; };
}
const avReact = (mood, big) => {
  if (big) avPop(mood);
  if (pref('avReact')) setTimeout(() => avatarReact(mood), 20);
  try { if (pref('vibra') && navigator.vibrate && mood !== 'ok') navigator.vibrate(mood === 'ko' ? [25, 40, 25] : 15); } catch (e) { /* sin vibración */ }
};
const AV_IDLE = ['look-l', 'look-r', 'brows', 'smile', 'nod', 'tilt', 'look-up'];
(function avIdle() {
  const reduce = motionOff();
  if (!reduce && !document.hidden) {
    document.querySelectorAll('.av:not(.hop):not(.shake)').forEach(el => {
      if (Math.random() < 0.4 || el.dataset.mood !== 'neutral') return;
      const g = pick(AV_IDLE);
      if (g === 'smile') { el.dataset.mood = 'ok'; setTimeout(() => { if (el.dataset.mood === 'ok') el.dataset.mood = 'neutral'; }, 1400); return; }
      el.classList.add('g-' + g); setTimeout(() => el.classList.remove('g-' + g), 1300);
    });
  }
  setTimeout(avIdle, 2000 + Math.random() * 2000);
})();

/* ---------- Botón de la cabeza (escritorio e idiomas) ---------- */
const avBtnHtml = size => `<button type="button" class="av-btn" data-avopen aria-label="${esc(avName() ? `Tu ficha y ajustes: ${avName()}` : 'Tu ficha y ajustes')}">${avatarSvg(avCur(), 'neutral', size || 52)}</button>`;
/* En la pizarra, tu ficha es una polaroid sujeta con cinta: tu cara, tu nombre a mano y un sello */
const polaroidHtml = () => `<button type="button" class="polaroid" data-avopen aria-label="${esc(avName() ? `Tu ficha y ajustes: ${avName()}` : 'Tu ficha y ajustes')}"><span class="pol-cinta" aria-hidden="true"></span><span class="pol-foto">${avatarSvg(avCur(), 'neutral', 64)}</span><span class="pol-nombre">${esc(avName() || 'Tu ficha')}</span><span class="pol-sello" aria-hidden="true">Agente</span></button>`;
function avButton() {
  const old = $('#avBtn'); if (old) old.remove();
  const mav = $('#modeAv'); if (mav && mav.dataset.k !== 'gear') mav.innerHTML = avBtnHtml(46);
  if (typeof Ruta !== 'undefined' && typeof Plano !== 'undefined') Plano.redraw(); /* la cabeza del plano cambia con el avatar */
  const lb = $('#view-langs');
  if (lb) { let s = $('#avLangs'); if (!s) { s = document.createElement('div'); s.id = 'avLangs'; s.className = 'av-langs'; lb.prepend(s); } s.innerHTML = polaroidHtml(); }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-avopen]');
  if (!b) return;
  const av = b.querySelector('.av'); if (av) { av.classList.add('hop'); av.dataset.mood = 'ok'; }
  setTimeout(() => openAvatar(false), 180);
});

/* ---------- Ficha (menú rápido) y editor ---------- */
const AV = { draft: null, first: false, from: 'langs', mode: 'menu' };
function openAvatar(first) {
  AV.first = !!first; AV.from = S.view === 'avatar' ? AV.from : (S.view || 'langs');
  AV.mode = first || !avLoad() ? 'edit' : 'menu';
  AV.draft = avCur();
  setView('avatar');
}
function showAvatar() { const t = $('#avTitle'); if (t) t.textContent = AV.mode === 'menu' ? 'Tu ficha' : 'Tu investigador'; if (AV.mode === 'menu') avMenu(); else avEditor(); }
function avMenu() {
  const a = avCur(), P = loadProgress();
  const ach = typeof achList === 'function' ? (() => { const g = achLoad(), l = achList(); return `${l.filter(x => g[x.id] || x.ok).length} de ${l.length}`; })() : '';
  $('#avatarBox').innerHTML = `
    <div class="av-card"><div class="av-stage small">${avatarSvg(a, 'neutral', 96)}</div>
      <div><p class="av-hello"${a.name ? ' data-notr' : ''}>${a.name ? esc(a.name) : 'Sin nombre'}</p><button type="button" class="btn-link" data-avact="edit">Editar avatar y nombre</button></div></div>
    <div class="stats" style="margin-top:14px"><div class="stat">${ICON.flame}<div><b>${liveStreak(P)}</b><small>días de racha</small></div></div><div class="stat">${ICON.xp}<div><b>${P.xp}</b><small>XP total</small></div></div></div>
    <ul class="set-list">
      <li><button type="button" class="set-item" data-avact="logros"><b>Logros</b><small>${ach}</small></button></li>
      <li class="set-item set-row"><label for="setGoal"><b>Meta diaria</b><small>XP que quieres sumar cada día</small></label>
        <select id="setGoal">${GOALS.map(g => `<option value="${g}"${g === goalOf(P) ? ' selected' : ''}>${g} XP</option>`).join('')}</select></li>
      <li><button type="button" class="set-item" data-avact="words"><b>Mis palabras</b><small>Tus palabras guardadas de todos los idiomas</small></button></li>
    </ul>
    <h3 class="kicker set-h">Ajustes</h3>
    <ul class="set-list">
      ${UL.ready().length > 1 ? `<li class="set-item set-row"><label for="setUi"><b>Idioma de la app</b><small>En el que te habla Mots</small></label>
        <select id="setUi" data-notr>${UL.ready().map(k => `<option value="${k}"${k === UL.cur ? ' selected' : ''}>${UL.LANGS[k].name}</option>`).join('')}</select></li>` : ''}
      ${[['leer', 'Leer al tocar', 'Pronuncia cada palabra cuando la tocas'], ['vibra', 'Vibración', 'Al fallar y al ganar un juego'], ['anim', 'Animaciones', 'Ondas al pulsar y movimiento del avatar'], ['avReact', 'Reacciones del avatar', 'Se alegra si aciertas y se enfada si fallas'],
        ['trad', 'Traducción de los rótulos', 'Rótulos en castellano bajo los del idioma, hasta A2'], ['rom', 'Lectura en alfabeto latino', 'Junto al árabe, entre paréntesis, hasta B1']]
        .map(([k, t, d]) => `<li class="set-item"><label class="set-sw"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" role="switch" data-pref="${k}"${pref(k) ? ' checked' : ''}></label></li>`).join('')}
    </ul>
    <h3 class="kicker set-h">Más</h3>
    <ul class="set-list">
      <li><button type="button" class="set-item" data-avact="langs"><b>Cambiar de idioma</b><small>Francés, árabe, portugués e inglés</small></button></li>

      <li class="set-item"><b>Copia de seguridad</b><small>Tus palabras y tu progreso en un archivo, para cambiar de móvil.</small>
        <div class="gm-row"><button type="button" class="btn-ghost" data-avact="import">Importar</button><button type="button" class="btn-primary" data-avact="export">Exportar</button></div></li>
      <li><button type="button" class="set-item" data-avact="about"><b>¿Qué es Mots?</b><small>Cómo funciona la app</small></button></li>
    </ul>`;
}
function avEditor() {
  const a = AV.draft || (AV.draft = avCur());
  const sw = (key, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-sw">${AV_OPTS[key].map((v, i) => `<button type="button" class="sw" data-av="${key}" data-v="${v}" style="--c:${v}" aria-pressed="${a[key] === v}" aria-label="${label} ${i + 1}"></button>`).join('')}</div></div>`;
  const chips = (key, label) => `<div class="av-row"><p class="kicker">${label}</p><div class="av-chips">${AV_OPTS[key].map(v => `<button type="button" class="chip-av" data-av="${key}" data-v="${v}" aria-pressed="${a[key] === v}">${AV_LABELS[key][v]}</button>`).join('')}</div></div>`;
  const saved = !!avLoad(), scarf = a.hair === 'panuelo';
  $('#avatarBox').innerHTML = `
    <p class="sub" style="margin-top:0">${AV.first ? 'Antes de empezar: ¿quién va a resolver los casos? Lo puedes cambiar cuando quieras desde tu ficha.' : 'Toca las opciones para cambiar tu investigador.'}</p>
    <div class="av-stage">${avatarSvg(a, 'neutral', 150)}</div>
    <label class="lbl" for="avName">Tu nombre</label>
    <input id="avName" class="av-name" type="text" maxlength="24" autocomplete="nickname" value="${esc(a.name || '')}" placeholder="Así firmarás tus noticias">
    ${sw('skin', 'Piel')}
    ${chips('hair', 'Pelo')}
    ${scarf ? '' : sw('hairColor', 'Color del pelo')}
    ${chips('beard', 'Barba')}
    ${chips('glasses', 'Gafas')}
    ${scarf || a.hat === 'kufiya' ? '' : chips('earrings', 'Pendientes')}
    ${chips('top', 'Ropa')}
    ${sw('shirt', scarf ? 'Color de la ropa y del pañuelo' : 'Color de la ropa')}
    ${chips('neck', 'Complementos')}
    ${chips('hat', 'Sombreros y tocados')}
    ${sw('bg', 'Fondo')}
    <div class="gm-row"><button type="button" class="btn-primary" data-avact="save">${saved ? 'Guardar' : 'Empezar'}</button>${AV.first ? '<button type="button" class="btn-ghost" data-avact="skip">Ahora no</button>' : saved ? '<button type="button" class="btn-ghost" data-avact="cancel">Cancelar</button>' : ''}</div>`;
}
function avBack() { setView(AV.from && AV.from !== 'avatar' ? AV.from : 'langs'); }
$('#avatarBox').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.av) {
    AV.draft.name = $('#avName').value;
    AV.draft[b.dataset.av] = b.dataset.v;
    const y = window.scrollY;
    avEditor(); window.scrollTo(0, y);
    const st = $('#avatarBox .av-stage .av');
    if (st) { st.classList.add('hop'); st.dataset.mood = 'ok'; setTimeout(() => { st.dataset.mood = 'neutral'; st.classList.remove('hop'); }, 900); }
    return;
  }
  const act = b.dataset.avact;
  if (act === 'edit') { AV.mode = 'edit'; AV.draft = avCur(); showAvatar(); window.scrollTo(0, 0); }
  else if (act === 'save') {
    AV.draft.name = $('#avName').value.trim();
    avSave(AV.draft); avButton();
    showToast(AV.draft.name ? `Encantado, ${AV.draft.name}.` : 'Avatar guardado.', null, null, 2200);
    if (AV.first) avBack(); else { AV.mode = 'menu'; showAvatar(); window.scrollTo(0, 0); }
  } else if (act === 'cancel') { AV.mode = 'menu'; showAvatar(); }
  else if (act === 'skip') { try { localStorage.setItem(AV_KEY + '.skip', '1'); } catch (err) { /* sin almacenamiento */ } avBack(); }
  else if (act === 'logros') setView('logros');
  else if (act === 'langs') setView('langs');
  else if (act === 'words') { S.listRoot = true; setView('list'); }
  else if (act === 'export') exportBackup().then(() => showToast('Copia exportada.', null, null, 2000)).catch(err => showToast('No se pudo exportar (' + err.message + ').', null, null, 3000));
  else if (act === 'import') $('#bkFile').click();
  else if (act === 'about') $('#about').showModal();
});
$('#avatarBox').addEventListener('input', e => { if (e.target.id === 'avName' && AV.draft) AV.draft.name = e.target.value; });
$('#avatarBox').addEventListener('change', e => {
  if (e.target.id === 'setUi') { UL.set(e.target.value); return; }
  if (e.target.dataset.pref) {
    setPref(e.target.dataset.pref, e.target.checked);
    if (e.target.dataset.pref === 'vibra' && e.target.checked) try { navigator.vibrate && navigator.vibrate(15); } catch (err) { /* sin vibración */ }
    return;
  }
  if (e.target.id !== 'setGoal') return;
  const p = loadProgress(); p.goal = +e.target.value || 50; saveProgress(p);
  showToast(`Meta diaria: ${p.goal} XP.`, null, null, 1800);
});
const avShouldAsk = () => !avLoad() && !(() => { try { return localStorage.getItem(AV_KEY + '.skip'); } catch (e) { return '1'; } })();
avButton();
