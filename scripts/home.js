// DevYantra — Home Page Hydration & Interactive Hero Wiring
import { LINKS } from './data.js';
import { COMPUTER_SVGS, COMMUNITY_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell } from './shell.js';
import { initHeroYantraStage } from './cursor.js';

initShell({ activePage: 'home', basePath: '.' });

// 1. Wire Interactive Hero Stage ("Noise -> Machine")
const heroStage = document.getElementById('yantra-stage');
const machineChip = document.getElementById('hero-machine-chip');
initHeroYantraStage(heroStage, machineChip ? [machineChip] : []);

// 1b. Wire Mobile Horizontal Audience Slider + Pager Dots
const audienceSlider = document.getElementById('audience-slider');
const audienceDots = Array.from(document.querySelectorAll('#audience-pager .audience-pager__dot'));
if (audienceSlider && audienceDots.length) {
  const cards = Array.from(audienceSlider.querySelectorAll('.audience-card'));

  const syncDots = () => {
    const center = audienceSlider.scrollLeft + audienceSlider.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    audienceDots.forEach((dot, idx) => {
      dot.setAttribute('aria-current', String(idx === closestIdx));
    });
  };

  audienceSlider.addEventListener('scroll', syncDots, { passive: true });

  audienceDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      const target = cards[idx];
      if (!target) return;
      const targetLeft = target.offsetLeft - (audienceSlider.clientWidth - target.offsetWidth) / 2;
      audienceSlider.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    });
  });
}

// 2. Populate Coming Soon Event Banner
const comingSoonMount = document.getElementById('home-coming-soon');
if (comingSoonMount) {
  comingSoonMount.innerHTML = `
    <div style="display:flex;align-items:center;gap:var(--space-6);flex-wrap:wrap;justify-content:space-between;width:100%;">
      <div style="display:flex;align-items:center;gap:var(--space-6);flex-wrap:wrap;flex:1 1 360px;">
        <div class="sticker" style="--tilt:-6deg;--size:100px;" data-cursor-label="soon" data-cursor-accent="yellow">
          ${stickerSvg('quad', { label: 'Quad, focused yellow quarter-circle', decorative: false })}
        </div>
        <div style="display:flex;flex-direction:column;gap:var(--space-2);max-width:52ch;">
          <span class="status-pill status-pill--upcoming" style="align-self:flex-start;">Coming soon</span>
          <h3 class="t-h3">No events scheduled just yet.</h3>
          <p style="color:var(--purple);">
            First dates drop inside our WhatsApp group and on Instagram. Leave your email on the events page to get pinged first.
          </p>
        </div>
      </div>

      <div class="pill-row">
        <a class="btn btn--primary" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic>
          Join WhatsApp
        </a>
        <a class="btn btn--secondary" href="./events/#notify-section" data-magnetic>
          Notify me
        </a>
      </div>
    </div>
  `;
}

// 3. Populate Ink Coming Soon Visual
const spotlightVisual = document.getElementById('home-spotlight-visual');
if (spotlightVisual) {
  spotlightVisual.innerHTML = `
    <div style="display:grid;gap:24px;width:100%;max-width:380px;">
      <div class="sticker-card" style="--tilt:-3deg;width:100%;max-width:340px;">
        <div class="sticker-card__cover" style="aspect-ratio:16/10;background:var(--cream);padding:16px;display:grid;place-items:center;">
          <div style="width:128px;">${COMPUTER_SVGS.rocket}</div>
          <span class="sticker-card__badge">Coming soon</span>
        </div>
        <div class="sticker-card__title">First hackathon &amp; meetup dates</div>
      </div>

      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
        <div class="sticker" style="--tilt:-8deg;--size:86px;" data-cursor-label="hello" data-cursor-accent="pink">
          ${stickerSvg('ping', { mood: 'wow' })}
        </div>
        <div style="width:180px;">${COMPUTER_SVGS.terminal}</div>
      </div>
    </div>
  `;
}

// 4. Populate Join Pill + Avatar Stack + Social Links
const joinVisualMount = document.getElementById('home-join-visual');
if (joinVisualMount) {
  joinVisualMount.innerHTML = `
    <div style="width:240px;">${COMMUNITY_SVGS.avatarStack}</div>
    <a class="join-pill" href="./join/" data-magnetic data-cursor-label="join" data-cursor-accent="yellow">
      <span class="sticker" style="--tilt:-10deg">${stickerSvg('ping', { mood: 'happy' })}</span>
      <span class="sticker" style="--tilt:12deg">${stickerSvg('pixel', { mood: 'wink' })}</span>
      <span>Be part of the founding community</span>
      <span class="round-btn round-btn--sm" aria-hidden="true">${UI_ICONS.arrowRight}</span>
    </a>
    <div class="pill-row">
      <a class="btn btn--secondary btn--sm" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic>
        WhatsApp ${UI_ICONS.external}
      </a>
      <a class="btn btn--secondary btn--sm" href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" data-magnetic>
        Instagram ${UI_ICONS.external}
      </a>
    </div>
  `;
}
