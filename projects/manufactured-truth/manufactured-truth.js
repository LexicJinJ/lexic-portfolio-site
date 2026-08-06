(() => {
  const track = document.querySelector('.scene-one-track');
  const sceneOne = document.querySelector('.scene-one-composition');
  const sceneOneImage = sceneOne.querySelector('img');
  const transitionCanvas = document.querySelector('.scene-one-transition-canvas');
  const transitionContext = transitionCanvas.getContext('2d', { alpha: true });
  const sceneTwo = document.querySelector('.scene-two-composition');
  const sceneOneMeta = document.querySelector('.scene-one-meta');
  const sceneOneIndex = document.querySelector('.scene-one-index');
  const sceneTwoIndex = document.querySelector('.scene-two-index');
  const sceneThreeTrack = document.querySelector('.scene-three-track');
  const sceneThreeQuestion = document.querySelector('#scene-three-question');
  const sceneThreeIndex = document.querySelector('.scene-three-index');
  const sceneFourTrack = document.querySelector('.scene-four-track');
  const sceneFourComposition = document.querySelector('.scene-four-composition');
  const sceneFourIndex = document.querySelector('.scene-four-index');
  const sceneFiveTrack = document.querySelector('.scene-five-track');
  const sceneFiveComposition = document.querySelector('.scene-five-composition');
  const sceneFiveIndex = document.querySelector('.scene-five-index');
  const researchCommentsLight = document.querySelector('.research-comments-light');
  const researchCommentsDense = document.querySelector('.research-comments-dense');
  const sceneSixTrack = document.querySelector('.scene-six-track');
  const sceneSixQuestion = document.querySelector('#scene-six-question');
  const sceneSixIndex = document.querySelector('.scene-six-index');
  const sceneSevenTrack = document.querySelector('.scene-seven-track');
  const sceneSevenComposition = document.querySelector('.scene-seven-composition');
  const sceneSevenIndex = document.querySelector('.scene-seven-index');
  const researchAlgorithmVortex = document.querySelector('.research-algorithm-vortex');
  const researchBodyFragments = document.querySelector('.research-body-fragments');
  const researchBodyReconstruction = document.querySelector('.research-body-reconstruction');
  const researchCollectiveComments = document.querySelector('.research-collective-comments');
  const projectNav = document.querySelector('.project-nav');
  const laterScenes = [
    ['eight', 'Evidence'],
    ['nine', 'Frame'],
    ['ten', 'Fragments'],
    ['eleven', 'Reconstruction'],
    ['twelve', 'Choice'],
    ['thirteen', 'Collective Voice'],
    ['fourteen', 'Puzzle'],
    ['fifteen', 'Final Reflection']
  ].map(([name, title]) => ({
    name,
    title,
    track: document.querySelector(`.scene-${name}-track`),
    composition: document.querySelector(`.scene-${name}-composition`),
    index: document.querySelector(`.scene-${name}-index`)
  }));
  const sceneLabel = document.querySelector('#scene-label');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const smooth = value => value * value * (3 - 2 * value);
  const range = (progress, start, end) => smooth(clamp((progress - start) / (end - start)));
  const mix = (from, to, amount) => from + (to - from) * amount;
  const pulse = (progress, enterStart, enterEnd, exitStart, exitEnd) => (
    range(progress, enterStart, enterEnd) * (1 - range(progress, exitStart, exitEnd))
  );

  const drawSceneOne = (scale, transition, baseWidth, baseHeight) => {
    if (!sceneOneImage.complete || !sceneOneImage.naturalWidth) return;

    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    const canvasWidth = Math.round(innerWidth * pixelRatio);
    const canvasHeight = Math.round(innerHeight * pixelRatio);
    if (transitionCanvas.width !== canvasWidth || transitionCanvas.height !== canvasHeight) {
      transitionCanvas.width = canvasWidth;
      transitionCanvas.height = canvasHeight;
    }

    transitionContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    transitionContext.clearRect(0, 0, innerWidth, innerHeight);

    const imageRatio = sceneOneImage.naturalWidth / sceneOneImage.naturalHeight;
    const boxRatio = baseWidth / baseHeight;
    const restingWidth = boxRatio > imageRatio ? baseHeight * imageRatio : baseWidth;
    const restingHeight = boxRatio > imageRatio ? baseHeight : baseWidth / imageRatio;
    const drawWidth = restingWidth * scale;
    const drawHeight = restingHeight * scale;
    const focusX = reducedMotion ? 0 : -drawWidth * .23 * transition;
    const focusY = reducedMotion ? 0 : -drawHeight * .065 * transition;

    transitionContext.drawImage(
      sceneOneImage,
      innerWidth / 2 - drawWidth / 2 + focusX,
      innerHeight / 2 - drawHeight / 2 + focusY,
      drawWidth,
      drawHeight
    );
  };

  const render = () => {
    const rect = track.getBoundingClientRect();
    const progress = clamp(-rect.top / (rect.height - innerHeight));

    // Scene 01's approved resting frame is unchanged until the transition begins.
    const sceneOneArrival = range(progress, 0, .07);
    const transition = range(progress, .32, .67);
    const sceneOneDeparture = range(progress, .66, .79);
    const sceneOneVisibility = sceneOneArrival * (1 - sceneOneDeparture);
    const maximumScale = innerWidth <= 760 ? 10.5 : 10;
    const sceneOneScale = reducedMotion
      ? mix(1, 1.18, transition)
      : mix(1, maximumScale, transition);
    const baseWidth = innerWidth <= 760
      ? innerWidth * .96
      : Math.min(innerWidth * .88, 1664);
    const baseHeight = innerWidth <= 760
      ? innerHeight * .68
      : Math.min(innerHeight * .78, 928);
    const canvasArrival = range(progress, .31, .36);

    // Scene 02 stays illegible until Scene 01 has become an abstract field.
    const sceneTwoArrival = range(progress, .67, .79);
    const sceneTwoDeparture = range(progress, .94, 1);
    const sceneTwoVisibility = sceneTwoArrival * (1 - sceneTwoDeparture);
    const sceneTwoApproach = reducedMotion ? 0 : range(progress, .81, .91);
    const sceneTwoScale = mix(1, 1.025, sceneTwoApproach);

    drawSceneOne(sceneOneScale, transition, baseWidth, baseHeight);
    sceneOne.style.opacity = sceneOneVisibility * (1 - canvasArrival);
    sceneOne.style.left = '50%';
    sceneOne.style.top = '50%';
    sceneOne.style.width = `${baseWidth}px`;
    sceneOne.style.height = `${baseHeight}px`;
    sceneOne.style.transform = 'translate(-50%, -50%)';
    transitionCanvas.style.opacity = sceneOneVisibility * canvasArrival;
    sceneTwo.style.opacity = sceneTwoVisibility;
    sceneTwo.style.transform = `translate(-50%, -50%) scale(${sceneTwoScale})`;

    const sceneOneInterface = sceneOneArrival * (1 - range(progress, .31, .43));
    const sceneTwoInterface = range(progress, .75, .81) * (1 - sceneTwoDeparture);
    sceneOneMeta.style.opacity = sceneOneInterface;
    sceneOneIndex.style.opacity = sceneOneInterface;
    sceneTwoIndex.style.opacity = sceneTwoInterface;

    const sceneThreeRect = sceneThreeTrack.getBoundingClientRect();
    const sceneThreeProgress = clamp(
      -sceneThreeRect.top / (sceneThreeRect.height - innerHeight)
    );
    const sceneThreeArrival = range(sceneThreeProgress, .08, .24);
    const sceneThreeDeparture = range(sceneThreeProgress, .78, .94);
    const sceneThreeVisibility = sceneThreeArrival * (1 - sceneThreeDeparture);

    sceneThreeQuestion.style.opacity = sceneThreeVisibility;
    sceneThreeIndex.style.opacity = sceneThreeVisibility;

    const sceneFourRect = sceneFourTrack.getBoundingClientRect();
    const sceneFourProgress = clamp(
      -sceneFourRect.top / (sceneFourRect.height - innerHeight)
    );
    const sceneFourRevealEnd = innerWidth <= 760 ? .3 : .38;
    const sceneFourReveal = range(sceneFourProgress, .06, sceneFourRevealEnd);
    const sceneFourFocus = range(sceneFourReveal, .62, 1);
    const sceneFourDeparture = range(sceneFourProgress, .88, 1);
    const sceneFourSoftEdge = innerWidth <= 760 ? 12 : 9;
    const sceneFourEdge = sceneFourReveal * 100;
    const sceneFourSolid = Math.max(0, sceneFourEdge - sceneFourSoftEdge);
    const sceneFourMask = `linear-gradient(to top, #000 0%, #000 ${sceneFourSolid}%, transparent ${sceneFourEdge}%, transparent 100%)`;

    // A soft-edged exhibition mask reveals the stationary flattened artwork.
    // Focus resolves only as the complete print reaches its observation state.
    sceneFourComposition.style.maskImage = sceneFourReveal >= 1 ? 'none' : sceneFourMask;
    sceneFourComposition.style.webkitMaskImage = sceneFourReveal >= 1 ? 'none' : sceneFourMask;
    sceneFourComposition.style.filter = sceneFourReveal >= 1
      ? 'none'
      : `blur(${mix(14, 0, sceneFourFocus)}px)`;
    sceneFourComposition.style.opacity = 1 - sceneFourDeparture;
    sceneFourIndex.style.opacity = range(sceneFourProgress, sceneFourRevealEnd, sceneFourRevealEnd + .04)
      * (1 - sceneFourDeparture);

    const sceneFiveRect = sceneFiveTrack.getBoundingClientRect();
    const sceneFiveProgress = clamp(
      -sceneFiveRect.top / (sceneFiveRect.height - innerHeight)
    );
    const sceneFiveRevealEnd = innerWidth <= 760 ? .34 : .42;
    const sceneFiveAccumulation = range(sceneFiveProgress, .07, sceneFiveRevealEnd);
    const sceneFiveSettle = range(sceneFiveProgress, .07, .2);
    const sceneFiveWithdrawal = range(sceneFiveProgress, .78, 1);
    const sceneFiveRadius = mix(4, 78, sceneFiveAccumulation);
    const sceneFiveScale = mix(1.06, 1, sceneFiveSettle);

    // Secondary motion expands the reading field from the dense centre toward
    // the peripheral review windows without duplicating content. At the exit,
    // the complete artwork stays registered in place and quietly loses opacity.
    sceneFiveComposition.style.clipPath = sceneFiveAccumulation >= 1
      ? 'none'
      : `circle(${sceneFiveRadius}% at 50% 50%)`;
    sceneFiveComposition.style.transform = `translate(-50%, -50%) scale(${sceneFiveScale})`;
    sceneFiveComposition.style.opacity = 1 - sceneFiveWithdrawal;
    sceneFiveIndex.style.opacity = range(sceneFiveProgress, sceneFiveRevealEnd, sceneFiveRevealEnd + .04)
      * (1 - sceneFiveWithdrawal);

    // V2 research layer: two source sketches briefly interrupt the review field.
    // Their overlap makes accumulation legible, then clears completely so the
    // approved outcome can be inspected without interference.
    const commentsLightPulse = reducedMotion ? 0 : pulse(sceneFiveProgress, .08, .17, .29, .4);
    const commentsDensePulse = reducedMotion ? 0 : pulse(sceneFiveProgress, .2, .3, .39, .51);
    researchCommentsLight.style.opacity = commentsLightPulse * .42;
    researchCommentsDense.style.opacity = commentsDensePulse * .34;

    const sceneSixRect = sceneSixTrack.getBoundingClientRect();
    const sceneSixProgress = clamp(
      -sceneSixRect.top / (sceneSixRect.height - innerHeight)
    );
    const sceneSixArrival = range(sceneSixProgress, .12, .3);
    const sceneSixDeparture = range(sceneSixProgress, .82, .96);
    const sceneSixVisibility = sceneSixArrival * (1 - sceneSixDeparture);
    const sceneSixExitBlur = range(sceneSixProgress, .84, .96);

    sceneSixQuestion.style.opacity = sceneSixVisibility;
    sceneSixQuestion.style.filter = sceneSixArrival >= 1 && sceneSixExitBlur === 0
      ? 'none'
      : `blur(${mix(6, 0, sceneSixArrival) + mix(0, 4, sceneSixExitBlur)}px)`;
    sceneSixIndex.style.opacity = sceneSixVisibility;

    const sceneSevenRect = sceneSevenTrack.getBoundingClientRect();
    const sceneSevenProgress = clamp(
      -sceneSevenRect.top / (sceneSevenRect.height - innerHeight)
    );
    const sceneSevenArrival = range(sceneSevenProgress, .08, .3);
    const sceneSevenDeparture = range(sceneSevenProgress, .9, 1);
    const sceneSevenVisibility = sceneSevenArrival * (1 - sceneSevenDeparture);
    const sceneSevenScale = reducedMotion
      ? 1
      : mix(.975, 1, sceneSevenArrival);

    // The unified artwork approaches by only 2.5%, resolving from soft to
    // completely sharp before a long, motionless observation hold.
    sceneSevenComposition.style.opacity = sceneSevenVisibility;
    sceneSevenComposition.style.transform = `translate(-50%, -50%) scale(${sceneSevenScale})`;
    sceneSevenComposition.style.filter = reducedMotion || sceneSevenArrival >= 1
      ? 'none'
      : `blur(${mix(12, 0, sceneSevenArrival)}px)`;
    sceneSevenIndex.style.opacity = range(sceneSevenProgress, .28, .32)
      * (1 - sceneSevenDeparture);

    // The recommendation vortex is visible only while the system resolves.
    // It is evidence from the process, not a permanent layer over the outcome.
    const algorithmResearchPulse = reducedMotion ? 0 : pulse(sceneSevenProgress, .07, .17, .29, .42);
    researchAlgorithmVortex.style.opacity = algorithmResearchPulse * .28;
    researchAlgorithmVortex.style.transform = `translate(-50%, -50%) scale(${mix(.97, 1, range(sceneSevenProgress, .07, .42))})`;

    const later = Object.fromEntries(laterScenes.map(scene => {
      const rect = scene.track.getBoundingClientRect();
      const progress = clamp(-rect.top / (rect.height - innerHeight));
      return [scene.name, { ...scene, rect, progress }];
    }));

    // 08 / Evidence — a single piece of evidence resolves without camera drift.
    const sceneEightArrival = range(later.eight.progress, .08, .3);
    const sceneEightDeparture = range(later.eight.progress, .9, 1);
    later.eight.composition.style.opacity = sceneEightArrival * (1 - sceneEightDeparture);
    later.eight.composition.style.transform = `translate(-50%, -50%) scale(${reducedMotion ? 1 : mix(1.015, 1, sceneEightArrival)})`;
    later.eight.composition.style.filter = reducedMotion || sceneEightArrival >= 1
      ? 'none'
      : `blur(${mix(8, 0, sceneEightArrival)}px)`;
    later.eight.index.style.opacity = range(later.eight.progress, .28, .32) * (1 - sceneEightDeparture);

    // 09 / Frame — the flattened red page is read from its first line downward.
    const sceneNineArrival = range(later.nine.progress, .08, .18);
    const sceneNineReveal = range(later.nine.progress, .12, .4);
    const sceneNineDeparture = range(later.nine.progress, .9, 1);
    later.nine.composition.style.opacity = sceneNineArrival * (1 - sceneNineDeparture);
    later.nine.composition.style.clipPath = reducedMotion || sceneNineReveal >= 1
      ? 'none'
      : `inset(0 0 ${mix(100, 0, sceneNineReveal)}% 0)`;
    later.nine.index.style.opacity = range(later.nine.progress, .38, .42) * (1 - sceneNineDeparture);

    // 10 / Fragments — focus resolves across the already-separated evidence.
    const sceneTenArrival = range(later.ten.progress, .08, .28);
    const sceneTenDeparture = range(later.ten.progress, .88, 1);
    later.ten.composition.style.opacity = sceneTenArrival * (1 - sceneTenDeparture);
    later.ten.composition.style.filter = reducedMotion || sceneTenArrival >= 1
      ? 'none'
      : `blur(${mix(7, 0, sceneTenArrival)}px)`;
    later.ten.index.style.opacity = range(later.ten.progress, .26, .3) * (1 - sceneTenDeparture);
    const bodyFragmentsPulse = reducedMotion ? 0 : pulse(later.ten.progress, .07, .17, .28, .43);
    researchBodyFragments.style.opacity = bodyFragmentsPulse * .32;

    // 11 / Reconstruction — a coherent body becomes readable from the centre.
    const sceneElevenArrival = range(later.eleven.progress, .06, .18);
    const sceneElevenBuild = range(later.eleven.progress, .1, .4);
    const sceneElevenDeparture = range(later.eleven.progress, .9, 1);
    later.eleven.composition.style.opacity = sceneElevenArrival * (1 - sceneElevenDeparture);
    later.eleven.composition.style.clipPath = reducedMotion || sceneElevenBuild >= 1
      ? 'none'
      : `circle(${mix(3, 78, sceneElevenBuild)}% at 50% 50%)`;
    later.eleven.composition.style.transform = `translate(-50%, -50%) scale(${reducedMotion ? 1 : mix(1.015, 1, sceneElevenBuild)})`;
    later.eleven.index.style.opacity = range(later.eleven.progress, .38, .42) * (1 - sceneElevenDeparture);
    const bodyReconstructionPulse = reducedMotion ? 0 : pulse(later.eleven.progress, .06, .15, .27, .4);
    const bodyResearchBuild = range(later.eleven.progress, .07, .28);
    researchBodyReconstruction.style.opacity = bodyReconstructionPulse * .3;
    researchBodyReconstruction.style.clipPath = `circle(${mix(4, 78, bodyResearchBuild)}% at 50% 50%)`;

    // 12 / Choice — the longest question scene remains completely motionless
    // once it has become readable, with all website interface removed.
    const sceneTwelveArrival = range(later.twelve.progress, .14, .3);
    const sceneTwelveDeparture = range(later.twelve.progress, .88, .98);
    later.twelve.composition.style.opacity = sceneTwelveArrival * (1 - sceneTwelveDeparture);

    // 13 / Collective Voice — one narrow voice expands into the full field.
    const sceneThirteenArrival = range(later.thirteen.progress, .08, .2);
    const sceneThirteenCollective = range(later.thirteen.progress, .1, .38);
    const sceneThirteenDeparture = range(later.thirteen.progress, .9, 1);
    later.thirteen.composition.style.opacity = sceneThirteenArrival * (1 - sceneThirteenDeparture);
    later.thirteen.composition.style.clipPath = reducedMotion || sceneThirteenCollective >= 1
      ? 'none'
      : `inset(0 ${mix(49, 0, sceneThirteenCollective)}% 0 ${mix(49, 0, sceneThirteenCollective)}%)`;
    later.thirteen.index.style.opacity = range(later.thirteen.progress, .36, .4) * (1 - sceneThirteenDeparture);
    const collectiveResearchPulse = reducedMotion ? 0 : pulse(later.thirteen.progress, .07, .16, .28, .43);
    researchCollectiveComments.style.opacity = collectiveResearchPulse * .26;

    // 14 / Puzzle — a restrained pullback makes the unresolved centre legible.
    const sceneFourteenArrival = range(later.fourteen.progress, .08, .28);
    const sceneFourteenDeparture = range(later.fourteen.progress, .9, 1);
    later.fourteen.composition.style.opacity = sceneFourteenArrival * (1 - sceneFourteenDeparture);
    later.fourteen.composition.style.transform = `translate(-50%, -50%) scale(${reducedMotion ? 1 : mix(1.03, 1, sceneFourteenArrival)})`;
    later.fourteen.composition.style.filter = reducedMotion || sceneFourteenArrival >= 1
      ? 'none'
      : `blur(${mix(4, 0, sceneFourteenArrival)}px)`;
    later.fourteen.index.style.opacity = range(later.fourteen.progress, .26, .3) * (1 - sceneFourteenDeparture);

    // 15 / Final Reflection — no camera behaviour, only arrival, stillness and withdrawal.
    const sceneFifteenArrival = range(later.fifteen.progress, .12, .3);
    const sceneFifteenDeparture = range(later.fifteen.progress, .84, .96);
    later.fifteen.composition.style.opacity = sceneFifteenArrival * (1 - sceneFifteenDeparture);
    later.fifteen.index.style.opacity = range(later.fifteen.progress, .28, .32) * (1 - sceneFifteenDeparture);

    const sceneTwelveInterfaceSuppression = range(later.twelve.progress, .03, .12)
      * (1 - range(later.twelve.progress, .93, 1));
    const interfaceOpacity = (1 - sceneTwelveInterfaceSuppression) * (1 - sceneFifteenDeparture);
    projectNav.style.opacity = interfaceOpacity;
    projectNav.style.visibility = interfaceOpacity <= .001 ? 'hidden' : 'visible';

    if (later.fifteen.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 15 · Final Reflection';
    } else if (later.fourteen.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 14 · Puzzle';
    } else if (later.thirteen.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 13 · Collective Voice';
    } else if (later.twelve.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 12 · Choice';
    } else if (later.eleven.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 11 · Reconstruction';
    } else if (later.ten.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 10 · Fragments';
    } else if (later.nine.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 09 · Frame';
    } else if (later.eight.rect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 08 · Evidence';
    } else if (sceneSevenRect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 07 · Algorithm';
    } else if (sceneSixRect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 06 · Second Question';
    } else if (sceneFiveRect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 05 · Online Reviews';
    } else if (sceneFourRect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 04 · Audience';
    } else if (sceneThreeRect.top <= innerHeight * .25) {
      sceneLabel.textContent = 'Scene 03 · First Question';
    } else {
      sceneLabel.textContent = progress < .73
        ? 'Scene 01 · Introduction'
        : 'Scene 02 · Media Image';
    }

    ticking = false;
  };

  const requestRender = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(render);
  };

  addEventListener('scroll', requestRender, { passive: true });
  addEventListener('resize', requestRender, { passive: true });
  render();
})();
