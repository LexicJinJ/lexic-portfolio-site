(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const fragments = [...document.querySelectorAll('.sensory-fragment')];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointer = { x: -1000, y: -1000 };

  const states = new Map(fragments.map((fragment, index) => [
    fragment,
    {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      speed: .000055 + (index % 4) * .000009,
      phase: index * 1.77,
      proximity: 0,
      resumeAt: 0
    }
  ]));

  const smoothstep = (edge0, edge1, value) => {
    const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  function updateScrollState() {
    const vh = innerHeight;
    scenes.forEach((scene) => {
      const rect = scene.getBoundingClientRect();
      const travel = Math.max(1, scene.offsetHeight - vh);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      const visibility = Math.max(0, Math.min(1, 1 - Math.abs(rect.top + rect.height / 2 - vh / 2) / (vh * 1.08)));
      scene.style.setProperty('--scene-progress', progress.toFixed(4));
      scene.style.setProperty('--scene-visibility', visibility.toFixed(4));

      scene.querySelectorAll('.sensory-fragment').forEach((fragment) => {
        const start = Number(fragment.dataset.start);
        const end = Number(fragment.dataset.end);
        const fade = Math.min(
          smoothstep(start, start + .07, progress),
          1 - smoothstep(end - .08, end, progress)
        );
        fragment.style.setProperty('--life', Math.max(0, fade).toFixed(3));
      });
    });
  }

  function updateFragments(time) {
    fragments.forEach((fragment) => {
      const state = states.get(fragment);
      const rect = fragment.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distance = Math.hypot(pointer.x - cx, pointer.y - cy);
      const near = Math.max(0, Math.min(1, 1 - distance / 150));

      if (near > .1) {
        state.resumeAt = time + 650;
        state.proximity += (near - state.proximity) * .055;
      } else if (time > state.resumeAt) {
        state.proximity += (0 - state.proximity) * .018;
      }

      const motion = reduceMotion ? 0 : 1 - state.proximity;
      const dx = Number(fragment.dataset.driftX || 20);
      const dy = Number(fragment.dataset.driftY || -20);
      const wave = time * state.speed + state.phase;
      state.targetX = Math.sin(wave) * dx;
      state.targetY = Math.sin(wave * .73 + 1.2) * dy;
      state.x += (state.targetX - state.x) * .0065 * motion;
      state.y += (state.targetY - state.y) * .0065 * motion;

      fragment.style.setProperty('--drift-current-x', `${state.x.toFixed(2)}px`);
      fragment.style.setProperty('--drift-current-y', `${state.y.toFixed(2)}px`);
      fragment.style.setProperty('--hover-scale', (1 + state.proximity * .04).toFixed(3));
      fragment.style.setProperty('--hover-rotate', `${(state.proximity * (2.4 + (state.phase % 1.4))).toFixed(2)}deg`);
    });

    requestAnimationFrame(updateFragments);
  }

  addEventListener('pointermove', (event) => {
    pointer = { x: event.clientX, y: event.clientY };
  }, { passive: true });

  addEventListener('pointerleave', () => {
    pointer = { x: -1000, y: -1000 };
  });

  addEventListener('scroll', updateScrollState, { passive: true });
  addEventListener('resize', updateScrollState);
  updateScrollState();
  requestAnimationFrame(updateFragments);
})();
