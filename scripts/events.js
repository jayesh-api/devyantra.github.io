// DevYantra — Events & Hackathons Page (Coming Soon State & Notify Alerts)
import { LINKS } from './data.js';
import { bandsSvg, COMPUTER_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'events', basePath: '..' });

// Google Form that stores the "Get notified" emails.
// ENTRY_ID: open the form -> ⋮ menu -> "Get pre-filled link" -> type any email -> "Get link".
// In the copied link, find  entry.1234567890=...  and paste that whole "entry.1234567890" below.
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeB56O6Eg6PXjdw82AALOjYH3ZO3eju-mbSKbSO8vpKwwOKPg/formResponse';
const EMAIL_ENTRY_ID = 'entry.954897392';

const heroStickerMount = document.getElementById('events-hero-sticker');
if (heroStickerMount) {
  heroStickerMount.innerHTML = stickerSvg('quad', { label: 'Quad, focused yellow quarter-circle', decorative: false });
}

const CARDS = [
  {
    palette: 'sunrise',
    visual: 'rocket',
    badge: 'Hackathons',
    title: 'Hackathons — Coming soon',
    copy: 'Weekend build marathons where developers and students team up to turn ideas from raw noise into working prototypes.',
    pill: 'Coming soon'
  },
  {
    palette: 'mint',
    visual: 'laptop',
    badge: 'Events & meetups',
    title: 'Workshops & build nights — Coming soon',
    copy: 'Hands-on technical sessions, open-source clinics, and live build circles with zero fluff.',
    pill: 'Coming soon'
  }
];

const grid = document.getElementById('coming-soon-grid');
if (grid) {
  grid.innerHTML = CARDS.map(
    (c) => `
      <article class="card" style="padding:var(--space-8);display:flex;flex-direction:column;gap:var(--space-4);">
        <div class="event-card__cover band-card" style="min-height:170px;">
          ${bandsSvg(c.palette)}
          <div class="content" style="display:flex;align-items:flex-end;justify-content:space-between;width:100%;">
            <span class="status-pill status-pill--upcoming">${c.pill}</span>
            <div class="lift-on-hover" style="width:110px;height:90px;display:grid;place-items:center;" data-reveal ${c.visual === 'rocket' ? 'data-cursor-label="launch"' : ''}>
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
  ).join('');
}

// Notify me form: validate, then save the email to the Google Form
const notifyForm = document.getElementById('events-notify-form');
notifyForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const field = document.getElementById('notify-email-field');
  const input = document.getElementById('notify-email');
  const err = document.getElementById('notify-email-err');
  const submitBtn = notifyForm.querySelector('button[type="submit"]');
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

  if (EMAIL_ENTRY_ID.includes('REPLACE_ME')) {
    console.warn('events.js: set EMAIL_ENTRY_ID to your Google Form email field (entry.XXXXXXXXXX).');
    showToast('Sign-up is not connected yet');
    return;
  }

  submitBtn.disabled = true;
  try {
    await fetch(GOOGLE_FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams({ [EMAIL_ENTRY_ID]: val })
    });
  } catch (_) {
    submitBtn.disabled = false;
    field.dataset.invalid = 'true';
    err.innerHTML = `${UI_ICONS.alert}<span>Could not send right now. Check your connection and try again.</span>`;
    return;
  }
  submitBtn.disabled = false;

  input.value = '';
  const r = notifyForm.getBoundingClientRect();
  spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 5);
  showToast('Subscribed to event alerts');
});
