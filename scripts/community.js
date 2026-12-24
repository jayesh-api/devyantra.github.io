// DevYantra — Community Page Hydration (WhatsApp & Instagram Channels)
import { LINKS } from './data.js';
import { COMMUNITY_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell } from './shell.js';

initShell({ activePage: 'community', basePath: '..' });

const heroArt = document.getElementById('community-hero-art');
if (heroArt) {
  heroArt.innerHTML = `<div style="width:min(320px,100%);" data-reveal>${COMMUNITY_SVGS.crew}</div>`;
}

const heroActions = document.getElementById('community-hero-actions');
if (heroActions) {
  heroActions.innerHTML = `
    <a class="btn btn--primary" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic data-cursor-label="join">
      Join WhatsApp group ${UI_ICONS.external}
    </a>
    <a class="btn--link" href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer">
      Follow @devyantra.co
    </a>
  `;
}

const channelsMount = document.getElementById('community-channels-grid');
if (channelsMount) {
  channelsMount.innerHTML = `
    <article class="channel-card" style="background:var(--white);" data-cursor-accent="green">
      <div style="width:220px;" data-cursor-label="chat">${COMMUNITY_SVGS.chat}</div>
      <span class="tag-pill tag-pill--green" style="align-self:flex-start;">WhatsApp Community</span>
      <h3 class="t-h3">Main builder group</h3>
      <p style="color:var(--purple);">
        Meet developers and students, find teammates before hackathons drop, ask quick debugging questions, and vote on upcoming event themes.
      </p>
      <div style="margin-top:auto;padding-top:var(--space-2);">
        <a class="btn btn--primary btn--sm" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" data-magnetic>
          Join on WhatsApp ${UI_ICONS.external}
        </a>
      </div>
    </article>

    <article class="channel-card" style="background:var(--white);" data-cursor-accent="pink">
      <div style="width:220px;" data-reveal>${COMMUNITY_SVGS.network}</div>
      <span class="tag-pill tag-pill--pink" style="align-self:flex-start;">Instagram · @devyantra.co</span>
      <h3 class="t-h3">Event drops &amp; highlights</h3>
      <p style="color:var(--purple);">
        Follow @devyantra.co for hackathon posters, speaker announcements, event recaps, and quick community updates.
      </p>
      <div style="margin-top:auto;padding-top:var(--space-2);">
        <a class="btn btn--secondary btn--sm" href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" data-magnetic>
          Open Instagram ${UI_ICONS.external}
        </a>
      </div>
    </article>
  `;
}

const joinPillMount = document.getElementById('community-join-pill');
if (joinPillMount) {
  joinPillMount.innerHTML = `
    <a class="join-pill" href="../join/" data-magnetic data-cursor-label="join">
      <span class="sticker" style="--tilt:-10deg">${stickerSvg('ping', { mood: 'happy' })}</span>
      <span class="sticker" style="--tilt:12deg">${stickerSvg('pixel', { mood: 'wink' })}</span>
      <span>Introduce yourself to the community</span>
      <span class="round-btn round-btn--sm" aria-hidden="true">${UI_ICONS.arrowRight}</span>
    </a>
  `;
}
