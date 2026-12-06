// DevYantra — Shared Navigation, Mobile Sheet, Ink Footer & Toast Manager
import { gearSvg, UI_ICONS } from './svg-kit.js';
import { LINKS } from './data.js';
import { initCursorSystem, spawnSparkBurst } from './cursor.js';

export function showToast(message) {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    stack.setAttribute('aria-atomic', 'true');
    document.body.appendChild(stack);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span style="color:var(--green)">${UI_ICONS.check}</span><span>${message}</span>`;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 0.2s, transform 0.2s';
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

export function initShell({ activePage = 'home', basePath = '.' } = {}) {
  const navItems = [
    { id: 'events', label: 'Events & hackathons', href: `${basePath}/events/` },
    { id: 'community', label: 'Community', href: `${basePath}/community/` },
    { id: 'companies', label: 'Companies', href: `${basePath}/companies/` },
    { id: 'about', label: 'About', href: `${basePath}/about/` }
  ];

  // Header
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container">
        <nav class="nav-bar" aria-label="Main navigation">
          <a class="nav-logo" href="${basePath}/" aria-label="DevYantra home" data-cursor-label="home">
            <img class="nav-logo__img" src="${basePath}/assets/brand/devyantra-lockup-nav.png" alt="DevYantra" width="164" height="38">
          </a>

          <div class="nav-desktop">
            <ul class="nav-links">
              ${navItems
                .map(
                  (item) => `
                <li>
                  <a class="nav-link" href="${item.href}" ${activePage === item.id ? 'aria-current="page"' : ''}>
                    ${item.label}
                  </a>
                </li>`
                )
                .join('')}
            </ul>
            <a class="btn btn--primary btn--sm" href="${basePath}/join/" data-magnetic data-cursor-accent="yellow">
              Join the community
            </a>
          </div>

          <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-sheet">
            ${UI_ICONS.menu}
          </button>
        </nav>
      </div>
    `;

    // Scroll divider border (Section 9.3)
    const onScroll = () => {
      headerMount.dataset.scrolled = window.scrollY > 12 ? 'true' : 'false';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile sheet drawer
  let sheet = document.getElementById('mobile-sheet');
  if (!sheet) {
    sheet = document.createElement('div');
    sheet.id = 'mobile-sheet';
    sheet.className = 'mobile-sheet';
    sheet.hidden = true;
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', 'Site menu');

    const shapeDots = {
      home: `<span class="mobile-sheet__dot" style="border-radius:50%;background:var(--pink);" aria-hidden="true"></span>`,
      events: `<span class="mobile-sheet__dot" style="border-radius:3px 100% 3px 3px;background:var(--yellow);" aria-hidden="true"></span>`,
      community: `<span class="mobile-sheet__dot" style="border-radius:28%;background:var(--blue);" aria-hidden="true"></span>`,
      companies: `<svg class="mobile-sheet__dot" viewBox="0 0 20 20" aria-hidden="true"><polygon points="10,2 18,18 2,18" fill="#3FDC96" stroke="#3FDC96" stroke-width="3" stroke-linejoin="round"/></svg>`,
      about: `<span class="mobile-sheet__dot" style="border-radius:50%;background:var(--purple);" aria-hidden="true"></span>`
    };

    sheet.innerHTML = `
      <div class="mobile-sheet__head">
        <a class="nav-logo" href="${basePath}/">
          <img class="nav-logo__img" src="${basePath}/assets/brand/devyantra-lockup-nav.png" alt="DevYantra" width="164" height="38">
        </a>
        <button class="detail-panel__close" type="button" aria-label="Close menu">
          ${UI_ICONS.close}
        </button>
      </div>

      <ul class="mobile-sheet__links">
        <li>
          <a class="mobile-sheet__link" href="${basePath}/" ${activePage === 'home' ? 'aria-current="page"' : ''}>
            ${shapeDots.home}<span>Home</span>
          </a>
        </li>
        ${navItems
          .map(
            (item) => `
          <li>
            <a class="mobile-sheet__link" href="${item.href}" ${activePage === item.id ? 'aria-current="page"' : ''}>
              ${shapeDots[item.id] || shapeDots.about}<span>${item.label}</span>
            </a>
          </li>
        `
          )
          .join('')}
      </ul>

      <div class="mobile-sheet__foot">
        <a class="btn btn--primary btn--lg" href="${basePath}/join/">Join the community</a>
        <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      </div>
    `;
    document.body.appendChild(sheet);
  }

  const toggleBtn = document.querySelector('.nav-toggle');
  const closeBtn = sheet.querySelector('.detail-panel__close');
  let savedScrollY = 0;

  const lockBodyScroll = () => {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  };

  const unlockBodyScroll = () => {
    document.documentElement.style.overflow = '';
    document.documentElement.style.overscrollBehavior = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  };

  const closeSheet = () => {
    sheet.dataset.open = 'false';
    toggleBtn?.setAttribute('aria-expanded', 'false');
    unlockBodyScroll();
    setTimeout(() => {
      sheet.hidden = true;
      toggleBtn?.focus();
    }, 240);
  };

  toggleBtn?.addEventListener('click', () => {
    lockBodyScroll();
    sheet.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      sheet.dataset.open = 'true';
      closeBtn?.focus({ preventScroll: true });
    });
  });

  sheet.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      unlockBodyScroll();
    });
  });

  closeBtn?.addEventListener('click', closeSheet);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) closeSheet();
  });

  // Footer (Section 9.10)
  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.className = 'site-footer on-ink';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${basePath}/" style="display:inline-block" aria-label="DevYantra home">
              <img class="footer-lockup" src="${basePath}/assets/brand/devyantra-lockup-reversed.png" alt="DevYantra — Build together, ship together." width="260" height="86">
            </a>
            <p class="meta-text" style="color:var(--blue-soft);max-width:34ch;">
              A community hosting hackathons, workshops, and build sprints for developers and students.
            </p>
            <div class="dots" style="margin-top:16px;" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          </div>

          <div>
            <h2 class="footer-heading">Explore</h2>
            <ul class="footer-links">
              <li><a class="footer-link" href="${basePath}/">Home</a></li>
              <li><a class="footer-link" href="${basePath}/events/">Events &amp; hackathons</a></li>
              <li><a class="footer-link" href="${basePath}/community/">Community</a></li>
              <li><a class="footer-link" href="${basePath}/companies/">For companies</a></li>
              <li><a class="footer-link" href="${basePath}/about/">About</a></li>
              <li><a class="footer-link" href="${basePath}/join/">Join the community</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">Hang out</h2>
            <ul class="footer-links">
              <li><a class="footer-link" href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp community</a></li>
              <li><a class="footer-link" href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram @devyantra.co</a></li>
              <li><a class="footer-link" href="${basePath}/companies/#contact">Host an event</a></li>
              <li><a class="footer-link" href="mailto:${LINKS.email}">${LINKS.email}</a></li>
            </ul>
          </div>

          <div class="footer-dispatch">
            <h2 class="footer-heading">Event dispatches</h2>
            <form class="footer-newsletter" novalidate>
              <label class="meta-text" for="footer-email" style="color:var(--blue-soft);">
                Only real event dates and hackathon calls. Zero spam.
              </label>
              <div class="footer-newsletter__row">
                <input id="footer-email" class="footer-newsletter__input" type="email" placeholder="you@domain.com" autocomplete="email">
                <button class="btn btn--on-ink btn--sm" type="submit" data-magnetic>Notify me</button>
              </div>
              <p class="field__error" id="footer-email-error" style="color:var(--pink);display:none;"></p>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 DevYantra · Built together, shipped together.</span>
          <span>devyantra.co · Made with flat shapes &amp; clean code</span>
        </div>
      </div>

      <div class="footer-gears" data-gear-cluster aria-hidden="true">
        <div data-gear data-gear-ratio="1" style="position:absolute;right:56px;bottom:20px;width:136px;height:136px;">
          ${gearSvg('#FF5A87')}
        </div>
        <div data-gear data-gear-ratio="-1.4" style="position:absolute;right:2px;bottom:84px;width:96px;height:96px;">
          ${gearSvg('#4D8DFF')}
        </div>
        <div data-gear data-gear-ratio="1.8" style="position:absolute;right:12px;bottom:2px;width:74px;height:74px;">
          ${gearSvg('#3FDC96')}
        </div>
      </div>
    `;

    const form = footerMount.querySelector('.footer-newsletter');
    const input = footerMount.querySelector('#footer-email');
    const errEl = footerMount.querySelector('#footer-email-error');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) {
        errEl.textContent = 'Enter an email address so we know where to send event dates.';
        errEl.style.display = 'block';
        input.focus();
        return;
      }
      if (!val.includes('@')) {
        errEl.textContent = 'That email address is missing an @. Check it and try again.';
        errEl.style.display = 'block';
        input.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errEl.textContent = 'Check the domain after the @ — looks like it is missing a dot.';
        errEl.style.display = 'block';
        input.focus();
        return;
      }
      errEl.style.display = 'none';
      input.value = '';
      const rect = form.getBoundingClientRect();
      spawnSparkBurst(rect.left + rect.width / 2, rect.top + 20, 5);
      showToast('Subscribed');
    });
  }

  initCursorSystem();
}
