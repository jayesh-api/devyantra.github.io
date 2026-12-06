// DevYantra — Community Page Hydration
import { ACTIVITY_FEED, MEMBERS, SHIPPED_PROJECTS } from './data.js';
import { COMMUNITY_SVGS, COMPUTER_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell } from './shell.js';

initShell({ activePage: 'community', basePath: '..' });

const heroArt = document.getElementById('community-hero-art');
if (heroArt) {
  heroArt.innerHTML = `<div style="width:min(320px,100%);">${COMMUNITY_SVGS.crew}</div>`;
}

const chatArt = document.getElementById('community-chat-art');
if (chatArt) {
  chatArt.innerHTML = COMMUNITY_SVGS.chat;
}

const feedMount = document.getElementById('community-activity-feed');
if (feedMount) {
  feedMount.innerHTML = ACTIVITY_FEED.map(
    (item) => `
      <div class="activity">
        <div style="width:42px;height:42px;flex-shrink:0;">
          ${stickerSvg(item.character, { mood: item.mood, decorative: true })}
        </div>
        <div>
          <div style="font-weight:600;">${item.text}</div>
          <small>${item.time}</small>
        </div>
      </div>
    `
  ).join('');
}

const shippedMount = document.getElementById('community-shipped-grid');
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
        <div class="meta-text" style="margin-top:auto;padding-top:8px;">By ${proj.builders}</div>
      </article>
    `;
  }).join('');
}

const membersMount = document.getElementById('community-members-grid');
if (membersMount) {
  membersMount.innerHTML = MEMBERS.map(
    (m) => `
      <article class="member-card" data-cursor-accent="${m.ring}">
        <div class="member-card__head">
          <div class="avatar-ring avatar-ring--${m.ring}" aria-hidden="true">${m.initials}</div>
          <div>
            <h3 class="t-h4" style="font-weight:700;">${m.name}</h3>
            <div class="meta-text">${m.role}</div>
          </div>
        </div>
        <p style="color:var(--purple);font-size:0.9375rem;">${m.bio}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;">
          <span class="tag-pill tag-pill--${m.shape === 'blue' ? 'blue' : 'green'}">
            ${m.shape === 'blue' ? 'Developer track' : 'Student mentor'}
          </span>
          <div style="width:40px;height:40px;" aria-hidden="true">${stickerSvg(m.character)}</div>
        </div>
      </article>
    `
  ).join('');
}

const joinPillMount = document.getElementById('community-join-pill');
if (joinPillMount) {
  joinPillMount.innerHTML = `
    <a class="join-pill" href="../join/" data-magnetic data-cursor-label="join">
      <span class="sticker" style="--tilt:-10deg">${stickerSvg('ping', { mood: 'happy' })}</span>
      <span class="sticker" style="--tilt:12deg">${stickerSvg('pixel', { mood: 'wink' })}</span>
      <span>Join 120+ local builders</span>
      <span class="round-btn round-btn--sm" aria-hidden="true">${UI_ICONS.arrowRight}</span>
    </a>
  `;
}
