// DevYantra — Companies Page Interactions (Email Copy & Event Inquiry Form)
import { LINKS } from './data.js';
import { stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'companies', basePath: '..' });

// Google Form that stores event inquiries.
// For each field below: open the form -> ⋮ menu -> "Get pre-filled link" -> fill that question
// -> "Get link". In the link, copy the part like  entry.1234567890  and paste it here.
// Until every ENTRY id is filled in, the form falls back to opening an email draft.
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScSq4E6bwEidhwJ4Sbmna7_MirzV_4E55X93oUsAEMfytbcBA/formResponse';
const ENTRY = {
  name: 'entry.655057716',    // "Your name & company"
  email: 'entry.751905913',   // "Work email"
  format: 'entry.1366651150', // "What would you like to host?"
  notes: 'entry.589124159'    // "Rough timeline or idea"
};
const FORMAT_LABELS = {
  hackathon: 'Hackathon (online or in person)',
  workshop: 'Hands-on developer workshop',
  partner: 'Co-hosting / event partnership'
};
const googleFormReady = Object.values(ENTRY).every((id) => !id.includes('REPLACE_ME'));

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

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('comp-name');
  const emailInput = document.getElementById('comp-email');
  const notesInput = document.getElementById('comp-notes');
  const submitBtn = form.querySelector('button[type="submit"]');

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
  const notes = notesInput.value.trim();

  // Save to the Google Form when it is fully configured
  if (googleFormReady) {
    submitBtn.disabled = true;
    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          [ENTRY.name]: sender,
          [ENTRY.email]: em,
          [ENTRY.format]: FORMAT_LABELS[format] || format,
          [ENTRY.notes]: notes
        })
      });
    } catch (_) {
      submitBtn.disabled = false;
      showToast('Could not send. Check your connection and try again.');
      return;
    }
    submitBtn.disabled = false;

    const r = wrap.getBoundingClientRect();
    spawnSparkBurst(r.left + r.width / 2, r.top + 80, 6);
    showToast('Inquiry sent');

    wrap.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:var(--space-5);align-items:flex-start;">
        <div class="sticker" style="--tilt:-6deg;--size:88px;">
          ${stickerSvg('ping', { mood: 'happy', decorative: false, label: 'Happy Ping' })}
        </div>
        <span class="status-pill status-pill--live">Inquiry sent</span>
        <h3 class="t-h2">Thanks, ${sender}!</h3>
        <p style="color:var(--purple);">
          We have your note and will reply to <strong>${em}</strong> within 24 hours. In a hurry? Write to <strong>${LINKS.email}</strong>.
        </p>
        <div class="pill-row">
          <a class="btn btn--primary" href="../events/" data-magnetic>See events</a>
          <a class="btn btn--secondary" href="../about/">Meet the team</a>
        </div>
      </div>
    `;
    return;
  }

  // Fallback: open a pre-filled email draft
  const rect = wrap.getBoundingClientRect();
  spawnSparkBurst(rect.left + rect.width / 2, rect.top + 80, 6);
  showToast('Inquiry ready');

  const mailSubject = encodeURIComponent(`Event hosting inquiry from ${sender}`);
  const mailBody = encodeURIComponent(`Hi DevYantra team,\n\nFrom: ${sender} (${em})\nFormat: ${format}\n\nDetails:\n${notes}`);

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
