const cursor = document.querySelector('.cursor');
const hoverTargets = document.querySelectorAll('.hover-target');
const viewTargets = document.querySelectorAll('.view-target');
const video = document.querySelector('#hero-character');
const path = document.querySelector('#character-path');
const shell = document.querySelector('#character-shell');
const label = document.querySelector('#behaviour-label');
const exhibition = document.querySelector('.exhibition');
const exhibitionObjects = [...document.querySelectorAll('.exhibition-object')];
const exhibitionProgress = document.querySelector('#exhibition-progress');
const exhibitionCount = document.querySelector('#exhibition-count');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Character behaviour controls -------------------------------------------------
   All positions are percentages within the RIGHT-SIDE character zone.
   The full loop is 18.2 seconds and never crosses into the title-reading area.
*/
const BEHAVIOUR = {
  loopDuration: 18200,
  walkCycle: { start: 0.18, end: 2.55, idleFrame: 2.55 },
  phases: [
    { name: 'ENTERING',      start: 0,     end: 4200,  from: 102, to: 58, walking: true,  facing: 1 },
    { name: 'IDLE',          start: 4200,  end: 6500,  from: 58,  to: 58, walking: false, facing: 1 },
    { name: 'WALKING',       start: 6500,  end: 8800,  from: 58,  to: 46, walking: true,  facing: 1 },
    { name: 'LOOKING BACK',  start: 8800,  end: 10000, from: 46,  to: 46, walking: false, facing: -1 },
    { name: 'IDLE',          start: 10000, end: 11600, from: 46,  to: 46, walking: false, facing: -1 },
    { name: 'WALKING',       start: 11600, end: 14400, from: 46,  to: 67, walking: true,  facing: -1 },
    { name: 'IDLE',          start: 14400, end: 15800, from: 67,  to: 67, walking: false, facing: -1 },
    { name: 'TURNING',       start: 15800, end: 16600, from: 67,  to: 67, walking: false, facing: 1 },
    { name: 'WALKING',       start: 16600, end: 18200, from: 67,  to: 56, walking: true,  facing: 1 }
  ]
};

let behaviourStart = performance.now();
let pausedAt = 0;
let accumulatedPause = 0;
let hoverHold = false;
let activePhaseName = '';
let videoMode = '';

const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function setVideoMode(mode) {
  if (!video || videoMode === mode) return;
  videoMode = mode;

  if (mode === 'walk') {
    shell.classList.remove('is-idle');
    if (video.currentTime < BEHAVIOUR.walkCycle.start || video.currentTime > BEHAVIOUR.walkCycle.end) {
      video.currentTime = BEHAVIOUR.walkCycle.start;
    }
    video.playbackRate = 0.82;
    video.play().catch(() => {});
  } else {
    video.pause();
    video.currentTime = BEHAVIOUR.walkCycle.idleFrame;
    shell.classList.add('is-idle');
  }
}

function updateWalkCycle() {
  if (!video || videoMode !== 'walk') return;
  if (video.currentTime >= BEHAVIOUR.walkCycle.end || video.ended) {
    video.currentTime = BEHAVIOUR.walkCycle.start;
    video.play().catch(() => {});
  }
}

function applyPhase(phase, localTime) {
  const duration = Math.max(1, phase.end - phase.start);
  const progress = Math.min(1, Math.max(0, localTime / duration));
  const x = phase.from + (phase.to - phase.from) * easeInOut(progress);

  path.style.setProperty('--character-x', `${x}%`);
  shell.style.setProperty('--character-facing', phase.facing);

  if (activePhaseName !== phase.name) {
    activePhaseName = phase.name;
    label.textContent = phase.name;
  }

  setVideoMode(phase.walking ? 'walk' : 'idle');
}

function characterLoop(now) {
  if (!path || !shell || !video) return;

  if (hoverHold) {
    setVideoMode('idle');
    label.textContent = 'IDLE / READY';
    requestAnimationFrame(characterLoop);
    return;
  }

  const elapsed = (now - behaviourStart - accumulatedPause) % BEHAVIOUR.loopDuration;
  const phase = BEHAVIOUR.phases.find(item => elapsed >= item.start && elapsed < item.end) || BEHAVIOUR.phases[0];
  applyPhase(phase, elapsed - phase.start);
  requestAnimationFrame(characterLoop);
}

function beginBehaviour() {
  if (!video || prefersReducedMotion) {
    path?.style.setProperty('--character-x', '58%');
    shell?.classList.add('is-idle');
    label.textContent = 'IDLE';
    return;
  }
  video.currentTime = BEHAVIOUR.walkCycle.start;
  requestAnimationFrame(characterLoop);
}

video?.addEventListener('timeupdate', updateWalkCycle);
video?.addEventListener('loadedmetadata', beginBehaviour, { once: true });
if (video?.readyState >= 1) beginBehaviour();

/* Hover means: stop travelling, hold an idle state, reserve future interaction. */
shell?.addEventListener('mouseenter', () => {
  if (prefersReducedMotion || hoverHold) return;
  hoverHold = true;
  pausedAt = performance.now();
  shell.classList.add('is-hovered');
});

shell?.addEventListener('mouseleave', () => {
  if (!hoverHold) return;
  accumulatedPause += performance.now() - pausedAt;
  hoverHold = false;
  shell.classList.remove('is-hovered');
});

let mouseX = innerWidth / 2, mouseY = innerHeight / 2, cursorX = mouseX, cursorY = mouseY;
function animateCursor() {
  cursorX += (mouseX - cursorX) * .16;
  cursorY += (mouseY - cursorY) * .16;
  if (cursor) cursor.style.transform = `translate(${cursorX}px,${cursorY}px) translate(-50%,-50%)`;
  requestAnimationFrame(animateCursor);
}
if (matchMedia('(pointer:fine)').matches && cursor) {
  addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  animateCursor();
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });
  viewTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-view'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-view'));
  });
  shell?.addEventListener('mouseenter', () => {
    cursor.classList.add('is-character');
    cursor.querySelector('span').textContent = 'HELLO';
  });
  shell?.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-character');
    cursor.querySelector('span').textContent = 'ENTER';
  });
}

function updateExhibition() {
  if (!exhibition) return;

  const rect = exhibition.getBoundingClientRect();
  const travel = Math.max(1, rect.height - innerHeight * .15);
  const progress = Math.min(1, Math.max(0, (innerHeight * .86 - rect.top) / travel));
  let visibleCount = 0;

  exhibitionObjects.forEach(object => {
    const revealAt = Number(object.dataset.reveal || 0);
    const isPresent = progress >= revealAt;
    object.classList.toggle('is-present', isPresent);
    if (isPresent) visibleCount += 1;
  });

  if (exhibitionProgress) exhibitionProgress.style.transform = `scaleX(${progress})`;
  if (exhibitionCount && visibleCount > 0) {
    exhibitionCount.textContent = `${String(visibleCount).padStart(2, '0')} ${visibleCount === 1 ? 'object' : 'objects'} present`;
  }
}

let exhibitionTicking = false;
function requestExhibitionUpdate() {
  if (exhibitionTicking) return;
  exhibitionTicking = true;
  requestAnimationFrame(() => {
    updateExhibition();
    exhibitionTicking = false;
  });
}

addEventListener('scroll', requestExhibitionUpdate, { passive: true });
addEventListener('resize', requestExhibitionUpdate);
updateExhibition();
document.querySelectorAll('a[href="#"]').forEach(link => link.addEventListener('click', e => e.preventDefault()));
