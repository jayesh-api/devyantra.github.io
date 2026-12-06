// DevYantra — Events & Hackathons Page (Coming Soon State & Notify Alerts)
import { LINKS } from './data.js';
import { bandsSvg, COMPUTER_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'events', basePath: '..' });

const heroStickerMount = document.getElementById('events-hero-sticker');
if (heroStickerMount) {
  heroStickerMount.innerHTML = stickerSvg('quad', { label: 'Quad, focused yellow quarter-circle', decorative: false });
}

const CARDS = [
  {
    kind: 'hackathon',
    formats: ['online', 'in-person'],
    palette: 'sunrise',
    visual: 'rocket',
    badge: 'Hackathons',
    title: 'Hackathons — Coming soon',
    copy: 'Weekend build marathons where developers and students team up to turn ideas from raw noise into working prototypes.',
    pill: 'Coming soon'
  },
  {
    kind: 'event',
    formats: ['online', 'in-person'],
    palette: 'mint',
    visual: 'laptop',
    badge: 'Events & meetups',
    title: 'Workshops & build nights — Coming soon',
    copy: 'Hands-on technical sessions, open-source clinics, and live build circles with zero fluff.',
    pill: 'Coming soon'
  }
];

const filterButtons = Array.from(document.querySelectorAll('#events-filter-pills .filter-pill'));
const grid = document.getElementById('coming-soon-grid');
const countEl = document.getElementById('events-result-count');

let activeFilter = 'all';

function renderComingSoon() {
  const visible = CARDS.filter((c) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'hackathon') return c.kind === 'hackathon';
    if (activeFilter === 'event') return c.kind === 'event';
    return c.formats.includes(activeFilter);
  });

  countEl.textContent = '0 scheduled · Coming soon';

  grid.innerHTML = visible
    .map(
      (c) => `
      <article class="card" style="padding:var(--space-8);display:flex;flex-direction:column;gap:var(--space-4);">
        <div class="event-card__cover band-card" style="min-height:170px;">
          ${bandsSvg(c.palette)}
          <div class="content" style="display:flex;align-items:flex-end;justify-content:space-between;width:100%;">
            <span class="status-pill status-pill--upcoming">${c.pill}</span>
            <div style="width:110px;height:90px;display:grid;place-items:center;">
              ${COMPUTER_SVGS[c.visual]}
            </div>
          </div>
        </div>

        <span class="tag-pill tag-pill--mist" style="align-self:flex-start;">${c.badge}</span>
        <h2 class="t-h3">${c.title}</h2>
        <p style="color:var(--purple);">${c.copy}</p>

        <div class="pill-row" style="margin-top:auto;padding-top:var(--space-2);">
          <a class="btn btn--primary btn--sm" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic>
            Join WhatsApp for drops
          </a>
          <a class="btn btn--secondary btn--sm" href="#notify-section">
            Notify me
          </a>
        </div>
      </article>
    `
    )
    .join('');
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderComingSoon();
  });
});

renderComingSoon();

// Notify me form validation
const notifyForm = document.getElementById('events-notify-form');
notifyForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const field = document.getElementById('notify-email-field');
  const input = document.getElementById('notify-email');
  const err = document.getElementById('notify-email-err');
  const val = input.value.trim();

  if (!val) {
    field.dataset.invalid = 'true';
    err.innerHTML = `${UI_ICONS.alert}<span>Enter your email address so we know where to write.</span>`;
    input.focus();
    return;
  }
  if (!val.includes('@')) {
    field.dataset.invalid = 'true';
    err.innerHTML = `${UI_ICONS.alert}<span>That email address is missing an @. Check it and try again.</span>`;
    input.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    field.dataset.invalid = 'true';
    err.innerHTML = `${UI_ICONS.alert}<span>Check the domain after the @ — looks like it is missing a dot.</span>`;
    input.focus();
    return;
  }

  field.dataset.invalid = 'false';
  err.innerHTML = '';
  input.value = '';
  const r = notifyForm.getBoundingClientRect();
  spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 5);
  showToast('Subscribed to event alerts');
});
