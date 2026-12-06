// DevYantra — Cursor-Interactive Physics, Eye Tracking, Magnetic UI & Yantra Stage

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const ACCENT_HEX = ['#FF5A87', '#FFC53D', '#4D8DFF', '#3FDC96'];

/**
 * Spawn a tiny crisp flat 4-shape geometric burst at (x, y)
 */
export function spawnSparkBurst(x, y, count = 4) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'cursor-spark';
    const color = ACCENT_HEX[i % ACCENT_HEX.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 24 + Math.random() * 24;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const shapeIdx = i % 4;

    if (shapeIdx === 0) {
      el.style.borderRadius = '50%';
      el.style.background = color;
    } else if (shapeIdx === 1) {
      el.style.borderRadius = '2px 100% 2px 2px';
      el.style.background = color;
    } else if (shapeIdx === 2) {
      el.style.borderRadius = '28%';
      el.style.background = color;
    } else {
      el.style.background = 'transparent';
      el.innerHTML = `<svg width="12" height="12" viewBox="0 0 20 20"><polygon points="10,2 18,18 2,18" fill="${color}" stroke="${color}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    }

    el.style.left = `${x - 6}px`;
    el.style.top = `${y - 6}px`;
    document.body.appendChild(el);

    const anim = el.animate(
      [
        { transform: 'translate(0, 0) scale(0.9) rotate(0deg)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0.2) rotate(${90 + i * 45}deg)`, opacity: 0 }
      ],
      { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'forwards' }
    );
    anim.onfinish = () => el.remove();
  }
}

/**
 * Initialize custom minimalist tactile cursor, magnetic controls, eye tracking, and interlocking gears.
 */
export function initCursorSystem() {
  const reduced = prefersReducedMotion();
  const fine = hasFinePointer();

  let pointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.35;
  let hasMoved = false;

  // Custom cursor DOM elements (desktop fine pointer only)
  let layer = null;
  let dot = null;
  let ring = null;
  let labelEl = null;

  let ringX = pointerX;
  let ringY = pointerY;
  let ringRot = 0;

  if (fine && !reduced) {
    document.documentElement.classList.add('has-custom-cursor');
    layer = document.createElement('div');
    layer.className = 'dy-cursor-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `
      <div class="dy-cursor-ring"></div>
      <div class="dy-cursor-dot"></div>
      <div class="dy-cursor-label"></div>
    `;
    document.body.appendChild(layer);
    dot = layer.querySelector('.dy-cursor-dot');
    ring = layer.querySelector('.dy-cursor-ring');
    labelEl = layer.querySelector('.dy-cursor-label');
  }

  // Magnetic targets setup
  const updateMagnetic = (e) => {
    if (reduced || !fine) return;
    const magnet = e.target.closest?.('[data-magnetic]');
    document.querySelectorAll('[data-magnetic].is-magnet-active').forEach((el) => {
      if (el !== magnet) {
        el.classList.remove('is-magnet-active');
        el.style.transform = '';
      }
    });
    if (magnet) {
      const rect = magnet.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-7, Math.min(7, (e.clientX - cx) * 0.16));
      const dy = Math.max(-7, Math.min(7, (e.clientY - cy) * 0.16));
      magnet.classList.add('is-magnet-active');
      magnet.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }
  };

  // Track cursor state for custom reticle
  const updateCursorMeta = (target) => {
    if (!layer || !target) return;
    const isInput = target.closest('input, textarea, select');
    layer.dataset.input = isInput ? 'true' : 'false';

    const onInk = target.closest('.section--ink, .site-footer, .on-ink');
    layer.dataset.surface = onInk ? 'ink' : 'cream';

    const interactive = target.closest(
      '[data-cursor-label], [data-cursor-accent], .btn, .round-btn, .filter-pill, .event-card, .audience-card, .project-card, .yantra-node--shape, a, button'
    );

    if (interactive) {
      if (interactive.matches('.btn, .round-btn, .filter-pill')) {
        layer.dataset.mode = 'button';
      } else if (interactive.matches('.yantra-node--shape')) {
        layer.dataset.mode = 'drag';
      } else {
        layer.dataset.mode = 'hover';
      }

      const accent = interactive.getAttribute('data-cursor-accent') || '';
      layer.dataset.accent = accent;

      const label = interactive.getAttribute('data-cursor-label');
      if (label) {
        labelEl.textContent = label;
        layer.dataset.hasLabel = 'true';
      } else {
        layer.dataset.hasLabel = 'false';
      }
    } else {
      layer.dataset.mode = 'default';
      layer.dataset.accent = '';
      layer.dataset.hasLabel = 'false';
    }
  };

  // Eye tracking across all visible character SVGs
  const updateCharacterEyes = () => {
    if (reduced || !hasMoved) return;
    const pupils = document.querySelectorAll('[data-pupil]');
    for (let i = 0; i < pupils.length; i++) {
      const pupil = pupils[i];
      const rect = pupil.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -40 || rect.top > window.innerHeight + 40) continue;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointerX - cx;
      const dy = pointerY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = parseFloat(pupil.getAttribute('data-max') || '3.5');
      const factor = Math.min(1, dist / 180) * maxShift;
      const ox = (dx / dist) * factor;
      const oy = (dy / dist) * factor;
      pupil.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
    }

    const faceGroups = document.querySelectorAll('[data-face-gaze]');
    for (let i = 0; i < faceGroups.length; i++) {
      const grp = faceGroups[i];
      const rect = grp.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -40 || rect.top > window.innerHeight + 40) continue;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointerX - cx;
      const dy = pointerY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const factor = Math.min(1, dist / 220) * 3.5;
      grp.style.transform = `translate(${((dx / dist) * factor).toFixed(2)}px, ${((dy / dist) * factor).toFixed(2)}px)`;
    }
  };

  // Interlocking gear rotation coupled to scroll + cursor proximity
  let gearCursorImpulse = 0;
  let lastPointerX = pointerX;
  let lastPointerY = pointerY;

  const updateGears = () => {
    if (reduced) return;
    const scrollAngle = window.scrollY * 0.14;
    const gears = document.querySelectorAll('[data-gear]');
    for (let i = 0; i < gears.length; i++) {
      const gear = gears[i];
      const ratio = parseFloat(gear.getAttribute('data-gear-ratio') || '1');
      const angle = (scrollAngle + gearCursorImpulse) * ratio;
      gear.style.transform = `rotate(${angle.toFixed(1)}deg)`;
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      const vx = e.clientX - lastPointerX;
      const vy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      pointerX = e.clientX;
      pointerY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        ringX = pointerX;
        ringY = pointerY;
        document.documentElement.classList.add('cursor-visible');
      }

      if (dot) {
        dot.style.transform = `translate3d(${pointerX - 5}px, ${pointerY - 5}px, 0)`;
      }

      // Add subtle gear turn when cursor hovers near a gear container
      if (e.target.closest?.('[data-gear-cluster]')) {
        gearCursorImpulse += (vx + vy) * 0.35;
        updateGears();
      }

      updateCursorMeta(e.target);
      updateMagnetic(e);
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (layer) layer.dataset.pressed = 'true';
      if (e.target.closest?.('.btn--primary, .btn--on-ink, .round-btn')) {
        spawnSparkBurst(e.clientX, e.clientY, 4);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      if (layer) layer.dataset.pressed = 'false';
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    document.documentElement.classList.remove('cursor-visible');
  });

  document.addEventListener('mouseenter', () => {
    if (hasMoved) document.documentElement.classList.add('cursor-visible');
  });

  window.addEventListener('scroll', updateGears, { passive: true });

  // Single shared RAF loop for ring follow + eyes
  let rafId = 0;
  const tick = () => {
    if (!document.hidden) {
      if (ring && hasMoved) {
        const dx = pointerX - ringX;
        const dy = pointerY - ringY;
        ringX += dx * 0.2;
        ringY += dy * 0.2;
        const speed = Math.hypot(dx, dy);
        ringRot = (ringRot + Math.min(speed * 0.12, 3)) % 360;
        const w = ring.offsetWidth || 34;
        const h = ring.offsetHeight || 34;
        const sq = layer.dataset.mode === 'hover' || layer.dataset.mode === 'drag';
        ring.style.transform = `translate3d(${(ringX - w / 2).toFixed(1)}px, ${(ringY - h / 2).toFixed(1)}px, 0) rotate(${sq ? ringRot.toFixed(1) : 0}deg)`;

        if (labelEl) {
          labelEl.style.transform = `translate3d(${(ringX + 18).toFixed(1)}px, ${(ringY - 32).toFixed(1)}px, 0)`;
        }
      }
      updateCharacterEyes();
    }
    rafId = requestAnimationFrame(tick);
  };

  if (!reduced) {
    updateGears();
    rafId = requestAnimationFrame(tick);
  }

  return () => cancelAnimationFrame(rafId);
}

/**
 * Interactive Hero "Noise -> Machine -> Reality" Playground (#yantra-stage)
 */
export function initHeroYantraStage(stageEl, toggleBtns = []) {
  if (!stageEl) return;
  const reduced = prefersReducedMotion();

  // Four core shapes + noise squiggles + gears
  // Coordinates are relative percentages inside stageEl (width ~ 480, height ~ 490)
  const nodes = Array.from(stageEl.querySelectorAll('.yantra-node'));
  let assembled = false;
  let draggingNode = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseX = 0;
  let dragBaseY = 0;
  let lastSparkTime = 0;

  // Per-node spring state
  const state = new Map();
  nodes.forEach((node) => {
    state.set(node, {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: parseFloat(node.dataset.baseRot || '0'),
      targetX: 0,
      targetY: 0,
      targetRot: parseFloat(node.dataset.baseRot || '0'),
      dragX: 0,
      dragY: 0
    });
  });

  const setAssembled = (nextState, fromClick = false) => {
    assembled = nextState;
    stageEl.dataset.assembled = String(assembled);

    const hintBtn = stageEl.querySelector('.yantra-stage__hint');
    if (hintBtn) {
      hintBtn.dataset.assembled = String(assembled);
      hintBtn.innerHTML = assembled
        ? `<span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Machine assembled · click to scatter`
        : `<span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Drag shapes or assemble machine`;
    }

    toggleBtns.forEach((b) => {
      b.setAttribute('aria-pressed', String(assembled));
    });

    nodes.forEach((node) => {
      const s = state.get(node);
      s.dragX = 0;
      s.dragY = 0;
      if (assembled && node.hasAttribute('data-grid-row')) {
        const row = parseInt(node.dataset.gridRow, 10);
        const col = parseInt(node.dataset.gridCol, 10);
        const cellSize = node.offsetWidth || 126;
        const gap = cellSize < 110 ? 10 : 14;
        const totalSize = cellSize * 2 + gap;
        const originX = (stageEl.clientWidth - totalSize) / 2;
        const originY = (stageEl.clientHeight - totalSize) / 2 - 18;
        const targetLeft = originX + col * (cellSize + gap);
        const targetTop = originY + row * (cellSize + gap);
        s.targetX = targetLeft - node.offsetLeft;
        s.targetY = targetTop - node.offsetTop;
        s.targetRot = parseFloat(node.dataset.snapRot || '0');
      } else {
        s.targetX = 0;
        s.targetY = 0;
        s.targetRot = parseFloat(node.dataset.baseRot || '0');
      }
    });

    if (fromClick) {
      const rect = stageEl.getBoundingClientRect();
      spawnSparkBurst(rect.left + rect.width * 0.55, rect.top + rect.height * 0.48, 6);
    }
  };

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => setAssembled(!assembled, true));
  });

  const hintBtn = stageEl.querySelector('.yantra-stage__hint');
  if (hintBtn) {
    hintBtn.addEventListener('click', () => setAssembled(!assembled, true));
  }

  // Pointer drag + touch tap interaction for core 4 shapes
  let movedDistance = 0;

  nodes.forEach((node) => {
    if (!node.classList.contains('yantra-node--shape')) return;

    node.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (assembled) setAssembled(false, false);
      draggingNode = node;
      movedDistance = 0;
      const s = state.get(node);
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragBaseX = s.dragX;
      dragBaseY = s.dragY;
      node.setPointerCapture?.(e.pointerId);
      node.style.zIndex = '10';
    });
  });

  // Tap/click gears to spin + burst
  const gearCluster = stageEl.querySelector('.yantra-node--gear');
  gearCluster?.addEventListener('click', (e) => {
    const r = gearCluster.getBoundingClientRect();
    spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 4);
    gearCluster.querySelectorAll('[data-gear]').forEach((g) => {
      const ratio = parseFloat(g.dataset.gearRatio || '1');
      const cur = parseFloat((g.style.transform.match(/-?\d+(\.\d+)?/) || ['0'])[0]);
      g.style.transition = 'transform 0.45s cubic-bezier(.34, 1.56, .64, 1)';
      g.style.transform = `rotate(${(cur + 90 * ratio).toFixed(1)}deg)`;
      setTimeout(() => {
        g.style.transition = '';
      }, 460);
    });
  });

  window.addEventListener('pointermove', (e) => {
    const rect = stageEl.getBoundingClientRect();

    if (draggingNode) {
      const s = state.get(draggingNode);
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      movedDistance = Math.max(movedDistance, Math.hypot(dx, dy));
      const limitX = Math.max(85, stageEl.clientWidth * 0.34);
      const limitY = Math.max(85, stageEl.clientHeight * 0.32);
      s.dragX = Math.max(-limitX, Math.min(limitX, dragBaseX + dx));
      s.dragY = Math.max(-limitY, Math.min(limitY, dragBaseY + dy));
      return;
    }

    if (reduced) return;

    const inside =
      e.clientX >= rect.left - 30 &&
      e.clientX <= rect.right + 30 &&
      e.clientY >= rect.top - 30 &&
      e.clientY <= rect.bottom + 30;

    // Velocity spark inside hero stage
    if (inside && Date.now() - lastSparkTime > 120) {
      const speed = Math.abs(e.movementX || 0) + Math.abs(e.movementY || 0);
      if (speed > 26) {
        lastSparkTime = Date.now();
        spawnSparkBurst(e.clientX, e.clientY, 2);
      }
    }

    nodes.forEach((node) => {
      const s = state.get(node);
      if (!inside || assembled) {
        if (!assembled) {
          s.targetX = 0;
          s.targetY = 0;
          s.targetRot = parseFloat(node.dataset.baseRot || '0');
        }
        return;
      }

      const nr = node.getBoundingClientRect();
      const nx = nr.left + nr.width / 2;
      const ny = nr.top + nr.height / 2;
      const dx = nx - e.clientX;
      const dy = ny - e.clientY;
      const dist = Math.hypot(dx, dy) || 1;

      if (node.classList.contains('yantra-node--noise')) {
        // Noise squiggles scatter gently away from cursor
        const radius = 170;
        if (dist < radius) {
          const push = ((radius - dist) / radius) * 34;
          s.targetX = (dx / dist) * push;
          s.targetY = (dy / dist) * push;
          s.targetRot = parseFloat(node.dataset.baseRot || '0') + (dx > 0 ? 12 : -12);
        } else {
          s.targetX = 0;
          s.targetY = 0;
          s.targetRot = parseFloat(node.dataset.baseRot || '0');
        }
      } else if (node.classList.contains('yantra-node--shape')) {
        // Core shapes lean warmly toward the cursor
        const radius = 240;
        if (dist < radius) {
          const pull = ((radius - dist) / radius) * 14;
          s.targetX = (-dx / dist) * pull;
          s.targetY = (-dy / dist) * pull;
          s.targetRot = parseFloat(node.dataset.baseRot || '0') + (-dx / radius) * 9;
        } else {
          s.targetX = 0;
          s.targetY = 0;
          s.targetRot = parseFloat(node.dataset.baseRot || '0');
        }
      }
    });
  });

  window.addEventListener('pointerup', () => {
    if (!draggingNode) return;
    const node = draggingNode;
    node.style.zIndex = '';
    if (movedDistance < 8) {
      const s = state.get(node);
      const r = node.getBoundingClientRect();
      spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 4);
      s.targetRot = parseFloat(node.dataset.baseRot || '0') + (Math.random() > 0.5 ? 18 : -18);
      setTimeout(() => {
        if (!assembled) s.targetRot = parseFloat(node.dataset.baseRot || '0');
      }, 240);
    }
    draggingNode = null;
  });

  // Gentle spring simulation loop
  const step = () => {
    if (!document.hidden) {
      nodes.forEach((node) => {
        const s = state.get(node);
        const goalX = s.targetX + s.dragX;
        const goalY = s.targetY + s.dragY;
        const ease = draggingNode === node ? 0.35 : 0.14;
        s.x += (goalX - s.x) * ease;
        s.y += (goalY - s.y) * ease;
        s.rot += (s.targetRot - s.rot) * 0.14;

        if (node.classList.contains('yantra-node--noise') && assembled) {
          node.style.opacity = '0.22';
        } else {
          node.style.opacity = '';
        }

        if (!node.hasAttribute('data-gear')) {
          node.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.rot.toFixed(1)}deg)`;
        }
      });
    }
    requestAnimationFrame(step);
  };

  if (!reduced) {
    requestAnimationFrame(step);
  }
}
