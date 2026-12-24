// DevYantra — Playful motion layer (Sections 12, 17, 18 & 21)
// One-time reveals as things scroll into view, pokeable characters, hover wiggles,
// a typing terminal, a chat that answers, a rocket that launches, and wave dividers.
// Nothing loops while idle, and everything is skipped under prefers-reduced-motion.
import { faceMarkup } from './svg-kit.js';
import { spawnSparkBurst } from './cursor.js';

const EASE_POP = 'cubic-bezier(.34, 1.56, .64, 1)';
const EASE_OUT = 'cubic-bezier(.2, .8, .2, 1)';
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const POP_SELECTOR = '.sticker, .sticker-card, .word-sticker, .terminal-anim, .chat-anim, [data-reveal]';
const SEQUENCE_SELECTOR = '.dots, .hl--yellow, .hl--pill, .timeline';
const REVEAL_SELECTOR = `${POP_SELECTOR}, ${SEQUENCE_SELECTOR}`;
const WIGGLE_HOSTS = '.audience-card, .member-card, .channel-card, .card, .story-stage, .empty-state';

// Faces each character cycles through when poked (Section 17.3)
const REACTIONS = {
  ping: ['wow', 'wink', 'sleepy'],
  pixel: ['wow', 'happy', 'wink'],
  quad: ['wow', 'happy', 'wink'],
  delta: ['wow', 'happy', 'sad'],
  pulse: ['wow', 'wink', 'happy']
};

const WAVE_PATH = 'M0 48C150 0 300 96 450 48S750 0 900 48 1100 80 1200 40V80H0Z';
const SECTION_TONES = [
  ['section--ink', 'var(--ink)'],
  ['site-footer', 'var(--ink)'],
  ['section--yellow-soft', 'var(--yellow-soft)'],
  ['section--blue-soft', 'var(--blue-soft)']
];

/* ---------- Small animation helpers ---------- */

function wiggle(el) {
  if (!el || reducedMotion() || el._wiggle?.playState === 'running') return;
  el._wiggle = el.animate(
    [{ rotate: '0deg' }, { rotate: '-3deg' }, { rotate: '3deg' }, { rotate: '-1.5deg' }, { rotate: '0deg' }],
    { duration: 420, easing: 'ease-in-out' }
  );
}

function hop(el) {
  if (!el || reducedMotion()) return;
  el.animate(
    [{ translate: '0 0' }, { translate: '0 -14px', offset: 0.4 }, { translate: '0 0' }],
    { duration: 420, easing: EASE_POP }
  );
}

function typeTerminal(svg, delay = 0) {
  if (reducedMotion()) return;
  const grow = [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }];
  svg.querySelector('.term-prompt')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, delay, fill: 'backwards' });
  svg.querySelector('.term-line--cmd')?.animate(grow, { duration: 560, delay: delay + 150, easing: 'steps(7, end)', fill: 'backwards' });
  svg.querySelectorAll('.term-line--out').forEach((line, i) => {
    line.animate(grow, { duration: 240, delay: delay + 800 + i * 150, easing: EASE_OUT, fill: 'backwards' });
  });
  svg.querySelector('.term-cursor')?.animate(
    [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }],
    { duration: 1100, delay: delay + 1050, easing: 'steps(1, end)', fill: 'backwards' }
  );
}

function chatter(svg, delay = 0) {
  if (reducedMotion()) return;
  svg.querySelectorAll('.chat-dot').forEach((dot, i) => {
    dot.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }],
      { duration: 420, delay: delay + i * 120, iterations: 2, easing: 'ease-in-out' }
    );
  });
  svg.querySelector('.chat-lgtm')?.animate(
    [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
    { duration: 380, delay: delay + 1050, easing: EASE_POP, fill: 'backwards' }
  );
}

function launchRocket(svg) {
  if (reducedMotion() || svg._launch?.playState === 'running') return;
  const r = svg.getBoundingClientRect();
  spawnSparkBurst(r.left + r.width / 2, r.bottom - 6, 6);
  svg._launch = svg.animate(
    [
      { translate: '0 0', rotate: '0deg', opacity: 1 },
      { translate: '0 4px', rotate: '-2deg', opacity: 1, offset: 0.12 },
      { translate: '0 -70px', rotate: '3deg', opacity: 1, offset: 0.55 },
      { translate: '0 -70px', rotate: '3deg', opacity: 0, offset: 0.62 },
      { translate: '0 24px', rotate: '0deg', opacity: 0, offset: 0.63 },
      { translate: '0 0', rotate: '0deg', opacity: 1 }
    ],
    { duration: 1100, easing: EASE_OUT }
  );
}

/* ---------- Pokeable characters ---------- */

function setFace(svg, mood) {
  const group = svg.querySelector('[data-face]');
  if (!group) return;
  group.innerHTML = faceMarkup(svg.dataset.character, mood);
  svg.dataset.mood = mood;
}

function poke(svg, x, y) {
  const character = svg.dataset.character;
  if (!svg.dataset.baseMood) svg.dataset.baseMood = svg.dataset.mood || 'happy';
  const list = REACTIONS[character] || ['wow'];
  const count = Number(svg.dataset.pokes || 0);
  svg.dataset.pokes = String(count + 1);
  setFace(svg, list[count % list.length]);
  clearTimeout(svg._revert);
  svg._revert = setTimeout(() => setFace(svg, svg.dataset.baseMood), 1400);
  hop(svg.closest('.sticker') || svg);
  spawnSparkBurst(x, y, 4);
}

function markPokeable(root) {
  root.querySelectorAll('svg[data-character]').forEach((svg) => {
    if (svg.closest('a, button')) return;
    const host = svg.closest('.sticker') || svg;
    host.style.cursor = 'pointer';
    if (!host.hasAttribute('data-cursor-label')) host.setAttribute('data-cursor-label', 'poke');
  });
}

/* ---------- One-time reveals ---------- */

function play(el, delay) {
  el.classList.remove('reveal-wait');

  if (el.matches('.dots')) {
    Array.from(el.children).forEach((dot, i) => {
      dot.animate([{ scale: 0 }, { scale: 1 }], { duration: 320, delay: delay + i * 70, easing: EASE_POP, fill: 'backwards' });
    });
    return;
  }

  if (el.matches('.hl--yellow, .hl--pill') && !el.matches('.word-sticker')) {
    el.animate([{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%' }], {
      duration: 480,
      delay: delay + 200,
      easing: EASE_OUT,
      fill: 'backwards'
    });
    return;
  }

  if (el.matches('.timeline')) {
    el.querySelectorAll('.timeline__node').forEach((node, i) => {
      node.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
        duration: 320,
        delay: delay + 150 + i * 140,
        easing: EASE_POP,
        fill: 'backwards'
      });
    });
    return;
  }

  el.animate([{ opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }], {
    duration: 420,
    delay,
    easing: EASE_POP,
    fill: 'backwards'
  });
  if (el.matches('.terminal-anim')) typeTerminal(el, delay + 200);
  if (el.matches('.chat-anim')) chatter(el, delay + 200);
}

function collectTargets(root) {
  const found = [];
  if (root.matches?.(REVEAL_SELECTOR)) found.push(root);
  root.querySelectorAll?.(REVEAL_SELECTOR).forEach((el) => found.push(el));
  // A pop target inside another pop target rides along with its parent
  return found.filter((el) => !(el.matches(POP_SELECTOR) && el.parentElement?.closest(POP_SELECTOR)));
}

/* ---------- Wave dividers between differently coloured sections ---------- */

function insertWaves() {
  const main = document.getElementById('main');
  if (!main) return;
  const sequence = Array.from(main.children).filter((el) => el.tagName === 'SECTION');
  const footer = document.getElementById('site-footer');
  if (footer) sequence.push(footer);

  // Read the tone from the section class, not computed style: module scripts can run
  // before every stylesheet has applied.
  const bg = (el) => (SECTION_TONES.find(([cls]) => el.classList.contains(cls)) || [null, 'var(--cream)'])[1];

  let flip = false;
  for (let i = 0; i < sequence.length - 1; i++) {
    const above = sequence[i];
    const below = sequence[i + 1];
    if (above.nextElementSibling?.classList.contains('wave-sep')) continue;
    const top = bg(above);
    const bottom = bg(below);
    if (top === bottom) continue;
    const sep = document.createElement('div');
    sep.className = `wave-sep${flip ? ' wave-sep--flip' : ''}`;
    sep.setAttribute('aria-hidden', 'true');
    sep.style.backgroundColor = top;
    sep.style.color = bottom;
    sep.innerHTML = `<svg viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="${WAVE_PATH}" fill="currentColor"/></svg>`;
    above.after(sep);
    flip = !flip;
  }
}

/* ---------- Init ---------- */

export function initMotion() {
  const reduced = reducedMotion();
  if (!reduced) document.documentElement.classList.add('motion-ok');

  // Clicks: poke characters, replay the terminal and chat, launch rockets
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest('a, button')) return;

    const character = target.closest('svg[data-character]');
    if (character) {
      poke(character, e.clientX, e.clientY);
      return;
    }
    const rocket = target.closest('.rocket-anim');
    if (rocket) {
      launchRocket(rocket);
      return;
    }
    const terminal = target.closest('.terminal-anim');
    if (terminal) {
      typeTerminal(terminal, 0);
      return;
    }
    const chat = target.closest('.chat-anim');
    if (chat) chatter(chat, 0);
  });

  // Hover: stickers and word stickers wiggle once; cards wiggle their character
  document.addEventListener('pointerover', (e) => {
    if (!finePointer()) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    const from = e.relatedTarget instanceof Element ? e.relatedTarget : null;

    const sticker = target.closest('.sticker, .word-sticker');
    if (sticker && !(from && sticker.contains(from))) {
      wiggle(sticker);
      return;
    }
    const host = target.closest(WIGGLE_HOSTS);
    if (host && !(from && host.contains(from))) {
      wiggle(host.querySelector('.sticker, svg[data-character]'));
    }
  });

  let io = null;
  if (!reduced && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        visible.forEach((el, i) => {
          io.unobserve(el);
          play(el, Math.min(i, 6) * 60);
        });
      },
      { threshold: 0.12 }
    );
  }

  const prepare = (root) => {
    markPokeable(root);
    if (!io) return;
    collectTargets(root).forEach((el) => {
      if (el.dataset.revealed) return;
      el.dataset.revealed = 'true';
      el.classList.add('reveal-wait');
      io.observe(el);
    });
  };

  // Page scripts render their content right after initShell(), so scan once they finish,
  // then keep watching for content that arrives later (form success states, stage switches).
  queueMicrotask(() => {
    insertWaves();
    prepare(document.body);
    new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1 && !node.classList.contains('cursor-spark')) prepare(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  });
}
