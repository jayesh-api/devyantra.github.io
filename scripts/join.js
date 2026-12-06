// DevYantra — Join Page Validation & Member Ticket Confirmation
import { COMMUNITY_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'join', basePath: '..' });

const pingMount = document.getElementById('join-ping-sticker');
if (pingMount) {
  pingMount.innerHTML = stickerSvg('ping', { mood: 'happy' });
}

const avatarsMount = document.getElementById('join-avatars');
if (avatarsMount) {
  avatarsMount.innerHTML = COMMUNITY_SVGS.avatarStack;
}

const roleInput = document.getElementById('join-role');
const roleButtons = Array.from(document.querySelectorAll('.role-pills .filter-pill'));
roleButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    roleInput.value = btn.dataset.role;
    roleButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  });
});

const form = document.getElementById('join-community-form');
const container = document.getElementById('join-form-container');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('join-name');
  const emailInput = document.getElementById('join-email');
  const orgInput = document.getElementById('join-org');
  const agreeInput = document.getElementById('join-agree');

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

  setErr('join-name-field', nameInput, nameInput.value.trim() ? '' : 'Add your name so we can say hello.');

  const em = emailInput.value.trim();
  if (!em) {
    setErr('join-email-field', emailInput, 'Enter an email address so we can send your invite.');
  } else if (!em.includes('@')) {
    setErr('join-email-field', emailInput, 'That email address is missing an @. Check it and try again.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    setErr('join-email-field', emailInput, 'Check the domain after the @ — looks like it is missing a dot.');
  } else {
    setErr('join-email-field', emailInput, '');
  }

  setErr('join-org-field', orgInput, orgInput.value.trim() ? '' : 'Add your college, city, or write Indie.');
  setErr(
    'join-agree-field',
    agreeInput,
    agreeInput.checked ? '' : 'Tick the box above to agree to keep build spaces welcoming.'
  );

  if (!valid) return;

  const memberName = nameInput.value.trim();
  const rect = container.getBoundingClientRect();
  spawnSparkBurst(rect.left + rect.width / 2, rect.top + 80, 7);
  showToast('Joined DevYantra');

  container.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:var(--space-6);align-items:flex-start;">
      <div style="display:flex;align-items:center;gap:var(--space-4);flex-wrap:wrap;">
        <div class="sticker" style="--tilt:-6deg;--size:92px;">
          ${stickerSvg('ping', { mood: 'happy', decorative: false, label: 'Happy Ping welcoming you' })}
        </div>
        <div>
          <span class="status-pill status-pill--live" style="margin-bottom:8px;">Member pass issued</span>
          <h2 class="t-h2">Welcome in, ${memberName}!</h2>
          <p class="lede" style="margin-top:4px;">Your Discord invite link is on the way to <strong>${em}</strong>.</p>
        </div>
      </div>

      <div style="width:min(300px,100%);">
        ${COMMUNITY_SVGS.ticket('06', 'Dec')}
      </div>

      <div class="pill-row">
        <a class="btn btn--primary" href="../events/#winter-yantra-hack" data-magnetic>Browse Winter Yantra Hack</a>
        <a class="btn btn--secondary" href="../community/">Meet the community</a>
      </div>
    </div>
  `;
});
