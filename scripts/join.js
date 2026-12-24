// DevYantra — Join Page (WhatsApp & Instagram onboarding)
import { LINKS } from './data.js';
import { COMMUNITY_SVGS, stickerSvg } from './svg-kit.js';
import { initShell } from './shell.js';

initShell({ activePage: 'join', basePath: '..' });

const pingMount = document.getElementById('join-ping-sticker');
if (pingMount) {
  pingMount.innerHTML = stickerSvg('ping', { mood: 'happy' });
}

const avatarsMount = document.getElementById('join-avatars');
if (avatarsMount) {
  avatarsMount.innerHTML = COMMUNITY_SVGS.avatarStack;
  avatarsMount.setAttribute('data-reveal', '');
}

// Point the connect buttons at the real community links
document.querySelectorAll('[data-link]').forEach((el) => {
  const url = LINKS[el.dataset.link];
  if (url) el.setAttribute('href', url);
});
