// DevYantra — Shared Navigation, Mobile Sheet, Ink Footer & Toast Manager
import { gearSvg, UI_ICONS } from './svg-kit.js';
import { LINKS } from './data.js';
import { initCursorSystem } from './cursor.js';
import { initMotion } from './motion.js';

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

/**
 * Swipe rows (.snap-row) get position dots underneath. The dots only show on phones
 * (CSS), where the row scrolls sideways; tapping one jumps to that card.
 */
function initSnapRows() {
  document.querySelectorAll('.snap-row').forEach((row) => {
    const cards = Array.from(row.children);
    if (row.dataset.pager || cards.length < 2) return;
    row.dataset.pager = 'true';

    const pager = document.createElement('div');
    pager.className = 'audience-pager snap-pager';
    pager.innerHTML = cards
      .map((card, i) => {
        const title = card.querySelector('h2, h3')?.textContent.trim() || `item ${i + 1}`;
        const label = `Show ${title}`.replace(/"/g, '&quot;');
        return `<button type="button" class="audience-pager__dot" aria-label="${label}" aria-current="${i === 0}"></button>`;
      })
      .join('');
    row.after(pager);
    const dots = Array.from(pager.children);

    const pad = () => parseFloat(getComputedStyle(row).scrollPaddingInlineStart) || 0;
    let ticking = false;
    const sync = () => {
      ticking = false;
      const left = row.scrollLeft + pad();
      let best = 0;
      let bestDiff = Infinity;
      cards.forEach((card, i) => {
        const diff = Math.abs(card.offsetLeft - left);
        if (diff < bestDiff) {
          bestDiff = diff;
          best = i;
        }
      });
      // At the far end the last card may not reach the snap edge; still mark it
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 2) best = cards.length - 1;
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === best)));
    };

    row.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(sync);
        }
      },
      { passive: true }
    );

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        row.scrollTo({ left: Math.max(0, cards[i].offsetLeft - pad()), behavior: still ? 'auto' : 'smooth' });
      });
    });
  });
}

export function initShell({ activePage = 'home', basePath = '.' } = {}) {
  // Page scripts render their cards right after initShell(); wire the swipe rows once they have
  queueMicrotask(initSnapRows);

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
            <img class="nav-logo__img" src="${basePath}/assets/web/devyantra-lockup-nav.png" alt="DevYantra" width="164" height="38" fetchpriority="high">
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
          <img class="nav-logo__img" src="${basePath}/assets/web/devyantra-lockup-nav.png" alt="DevYantra" width="164" height="38">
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
      // Links drop in one after another as the sheet slides down
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sheet.querySelectorAll('.mobile-sheet__link').forEach((link, i) => {
          link.animate(
            [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 240, delay: 120 + i * 45, easing: 'cubic-bezier(.34, 1.56, .64, 1)', fill: 'backwards' }
          );
        });
      }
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
              <img class="footer-lockup" src="${basePath}/assets/web/devyantra-lockup-reversed.png" alt="DevYantra — Build together, ship together." width="260" height="86" loading="lazy" decoding="async">
            </a>
            <p class="meta-text" style="color:var(--blue-soft);max-width:34ch;">
              A community hosting hackathons, workshops, and build sprints for developers and students.
            </p>
            <div class="dots" style="margin-top:12px;" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          </div>

          <div>
            <h2 class="footer-heading">Explore</h2>
            <ul class="footer-links">
              <li><a class="footer-link" href="${basePath}/">Home</a></li>
              <li><a class="footer-link" href="${basePath}/events/">Events &amp; hackathons</a></li>
              <li><a class="footer-link" href="${basePath}/community/">Community</a></li>
              <li><a class="footer-link" href="${basePath}/companies/">For companies</a></li>
              <li><a class="footer-link" href="${basePath}/about/">About</a></li>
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
        </div>

        <div class="footer-bottom">
          <span>© 2026 DevYantra · Built together, shipped together.</span>
          <button class="to-top" type="button" data-cursor-label="liftoff">
            Back to top
            <span class="to-top__pad" aria-hidden="true">
              <svg class="to-top__rocket" viewBox="0 0 160 220"><path d="M62 166H98L80 206Z" fill="#FF5A87"/><path d="M54 118C30 124 18 146 18 176C38 172 54 162 54 154Z" fill="#FFC53D"/><path d="M106 118C130 124 142 146 142 176C122 172 106 162 106 154Z" fill="#FFC53D"/><path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z" fill="#4D8DFF"/><circle cx="80" cy="96" r="19" fill="#FFF9ED"/><circle cx="80" cy="96" r="12" fill="#FF5A87"/></svg>
            </span>
          </button>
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

    // Back to top: the rocket lifts off, then the page glides up after it
    const toTop = footerMount.querySelector('.to-top');
    toTop?.addEventListener('click', () => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      toTop.classList.remove('is-launching');
      void toTop.offsetWidth;
      toTop.classList.add('is-launching');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
        // Keyboard users land back at the top of the page, not on a button far below
        headerMount?.querySelector('.nav-logo')?.focus({ preventScroll: true });
      }, still ? 0 : 260);
    });
  }

  initCursorSystem();
  initMotion();
}
