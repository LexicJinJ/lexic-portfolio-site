(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const video = document.querySelector('.motion-record video');
  const soundToggle = document.querySelector('.sound-toggle');
  const soundLabel = document.querySelector('.sound-label');
  const voiceScene = document.querySelector('.voice');
  const closeMotion = document.querySelector('.close-motion');
  const characterVideos = [...document.querySelectorAll('.fall-character')];
  let playbackBusy = false;

  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const smoothstep = (a, b, value) => {
    const t = clamp((value - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  function updateScenes() {
    const viewport = innerHeight;
    scenes.forEach((scene) => {
      const rect = scene.getBoundingClientRect();
      const travel = Math.max(1, scene.offsetHeight - viewport);
      const progress = clamp(-rect.top / travel);
      const visibility = clamp(1 - Math.abs(rect.top + rect.height / 2 - viewport / 2) / (viewport * 1.2));
      scene.style.setProperty('--p', progress.toFixed(4));
      scene.style.setProperty('--v', visibility.toFixed(4));

      scene.querySelectorAll('.timed').forEach((item) => {
        const start = Number(item.dataset.start || 0);
        const end = Number(item.dataset.end || 1);
        const fadeSpan = Math.min(.09, (end - start) * .3);
        const life = Math.min(
          smoothstep(start, start + fadeSpan, progress),
          1 - smoothstep(end - fadeSpan, end, progress)
        );
        item.style.setProperty('--life', clamp(life).toFixed(3));
      });
    });
  }

  if (video && soundToggle) {
    const metadataReady = video.readyState >= 1
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          video.addEventListener('loadedmetadata', resolve, { once: true });
          video.addEventListener('error', reject, { once: true });
        });

    const closeVideo = () => {
      video.pause();
      try { video.currentTime = 0; } catch {}
      voiceScene.classList.remove('is-video-playing');
      playbackBusy = false;
      soundToggle.disabled = false;
      soundToggle.setAttribute('aria-pressed', 'false');
      soundLabel.textContent = 'Play motion study with sound';
    };

    soundToggle.addEventListener('click', async () => {
      if (playbackBusy || !video.paused) return;
      playbackBusy = true;
      soundToggle.disabled = true;
      video.pause();
      try {
        await metadataReady;
      } catch {
        closeVideo();
        soundLabel.textContent = 'Video unavailable';
        return;
      }
      try { video.currentTime = 0; } catch {}
      video.muted = false;
      voiceScene.classList.add('is-video-playing');
      try {
        await video.play();
        soundToggle.setAttribute('aria-pressed', 'true');
        soundLabel.textContent = 'Motion study playing';
      } catch {
        closeVideo();
        soundLabel.textContent = 'Video unavailable';
      }
    });

    closeMotion?.addEventListener('click', closeVideo);
    video.addEventListener('ended', closeVideo);
    video.addEventListener('error', closeVideo);
  }

  const preservationScene = document.querySelector('.preservation');
  if (preservationScene) {
    characterVideos.forEach((character) => {
      character.pause();
      try { character.currentTime = 0; } catch {}
      character.addEventListener('animationend', async (event) => {
        if (!event.animationName.startsWith('drop')) return;
        try {
          character.currentTime = 0;
          await character.play();
        } catch {}
      });
    });

    const characterObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        characterVideos.forEach((character) => {
          character.pause();
          try { character.currentTime = 0; } catch {}
        });
        preservationScene.classList.add('characters-active');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          characterVideos.forEach((character) => character.play().catch(() => {}));
        }
        observer.disconnect();
      }
    }, { threshold: .12 });
    characterObserver.observe(preservationScene);
  }

  addEventListener('scroll', updateScenes, { passive: true });
  addEventListener('resize', updateScenes);
  updateScenes();
})();
