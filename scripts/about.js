// DevYantra — About Page Interactive Story & Real Team
import { TEAM } from './data.js';
import { COMPUTER_SVGS, COMMUNITY_SVGS, stickerSvg, UI_ICONS } from './svg-kit.js';
import { initShell } from './shell.js';

initShell({ activePage: 'about', basePath: '..' });

const STAGE_DATA = {
  noise: {
    pill: 'Noise',
    pillTone: 'pink',
    title: 'Every project begins messy.',
    body: 'Before a clean pull request exists, there are scribbled notebooks, 14 open browser tabs, and questions nobody has asked out loud yet. DevYantra welcomes ideas at that fragile stage.',
    visual: COMPUTER_SVGS.brackets
  },
  machine: {
    pill: 'Machine',
    pillTone: 'yellow',
    title: 'Shared focus turns friction into momentum.',
    body: 'Put a student next to an experienced developer, add a focused weekend sprint and clear support, and ideas turn into working prototypes.',
    visual: COMMUNITY_SVGS.network
  },
  reality: {
    pill: 'Reality',
    pillTone: 'green',
    title: 'Small shipped things compound.',
    body: 'Whether it is your first hackathon project or a live developer tool, shipping once changes how you build forever.',
    visual: COMPUTER_SVGS.rocket
  }
};

const stageButtons = Array.from(document.querySelectorAll('#about-stages .story-stage'));
const detailMount = document.getElementById('about-stage-detail');

function renderStage(key) {
  const s = STAGE_DATA[key] || STAGE_DATA.noise;
  if (!detailMount) return;
  detailMount.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:var(--space-4);align-items:flex-start;">
      <span class="tag-pill tag-pill--${s.pillTone}">${s.pill}</span>
      <h3 class="t-h2">${s.title}</h3>
      <p class="lede" style="color:var(--ink);">${s.body}</p>
      <a class="btn--link" href="../events/">See events page</a>
    </div>
    <div style="display:grid;place-items:center;background:var(--white);border-radius:var(--radius-xl);padding:var(--space-6);min-height:200px;">
      <div style="width:190px;" data-reveal>${s.visual}</div>
    </div>
  `;
}

stageButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.stage;
    stageButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderStage(key);
  });
});

renderStage('noise');

const teamMount = document.getElementById('about-team-grid');
if (teamMount) {
  teamMount.innerHTML = TEAM.map(
    (m) => `
      <article class="member-card" data-cursor-accent="${m.ring}" style="padding:var(--space-8);">
        <div class="member-card__head">
          <div class="avatar-ring avatar-ring--${m.ring}" aria-hidden="true">${m.initials}</div>
          <div>
            <h3 class="t-h3">${m.name}</h3>
            <div class="meta-text" style="font-weight:600;">${m.role}</div>
          </div>
        </div>
        <p style="color:var(--purple);">${m.bio}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);margin-top:auto;padding-top:var(--space-2);">
          ${
            m.linkedin
              ? `<a class="btn btn--secondary btn--sm" href="${m.linkedin}" target="_blank" rel="noopener noreferrer" data-magnetic>
                  LinkedIn ${UI_ICONS.external}
                </a>`
              : `<span class="tag-pill tag-pill--blue">${m.shapeLabel}</span>`
          }
          <div style="width:52px;" aria-hidden="true">${stickerSvg(m.character, { mood: 'happy' })}</div>
        </div>
      </article>
    `
  ).join('');
}
