// DevYantra — Companies Page Interactions (Email Copy & Event Inquiry Form)
import { LINKS } from './data.js';
import { stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'companies', basePath: '..' });

const heroSticker = document.getElementById('companies-hero-sticker');
if (heroSticker) {
  heroSticker.innerHTML = stickerSvg('quad', { label: 'Quad, yellow quarter-circle', decorative: false });
}

// Replace static mail icon placeholder inside email card
const mailIconBox = document.querySelector('#contact .fact-item__icon');
if (mailIconBox) {
  mailIconBox.innerHTML = UI_ICONS.mail;
}

const copyBtn = document.getElementById('copy-company-email');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(LINKS.email);
    showToast('Email copied');
  } catch {
    showToast(LINKS.email);
  }
});

const form = document.getElementById('company-inquiry-form');
const wrap = document.getElementById('company-form-wrap');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('comp-name');
  const emailInput = document.getElementById('comp-email');
  const notesInput = document.getElementById('comp-notes');

  let valid = true;
  const setErr = (fieldId, input, msg) => {
    const field = document.getElementById(fieldId);
    const err = field.querySelector('.field__error');
    if (msg) {
      field.dataset.invalid = 'true';
      err.innerHTML = `${UI_ICONS.alert}<span>${msg}</span>`;
      if (valid) input.focus();
      valid = false;
    } else {
      field.dataset.invalid = 'false';
      err.innerHTML = '';
    }
  };

  setErr('comp-name-field', nameInput, nameInput.value.trim() ? '' : 'Add your name and company so we know who is reaching out.');

  const em = emailInput.value.trim();
  if (!em) {
    setErr('comp-email-field', emailInput, 'Enter your work email so we can reply.');
  } else if (!em.includes('@')) {
    setErr('comp-email-field', emailInput, 'That email address is missing an @. Check it and try again.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    setErr('comp-email-field', emailInput, 'Check the domain after the @ — looks like it is missing a dot.');
  } else {
    setErr('comp-email-field', emailInput, '');
  }

  setErr('comp-notes-field', notesInput, notesInput.value.trim() ? '' : 'Add a short note about what you want to host.');

  if (!valid) return;

  const sender = nameInput.value.trim();
  const format = document.getElementById('comp-format').value;
  const rect = wrap.getBoundingClientRect();
  spawnSparkBurst(rect.left + rect.width / 2, rect.top + 80, 6);
  showToast('Inquiry ready');

  const mailSubject = encodeURIComponent(`Event hosting inquiry from ${sender}`);
  const mailBody = encodeURIComponent(`Hi DevYantra team,\n\nFrom: ${sender} (${em})\nFormat: ${format}\n\nDetails:\n${notesInput.value.trim()}`);

  wrap.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:var(--space-5);align-items:flex-start;">
      <div class="sticker" style="--tilt:-6deg;--size:88px;">
        ${stickerSvg('ping', { mood: 'happy', decorative: false, label: 'Happy Ping' })}
      </div>
      <span class="status-pill status-pill--live">Ready to send</span>
      <h3 class="t-h2">Thanks, ${sender}!</h3>
      <p style="color:var(--purple);">
        Click below to open your email client pre-filled to <strong>${LINKS.email}</strong>, or write us anytime.
      </p>
      <div class="pill-row">
        <a class="btn btn--primary" href="mailto:${LINKS.email}?subject=${mailSubject}&body=${mailBody}" data-magnetic>
          Open email draft
        </a>
        <a class="btn btn--secondary" href="../about/">Meet the team</a>
      </div>
    </div>
  `;
});
