// DevYantra Design System — Reusable SVG & Illustration Kit (Sections 7, 17–20)

export const FACES = {
  happy: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0"/>
  </g>`,
  wow: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <circle data-pupil cx="84" cy="92" r="5.5" fill="#14123A" stroke="none"/>
    <circle data-pupil cx="118" cy="92" r="5.5" fill="#14123A" stroke="none"/>
    <ellipse cx="101" cy="122" rx="8" ry="10" fill="#14123A" stroke="none"/>
  </g>`,
  sleepy: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M74 94q10 7 20 0M108 94q10 7 20 0M92 120q9 6 18 0"/>
    <path d="M138 58h14l-14 16h14M154 40h9l-9 10h9" stroke-width="5"/>
  </g>`,
  wink: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <circle data-pupil cx="84" cy="92" r="5.5" fill="#14123A" stroke="none"/>
    <path d="M108 96q10 -10 20 0M84 114q20 22 40 0"/>
  </g>`,
  stressed: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M78 90l14 8 -14 8M124 90l-14 8 14 8M84 122q4 -7 8 0t8 0t8 0t8 0"/>
  </g>`,
  sad: `<g data-face-gaze fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <circle data-pupil cx="84" cy="98" r="5.5" fill="#14123A" stroke="none"/>
    <circle data-pupil cx="118" cy="98" r="5.5" fill="#14123A" stroke="none"/>
    <path d="M72 88l20 -7M130 88l-20 -7M86 130q15 -14 30 0"/>
    <path d="M127 106q-7 11 0 15q7 -4 0 -15z" fill="#CFE0FF" stroke="none"/>
  </g>`
};

let uidCounter = 0;
const uid = (prefix) => `${prefix}-${++uidCounter}`;

// Quad's default face: googly eyes that follow the cursor (section 17.1, "focused")
const QUAD_FOCUSED_FACE = `
      <circle cx="80" cy="108" r="12" fill="#fff"/>
      <circle cx="116" cy="100" r="12" fill="#fff"/>
      <circle data-pupil="true" data-max="4.5" cx="84" cy="105" r="5.5" fill="#14123A"/>
      <circle data-pupil="true" data-max="4.5" cx="120" cy="97" r="5.5" fill="#14123A"/>
      <path d="M90 134h16" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round"/>`;

/**
 * Face markup for a character's [data-face] group. Used by stickerSvg and by the
 * motion layer when a character reacts (poke, hover).
 */
export function faceMarkup(character, mood) {
  if (character === 'quad') {
    if (!mood || mood === 'focused') return QUAD_FOCUSED_FACE;
    return `<g transform="translate(-3 12)">${FACES[mood] || FACES.happy}</g>`;
  }
  return FACES[mood] || FACES.happy;
}

const DEFAULT_MOOD = { ping: 'happy', pixel: 'sad', quad: 'focused', delta: 'stressed', pulse: 'happy' };

export function stickerSvg(character = 'ping', { mood, decorative = true, label } = {}) {
  const aria = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${label || character}"`;
  const id = uid(character);
  const m = mood || DEFAULT_MOOD[character] || 'happy';
  const data = `data-character="${character}" data-mood="${m}"`;
  const face = faceMarkup(character, m);

  if (character === 'ping') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${data} ${aria}>
      <defs><circle id="${id}" cx="100" cy="100" r="64"/></defs>
      <use href="#${id}" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="22" stroke-linejoin="round" transform="translate(3 5)"/>
      <use href="#${id}" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>
      <use href="#${id}" fill="#FF5A87"/>
      <g data-face transform="translate(4 -2)">${face}</g>
    </svg>`;
  }

  if (character === 'pixel') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${data} ${aria}>
      <defs><rect id="${id}" x="40" y="40" width="120" height="120" rx="34" transform="rotate(12 100 100)"/></defs>
      <use href="#${id}" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="22" stroke-linejoin="round" transform="translate(3 5)"/>
      <use href="#${id}" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>
      <use href="#${id}" fill="#4D8DFF"/>
      <g data-face transform="translate(-2 2) rotate(12 100 100)">${face}</g>
    </svg>`;
  }

  if (character === 'quad') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${data} ${aria}>
      <defs><path id="${id}" d="M46 154V50A104 104 0 0 1 150 154Z"/></defs>
      <use href="#${id}" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="34" stroke-linejoin="round" transform="translate(3 5)"/>
      <use href="#${id}" fill="#fff" stroke="#fff" stroke-width="34" stroke-linejoin="round"/>
      <use href="#${id}" fill="#FFC53D" stroke="#FFC53D" stroke-width="12" stroke-linejoin="round"/>
      <g data-face>${face}</g>
    </svg>`;
  }

  if (character === 'delta') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${data} ${aria}>
      <defs><path id="${id}" d="M100 42L160 152H40Z"/></defs>
      <use href="#${id}" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="36" stroke-linejoin="round" transform="translate(3 5)"/>
      <use href="#${id}" fill="#fff" stroke="#fff" stroke-width="36" stroke-linejoin="round"/>
      <use href="#${id}" fill="#3FDC96" stroke="#3FDC96" stroke-width="14" stroke-linejoin="round"/>
      <g data-face transform="translate(-2 26)">${face}</g>
    </svg>`;
  }

  // pulse (heart)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${data} ${aria}>
    <defs><path id="${id}" d="M100 162C34 118 30 62 70 50C88 45 100 58 100 70C100 58 112 45 130 50C170 62 166 118 100 162Z"/></defs>
    <use href="#${id}" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="28" stroke-linejoin="round" transform="translate(3 5)"/>
    <use href="#${id}" fill="#fff" stroke="#fff" stroke-width="28" stroke-linejoin="round"/>
    <use href="#${id}" fill="#FF5A87" stroke="#FF5A87" stroke-width="6" stroke-linejoin="round"/>
    <g data-face transform="translate(-2 -6)">${face}</g>
  </svg>`;
}

export function bandsSvg(palette = 'sunrise') {
  if (palette === 'sky') {
    return `<svg class="bands" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="200" fill="#CFE0FF"/>
      <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#4D8DFF"/>
      <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#14123A"/>
    </svg>`;
  }
  if (palette === 'mint') {
    return `<svg class="bands" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="200" fill="#CBF5E0"/>
      <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#3FDC96"/>
      <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#4D8DFF"/>
    </svg>`;
  }
  return `<svg class="bands" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="300" height="200" fill="#FFEDC6"/>
    <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#FFC53D"/>
    <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#FF5A87"/>
  </svg>`;
}

export function gearSvg(color = '#FF5A87', { teeth = 12, className = '' } = {}) {
  const dash = teeth === 12 ? '8.4 12.54' : '8.4 12.54';
  return `<svg class="${className}" viewBox="0 0 100 100" fill="none" aria-hidden="true" style="color:${color}">
    <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="12"/>
    <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="10" stroke-dasharray="${dash}"/>
  </svg>`;
}

export function waveDividerSvg(nextFill = '#FFF9ED') {
  return `<div class="wave-divider" aria-hidden="true">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 80" preserveAspectRatio="none">
      <path d="M0 48C150 0 300 96 450 48S750 0 900 48 1100 80 1200 40V80H0Z" fill="${nextFill}"/>
    </svg>
  </div>`;
}

export const COMPUTER_SVGS = {
  codeWindow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 190" role="img" aria-label="Code window">
    <rect x="20" y="20" width="224" height="164" rx="22" fill="#FFC53D"/>
    <rect x="8" y="8" width="224" height="164" rx="22" fill="#fff"/>
    <path d="M8 52V30A22 22 0 0 1 30 8H210A22 22 0 0 1 232 30V52Z" fill="#CFE0FF"/>
    <circle cx="32" cy="30" r="6.5" fill="#FF5A87"/><circle cx="52" cy="30" r="6.5" fill="#FFC53D"/><circle cx="72" cy="30" r="6.5" fill="#3FDC96"/>
    <g>
      <rect x="28" y="68" width="54" height="10" rx="5" fill="#FF5A87"/><rect x="90" y="68" width="80" height="10" rx="5" fill="#E3E8F0"/>
      <rect x="44" y="88" width="44" height="10" rx="5" fill="#4D8DFF"/><rect x="96" y="88" width="70" height="10" rx="5" fill="#3FDC96"/>
      <rect x="44" y="108" width="90" height="10" rx="5" fill="#E3E8F0"/><rect x="142" y="108" width="36" height="10" rx="5" fill="#FFC53D"/>
      <rect x="60" y="128" width="50" height="10" rx="5" fill="#3FDC96"/><rect x="118" y="128" width="66" height="10" rx="5" fill="#E3E8F0"/>
      <rect x="28" y="148" width="30" height="10" rx="5" fill="#FF5A87"/>
    </g>
  </svg>`,
  terminal: `<svg class="terminal-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 190" role="img" aria-label="Terminal window">
    <rect x="20" y="20" width="224" height="164" rx="22" fill="#FF5A87"/>
    <rect x="8" y="8" width="224" height="164" rx="22" fill="#14123A"/>
    <circle cx="32" cy="30" r="6.5" fill="#FF5A87"/><circle cx="52" cy="30" r="6.5" fill="#FFC53D"/><circle cx="72" cy="30" r="6.5" fill="#3FDC96"/>
    <path class="term-prompt" d="M30 72l14 10-14 10" fill="none" stroke="#3FDC96" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect class="term-line term-line--cmd" x="56" y="77" width="74" height="10" rx="5" fill="#FFF9ED"/>
    <rect class="term-line term-line--out" x="30" y="106" width="120" height="10" rx="5" fill="#5B4B8A"/><rect class="term-line term-line--out" x="30" y="126" width="84" height="10" rx="5" fill="#5B4B8A"/>
    <rect class="term-cursor" x="30" y="146" width="14" height="18" rx="3" fill="#FFC53D"/>
  </svg>`,
  laptop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 170" role="img" aria-label="Laptop showing the DevYantra shapes">
    <rect x="50" y="10" width="180" height="118" rx="16" fill="#14123A"/>
    <rect x="60" y="20" width="160" height="98" rx="8" fill="#FFF9ED"/>
    <circle cx="126" cy="54" r="14" fill="#FF5A87"/>
    <path d="M146 68V40A28 28 0 0 1 174 68Z" fill="#FFC53D"/>
    <rect x="112" y="74" width="28" height="28" rx="8" fill="#4D8DFF"/>
    <path d="M160 74L174 102H146Z" fill="#3FDC96" stroke="#3FDC96" stroke-width="4" stroke-linejoin="round"/>
    <path d="M20 128H260V134A12 12 0 0 1 248 146H32A12 12 0 0 1 20 134Z" fill="#E3E8F0"/>
    <rect x="110" y="128" width="60" height="8" rx="4" fill="#CFE0FF"/>
  </svg>`,
  signal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" role="img" aria-label="Live signal made of quarter-circle arcs">
    <g fill="none" stroke-width="14" stroke-linecap="round">
      <path d="M24 92A44 44 0 0 1 68 136" stroke="#FFC53D"/>
      <path d="M24 56A80 80 0 0 1 104 136" stroke="#FF5A87"/>
      <path d="M24 20A116 116 0 0 1 140 136" stroke="#4D8DFF"/>
    </g>
    <circle cx="24" cy="136" r="13" fill="#14123A"/>
  </svg>`,
  commitGraph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 120" role="img" aria-label="Commit graph with a branch and a merge">
    <g fill="none" stroke-width="8" stroke-linecap="round">
      <path d="M24 84H236" stroke="#E3E8F0"/>
      <path d="M64 84C84 84 84 36 108 36H152C176 36 176 84 196 84" stroke="#4D8DFF"/>
    </g>
    <g stroke="#FFF9ED" stroke-width="5">
      <circle cx="24" cy="84" r="13" fill="#FF5A87"/><circle cx="64" cy="84" r="13" fill="#FFC53D"/>
      <circle cx="108" cy="36" r="13" fill="#4D8DFF"/><circle cx="152" cy="36" r="13" fill="#3FDC96"/>
      <circle cx="196" cy="84" r="13" fill="#FF5A87"/><circle cx="236" cy="84" r="13" fill="#FFC53D"/>
    </g>
  </svg>`,
  rocket: `<svg class="rocket-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220" role="img" aria-label="Rocket built from the brand shapes">
    <defs><clipPath id="rocket-body-kit"><path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z"/></clipPath></defs>
    <path d="M62 166H98L80 206Z" fill="#FF5A87" stroke="#FF5A87" stroke-width="8" stroke-linejoin="round"/>
    <path d="M70 166H90L80 186Z" fill="#FFC53D" stroke="#FFC53D" stroke-width="4" stroke-linejoin="round"/>
    <path id="rocket-fin-kit" d="M54 118C30 124 18 146 18 176C38 172 54 162 54 154Z" fill="#FFC53D"/>
    <use href="#rocket-fin-kit" transform="translate(160 0) scale(-1 1)"/>
    <path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z" fill="#4D8DFF"/>
    <rect x="40" y="0" width="80" height="54" fill="#3FDC96" clip-path="url(#rocket-body-kit)"/>
    <circle cx="80" cy="96" r="19" fill="#FFF9ED"/><circle cx="80" cy="96" r="12" fill="#FF5A87"/>
    <circle cx="128" cy="44" r="4" fill="#FFC53D"/><circle cx="26" cy="64" r="3.5" fill="#FF5A87"/><circle cx="136" cy="104" r="3" fill="#4D8DFF"/>
  </svg>`,
  chip: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" role="img" aria-label="Processor chip">
    <g fill="#14123A">
      <rect x="55" y="20" width="10" height="22" rx="5"/><rect x="85" y="20" width="10" height="22" rx="5"/><rect x="115" y="20" width="10" height="22" rx="5"/>
      <rect x="55" y="138" width="10" height="22" rx="5"/><rect x="85" y="138" width="10" height="22" rx="5"/><rect x="115" y="138" width="10" height="22" rx="5"/>
      <rect x="20" y="55" width="22" height="10" rx="5"/><rect x="20" y="85" width="22" height="10" rx="5"/><rect x="20" y="115" width="22" height="10" rx="5"/>
      <rect x="138" y="55" width="22" height="10" rx="5"/><rect x="138" y="85" width="22" height="10" rx="5"/><rect x="138" y="115" width="22" height="10" rx="5"/>
    </g>
    <rect x="40" y="40" width="100" height="100" rx="26" fill="#4D8DFF"/>
    <rect x="62" y="62" width="56" height="56" rx="16" fill="#FFF9ED"/>
    <circle cx="80" cy="80" r="7" fill="#FF5A87"/><circle cx="100" cy="80" r="7" fill="#FFC53D"/><circle cx="80" cy="100" r="7" fill="#4D8DFF"/><circle cx="100" cy="100" r="7" fill="#3FDC96"/>
  </svg>`,
  cursors: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 8 224 150" role="img" aria-label="Three live cursors with name tags">
    <rect x="118" y="52" width="104" height="18" rx="4" fill="#CFE0FF"/>
    <g transform="translate(18 18)">
      <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#FF5A87" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
      <rect x="14" y="28" width="52" height="22" rx="11" fill="#FF5A87"/>
      <text x="40" y="43" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="12" fill="#14123A">Asha</text>
    </g>
    <g transform="translate(146 50)">
      <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#4D8DFF" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
      <rect x="14" y="28" width="42" height="22" rx="11" fill="#4D8DFF"/>
      <text x="35" y="43" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="12" fill="#14123A">Dev</text>
    </g>
    <g transform="translate(64 100)">
      <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#3FDC96" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
      <rect x="14" y="28" width="50" height="22" rx="11" fill="#3FDC96"/>
      <text x="39" y="43" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="12" fill="#14123A">Zoya</text>
    </g>
  </svg>`,
  cloud: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 130" role="img" aria-label="Cloud with a deploy arrow">
    <g fill="#fff"><rect x="26" y="62" width="148" height="46" rx="23"/><circle cx="76" cy="62" r="30"/><circle cx="116" cy="48" r="36"/><circle cx="152" cy="70" r="24"/></g>
    <path d="M100 96V62M86 75l14-14 14 14" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  brackets: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120" role="img" aria-label="Code brackets">
    <g fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
      <path d="M70 24L28 60L70 96" stroke="#FF5A87"/><path d="M124 18L96 102" stroke="#FFC53D"/><path d="M150 24L192 60L150 96" stroke="#4D8DFF"/>
    </g>
  </svg>`
};

export const COMMUNITY_SVGS = {
  crew: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" role="img" aria-label="Three people built from circles and the brand shapes">
    <g transform="translate(24 82)"><rect x="0" y="4" width="72" height="70" rx="26" fill="#4D8DFF"/><circle cx="36" cy="-26" r="24" fill="#FF5A87"/>
      <circle data-pupil="true" data-max="2.5" cx="28" cy="-30" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
    <g transform="translate(114 62)"><path d="M0 74V4A70 70 0 0 1 70 74Z" fill="#FFC53D"/><circle cx="36" cy="-26" r="24" fill="#4D8DFF"/>
      <circle data-pupil="true" data-max="2.5" cx="28" cy="-30" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
    <g transform="translate(204 86)"><path d="M36 10L66 70H6Z" fill="#3FDC96" stroke="#3FDC96" stroke-width="12" stroke-linejoin="round"/><circle cx="36" cy="-26" r="24" fill="#FFC53D"/>
      <circle data-pupil="true" data-max="2.5" cx="28" cy="-30" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
  </svg>`,
  avatarStack: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 80" role="img" aria-label="Community builder avatars">
    <circle cx="36" cy="40" r="26" fill="#FF5A87" stroke="#FFF9ED" stroke-width="5"/><circle data-pupil="true" data-max="2.5" cx="28" cy="35" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="44" cy="35" r="3" fill="#14123A"/><path d="M28 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="74" cy="40" r="26" fill="#FFC53D" stroke="#FFF9ED" stroke-width="5"/><circle data-pupil="true" data-max="2.5" cx="66" cy="35" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="82" cy="35" r="3" fill="#14123A"/><path d="M66 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="112" cy="40" r="26" fill="#4D8DFF" stroke="#FFF9ED" stroke-width="5"/><circle data-pupil="true" data-max="2.5" cx="104" cy="35" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="120" cy="35" r="3" fill="#14123A"/><path d="M104 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="150" cy="40" r="26" fill="#3FDC96" stroke="#FFF9ED" stroke-width="5"/><circle data-pupil="true" data-max="2.5" cx="142" cy="35" r="3" fill="#14123A"/><circle data-pupil="true" data-max="2.5" cx="158" cy="35" r="3" fill="#14123A"/><path d="M142 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="176" y="14" width="76" height="52" rx="26" fill="#14123A"/>
    <text x="214" y="47" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="18" fill="#FFF9ED">+You</text>
  </svg>`,
  chat: `<svg class="chat-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" role="img" aria-label="Chat bubbles with a typing indicator and an LGTM reaction">
    <rect x="10" y="10" width="170" height="70" rx="26" fill="#FF5A87"/>
    <path d="M34 72L28 100L68 76Z" fill="#FF5A87" stroke="#FF5A87" stroke-width="6" stroke-linejoin="round"/>
    <circle class="chat-dot" cx="64" cy="45" r="7" fill="#14123A"/><circle class="chat-dot" cx="94" cy="45" r="7" fill="#14123A"/><circle class="chat-dot" cx="124" cy="45" r="7" fill="#14123A"/>
    <rect x="100" y="104" width="190" height="62" rx="24" fill="#CFE0FF"/>
    <path d="M262 160L272 184L232 164Z" fill="#CFE0FF" stroke="#CFE0FF" stroke-width="6" stroke-linejoin="round"/>
    <rect x="122" y="122" width="110" height="9" rx="4.5" fill="#14123A"/><rect x="122" y="140" width="72" height="9" rx="4.5" fill="#5B4B8A"/>
    <g transform="translate(232 88) rotate(-8)"><g class="chat-lgtm"><rect x="-36" y="-14" width="72" height="28" rx="14" fill="#3FDC96"/>
    <text x="0" y="5" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="13" fill="#14123A">LGTM</text></g></g>
  </svg>`,
  ticket: (day = '14', month = 'Dec') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 170" role="img" aria-label="Event ticket for ${day} ${month}">
    <g transform="translate(20 22) rotate(-6 130 60)">
      <path d="M16 0H158A12 12 0 0 0 182 0H244A16 16 0 0 1 260 16V104A16 16 0 0 1 244 120H182A12 12 0 0 0 158 120H16A16 16 0 0 1 0 104V16A16 16 0 0 1 16 0Z" fill="#FFC53D"/>
      <rect x="24" y="28" width="104" height="12" rx="6" fill="#14123A"/><rect x="24" y="50" width="72" height="9" rx="4.5" fill="#5B4B8A"/>
      <rect x="24" y="78" width="46" height="20" rx="10" fill="#FFD9E3"/><rect x="76" y="78" width="46" height="20" rx="10" fill="#CFE0FF"/>
      <path d="M170 16V104" stroke="#14123A" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>
      <text x="221" y="66" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="38" fill="#14123A">${day}</text>
      <text x="221" y="88" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="14" fill="#14123A">${month}</text>
    </g>
  </svg>`,
  medal: (place = '1') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 190" role="img" aria-label="Place ${place} medal">
    <path d="M38 0H70L84 64H52Z" fill="#4D8DFF"/><path d="M102 0H70L56 64H88Z" fill="#FF5A87"/>
    <circle cx="70" cy="112" r="50" fill="#FFC53D"/><circle cx="70" cy="112" r="34" fill="#FFEDC6"/>
    <text x="70" y="127" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="42" fill="#14123A">${place}</text>
  </svg>`,
  network: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" role="img" aria-label="Community network of connected members">
    <g stroke="#CFE0FF" stroke-width="6" stroke-linecap="round"><path d="M150 100L50 50M150 100L252 56M150 100L62 150M150 100L246 148M150 100V28"/></g>
    <circle cx="150" cy="28" r="9" fill="#FF5A87" stroke="#FFF9ED" stroke-width="4"/>
    <g stroke="#FFF9ED" stroke-width="8" paint-order="stroke" stroke-linejoin="round">
      <circle cx="50" cy="50" r="20" fill="#FF5A87"/>
      <path d="M232 76V36A40 40 0 0 1 272 76Z" fill="#FFC53D"/>
      <rect x="42" y="130" width="40" height="40" rx="12" fill="#4D8DFF"/>
      <path d="M246 128L268 168H224Z" fill="#3FDC96"/>
    </g>
    <rect x="122" y="72" width="56" height="56" rx="18" fill="#14123A"/>
    <circle cx="139" cy="89" r="6.5" fill="#FF5A87"/><circle cx="161" cy="89" r="6.5" fill="#FFC53D"/><circle cx="139" cy="111" r="6.5" fill="#4D8DFF"/><circle cx="161" cy="111" r="6.5" fill="#3FDC96"/>
  </svg>`
};

// Rounded 24px 2px-stroke Lucide-compatible UI icons (Section 11)
export const UI_ICONS = {
  calendar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
  mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  arrowRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  chevronDown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  share: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  alert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  ticket: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
  mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  external: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};
