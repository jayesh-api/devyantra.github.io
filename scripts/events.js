// DevYantra — Events & Hackathons Page (Featured Hackathon, Registration, Coming Soon & Notify Alerts)
import { EVENTS, LINKS } from './data.js';
import { bandsSvg, COMMUNITY_SVGS, COMPUTER_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'events', basePath: '..' });

// GitHub Pages caches each file separately for ~10 minutes, so right after a deploy a visitor can get
// this new file next to an older shared module. Keep new helpers local instead of adding exports
// elsewhere, so a stale cached module can never break this page's imports.

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PHONE_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`;

// Freeze the page behind the full-screen registration sheet on phones (iOS Safari safe)
let savedScrollY = 0;
function lockBodyScroll() {
  savedScrollY = window.scrollY || 0;
  Object.assign(document.documentElement.style, { overflow: 'hidden', overscrollBehavior: 'none' });
  Object.assign(document.body.style, { position: 'fixed', top: `-${savedScrollY}px`, left: '0', right: '0', width: '100%', overflow: 'hidden' });
}
function unlockBodyScroll() {
  Object.assign(document.documentElement.style, { overflow: '', overscrollBehavior: '' });
  Object.assign(document.body.style, { position: '', top: '', left: '', right: '', width: '', overflow: '' });
  window.scrollTo({ top: savedScrollY, behavior: 'instant' });
}

/* ---------------------------------------------------------
   Featured hackathon + registration (data in EVENTS)
   --------------------------------------------------------- */

// Registration form questions, in the same order as the Google Form
const REGISTER_FIELDS = [
  { key: 'firstName', label: 'First name', type: 'text', autocomplete: 'given-name', placeholder: 'Aarav', half: true,
    required: 'Add your first name.' },
  { key: 'lastName', label: 'Last name', type: 'text', autocomplete: 'family-name', placeholder: 'Sharma', half: true,
    required: 'Add your last name.' },
  { key: 'email', label: 'Email', type: 'email', autocomplete: 'email', placeholder: 'you@domain.com',
    required: 'Enter your email address so we can reach you.' },
  { key: 'mobile', label: 'Mobile number', type: 'tel', autocomplete: 'tel', inputmode: 'tel', placeholder: '98765 43210',
    required: 'Enter your mobile number.' },
  { key: 'company', label: 'Company or college', type: 'text', autocomplete: 'organization', placeholder: 'Acme Labs / XYZ College', half: true,
    required: 'Add your company, or your college if you are a student.' },
  { key: 'jobTitle', label: 'Job title', type: 'text', autocomplete: 'organization-title', placeholder: 'Developer / Student', half: true,
    required: 'Add your job title, or write Student.' },
  { key: 'linkedin', label: 'LinkedIn profile', type: 'url', autocomplete: 'url', placeholder: 'linkedin.com/in/yourname',
    required: 'Paste your LinkedIn profile link.' },
  { key: 'transactionId', label: 'Transaction ID', type: 'text', autocomplete: 'off', placeholder: 'e.g. 412345678901',
    helper: 'Shown on the payment receipt in your payment app.',
    required: 'Pay the fee first, then paste the transaction ID from your receipt.' }
];

function validateRegisterField(key, value) {
  if (key === 'email') {
    if (!value.includes('@')) return 'That email address is missing an @. Check it and try again.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Check the domain after the @ — looks like it is missing a dot.';
  }
  if (key === 'mobile') {
    const digits = value.replace(/\D/g, '');
    if (/[^\d\s()+-]/.test(value) || digits.length < 10 || digits.length > 13) {
      return 'Enter a valid mobile number, like 98765 43210.';
    }
  }
  if (key === 'transactionId' && !/^[A-Za-z0-9-]{6,40}$/.test(value.replace(/\s+/g, ''))) {
    return 'That does not look like a transaction ID. Copy it exactly from your payment receipt.';
  }
  return '';
}

function registerFieldMarkup(f) {
  const describedBy = [f.helper ? `reg-${f.key}-help` : '', `reg-${f.key}-err`].filter(Boolean).join(' ');
  return `
    <div class="field${f.half ? '' : ' field--full'}" id="reg-${f.key}-field">
      <label class="field__label" for="reg-${f.key}">${f.label}</label>
      <input class="input" id="reg-${f.key}" name="${f.key}" type="${f.type}" placeholder="${f.placeholder}"
        autocomplete="${f.autocomplete}" ${f.inputmode ? `inputmode="${f.inputmode}"` : ''} aria-describedby="${describedBy}" required>
      ${f.helper ? `<div class="field__helper" id="reg-${f.key}-help">${f.helper}</div>` : ''}
      <div class="field__error" id="reg-${f.key}-err"></div>
    </div>
  `;
}

function renderFeaturedEvent(mount, ev) {
  // Follows the Google Form, not the start time. `!== false` keeps it open if a cached data.js lacks the flag.
  const isOpen = ev.registrationOpen !== false;
  const qrSrc = `../${ev.paymentQr}`;
  const fee = `₹${ev.fee}`;
  const title = escapeHtml(ev.title);

  const heroPill = document.getElementById('events-hero-pill');
  if (heroPill && isOpen) {
    heroPill.className = 'status-pill status-pill--live';
    heroPill.innerHTML = '<span class="live-dot" aria-hidden="true"></span>Registrations open';
  }

  mount.innerHTML = `
    <article class="live-card featured-event" aria-labelledby="featured-event-title">
      <div class="featured-event__info">
        <div class="pill-row">
          ${
            isOpen
              ? '<span class="status-pill status-pill--live"><span class="live-dot" aria-hidden="true"></span>Registrations open</span>'
              : '<span class="status-pill status-pill--ended">Registrations closed</span>'
          }
          <span class="tag-pill tag-pill--pink">${escapeHtml(ev.type)}</span>
        </div>
        <h2 class="t-h2" id="featured-event-title">${title}</h2>
        <p style="color:var(--purple);">${escapeHtml(ev.blurb)}</p>
        <ul class="featured-event__meta">
          <li>${UI_ICONS.calendar}<time datetime="${ev.start}">${ev.dateLabel}</time></li>
          <li>${UI_ICONS.clock}<span>${ev.timeLabel}</span></li>
          <li>${UI_ICONS.ticket}<span>Registration fee <strong>${fee}</strong></span></li>
        </ul>
        <div class="pill-row" style="padding-top:var(--space-2);">
          ${
            isOpen
              ? `<button class="btn btn--primary btn--lg" type="button" id="register-open" aria-expanded="false" aria-controls="register-panel" data-magnetic data-cursor-label="register">
                  Register now ${UI_ICONS.arrowRight}
                </button>`
              : '<a class="btn btn--secondary btn--lg" href="#notify-section">Get notified about the next one</a>'
          }
        </div>
        ${
          ev.contactPhone
            ? `<p class="featured-event__contact">
                ${PHONE_ICON}
                <span>For any queries, contact <a href="tel:${ev.contactPhone.tel}">${ev.contactPhone.label}</a></span>
              </p>`
            : ''
        }
      </div>

      <div class="featured-event__visual band-card" aria-hidden="true">
        ${bandsSvg('sky')}
        <div class="content">${COMMUNITY_SVGS.ticket(ev.shortDate.day, ev.shortDate.month)}</div>
      </div>
    </article>

    ${
      isOpen
        ? `
    <section class="detail-panel register-panel" id="register-panel" aria-labelledby="register-title" hidden>
      <div class="detail-panel__top">
        <div style="display:flex;flex-direction:column;gap:var(--space-2);">
          <span class="label-soft">Registration · ${fee}</span>
          <h2 class="t-h3" id="register-title" tabindex="-1">Register for ${title}</h2>
        </div>
        <button class="detail-panel__close" type="button" id="register-close" aria-label="Close registration">
          ${UI_ICONS.close}
        </button>
      </div>

      <div class="detail-panel__facts">
        <div class="fact-item">
          <span class="fact-item__icon" style="background:var(--yellow-soft);">${UI_ICONS.calendar}</span>
          <div><div class="meta-text">Date</div><strong>${ev.dateLabel}</strong></div>
        </div>
        <div class="fact-item">
          <span class="fact-item__icon" style="background:var(--blue-soft);">${UI_ICONS.clock}</span>
          <div><div class="meta-text">Starts at</div><strong>${ev.timeLabel}</strong></div>
        </div>
        <div class="fact-item">
          <span class="fact-item__icon" style="background:var(--pink-soft);">${UI_ICONS.ticket}</span>
          <div><div class="meta-text">Registration fee</div><strong>${fee}</strong></div>
        </div>
        ${
          ev.contactPhone
            ? `<div class="fact-item">
                <span class="fact-item__icon" style="background:var(--green-soft);">${PHONE_ICON}</span>
                <div><div class="meta-text">For any queries</div><a class="fact-item__link" href="tel:${ev.contactPhone.tel}">${ev.contactPhone.label}</a></div>
              </div>`
            : ''
        }
      </div>

      <div class="detail-panel__body register-panel__body" id="register-body">
        <div class="pay-card">
          <span class="step-badge">Step 1</span>
          <h3 class="t-h4">Pay the ${fee} fee</h3>
          <p class="meta-text">Scan this QR with your payment app and pay ${fee}. Keep the receipt open: you need its transaction ID in step 2.</p>
          <img class="pay-card__qr" src="${qrSrc}" width="807" height="838" loading="lazy" decoding="async"
            alt="QR code to pay the ${fee} registration fee for ${title}">
          <a class="btn btn--secondary btn--sm" href="${qrSrc}" download="devyantra-buildathon-payment-qr.jpg">Save QR image</a>
          <p class="meta-text pay-card__tip">On your phone? Save the QR, then upload it from the gallery option in your payment app's scanner.</p>
        </div>

        <form class="form-grid form-grid--two" id="register-form" novalidate>
          <div class="field--full" style="display:flex;flex-direction:column;gap:var(--space-2);align-items:flex-start;">
            <span class="step-badge">Step 2</span>
            <h3 class="t-h4">Your details</h3>
          </div>
          ${REGISTER_FIELDS.map(registerFieldMarkup).join('')}
          <div class="field field--full" id="reg-submit-field">
            <div class="field__error" id="reg-submit-err" role="alert"></div>
          </div>
          <div class="field--full" style="display:flex;flex-direction:column;gap:var(--space-3);align-items:flex-start;">
            <button class="btn btn--primary btn--lg" type="submit" data-magnetic>Submit registration</button>
            <p class="meta-text">
              Trouble submitting? <a href="${ev.form.view}" target="_blank" rel="noopener noreferrer">Use the Google Form instead</a>.
            </p>
          </div>
        </form>
      </div>
    </section>`
        : ''
    }
  `;

  if (isOpen) initRegistration(mount, ev);
}

function initRegistration(mount, ev) {
  const openBtn = mount.querySelector('#register-open');
  const panel = mount.querySelector('#register-panel');
  const closeBtn = mount.querySelector('#register-close');
  const form = mount.querySelector('#register-form');
  const mobile = window.matchMedia('(max-width: 767px)');
  let scrollLocked = false;

  // On phones the panel is a full-screen sheet (see .detail-panel in components.css)
  const syncScrollLock = () => {
    const shouldLock = !panel.hidden && mobile.matches;
    if (shouldLock && !scrollLocked) lockBodyScroll();
    if (!shouldLock && scrollLocked) unlockBodyScroll();
    scrollLocked = shouldLock;
  };

  const openPanel = () => {
    panel.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    syncScrollLock();
    if (!mobile.matches) panel.scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth', block: 'start' });
    panel.querySelector('#register-title').focus({ preventScroll: true });
  };

  const closePanel = () => {
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    syncScrollLock();
    openBtn.focus({ preventScroll: mobile.matches });
  };

  openBtn.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
  closeBtn.addEventListener('click', closePanel);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) closePanel();
  });
  mobile.addEventListener('change', syncScrollLock);

  // Clear a field's error as soon as the visitor edits it
  form.addEventListener('input', (e) => {
    const field = e.target.closest('.field');
    if (field?.dataset.invalid === 'true') field.dataset.invalid = 'false';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitField = form.querySelector('#reg-submit-field');
    const values = {};
    let firstInvalid = null;

    REGISTER_FIELDS.forEach((f) => {
      const input = form.elements[f.key];
      const value = input.value.trim();
      const msg = value ? validateRegisterField(f.key, value) : f.required;
      const field = form.querySelector(`#reg-${f.key}-field`);
      field.dataset.invalid = msg ? 'true' : 'false';
      field.querySelector('.field__error').innerHTML = msg ? `${UI_ICONS.alert}<span>${msg}</span>` : '';
      if (msg && !firstInvalid) firstInvalid = input;
      values[f.key] = value;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    values.transactionId = values.transactionId.replace(/\s+/g, '');
    submitField.dataset.invalid = 'false';

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting…';
    try {
      // no-cors: Google Forms does not send CORS headers, so the response is opaque
      await fetch(ev.form.action, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(REGISTER_FIELDS.map((f) => [ev.form.entries[f.key], values[f.key]]))
      });
    } catch (_) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit registration';
      submitField.dataset.invalid = 'true';
      const callHint = ev.contactPhone ? ` If it keeps failing, call ${ev.contactPhone.label}.` : '';
      submitField.querySelector('.field__error').innerHTML =
        `${UI_ICONS.alert}<span>Could not send right now. Check your connection and try again.${callHint}</span>`;
      return;
    }

    const r = submitBtn.getBoundingClientRect();
    spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 6);
    showToast('Registration sent');

    panel.querySelector('#register-body').innerHTML = `
      <div class="register-done" role="status">
        <div class="sticker" style="--tilt:-6deg;--size:88px;">
          ${stickerSvg('ping', { mood: 'happy', decorative: false, label: 'Happy Ping' })}
        </div>
        <span class="status-pill status-pill--live">Registration sent</span>
        <h3 class="t-h2">Thanks, ${escapeHtml(values.firstName)}!</h3>
        <p style="color:var(--purple);max-width:56ch;">
          Your registration for <strong>${escapeHtml(ev.title)}</strong> is in. We will match your ₹${ev.fee} payment
          using transaction ID <strong>${escapeHtml(values.transactionId)}</strong>.
        </p>
        <div class="pill-row">
          <a class="btn btn--primary" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic>
            Join WhatsApp for updates
          </a>
          <button class="btn btn--secondary" type="button" id="register-done-close">Close</button>
        </div>
      </div>
    `;
    // The button stays, so the visitor can reopen the confirmation
    openBtn.innerHTML = `${UI_ICONS.check} You are registered`;
    panel.querySelector('#register-done-close').addEventListener('click', closePanel);
    panel.querySelector('#register-title').focus({ preventScroll: true });
  });
}

const featuredMount = document.getElementById('featured-event');
if (featuredMount && EVENTS[0]) {
  renderFeaturedEvent(featuredMount, EVENTS[0]);
}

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
    title: 'More hackathons — Coming soon',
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
