// DevYantra — Events & Hackathons Page (Filtering, Inline Detail Panel, Hash Sync, Registration Ticket)
import { EVENTS } from './data.js';
import { bandsSvg, COMMUNITY_SVGS, COMPUTER_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell, showToast } from './shell.js';
import { spawnSparkBurst } from './cursor.js';

initShell({ activePage: 'events', basePath: '..' });

const heroStickerMount = document.getElementById('events-hero-sticker');
if (heroStickerMount) {
  heroStickerMount.innerHTML = stickerSvg('quad', { label: 'Quad, focused yellow quarter-circle', decorative: false });
}

const filterButtons = Array.from(document.querySelectorAll('#events-filter-pills .filter-pill'));
const countEl = document.getElementById('events-result-count');
const liveZone = document.getElementById('live-zone');
const liveContent = document.getElementById('live-zone-content');
const upcomingGrid = document.getElementById('upcoming-grid');
const pastList = document.getElementById('past-list');

let activeFilter = 'all';
let openSlug = null;
const registeredSlugs = new Set();

function matchesFilter(ev) {
  if (activeFilter === 'all') return true;
  if (activeFilter === 'hackathon') return ev.kind === 'hackathon';
  if (activeFilter === 'event') return ev.kind === 'event';
  if (activeFilter === 'online') return ev.format.toLowerCase().includes('online') || ev.format.toLowerCase().includes('hybrid');
  if (activeFilter === 'in-person') return ev.format.toLowerCase().includes('in person') || ev.format.toLowerCase().includes('hybrid');
  return true;
}

function downloadCalendarIcs(ev) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DevYantra//Events//EN',
    'BEGIN:VEVENT',
    `UID:${ev.slug}@devyantra.co`,
    `DTSTART:${ev.isoStart || '20261214T043000Z'}`,
    `DTEND:${ev.isoEnd || '20261215T143000Z'}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.format} — ${ev.location}`,
    `DESCRIPTION:${ev.summary}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.slug}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Added to calendar');
}

function buildDetailPanelHtml(ev) {
  const isHack = ev.kind === 'hackathon';
  const kindLabel = isHack ? 'Hackathon' : 'Event';
  const statusClass =
    ev.status === 'live'
      ? 'status-pill--live'
      : ev.status === 'open'
        ? 'status-pill--open'
        : 'status-pill--upcoming';
  const statusText =
    ev.status === 'live'
      ? 'Live now'
      : ev.status === 'open'
        ? 'Registration open'
        : `Starts ${ev.dateDay} ${ev.dateMonth}`;

  const isRegistered = registeredSlugs.has(ev.slug);

  const registerBlock = isRegistered
    ? `
      <div class="ticket-confirm" id="register-block-${ev.slug}">
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          <div class="sticker" style="--tilt:-6deg;--size:84px;">${stickerSvg('ping', { mood: 'happy' })}</div>
          <div>
            <span class="status-pill status-pill--live" style="margin-bottom:8px;">Confirmed</span>
            <h3 class="t-h3">You are registered!</h3>
            <p class="meta-text">We saved your spot for ${ev.title}. Check your email for calendar &amp; Discord table details.</p>
          </div>
        </div>
        <div style="width:min(280px,100%);">${COMMUNITY_SVGS.ticket(ev.dateDay, ev.dateMonth)}</div>
      </div>
    `
    : `
      <div style="background:var(--cream);border-radius:var(--radius-xl);padding:var(--space-6);" id="register-block-${ev.slug}">
        <h3 class="t-h3" style="margin-bottom:var(--space-2);">Register for this ${kindLabel.toLowerCase()}</h3>
        <p class="meta-text" style="margin-bottom:var(--space-4);">Takes 30 seconds. Free for builders &amp; students.</p>

        <form class="form-grid inline-register-form" data-slug="${ev.slug}" novalidate>
          <div class="field">
            <label class="field__label" for="reg-name-${ev.slug}">Full name</label>
            <input class="input" id="reg-name-${ev.slug}" name="name" type="text" placeholder="Asha Kulkarni" autocomplete="name">
            <div class="field__error"></div>
          </div>

          <div class="field">
            <label class="field__label" for="reg-email-${ev.slug}">Email address</label>
            <input class="input" id="reg-email-${ev.slug}" name="email" type="email" placeholder="you@domain.com" autocomplete="email">
            <div class="field__error"></div>
          </div>

          <div class="field">
            <label class="field__label" for="reg-role-${ev.slug}">I am a</label>
            <select class="select" id="reg-role-${ev.slug}" name="role">
              <option value="student">Student</option>
              <option value="developer">Developer</option>
              <option value="other">Other builder</option>
            </select>
          </div>

          <div class="field">
            <label class="field__label" for="reg-org-${ev.slug}">College or workplace</label>
            <input class="input" id="reg-org-${ev.slug}" name="org" type="text" placeholder="COEP Pune or Indie">
            <div class="field__error"></div>
          </div>

          ${
            isHack
              ? `
            <div class="field">
              <label class="field__label" for="reg-team-${ev.slug}">Team name (optional)</label>
              <input class="input" id="reg-team-${ev.slug}" name="team" type="text" placeholder="Leave blank if matching at kickoff">
            </div>
          `
              : ''
          }

          <button class="btn btn--primary btn--lg" type="submit" data-magnetic>
            Register for the ${kindLabel.toLowerCase()}
          </button>
        </form>
      </div>
    `;

  return `
    <div class="detail-panel__top">
      <div style="display:flex;flex-direction:column;gap:var(--space-3);">
        <div class="pill-row">
          <span class="status-pill ${statusClass}">
            ${ev.status === 'live' ? '<span class="live-dot" aria-hidden="true"></span>' : ''}${statusText}
          </span>
          <span class="tag-pill tag-pill--mist">${kindLabel}</span>
          ${(ev.tags || []).map((t) => `<span class="tag-pill tag-pill--${t.tone}">${t.label}</span>`).join('')}
        </div>
        <h2 class="t-h2" id="title-${ev.slug}" tabindex="-1">${ev.title}</h2>
      </div>

      <button class="detail-panel__close" type="button" aria-label="Close details" data-close-panel>
        ${UI_ICONS.close}
      </button>
    </div>

    <div class="detail-panel__facts">
      <div class="fact-item">
        <span class="fact-item__icon" style="background:var(--yellow-soft);">${UI_ICONS.calendar}</span>
        <div>
          <div class="meta-text">Date &amp; time</div>
          <div style="font-weight:600;">${ev.dateFull}</div>
        </div>
      </div>
      <div class="fact-item">
        <span class="fact-item__icon" style="background:var(--blue-soft);">${UI_ICONS.clock}</span>
        <div>
          <div class="meta-text">Duration</div>
          <div style="font-weight:600;">${ev.duration}</div>
        </div>
      </div>
      <div class="fact-item">
        <span class="fact-item__icon" style="background:var(--green-soft);">${UI_ICONS.mapPin}</span>
        <div>
          <div class="meta-text">Format &amp; place</div>
          <div style="font-weight:600;">${ev.format} · ${ev.location}</div>
        </div>
      </div>
      <div class="fact-item">
        <span class="fact-item__icon" style="background:var(--pink-soft);">${UI_ICONS.ticket}</span>
        <div>
          <div class="meta-text">Entry</div>
          <div style="font-weight:600;">${ev.price}</div>
        </div>
      </div>
    </div>

    <div class="pill-row" style="margin-bottom:var(--space-6);">
      <button class="btn btn--primary" type="button" data-jump-register="${ev.slug}" data-magnetic>
        Register now
      </button>
      <button class="btn btn--secondary btn--sm" type="button" data-calendar="${ev.slug}">
        ${UI_ICONS.calendar} Add to calendar
      </button>
      <button class="btn btn--secondary btn--sm" type="button" data-share="${ev.slug}">
        ${UI_ICONS.share} Share link
      </button>
    </div>

    <div class="detail-panel__body">
      <div style="display:flex;flex-direction:column;gap:var(--space-6);">
        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-2);">About</h3>
          ${(ev.about || []).map((p, idx) => `<p class="${idx === 0 ? 'lede' : ''}" style="${idx > 0 ? 'margin-top:var(--space-3);' : ''}">${p}</p>`).join('')}
        </div>

        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-2);">Who it is for</h3>
          <p>${ev.who}</p>
        </div>

        ${
          ev.tracks
            ? `
          <div>
            <h3 class="t-h3" style="margin-bottom:var(--space-3);">Themes &amp; tracks</h3>
            <div class="pill-row">
              ${ev.tracks.map((tr) => `<span class="tag-pill tag-pill--blue">${tr}</span>`).join('')}
            </div>
          </div>
        `
            : ''
        }

        ${
          ev.prizes
            ? `
          <div>
            <h3 class="t-h3" style="margin-bottom:var(--space-3);">Prizes</h3>
            <div style="display:grid;gap:var(--space-3);">
              ${ev.prizes
                .map(
                  (pr) => `
                <div style="display:flex;align-items:center;gap:var(--space-4);padding:var(--space-3) var(--space-4);background:var(--cream);border-radius:var(--radius-md);">
                  <div style="width:42px;flex-shrink:0;">${COMMUNITY_SVGS.medal(pr.place)}</div>
                  <div>
                    <div style="font-weight:700;">${pr.label}</div>
                    <div class="meta-text">${pr.reward}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-3);">Schedule</h3>
          <ol class="timeline">
            ${(ev.schedule || [])
              .map(
                (step) => `
              <li class="timeline__item">
                <span class="timeline__node" aria-hidden="true"></span>
                <div class="meta-text" style="font-weight:600;">${step.time}</div>
                <div style="font-weight:700;">${step.title}</div>
                <div class="meta-text">${step.desc}</div>
              </li>
            `
              )
              .join('')}
          </ol>
        </div>

        ${
          ev.rules
            ? `
          <div>
            <h3 class="t-h3" style="margin-bottom:var(--space-2);">Team size &amp; rules</h3>
            <p class="meta-text" style="margin-bottom:var(--space-2);font-weight:600;">Team size: ${ev.teamSize}</p>
            <ul style="padding-left:20px;display:grid;gap:6px;">
              ${ev.rules.map((r) => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }

        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-2);">What to bring</h3>
          <ul style="padding-left:20px;display:grid;gap:6px;">
            ${(ev.whatToBring || []).map((w) => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:var(--space-6);">
        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-3);">Mentors &amp; hosts</h3>
          <div style="display:grid;gap:var(--space-3);">
            ${(ev.mentors || [])
              .map(
                (m) => `
              <div style="display:flex;align-items:center;gap:var(--space-3);padding:var(--space-3);background:var(--cream);border-radius:var(--radius-md);">
                <div class="avatar-ring avatar-ring--${m.ring}" style="width:48px;height:48px;font-size:0.95rem;" aria-hidden="true">${m.initials}</div>
                <div>
                  <div style="font-weight:700;">${m.name}</div>
                  <div class="meta-text">${m.role}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div>
          <h3 class="t-h3" style="margin-bottom:var(--space-3);">FAQ</h3>
          <div class="faq-list">
            ${(ev.faqs || [])
              .map(
                (f) => `
              <details class="faq-item">
                <summary>${f.q} ${UI_ICONS.chevronDown}</summary>
                <p>${f.a}</p>
              </details>
            `
              )
              .join('')}
          </div>
        </div>

        ${registerBlock}
      </div>
    </div>

    <div class="detail-panel__mobile-bar">
      <div>
        <div style="font-weight:700;font-size:0.875rem;">${ev.dateDay} ${ev.dateMonth}</div>
        <div class="meta-text" style="font-size:0.75rem;">${ev.price}</div>
      </div>
      <button class="btn btn--primary btn--sm" type="button" data-jump-register="${ev.slug}">Register</button>
    </div>
  `;
}

function wirePanelInteractions(panel, ev, triggerEl) {
  panel.querySelector('[data-close-panel]')?.addEventListener('click', () => closeDetailPanel(true));

  panel.querySelectorAll('[data-jump-register]').forEach((jumpBtn) => {
    jumpBtn.addEventListener('click', () => {
      const regBlock = document.getElementById(`register-block-${ev.slug}`);
      regBlock?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = regBlock?.querySelector('input');
      firstInput?.focus({ preventScroll: true });
    });
  });

  panel.querySelector('[data-calendar]')?.addEventListener('click', () => downloadCalendarIcs(ev));

  panel.querySelector('[data-share]')?.addEventListener('click', async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${ev.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Link copied');
    } catch {
      showToast('Link ready in address bar');
    }
  });

  const form = panel.querySelector('.inline-register-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = form.querySelector('[name="name"]');
    const emailInput = form.querySelector('[name="email"]');
    const orgInput = form.querySelector('[name="org"]');

    let valid = true;
    const setFieldError = (input, msg) => {
      const field = input.closest('.field');
      const errBox = field.querySelector('.field__error');
      if (msg) {
        field.dataset.invalid = 'true';
        errBox.innerHTML = `${UI_ICONS.alert}<span>${msg}</span>`;
        if (valid) input.focus();
        valid = false;
      } else {
        field.dataset.invalid = 'false';
        errBox.innerHTML = '';
      }
    };

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const orgVal = orgInput.value.trim();

    setFieldError(nameInput, nameVal ? '' : 'Add your name so we know what to put on your badge.');
    if (!emailVal) {
      setFieldError(emailInput, 'Enter an email address so we can send your ticket.');
    } else if (!emailVal.includes('@')) {
      setFieldError(emailInput, 'That email address is missing an @. Check it and try again.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, 'Check the domain after the @ — looks like it is missing a dot.');
    } else {
      setFieldError(emailInput, '');
    }
    setFieldError(orgInput, orgVal ? '' : 'Tell us your college, company, or write Indie.');

    if (!valid) return;

    registeredSlugs.add(ev.slug);
    const rect = form.getBoundingClientRect();
    spawnSparkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
    showToast('Registered');
    openDetailPanel(ev.slug, false);
  });

  if (triggerEl && panel.id !== 'live-inline-panel') {
    const title = panel.querySelector(`#title-${ev.slug}`);
    title?.focus({ preventScroll: true });
  }
}

function closeDetailPanel(restoreFocus = false) {
  const prevSlug = openSlug;
  openSlug = null;
  document.getElementById('active-detail-panel')?.remove();
  document.querySelectorAll('.event-card[aria-expanded]').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false');
  });

  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  if (restoreFocus && prevSlug) {
    const cardBtn = document.querySelector(`[data-event-slug="${prevSlug}"]`);
    cardBtn?.focus();
  }
}

function findRowInsertAnchor(cardEl) {
  const cards = Array.from(upcomingGrid.querySelectorAll('[data-event-slug]'));
  const targetTop = Math.round(cardEl.getBoundingClientRect().top);
  let lastInRow = cardEl;
  for (const c of cards) {
    if (Math.abs(Math.round(c.getBoundingClientRect().top) - targetTop) <= 8) {
      lastInRow = c;
    }
  }
  return lastInRow;
}

function openDetailPanel(slug, updateHash = true) {
  const ev = EVENTS.find((item) => item.slug === slug && item.status !== 'ended');
  if (!ev) return;

  // If clicking live item, toggle or scroll to its expanded panel
  if (ev.status === 'live') {
    const liveCard = document.getElementById('live-zone');
    liveCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (updateHash) history.replaceState(null, '', `#${slug}`);
    return;
  }

  document.getElementById('active-detail-panel')?.remove();
  document.querySelectorAll('.event-card[aria-expanded]').forEach((btn) => {
    btn.setAttribute('aria-expanded', btn.dataset.eventSlug === slug ? 'true' : 'false');
  });

  const cardEl = upcomingGrid.querySelector(`[data-event-slug="${slug}"]`);
  if (!cardEl) return;

  openSlug = slug;
  if (updateHash && window.location.hash !== `#${slug}`) {
    history.replaceState(null, '', `#${slug}`);
  }

  const panel = document.createElement('section');
  panel.id = 'active-detail-panel';
  panel.className = 'detail-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', `title-${slug}`);
  panel.innerHTML = buildDetailPanelHtml(ev);

  const anchor = findRowInsertAnchor(cardEl);
  anchor.insertAdjacentElement('afterend', panel);
  wirePanelInteractions(panel, ev, cardEl);

  requestAnimationFrame(() => {
    const headerH = document.getElementById('site-header')?.offsetHeight || 76;
    const filterH = document.querySelector('.filter-bar')?.offsetHeight || 68;
    const stickyOffset = headerH + filterH + 16;
    panel.style.scrollMarginTop = `${stickyOffset}px`;
    const targetY = Math.max(0, panel.getBoundingClientRect().top + window.scrollY - stickyOffset);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
}

function renderLiveZone(filtered) {
  const liveItems = filtered.filter((ev) => ev.status === 'live');
  if (liveItems.length === 0) {
    liveZone.hidden = true;
    liveContent.innerHTML = '';
    return;
  }

  liveZone.hidden = false;
  const ev = liveItems[0];
  liveContent.innerHTML = `
    <div class="live-card" id="live-${ev.slug}">
      <div style="display:flex;flex-direction:column;gap:var(--space-4);align-items:flex-start;">
        <div class="pill-row">
          <span class="status-pill status-pill--live"><span class="live-dot" aria-hidden="true"></span>Live now</span>
          ${ev.tags.map((t) => `<span class="tag-pill tag-pill--${t.tone}">${t.label}</span>`).join('')}
        </div>
        <h2 class="t-h2">${ev.title}</h2>
        <p class="lede">${ev.summary}</p>
        <div class="event-card__meta">
          <span class="event-card__meta-item">${UI_ICONS.clock} ${ev.dateFull}</span>
          <span class="event-card__meta-item">${UI_ICONS.mapPin} ${ev.format} · ${ev.location}</span>
        </div>
        <div class="pill-row" style="margin-top:var(--space-2);">
          <button class="btn btn--primary" type="button" id="live-rsvp-btn" data-magnetic>
            Join live room
          </button>
          <button class="btn btn--secondary btn--sm" type="button" id="live-toggle-details" aria-expanded="true">
            Hide full details
          </button>
        </div>
      </div>

      <div style="display:grid;place-items:center;background:var(--green-soft);border-radius:var(--radius-xl);padding:var(--space-6);">
        <div style="width:140px;">${COMPUTER_SVGS.signal}</div>
      </div>

      <div id="live-inline-panel" style="grid-column:1 / -1;border-top:2px solid var(--mist);padding-top:var(--space-6);">
        ${buildDetailPanelHtml(ev)}
      </div>
    </div>
  `;

  const inlinePanel = liveContent.querySelector('#live-inline-panel');
  wirePanelInteractions(inlinePanel, ev, null);
  // Hide duplicate close button inside the always-expanded live container
  inlinePanel.querySelector('[data-close-panel]')?.remove();

  liveContent.querySelector('#live-rsvp-btn')?.addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 6);
    showToast('Opening live Discord room');
    document.getElementById(`register-block-${ev.slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  const toggleDetailsBtn = liveContent.querySelector('#live-toggle-details');
  toggleDetailsBtn?.addEventListener('click', () => {
    const isHidden = inlinePanel.hidden;
    inlinePanel.hidden = !isHidden;
    toggleDetailsBtn.setAttribute('aria-expanded', String(isHidden));
    toggleDetailsBtn.textContent = isHidden ? 'Hide full details' : 'Show full details';
  });
}

function renderUpcomingZone(filtered) {
  const upcomingItems = filtered.filter((ev) => ev.status === 'open' || ev.status === 'upcoming');
  upcomingGrid.innerHTML = '';

  if (upcomingItems.length === 0) {
    upcomingGrid.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1;">
        <div style="width:92px;">${stickerSvg('pixel', { mood: 'sad', decorative: true })}</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3);align-items:flex-start;">
          <h3 class="t-h3">No matching upcoming events right now.</h3>
          <p class="lede">Get notified when the next one is announced, or switch filters above.</p>
          <a class="btn btn--primary btn--sm" href="#notify-section">Notify me</a>
        </div>
      </div>
    `;
    return;
  }

  upcomingItems.forEach((ev) => {
    const isHack = ev.kind === 'hackathon';
    const statusClass = ev.status === 'open' ? 'status-pill--open' : 'status-pill--upcoming';
    const statusText = ev.status === 'open' ? 'Registration open' : `Starts ${ev.dateDay} ${ev.dateMonth}`;
    const visualSvg = COMPUTER_SVGS[ev.visual] || COMPUTER_SVGS.codeWindow;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = ev.slug;
    btn.className = `event-card ${isHack ? 'event-card--hackathon event-card--hackathon-span' : ''}`;
    btn.dataset.eventSlug = ev.slug;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'active-detail-panel');
    btn.dataset.cursorLabel = 'open';
    btn.dataset.cursorAccent = isHack ? 'pink' : 'blue';

    btn.innerHTML = `
      <div class="event-card__cover band-card">
        ${bandsSvg(ev.palette)}
        <div class="content" style="display:flex;align-items:flex-end;justify-content:space-between;width:100%;">
          <div class="date-badge">
            <strong>${ev.dateDay}</strong>
            <span>${ev.dateMonth}</span>
          </div>
          <div style="width:${isHack ? '128px' : '92px'};height:84px;display:grid;place-items:center;">
            ${visualSvg}
          </div>
        </div>
      </div>

      <div class="pill-row">
        <span class="status-pill ${statusClass}">${statusText}</span>
        <span class="tag-pill tag-pill--mist">${isHack ? 'Hackathon' : 'Event'}</span>
        ${isHack && ev.prizePool ? `<span class="tag-pill tag-pill--yellow">${ev.prizePool}</span>` : ''}
      </div>

      <h3 class="t-h3">${ev.title}</h3>
      <p style="color:var(--purple);font-size:0.9375rem;">${ev.summary}</p>

      <div class="event-card__meta">
        <span class="event-card__meta-item">${UI_ICONS.mapPin} ${ev.format} · ${ev.location}</span>
        <span class="event-card__meta-item">${UI_ICONS.clock} ${ev.duration}</span>
        ${ev.teamSize ? `<span class="event-card__meta-item">${UI_ICONS.users} ${ev.teamSize}</span>` : ''}
      </div>

      <div class="event-card__foot">
        <span class="event-card__cta">
          See details <span class="event-card__cta-arrow">${UI_ICONS.arrowRight}</span>
        </span>
      </div>
    `;

    btn.addEventListener('click', () => {
      if (openSlug === ev.slug) {
        closeDetailPanel(false);
      } else {
        openDetailPanel(ev.slug, true);
      }
    });

    upcomingGrid.appendChild(btn);
  });
}

function renderPastZone(filtered) {
  const pastItems = filtered.filter((ev) => ev.status === 'ended');
  pastList.innerHTML = '';

  if (pastItems.length === 0) {
    pastList.innerHTML = `<p class="meta-text">No past items match this filter yet.</p>`;
    return;
  }

  pastItems.forEach((ev) => {
    const row = document.createElement('article');
    row.className = 'past-row';
    row.id = ev.slug;
    const recapId = `recap-${ev.slug}`;
    row.innerHTML = `
      <button class="past-row__trigger" type="button" aria-expanded="false" aria-controls="${recapId}" data-cursor-label="recap">
        <span class="meta-text" style="font-weight:600;">${ev.dateFull}</span>
        <span style="font-weight:700;font-size:1.0625rem;">${ev.title}</span>
        <span class="tag-pill tag-pill--green">${ev.shippedCount} shipped</span>
        <span style="display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:0.875rem;">
          Recap ${UI_ICONS.chevronDown}
        </span>
      </button>
      <div class="past-row__recap" id="${recapId}" hidden>
        <p>${ev.recapSummary}</p>
        <div class="pill-row">
          <span class="tag-pill tag-pill--mist">${ev.participants} builders</span>
          <span class="tag-pill tag-pill--yellow">${ev.format} · ${ev.location}</span>
        </div>
        <ul style="padding-left:20px;display:grid;gap:6px;color:var(--purple);font-size:0.9375rem;">
          ${ev.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `;

    const trigger = row.querySelector('.past-row__trigger');
    const recap = row.querySelector('.past-row__recap');
    trigger.addEventListener('click', () => {
      const next = recap.hidden;
      recap.hidden = !next;
      trigger.setAttribute('aria-expanded', String(next));
    });

    pastList.appendChild(row);
  });
}

function renderAll() {
  const filtered = EVENTS.filter(matchesFilter);
  const count = filtered.length;
  countEl.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;

  renderLiveZone(filtered);
  renderUpcomingZone(filtered);
  renderPastZone(filtered);

  if (openSlug) {
    const stillVisible = filtered.some((ev) => ev.slug === openSlug && ev.status !== 'ended');
    if (stillVisible) {
      openDetailPanel(openSlug, false);
    } else {
      closeDetailPanel(false);
    }
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderAll();
  });
});

// Keyboard Escape closes inline detail panel
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && openSlug) {
    closeDetailPanel(true);
  }
});

// Hash sync (/events/#slug)
function syncFromHash() {
  const id = window.location.hash.slice(1);
  if (!id) {
    if (openSlug) closeDetailPanel(false);
    return;
  }
  const ev = EVENTS.find((item) => item.slug === id);
  if (!ev) return;

  if (ev.status === 'ended') {
    const row = document.getElementById(id);
    const trigger = row?.querySelector('.past-row__trigger');
    const recap = row?.querySelector('.past-row__recap');
    if (recap && recap.hidden) {
      recap.hidden = false;
      trigger?.setAttribute('aria-expanded', 'true');
    }
    row?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  // Ensure filter shows this item
  if (!matchesFilter(ev)) {
    activeFilter = 'all';
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
    renderAll();
  }
  openDetailPanel(id, false);
}

window.addEventListener('hashchange', syncFromHash);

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

// Initial render + hash open
renderAll();
syncFromHash();
