// DevYantra — Home Page Hydration & Interactive Hero Wiring
import { EVENTS, SHIPPED_PROJECTS, TESTIMONIALS } from './data.js';
import { bandsSvg, COMPUTER_SVGS, COMMUNITY_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell } from './shell.js';
import { initHeroYantraStage } from './cursor.js';

initShell({ activePage: 'home', basePath: '.' });

// 1. Wire Interactive Hero Stage ("Noise -> Machine")
const heroStage = document.getElementById('yantra-stage');
const machineChip = document.getElementById('hero-machine-chip');
initHeroYantraStage(heroStage, machineChip ? [machineChip] : []);

// 2. Populate "What's on next" (next 3 non-ended items linking directly to /events/#slug)
const upcomingMount = document.getElementById('home-upcoming-grid');
if (upcomingMount) {
  const nextThree = EVENTS.filter((ev) => ev.status !== 'ended').slice(0, 3);
  upcomingMount.innerHTML = nextThree
    .map((ev) => {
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
      const kindLabel = ev.kind === 'hackathon' ? 'Hackathon' : 'Event';
      const visualSvg = COMPUTER_SVGS[ev.visual] || COMPUTER_SVGS.codeWindow;
      const accent = ev.kind === 'hackathon' ? 'pink' : 'blue';

      return `
        <a class="event-card" href="./events/#${ev.slug}" data-cursor-label="open" data-cursor-accent="${accent}" style="text-decoration:none;color:inherit;">
          <div class="event-card__cover band-card">
            ${bandsSvg(ev.palette)}
            <div class="content" style="display:flex;align-items:flex-end;justify-content:space-between;width:100%;">
              <div class="date-badge">
                <strong>${ev.dateDay}</strong>
                <span>${ev.dateMonth}</span>
              </div>
              <div style="width:96px;height:78px;display:grid;place-items:center;">
                ${visualSvg}
              </div>
            </div>
          </div>

          <div class="pill-row">
            <span class="status-pill ${statusClass}">
              ${ev.status === 'live' ? '<span class="live-dot" aria-hidden="true"></span>' : ''}${statusText}
            </span>
            <span class="tag-pill tag-pill--mist">${kindLabel}</span>
          </div>

          <h3 class="t-h3">${ev.title}</h3>

          <div class="event-card__meta">
            <span class="event-card__meta-item">${UI_ICONS.mapPin} ${ev.format} · ${ev.location}</span>
            <span class="event-card__meta-item">${UI_ICONS.clock} ${ev.duration}</span>
          </div>

          <div class="event-card__foot">
            <span class="event-card__cta">See details ${UI_ICONS.arrowRight}</span>
          </div>
        </a>
      `;
    })
    .join('');
}

// 3. Populate Ink Hackathon Spotlight visual
const spotlightVisual = document.getElementById('home-spotlight-visual');
if (spotlightVisual) {
  spotlightVisual.innerHTML = `
    <div style="display:grid;gap:24px;width:100%;max-width:400px;">
      <div class="sticker-card" style="--tilt:-3deg;width:100%;max-width:340px;">
        <div class="sticker-card__cover" style="aspect-ratio:16/10;background:var(--cream);padding:16px;display:grid;place-items:center;">
          <div style="width:190px;">${COMPUTER_SVGS.terminal}</div>
          <span class="sticker-card__badge">36 hrs · Hybrid</span>
        </div>
        <div class="sticker-card__title">Winter Yantra Hack · 14 Dec</div>
      </div>

      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
        <div style="width:210px;">${COMMUNITY_SVGS.ticket('14', 'Dec')}</div>
        <div class="sticker" style="--tilt:10deg;--size:86px;" data-cursor-label="hello" data-cursor-accent="yellow">
          ${stickerSvg('quad')}
        </div>
      </div>
    </div>
  `;
}

// 4. Populate Shipped shape-masked showcase
const shippedMount = document.getElementById('home-shipped-grid');
if (shippedMount) {
  shippedMount.innerHTML = SHIPPED_PROJECTS.map((proj) => {
    const visualSvg = COMPUTER_SVGS[proj.visual] || COMPUTER_SVGS.codeWindow;
    return `
      <article class="project-card" data-cursor-accent="${proj.tagTone}">
        <div class="project-card__mask-wrap" style="background:var(--${proj.bgTone});">
          <div class="shape-mask shape-mask--${proj.mask}" style="background:var(--white);padding:20px;">
            ${visualSvg}
          </div>
        </div>

        <div class="pill-row">
          <span class="tag-pill tag-pill--${proj.tagTone}">${proj.event}</span>
          <span class="tag-pill tag-pill--mist">${proj.stats}</span>
        </div>

        <h3 class="t-h3">${proj.name}</h3>
        <p style="color:var(--purple);">${proj.tagline}</p>

        <div class="pill-row" style="margin-top:auto;padding-top:8px;">
          ${proj.stack.map((tech) => `<span class="meta-text" style="font-weight:600;">· ${tech}</span>`).join('')}
        </div>
      </article>
    `;
  }).join('');
}

// 5. Populate Voices testimonials
const voicesMount = document.getElementById('home-voices-grid');
if (voicesMount) {
  voicesMount.innerHTML = TESTIMONIALS.map(
    (t) => `
      <blockquote class="testimonial-card">
        <p class="testimonial-card__quote">“${t.quote}”</p>
        <footer class="testimonial-card__author">
          <div class="avatar-ring avatar-ring--${t.ring}" aria-hidden="true">${t.initials}</div>
          <div>
            <div style="font-weight:700;color:var(--ink);">${t.name}</div>
            <div class="meta-text">${t.role}</div>
          </div>
        </footer>
      </blockquote>
    `
  ).join('');
}

// 6. Populate Join Pill + Avatar Stack
const joinVisualMount = document.getElementById('home-join-visual');
if (joinVisualMount) {
  joinVisualMount.innerHTML = `
    <div style="width:240px;">${COMMUNITY_SVGS.avatarStack}</div>
    <a class="join-pill" href="./join/" data-magnetic data-cursor-label="join" data-cursor-accent="yellow">
      <span class="sticker" style="--tilt:-10deg">${stickerSvg('ping', { mood: 'happy' })}</span>
      <span class="sticker" style="--tilt:12deg">${stickerSvg('pixel', { mood: 'wink' })}</span>
      <span>Meet the people building with you</span>
      <span class="round-btn round-btn--sm" aria-hidden="true">${UI_ICONS.arrowRight}</span>
    </a>
  `;
}
