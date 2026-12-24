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

  // Eye tracking across all visible character SVGs. Measures everything first and returns
  // the writes, so the browser lays the page out once per frame instead of once per eye.
  const measureCharacterEyes = () => {
    const writes = [];
    if (reduced || !hasMoved) return writes;
    const vh = window.innerHeight;
    const pupils = document.querySelectorAll('[data-pupil]');
    for (let i = 0; i < pupils.length; i++) {
      const pupil = pupils[i];
      const rect = pupil.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -40 || rect.top > vh + 40) continue;
      const dx = pointerX - (rect.left + rect.width / 2);
      const dy = pointerY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = parseFloat(pupil.getAttribute('data-max') || '3.5');
      const factor = Math.min(1, dist / 180) * maxShift;
      writes.push([pupil, `translate(${((dx / dist) * factor).toFixed(2)}px, ${((dy / dist) * factor).toFixed(2)}px)`]);
    }

    const faceGroups = document.querySelectorAll('[data-face-gaze]');
    for (let i = 0; i < faceGroups.length; i++) {
      const grp = faceGroups[i];
      const rect = grp.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -40 || rect.top > vh + 40) continue;
      const dx = pointerX - (rect.left + rect.width / 2);
      const dy = pointerY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const factor = Math.min(1, dist / 220) * 3.5;
      writes.push([grp, `translate(${((dx / dist) * factor).toFixed(2)}px, ${((dy / dist) * factor).toFixed(2)}px)`]);
    }
    return writes;
  };

  // Interlocking gear rotation coupled to scroll + cursor proximity
  let gearCursorImpulse = 0;
  let lastPointerX = pointerX;
  let lastPointerY = pointerY;

  // Frame scheduling: work is flagged as dirty and done once on the next frame
  let rafId = 0;
  let lastMove = 0;
  let eyesDirty = false;
  let gearsDirty = false;
  let metaDirty = false;
  const wake = () => {
    if (!reduced && !rafId) rafId = requestAnimationFrame(tick);
  };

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
        gearsDirty = true;
      }

      updateCursorMeta(e.target);
      updateMagnetic(e);
      lastMove = performance.now();
      eyesDirty = true;
      wake();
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

  // Scrolling moves the page under a still cursor: turn the gears, re-aim the eyes and
  // re-read what the cursor is over (all on the next frame, never per scroll event)
  window.addEventListener(
    'scroll',
    () => {
      gearsDirty = true;
      eyesDirty = true;
      metaDirty = true;
      wake();
    },
    { passive: true }
  );

  // One shared loop for the ring, eyes and gears. It sleeps whenever nothing is moving,
  // so an idle page costs no work at all.
  const tick = (now) => {
    rafId = 0;
    let again = false;

    // Reads first
    const under = metaDirty && layer && hasMoved ? document.elementFromPoint(pointerX, pointerY) : null;
    metaDirty = false;
    const ringW = ring && hasMoved ? ring.offsetWidth || 34 : 0;
    const ringH = ring && hasMoved ? ring.offsetHeight || 34 : 0;
    const eyeWrites = eyesDirty ? measureCharacterEyes() : null;
    eyesDirty = false;

    // Then writes
    if (under) updateCursorMeta(under);
    if (gearsDirty) {
      gearsDirty = false;
      updateGears();
    }
    if (ring && hasMoved) {
      const dx = pointerX - ringX;
      const dy = pointerY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;
      const speed = Math.hypot(dx, dy);
      ringRot = (ringRot + Math.min(speed * 0.12, 3)) % 360;
      const sq = layer.dataset.mode === 'hover' || layer.dataset.mode === 'drag';
      ring.style.transform = `translate3d(${(ringX - ringW / 2).toFixed(1)}px, ${(ringY - ringH / 2).toFixed(1)}px, 0) rotate(${sq ? ringRot.toFixed(1) : 0}deg)`;
      if (labelEl) {
        labelEl.style.transform = `translate3d(${(ringX + 18).toFixed(1)}px, ${(ringY - 32).toFixed(1)}px, 0)`;
      }
      // Keep going until the ring catches up, plus a moment for its size transition
      if (speed > 0.15 || now - lastMove < 350) again = true;
    }
    if (eyeWrites) {
      for (let i = 0; i < eyeWrites.length; i++) eyeWrites[i][0].style.transform = eyeWrites[i][1];
    }

    if (again) wake();
  };

  if (!reduced) {
    gearsDirty = true;
    wake();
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

  // The spring loop only runs while something is moving and the stage is on screen
  let stageRaf = 0;
  let stageVisible = true;
  const wakeStage = () => {
    if (!reduced && !stageRaf && stageVisible && !document.hidden) stageRaf = requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      stageVisible = entry.isIntersecting;
      if (stageVisible) wakeStage();
    }).observe(stageEl);
  }
  document.addEventListener('visibilitychange', wakeStage);

  // The one hero moment (Section 12): noise squiggles resolve first, then the four
  // shapes fly into place, then the gears. Each node is held off-stage until its turn.
  stageEl.classList.add('is-live');
  if (!reduced) {
    nodes.forEach((node, i) => {
      const s = state.get(node);
      const isNoise = node.classList.contains('yantra-node--noise');
      const angle = Math.random() * Math.PI * 2;
      const dist = isNoise ? 50 + Math.random() * 70 : 120 + Math.random() * 90;
      s.x = Math.cos(angle) * dist;
      s.y = Math.sin(angle) * dist * 0.7 + (isNoise ? 0 : 50);
      s.rot += (i % 2 ? 1 : -1) * (isNoise ? 70 : 40);
      s.entering = true;
      setTimeout(() => {
        s.entering = false;
        wakeStage();
      }, 120 + i * 45);
    });
  }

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
    wakeStage();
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
      wakeStage();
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

  let wasInside = false;
  window.addEventListener('pointermove', (e) => {
    if (draggingNode) {
      const s = state.get(draggingNode);
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      movedDistance = Math.max(movedDistance, Math.hypot(dx, dy));
      const limitX = Math.max(85, stageEl.clientWidth * 0.34);
      const limitY = Math.max(85, stageEl.clientHeight * 0.32);
      s.dragX = Math.max(-limitX, Math.min(limitX, dragBaseX + dx));
      s.dragY = Math.max(-limitY, Math.min(limitY, dragBaseY + dy));
      wakeStage();
      return;
    }

    // Nothing to do when the stage is scrolled away
    if (reduced || !stageVisible) return;

    const rect = stageEl.getBoundingClientRect();

    const inside =
      e.clientX >= rect.left - 30 &&
      e.clientX <= rect.right + 30 &&
      e.clientY >= rect.top - 30 &&
      e.clientY <= rect.bottom + 30;

    // Far from the stage and already resting: skip the per-shape work entirely
    if (!inside && !wasInside) return;
    wasInside = inside;
    wakeStage();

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
        wakeStage();
      }, 240);
    }
    draggingNode = null;
    wakeStage();
  });

  // Gentle spring simulation. Stops itself once every shape has settled.
  function step() {
    stageRaf = 0;
    if (document.hidden || !stageVisible) return;
    let moving = Boolean(draggingNode);
    nodes.forEach((node) => {
      const s = state.get(node);
      if (s.entering) {
        moving = true;
      } else {
        const goalX = s.targetX + s.dragX;
        const goalY = s.targetY + s.dragY;
        const ease = draggingNode === node ? 0.35 : 0.14;
        const dx = goalX - s.x;
        const dy = goalY - s.y;
        const dr = s.targetRot - s.rot;
        if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08 || Math.abs(dr) > 0.08) {
          moving = true;
          s.x += dx * ease;
          s.y += dy * ease;
          s.rot += dr * 0.14;
        } else {
          s.x = goalX;
          s.y = goalY;
          s.rot = s.targetRot;
        }
      }

      if (s.entering) {
        node.style.opacity = '0';
      } else if (node.classList.contains('yantra-node--noise') && assembled) {
        node.style.opacity = '0.22';
      } else {
        node.style.opacity = '';
      }

      if (!node.hasAttribute('data-gear')) {
        node.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.rot.toFixed(1)}deg)`;
      }
    });
    if (moving) wakeStage();
  }

  wakeStage();
}
