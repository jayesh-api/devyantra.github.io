// DevYantra — About Page Interactive Story & Team
import { MEMBERS } from './data.js';
import { COMPUTER_SVGS, COMMUNITY_SVGS, stickerSvg } from './svg-kit.js';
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
    body: 'Put a student next to a senior systems engineer on a Saturday afternoon, add hot chai and a two-hour demo deadline, and things magically unblock.',
    visual: COMMUNITY_SVGS.network
  },
  reality: {
    pill: 'Reality',
    pillTone: 'green',
    title: 'Small shipped things compound.',
    body: 'Whether it is your very first merged PR or a 36-hour hackathon prototype that serves a real campus, shipping once changes how you build forever.',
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
      <a class="btn--link" href="../events/">See upcoming sessions</a>
    </div>
    <div style="display:grid;place-items:center;background:var(--white);border-radius:var(--radius-xl);padding:var(--space-6);min-height:200px;">
      <div style="width:190px;">${s.visual}</div>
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
  teamMount.innerHTML = MEMBERS.slice(0, 3)
    .map(
      (m) => `
      <article class="member-card">
        <div class="member-card__head">
          <div class="avatar-ring avatar-ring--${m.ring}" aria-hidden="true">${m.initials}</div>
          <div>
            <h3 class="t-h4" style="font-weight:700;">${m.name}</h3>
            <div class="meta-text">${m.role}</div>
          </div>
        </div>
        <p style="color:var(--purple);font-size:0.9375rem;">${m.bio}</p>
        <div style="width:44px;margin-top:auto;" aria-hidden="true">${stickerSvg(m.character)}</div>
      </article>
    `
    )
    .join('');
}
