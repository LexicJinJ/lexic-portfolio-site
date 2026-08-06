(() => {
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  class TimelinePiece {
    constructor(name, frames) {
      this.element = document.querySelector(`[data-piece="${name}"]`);
      this.frames = frames;
    }

    stateAt(progress) {
      const frames = this.frames;
      if (progress <= frames[0].p) return frames[0];
      if (progress >= frames[frames.length - 1].p) return frames[frames.length - 1];
      for (let i = 0; i < frames.length - 1; i += 1) {
        const a = frames[i];
        const b = frames[i + 1];
        if (progress >= a.p && progress <= b.p) {
          const t = smooth((progress - a.p) / (b.p - a.p));
          const state = {};
          ['x', 'y', 's', 'o', 'r', 'blur'].forEach((key) => {
            state[key] = mix(a[key] ?? 0, b[key] ?? a[key] ?? 0, t);
          });
          state.z = t < .5 ? (a.z ?? 1) : (b.z ?? a.z ?? 1);
          return state;
        }
      }
      return frames[frames.length - 1];
    }

    render(progress) {
      if (!this.element) return;
      const state = this.stateAt(progress);
      this.element.style.opacity = state.o;
      this.element.style.zIndex = state.z;
      this.element.style.transform = `translate(-50%,-50%) translate3d(${state.x}vw,${state.y}vh,0) scale(${state.s}) rotate(${state.r}deg)`;
      this.element.style.filter = `blur(${state.blur}px)`;
    }
  }

  const F = (p, x, y, s = 1, o = 1, r = 0, blur = 0, z = 1) => ({ p, x, y, s, o, r, blur, z });
  const pieces = [];
  const add = (name, frames) => pieces.push(new TimelinePiece(name, frames));

  // Entry condition: the same material sample persists through the full research field.
  add('apple', [F(0,50,57,.7,0),F(.025,50,57,.7,1),F(.095,50,57,1,1),F(.13,13,76,.72,1),F(.33,42,78,.55,.75),F(.55,48,80,.46,.5),F(.76,50,77,.4,.35),F(.94,50,74,.56,1,0,0,24)]);
  add('measurement-a',[F(0,42,46,1,0),F(.035,42,46,1,1),F(.105,42,46,1,1),F(.135,15,66,.7,.7),F(.18,15,66,.7,0)]);
  add('measurement-b',[F(0,54,55,1,0),F(.045,54,55,1,1),F(.105,54,55,1,1),F(.135,22,78,.7,.7),F(.18,22,78,.7,0)]);
  add('measurement-c',[F(0,47,68,1,0),F(.055,47,68,1,1),F(.105,47,68,1,1),F(.135,13,86,.7,.7),F(.18,13,86,.7,0)]);
  add('question',[F(0,50,30,.9,0),F(.065,50,30,1,1),F(.115,50,30,1,1),F(.16,39,20,.7,.25),F(.2,39,20,.7,0)]);

  // Value is announced: pressure first, analysis second, then archival persistence.
  add('sale-anchor',[F(.055,112,44,.75,0,2,10,4),F(.105,74,44,.88,1,0,0,4),F(.16,56,49,1.2,1,0,0,6),F(.235,48,48,1.35,1,0,0,8),F(.30,12,21,.48,.92,0,0,6),F(.72,20,22,.55,.75,0,0,5),F(.96,20,22,.52,1,0,0,7)]);
  add('sale-discount',[F(.09,105,25,.8,0),F(.14,76,20,.9,1),F(.24,76,25,.95,1),F(.30,7,37,.5,.7),F(.96,8,35,.46,.75)]);
  add('sale-crowd',[F(.10,-25,54,.8,0),F(.15,25,54,.9,1),F(.24,24,60,1,1),F(.30,18,41,.48,.65),F(.96,18,42,.42,.7)]);
  add('sale-countdown',[F(.11,112,70,.75,0),F(.165,80,68,.86,1),F(.24,78,69,.95,1),F(.30,7,50,.48,.62),F(.96,8,50,.42,.7)]);
  add('sale-banner',[F(.12,-25,25,.75,0),F(.175,24,26,.9,1),F(.24,25,23,.95,1),F(.30,18,52,.45,.58),F(.96,19,54,.4,.65)]);

  // Value is projected: a coherent lifestyle field, then brand comparisons.
  add('lifestyle-anchor',[F(.265,118,48,.78,0,0,8,5),F(.34,62,48,1,1),F(.455,54,46,1.08,1),F(.56,76,26,.55,.88),F(.96,77,23,.52,1,0,0,7)]);
  add('lifestyle-one',[F(.30,115,24,.75,0),F(.37,82,22,.9,1),F(.49,82,24,.95,1),F(.56,67,38,.58,.76),F(.96,68,36,.52,.8)]);
  add('lifestyle-two',[F(.31,115,70,.75,0),F(.385,82,70,.9,1),F(.49,82,68,.95,1),F(.56,88,40,.56,.7),F(.96,88,39,.5,.75)]);
  add('lifestyle-three',[F(.32,40,112,.72,0),F(.40,42,77,.88,1),F(.49,42,76,.92,1),F(.56,78,48,.52,.62),F(.96,78,49,.46,.7)]);
  add('brand-supreme',[F(.35,112,39,.75,0,0,6,7),F(.42,73,38,.92,1),F(.51,73,37,1,1),F(.58,88,16,.55,.82),F(.96,89,14,.5,.88)]);
  add('brand-chanel',[F(.36,-25,36,.75,0),F(.435,31,36,.92,1),F(.51,31,36,1,1),F(.58,67,15,.55,.78),F(.96,67,13,.5,.83)]);
  add('brand-apple',[F(.37,55,112,.72,0),F(.45,55,73,.92,1),F(.51,55,70,1,1),F(.58,78,13,.55,.82),F(.96,78,12,.5,.9)]);
  add('brand-mac',[F(.385,50,112,.7,0),F(.46,52,84,.86,1),F(.52,52,82,.9,1),F(.59,90,29,.5,.68),F(.96,90,27,.45,.75)]);

  // Cultural sources arrive beneath visible brand expression and remain as context.
  add('framework-one',[F(.42,12,110,.7,0),F(.49,12,86,.85,1),F(.61,34,90,.62,.7),F(.96,35,91,.55,.74)]);
  add('framework-two',[F(.43,35,110,.7,0),F(.50,35,87,.85,1),F(.61,43,91,.62,.68),F(.96,43,92,.55,.72)]);
  add('framework-three',[F(.44,60,110,.7,0),F(.51,60,87,.85,1),F(.61,57,91,.62,.68),F(.96,57,92,.55,.72)]);
  add('framework-four',[F(.45,84,110,.7,0),F(.52,84,87,.85,1),F(.61,66,90,.62,.7),F(.96,65,91,.55,.74)]);

  // Value is authorised: documents settle; the seal is the only performative move.
  add('certificate-main',[F(.49,50,-35,.75,0,0,6,17),F(.56,50,42,1,1,0,0,18),F(.64,50,45,1.2,1,0,0,20),F(.71,28,70,.66,.92,0,0,18),F(.96,28,72,.62,1,0,0,18)]);
  add('certificate-left',[F(.515,-35,44,.75,0),F(.575,28,44,.88,1),F(.66,29,45,.9,1),F(.72,17,82,.54,.72),F(.96,15,84,.48,.76)]);
  add('certificate-right',[F(.525,135,44,.75,0),F(.59,72,44,.88,1),F(.66,71,45,.9,1),F(.72,39,84,.54,.72),F(.96,39,86,.48,.76)]);
  add('certificate-small',[F(.54,50,115,.72,0),F(.61,50,73,.86,1),F(.68,50,74,.9,1),F(.73,16,67,.52,.62),F(.96,14,68,.46,.7)]);

  // Performed value appears only when the research table is assembled.
  add('performance-one',[F(.70,112,55,.65,0),F(.79,83,61,.55,.85),F(.96,84,62,.52,1,0,0,7)]);
  add('performance-two',[F(.72,112,72,.65,0),F(.81,91,75,.5,.78),F(.96,91,77,.47,.92)]);
  add('performance-three',[F(.73,112,88,.65,0),F(.83,78,82,.5,.85),F(.96,79,84,.48,1,0,0,8)]);

  // Findings are delayed until familiar evidence has visibly reorganised.
  add('label-announced',[F(.76,20,8,1,0),F(.84,20,8,1,1),F(1,20,8,1,1)]);
  add('label-projected',[F(.76,78,6,1,0),F(.86,78,6,1,1),F(1,78,6,1,1)]);
  add('label-authorised',[F(.76,27,97,1,0),F(.88,27,97,1,1),F(1,27,97,1,1)]);
  add('label-performed',[F(.76,82,97,1,0),F(.90,82,97,1,1),F(1,82,97,1,1)]);
  add('relationships',[F(.82,50,50,1,0),F(.92,50,50,1,1),F(1,50,50,1,1)]);
  add('central-proposition',[F(.86,50,53,.85,0,0,5,30),F(.95,50,53,1,1,0,0,30),F(1,50,53,1,1,0,0,30)]);

  const scenes = [
    { end: .12, number: '01', title: 'ENTRY CONDITION', observation: 'Material before interpretation.' },
    { end: .33, number: '02', title: 'VALUE IS ANNOUNCED', observation: 'Urgency, scarcity and collective attention gather around the unchanged object.' },
    { end: .54, number: '03', title: 'VALUE IS IMAGINED', observation: 'Different brands project identity, access and participation.' },
    { end: .74, number: '04', title: 'VALUE IS AUTHORISED', observation: 'Documents and institutional language stabilise a subjective claim.' },
    { end: 1, number: '05', title: 'RESEARCH ASSEMBLY', observation: 'Familiar evidence reorganises into four provisional mechanisms.' }
  ];

  class ResearchDirector {
    constructor() {
      this.track = document.querySelector('.scroll-track');
      this.camera = document.querySelector('#camera');
      this.surface = document.querySelector('.table-surface');
      this.progress = document.querySelector('.progress-rail span');
      this.sceneNumber = document.querySelector('.scene-number');
      this.sceneTitle = document.querySelector('.scene-title');
      this.sceneObservation = document.querySelector('.scene-observation');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.ticking = false;
      this.lastScene = -1;
    }

    getProgress() {
      const rect = this.track.getBoundingClientRect();
      return clamp(-rect.top / (rect.height - innerHeight));
    }

    cameraState(p) {
      const keys = [
        { p: 0, x: 0, y: 0, s: 1 },
        { p: .12, x: 0, y: 0, s: 1 },
        { p: .25, x: -2, y: 0, s: 1.04 },
        { p: .34, x: 1.5, y: 0, s: .98 },
        { p: .50, x: -1.5, y: 0, s: 1.03 },
        { p: .62, x: 0, y: 1, s: 1.14 },
        { p: .70, x: 0, y: 0, s: .96 },
        { p: .80, x: 0, y: 0, s: .88 },
        { p: 1, x: 0, y: -1, s: .82 }
      ];
      let a = keys[0], b = keys[keys.length - 1];
      for (let i = 0; i < keys.length - 1; i += 1) if (p >= keys[i].p && p <= keys[i + 1].p) { a = keys[i]; b = keys[i + 1]; break; }
      const t = smooth((p - a.p) / (b.p - a.p || 1));
      return { x: mix(a.x,b.x,t), y: mix(a.y,b.y,t), s: mix(a.s,b.s,t) };
    }

    updateScene(p) {
      const index = scenes.findIndex((scene) => p <= scene.end);
      const active = index < 0 ? scenes.length - 1 : index;
      if (active === this.lastScene) return;
      this.lastScene = active;
      const scene = scenes[active];
      this.sceneNumber.textContent = scene.number;
      this.sceneTitle.textContent = scene.title;
      this.sceneObservation.textContent = scene.observation;
    }

    render = () => {
      const p = this.getProgress();
      pieces.forEach((piece) => piece.render(p));
      const camera = this.cameraState(p);
      this.camera.style.transform = `translate3d(${camera.x}vw,${camera.y}vh,0) scale(${camera.s})`;
      this.surface.style.opacity = clamp((p - .67) / .12);
      this.progress.style.transform = `scaleY(${p})`;
      const seal = document.querySelector('.seal');
      const sealP = clamp((p - .635) / .028);
      seal.style.opacity = sealP;
      seal.style.transform = `scale(${mix(1.7,1, smooth(sealP))})`;
      this.updateScene(p);
      this.ticking = false;
    };

    request = () => {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(this.render);
    };

    start() {
      addEventListener('scroll', this.request, { passive: true });
      addEventListener('resize', this.request, { passive: true });
      this.render();
    }
  }

  new ResearchDirector().start();
})();

(() => {
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  const range = (p, start, end) => smooth(clamp((p - start) / (end - start)));

  class PublicationPage {
    constructor(name, start, hold, end) {
      this.element = document.querySelector(`[data-apple-page="${name}"]`);
      this.start = start;
      this.hold = hold;
      this.end = end;
    }

    render(progress) {
      if (!this.element) return;
      const enter = range(progress, this.start, this.start + .022);
      const leave = 1 - range(progress, this.hold, this.end);
      const opacity = Math.min(enter, leave);
      const approach = range(progress, this.start, this.hold);
      this.element.style.opacity = opacity;
      this.element.style.transform = `scale(${mix(.965, 1.025, approach)}) translateY(${mix(1.2, -.8, approach)}vh)`;
      this.element.style.filter = `contrast(${mix(.94, 1, enter)})`;
    }
  }

  const pageTiming = [
    ['opening', .11, .18, .215],
    ['ordinary', .205, .275, .31],
    ['controlled', .30, .37, .405],
    ['staged', .395, .49, .53],
    ['editorial', .52, .58, .61],
    ['multiplied', .60, .66, .69],
    ['consumption', .68, .72, .745],
    ['consumed', .735, .77, .795],
    ['remains', .785, .855, .89],
    // Remains stays open through the locked hand-off frame.
    ['final-remains', .88, 1, 1.2]
  ];
  const pages = pageTiming.map((item) => new PublicationPage(...item));

  class AppleBookDirector {
    constructor() {
      this.track = document.querySelector('.apple-track');
      this.stage = document.querySelector('.apple-stage');
      this.field = document.querySelector('.apple-research-field');
      this.question = document.querySelector('.apple-question');
      this.publication = document.querySelector('.publication');
      this.shadow = document.querySelector('.publication-shadow');
      this.verb = document.querySelector('.apple-verb');
      this.finding = document.querySelector('.apple-finding');
      this.exitEvidence = document.querySelector('.apple-exit-evidence');
      this.supportDetail = document.querySelector('[data-apple-support="detail"]');
      this.supportSequence = document.querySelector('[data-apple-support="sequence"]');
      this.progress = document.querySelector('.apple-progress span');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.ticking = false;
    }

    getProgress() {
      const rect = this.track.getBoundingClientRect();
      return clamp(-rect.top / (rect.height - innerHeight));
    }

    publicationCamera(p) {
      if (p < .11) return { s: mix(.28, .52, range(p,.035,.11)), x: mix(17,0,range(p,.035,.11)), y: mix(12,0,range(p,.035,.11)) };
      if (p < .20) return { s: mix(.52,1,range(p,.11,.20)), x:0, y:0 };
      if (p < .49) return { s: mix(1,1.08,range(p,.32,.49)), x:0, y:0 };
      if (p < .79) return { s: mix(1.08,1.02,range(p,.49,.79)), x:0, y:0 };
      if (p < .92) return { s:1.02, x:0, y:0 };
      return { s:mix(1.02,.47,range(p,.92,1)), x:mix(0,-17,range(p,.92,1)), y:mix(0,4,range(p,.92,1)) };
    }

    updateVerb(p) {
      let word = '';
      if (p >= .39 && p < .445) word = 'SELECTED';
      else if (p >= .445 && p < .49) word = 'PRESENTED';
      else if (p >= .49 && p < .535) word = 'DESIRED';
      this.verb.textContent = word;
      this.verb.style.opacity = word ? 1 : 0;
    }

    render = () => {
      if (!this.track) return;
      const p = this.getProgress();
      pages.forEach((page) => page.render(p));

      const camera = this.publicationCamera(p);
      this.publication.style.transform = `translate(-50%,-50%) translate3d(${camera.x}vw,${camera.y}vh,0) scale(${camera.s})`;
      this.shadow.style.opacity = range(p,.10,.18) * (1 - range(p,.94,1));

      const fieldIn = range(p,0,.035);
      const fieldDim = 1 - .76 * range(p,.045,.17);
      const fieldReturn = range(p,.92,1);
      this.field.style.opacity = Math.max(fieldIn * fieldDim, fieldReturn * .82);
      this.field.style.transform = `scale(${mix(1,.92,range(p,.04,.18))})`;

      this.question.style.opacity = range(p,.025,.055) * (1 - range(p,.085,.115));
      this.question.style.transform = `translate(-50%,-50%) scale(${mix(.96,1,range(p,.025,.085))})`;
      this.updateVerb(p);

      const supportIn = range(p,.57,.62);
      const supportOut = 1 - range(p,.665,.70);
      this.supportDetail.style.opacity = supportIn * supportOut * .75;
      this.supportDetail.style.transform = `translate3d(${mix(-5,0,supportIn)}vw,0,0)`;
      this.supportSequence.style.opacity = supportIn * supportOut * .78;
      this.supportSequence.style.transform = `translate3d(${mix(5,0,supportIn)}vw,0,0)`;

      const findingIn = range(p,.865,.90);
      const findingOut = 1 - range(p,.925,.95);
      this.finding.style.opacity = findingIn * findingOut;
      this.finding.style.transform = `translate(-50%,${mix(-43,-50,findingIn)}%)`;
      this.exitEvidence.style.opacity = range(p,.955,.995) * .8;
      this.exitEvidence.style.transform = `translate3d(${mix(8,0,range(p,.955,.995))}vw,0,0)`;
      this.progress.style.transform = `scaleY(${p})`;
      this.ticking = false;
    };

    request = () => {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(this.render);
    };

    start() {
      addEventListener('scroll', this.request, { passive: true });
      addEventListener('resize', this.request, { passive: true });
      this.render();
    }
  }

  new AppleBookDirector().start();
})();

(() => {
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  const range = (p, start, end) => smooth(clamp((p - start) / (end - start)));

  class CeremonyPage {
    constructor(name, start, hold, end) {
      this.element = document.querySelector(`[data-bible-page="${name}"]`);
      this.start = start;
      this.hold = hold;
      this.end = end;
    }

    render(progress) {
      if (!this.element) return;
      const enter = range(progress, this.start, this.start + .026);
      const leave = 1 - range(progress, this.hold, this.end);
      const opacity = Math.min(enter, leave);
      const settle = range(progress, this.start, this.start + .055);
      this.element.style.opacity = opacity;
      this.element.style.transform = `perspective(1200px) rotateY(${mix(3.2,0,settle)}deg) scale(${mix(.985,1,settle)})`;
      this.element.style.filter = `contrast(${mix(.94,1,settle)})`;
    }
  }

  const ceremonyTiming = [
    ['cover', .12, .22, .255],
    ['object', .245, .34, .375],
    ['title', .365, .46, .495],
    ['seeing', .485, .59, .625],
    ['belief', .615, .745, .785],
    ['possession', .775, .845, .88],
    ['closing', .87, 1, 1.2]
  ];
  const ceremonyPages = ceremonyTiming.map((item) => new CeremonyPage(...item));

  class AppleBibleDirector {
    constructor() {
      this.track = document.querySelector('.bible-track');
      this.field = document.querySelector('.bible-authority-field');
      this.question = document.querySelector('.bible-question');
      this.handoff = document.querySelector('.book-handoff');
      this.publication = document.querySelector('.bible-publication');
      this.shadow = document.querySelector('.bible-shadow');
      this.turn = document.querySelector('.ceremonial-turn');
      this.statement = document.querySelector('.ritual-statement');
      this.finding = document.querySelector('.bible-finding');
      this.marks = document.querySelector('.institutional-marks');
      this.progress = document.querySelector('.bible-progress span');
      this.ticking = false;
    }

    getProgress() {
      const rect = this.track.getBoundingClientRect();
      return clamp(-rect.top / (rect.height - innerHeight));
    }

    bookCamera(p) {
      if (p < .12) return { s:mix(.34,.52,range(p,.04,.12)), x:mix(22,0,range(p,.04,.12)), y:mix(7,0,range(p,.04,.12)) };
      if (p < .25) return { s:mix(.52,.82,range(p,.12,.25)), x:0, y:0 };
      if (p < .61) return { s:mix(.82,.94,range(p,.25,.61)), x:0, y:0 };
      if (p < .87) return { s:.94, x:0, y:0 };
      return { s:mix(.94,.53,range(p,.87,1)), x:mix(0,-16,range(p,.87,1)), y:mix(0,3,range(p,.87,1)) };
    }

    renderTurn(p) {
      const boundaries = ceremonyTiming.slice(1).map((item) => item[1]);
      let amount = 0;
      boundaries.forEach((boundary) => {
        const pulse = range(p,boundary-.022,boundary) * (1-range(p,boundary,boundary+.026));
        amount = Math.max(amount,pulse);
      });
      this.turn.style.opacity = amount * .68;
      this.turn.style.transform = `perspective(900px) rotateY(${mix(0,-86,amount)}deg)`;
    }

    render = () => {
      if (!this.track) return;
      const p = this.getProgress();
      ceremonyPages.forEach((page) => page.render(p));
      const camera = this.bookCamera(p);
      this.publication.style.transform = `translate(-50%,-50%) translate3d(${camera.x}vw,${camera.y}vh,0) scale(${camera.s})`;
      this.shadow.style.opacity = range(p,.10,.18) * (1-range(p,.94,1));
      this.renderTurn(p);

      const fieldIn = range(p,0,.045);
      const fieldDim = 1-.6*range(p,.12,.25);
      const fieldReturn = range(p,.88,.98);
      this.field.style.opacity = Math.max(fieldIn*fieldDim,fieldReturn*.86);
      this.field.style.transform = `scale(${mix(1,.96,range(p,.08,.25))})`;

      const handoffIn = range(p,.005,.035);
      const handoffOut = 1-range(p,.085,.13);
      this.handoff.style.opacity = handoffIn*handoffOut;
      this.handoff.style.transform = `translate(-50%,-50%) scaleX(${mix(1,.08,range(p,.045,.115))}) scale(${mix(.8,.68,range(p,.045,.115))})`;

      this.question.style.opacity = range(p,.035,.065)*(1-range(p,.095,.125));
      this.question.style.transform = `translate(-50%,-50%) scale(${mix(.96,1,range(p,.035,.095))})`;

      const statementIn = range(p,.59,.625);
      const statementOut = 1-range(p,.69,.725);
      this.statement.style.opacity = statementIn*statementOut;

      const findingIn = range(p,.84,.875);
      const findingOut = 1-range(p,.905,.935);
      this.finding.style.opacity = findingIn*findingOut;
      this.finding.style.transform = `translate(-50%,${mix(-44,-50,findingIn)}%)`;

      const marksIn = range(p,.925,.995);
      this.marks.style.opacity = marksIn;
      this.marks.style.transform = `translate3d(${mix(7,0,marksIn)}vw,0,0)`;
      this.progress.style.transform = `scaleY(${p})`;
      this.ticking = false;
    };

    request = () => {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(this.render);
    };

    start() {
      addEventListener('scroll',this.request,{passive:true});
      addEventListener('resize',this.request,{passive:true});
      this.render();
    }
  }

  new AppleBibleDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class MonumentView {
    constructor(selector){this.element=document.querySelector(selector)}
    set(opacity,x,y,scale,rotateY=0){if(!this.element)return;this.element.style.opacity=opacity;this.element.style.transform=`translate(-50%,-50%) translate3d(${x}vw,${y}vh,0) scale(${scale}) perspective(1400px) rotateY(${rotateY}deg)`}
  }

  class CoinDirector {
    constructor(){
      this.track=document.querySelector('.coin-track');this.field=document.querySelector('.coin-authority-field');this.bible=document.querySelector('.bible-to-archive');this.question=document.querySelector('.coin-question');this.observation=document.querySelector('.coin-observation');this.monument=document.querySelector('.coin-monument');this.front=new MonumentView('.coin-front');this.reverse=new MonumentView('.coin-reverse');this.edge=new MonumentView('.coin-edge');this.index=document.querySelector('.coin-material-index');this.finding=document.querySelector('.coin-finding');this.clue=document.querySelector('.diamond-clue');this.progress=document.querySelector('.coin-progress span');this.ticking=false
    }
    getProgress(){const rect=this.track.getBoundingClientRect();return clamp(-rect.top/(rect.height-innerHeight))}
    render=()=>{
      if(!this.track)return;const p=this.getProgress();
      const fieldIn=range(p,0,.05),fieldDim=1-.55*range(p,.22,.36),fieldReturn=range(p,.83,.96);this.field.style.opacity=Math.max(fieldIn*fieldDim,fieldReturn*.9);this.field.style.transform=`scale(${mix(1,.96,range(p,.10,.30))})`;
      const bibleIn=range(p,.005,.035),bibleOut=1-range(p,.11,.17);this.bible.style.opacity=bibleIn*bibleOut;this.bible.style.transform=`translate(-50%,-50%) scale(${mix(.72,.52,range(p,.05,.16))}) rotate(${mix(0,-2,range(p,.05,.16))}deg)`;
      this.question.style.opacity=range(p,.045,.075)*(1-range(p,.12,.15));this.question.style.transform=`translate(-50%,-50%) scale(${mix(.96,1,range(p,.045,.11))})`;
      this.observation.style.opacity=range(p,.18,.22)*(1-range(p,.30,.34));

      const frontIn=range(p,.28,.35),frontApproach=range(p,.35,.52),frontShift=range(p,.58,.67),frontPull=range(p,.84,.98);this.front.set(frontIn*(1-.72*frontPull),mix(0,-17,frontShift),0,mix(.42,1,frontApproach)*(1-.35*frontShift)*(1-.18*frontPull),mix(0,4,range(p,.46,.54)));
      const reverseIn=range(p,.60,.68),reversePull=1-range(p,.84,.94);this.reverse.set(reverseIn*reversePull,0,0,mix(.72,1,range(p,.65,.74)),mix(-3,0,range(p,.65,.72)));
      const edgeIn=range(p,.70,.75),edgeOut=1-range(p,.82,.87);this.edge.set(edgeIn*edgeOut,0,0,mix(.85,1,edgeIn),0);
      const cameraApproach=range(p,.32,.52),cameraPull=range(p,.82,.98);this.monument.style.transform=`translate3d(0,${mix(2,0,cameraApproach)}vh,0) scale(${mix(.92,1.04,cameraApproach)*(1-.18*cameraPull)})`;
      this.index.style.opacity=range(p,.72,.76)*(1-range(p,.84,.88));
      const findingIn=range(p,.84,.88),findingOut=1-range(p,.92,.95);this.finding.style.opacity=findingIn*findingOut;this.finding.style.transform=`translate(-50%,${mix(-44,-50,findingIn)}%)`;
      const clueIn=range(p,.955,.995);this.clue.style.opacity=clueIn*.42;this.clue.style.transform=`translate3d(${mix(5,0,clueIn)}vw,0,0)`;
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new CoinDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  const framePlan=[
    {name:'recognition',start:.24,end:.40,phase:'PHASE 01 / RECOGNITION'},
    {name:'poof',start:.40,end:.57,phase:'PHASE 02 / DISAPPEARANCE'},
    {name:'fragments',start:.57,end:.77,phase:'PHASE 03 / DOUBT'},
    {name:'collapse',start:.77,end:1.1,phase:'PHASE 04 / REINTERPRETATION'}
  ];

  class ScrollFlipbook {
    constructor(){this.frames=framePlan.map(item=>({...item,element:document.querySelector(`[data-flip-frame="${item.name}"]`),thumb:document.querySelector(`[data-flip-thumb="${item.name}"]`)}));this.label=document.querySelector('.flip-phase')}
    render(p){let active=this.frames[0];this.frames.forEach(frame=>{const visible=p>=frame.start&&p<frame.end;frame.element.style.opacity=visible?1:0;frame.thumb?.classList.toggle('is-active',visible);if(visible)active=frame});this.label.textContent=active.phase}
  }

  class DiamondDirector {
    constructor(){this.track=document.querySelector('.diamond-track');this.memory=document.querySelector('.diamond-memory');this.question=document.querySelector('.diamond-question');this.physical=document.querySelector('.physical-flipbook');this.reader=document.querySelector('.flipbook-reader');this.thumbnails=document.querySelector('.flipbook-thumbnails');this.flipbook=new ScrollFlipbook();this.observation=document.querySelector('.diamond-observation');this.finding=document.querySelector('.diamond-finding');this.documentation=document.querySelector('.flipbook-documentation');this.cloud=document.querySelector('.cloud-clue');this.progress=document.querySelector('.diamond-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      const memoryIn=range(p,0,.035),memoryFade=1-.75*range(p,.12,.26),memoryReturn=range(p,.87,.98);this.memory.style.opacity=Math.max(memoryIn*memoryFade,memoryReturn*.35);this.memory.style.transform=`scale(${mix(1,.96,range(p,.08,.25))})`;
      this.question.style.opacity=range(p,.04,.07)*(1-range(p,.13,.16));this.question.style.transform=`translate(-50%,-50%) scale(${mix(.96,1,range(p,.04,.12))})`;
      const physicalIn=range(p,.05,.10),physicalOut=1-range(p,.19,.24);this.physical.style.opacity=physicalIn*physicalOut;this.physical.style.transform=`translate(-50%,-50%) translate3d(${mix(0,-18,range(p,.12,.24))}vw,0,0) scale(${mix(.72,1,physicalIn)})`;
      const readerIn=range(p,.18,.24),readerPull=range(p,.87,.92);this.reader.style.opacity=readerIn*(1-readerPull);this.reader.style.transform=`translate(-50%,-50%) translate3d(${mix(0,-8,readerPull)}vw,${mix(0,2,readerPull)}vh,0) scale(${mix(.72,1,readerIn)*(1-.28*readerPull)})`;this.thumbnails.style.opacity=readerIn*(1-readerPull);
      this.flipbook.render(p);
      this.observation.style.opacity=range(p,.55,.59)*(1-range(p,.66,.70));
      const findingIn=range(p,.83,.87),findingOut=1-range(p,.91,.94);this.finding.style.opacity=findingIn*findingOut;this.finding.style.transform=`translate(-50%,${mix(-44,-50,findingIn)}%)`;
      const docIn=range(p,.91,.955);this.documentation.style.opacity=docIn;this.documentation.style.transform=`translate3d(${mix(7,0,docIn)}vw,0,0) scale(${mix(.94,1,docIn)})`;
      const cloudIn=range(p,.96,.995);this.cloud.style.opacity=cloudIn*.45;this.cloud.style.transform=`translate3d(${mix(4,0,cloudIn)}vw,0,0)`;
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new DiamondDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class FrenchCloudDirector {
    constructor(){this.track=document.querySelector('.french-cloud-track');this.handoff=document.querySelector('.cloud-publication-handoff');this.observation=document.querySelector('.cloud-observation');this.sequence=document.querySelector('.cloud-sequence');this.frames=[...document.querySelectorAll('[data-cloud-frame]')];this.name=document.querySelector('.cloud-name');this.contact=document.querySelector('.cloud-contact');this.auction=document.querySelector('.cloud-auction-preparation');this.progress=document.querySelector('.cloud-progress span');this.navLabel=document.querySelector('.project-nav span:last-child');this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      const trackRect=this.track.getBoundingClientRect();if(trackRect.top<=innerHeight&&trackRect.bottom>=0)this.navLabel.textContent='SCENE 06 · FRENCH CLOUD';
      const handoffOut=1-range(p,.02,.13);this.handoff.style.opacity=handoffOut;this.handoff.style.transform=`translate3d(0,${mix(0,15,range(p,.02,.16))}vh,0) scale(${mix(1,.96,range(p,.02,.16))})`;
      const observationIn=range(p,.12,.16),observationOut=1-range(p,.24,.28);this.observation.style.opacity=observationIn*observationOut;this.observation.style.transform=`translate3d(0,${mix(1.5,0,observationIn)}vh,0)`;

      const sequenceIn=range(p,.14,.19);const sequenceOut=1-range(p,.87,.93);this.sequence.style.opacity=sequenceIn*sequenceOut;
      const sequenceProgress=clamp((p-.18)/.55);const active=Math.min(this.frames.length-1,Math.floor(sequenceProgress*this.frames.length));
      this.frames.forEach((frame,index)=>{frame.style.opacity=index===active?1:0;frame.style.zIndex=index===active?2:1});

      const heroGrow=range(p,.70,.80);this.sequence.style.transform=`translate(-50%,-50%) scale(${mix(1,1.62,heroGrow)})`;
      const nameIn=range(p,.80,.84),nameOut=1-range(p,.89,.93);this.name.style.opacity=nameIn*nameOut;this.name.style.transform=`translate3d(0,${mix(1.2,0,nameIn)}vh,0)`;

      const evidenceIn=range(p,.86,.91),evidenceOut=1-range(p,.965,.995);this.contact.style.opacity=evidenceIn*evidenceOut*.34;this.contact.style.transform=`translate3d(${mix(4,0,evidenceIn)}vw,0,0) scale(${mix(.96,1,evidenceIn)})`;
      const auctionIn=range(p,.955,1);this.auction.style.opacity=auctionIn*.16;this.auction.style.transform=`scale(${mix(1.035,1,auctionIn)})`;
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new FrenchCloudDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class AuctionDirector {
    constructor(){this.track=document.querySelector('.auction-track');this.stage=document.querySelector('.auction-stage');this.atmosphere=document.querySelector('.auction-pale-atmosphere');this.field=document.querySelector('.auction-field');this.room=document.querySelector('[data-auction-piece="room"]');this.support=[...document.querySelectorAll('.auction-observation')];this.statement=document.querySelector('.auction-observation-text');this.brandPrep=document.querySelector('.auction-brand-preparation');this.progress=document.querySelector('.auction-progress span');this.navLabel=document.querySelector('.project-nav span:last-child');this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    supportTransform(index,compression){const desktop=[[-3,-2],[3,-1],[4,1],[2,2]],mobile=[[-1,-1],[1,-1],[1,0],[1,1]];const offsets=innerWidth<=760?mobile:desktop;const [x,y]=offsets[index];const compressedX=[26,-21,-23,-17][index];const compressedY=[23,22,-2,-23][index];return `translate3d(${mix(x,compressedX,compression)}vw,${mix(y,compressedY,compression)}vh,0) scale(${mix(.96,.72,compression)})`}
    render=()=>{if(!this.track)return;const p=this.getProgress();const rect=this.track.getBoundingClientRect();if(rect.top<=innerHeight&&rect.bottom>=0)this.navLabel.textContent='SCENE 07 · AUCTION';
      const pale=range(p,0,.13);this.atmosphere.style.opacity=pale;this.atmosphere.style.transform=`scale(${mix(.55,1.18,pale)})`;this.stage.style.backgroundColor=`rgb(${Math.round(mix(0,248,pale))},${Math.round(mix(0,246,pale))},${Math.round(mix(0,239,pale))})`;
      const roomIn=range(p,.04,.14),roomApproach=range(p,.14,.31),compression=range(p,.76,.88),fieldOut=range(p,.93,1);this.room.style.opacity=roomIn*(1-fieldOut);this.room.style.transform=`translate(-50%,-50%) translate3d(${mix(0,-4,compression)}vw,${mix(0,1,compression)}vh,0) scale(${mix(.9,1.045,roomApproach)*mix(1,.69,compression)})`;
      const starts=[.25,.34,.43,.52];this.support.forEach((item,index)=>{const appear=range(p,starts[index],starts[index]+.065),leave=1-fieldOut;item.style.opacity=appear*leave;item.style.transform=this.supportTransform(index,compression)});
      this.field.style.transform=`scale(${mix(1,.965,compression)})`;
      const statementIn=range(p,.69,.73),statementOut=1-range(p,.765,.80);this.statement.style.opacity=statementIn*statementOut;this.statement.style.transform=`translate(-50%,${mix(-46,-50,statementIn)}%)`;
      const prep=range(p,.94,1);this.brandPrep.style.opacity=prep*.13;this.brandPrep.style.transform=`translate(-50%,-50%) scale(${mix(1.025,1,prep)})`;
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new AuctionDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class BrandLanguageDirector {
    constructor(){this.track=document.querySelector('.brand-language-track');this.stage=document.querySelector('.brand-language-stage');this.ground=document.querySelector('.brand-language-ground');this.field=document.querySelector('.brand-language-field');this.findings=[...document.querySelectorAll('.brand-finding')];this.next=document.querySelector('.brand-next-preparation');this.progress=document.querySelector('.brand-language-progress span');this.navLabel=document.querySelector('.project-nav span:last-child');this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    setFinding(index,opacity,transform,z=10){const item=this.findings[index];item.style.opacity=opacity;item.style.transform=transform;item.style.zIndex=z}
    coexistTransform(index,pullback){
      const desktop=[[-27,-22,.54],[25,-21,.52],[-25,23,.50],[25,23,.51]];
      const mobile=[[-19,-24,.48],[19,-23,.46],[-18,24,.45],[19,24,.46]];
      const [x,y,s]=(innerWidth<=760?mobile:desktop)[index];
      return `translate(-50%,-50%) translate3d(${mix(0,x,pullback)}vw,${mix(0,y,pullback)}vh,0) scale(${mix(1,s,pullback)})`;
    }
    render=()=>{if(!this.track)return;const p=this.getProgress(),r=this.track.getBoundingClientRect();if(r.top<=innerHeight&&r.bottom>=0)this.navLabel.textContent='SCENE 08 · BRAND VISUAL LANGUAGE';
      this.ground.style.opacity=range(p,0,.055);
      const coexist=range(p,.72,.86),fieldOut=range(p,.94,1);this.field.classList.toggle('is-coexisting',coexist>.9&&fieldOut<.1);

      const identityIn=range(p,0,.055),identityHold=1-range(p,.205,.255),identityReframe=range(p,.07,.19);
      const spaceIn=range(p,.205,.255),spaceOut=1-range(p,.385,.425);
      const personIn=range(p,.395,.43),personOut=1-range(p,.555,.59);
      const phraseIn=range(p,.565,.59),phraseOut=1-range(p,.69,.72);
      const individual=[identityIn*identityHold,spaceIn*spaceOut,personIn*personOut,phraseIn*phraseOut];
      const coexistOpacity=coexist*(1-fieldOut);

      this.setFinding(0,Math.max(individual[0],coexistOpacity),coexist>.001?this.coexistTransform(0,coexist):`translate(-50%,-50%) translate3d(${mix(7,-5,identityReframe)}vw,0,0) scale(1)`,14);
      this.setFinding(1,Math.max(individual[1],coexistOpacity),coexist>.001?this.coexistTransform(1,coexist):`translate(-50%,-50%) scale(${mix(1.012,1,spaceIn)})`,13);
      this.setFinding(2,Math.max(individual[2],coexistOpacity),coexist>.001?this.coexistTransform(2,coexist):'translate(-50%,-50%)',12);
      this.setFinding(3,Math.max(individual[3],coexistOpacity),coexist>.001?this.coexistTransform(3,coexist):'translate(-50%,-50%)',11);

      const prep=range(p,.955,1);this.next.style.opacity=prep*.12;this.next.style.transform=`translate(-50%,-50%) scale(${mix(1.02,1,prep)})`;
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new BrandLanguageDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class AuctioneerBodyDirector {
    constructor(){this.track=document.querySelector('.auctioneer-body-track');this.stage=document.querySelector('.auctioneer-body-stage');this.field=document.querySelector('.auctioneer-body-field');this.still=document.querySelector('.auctioneer-body-still');this.gesture=document.querySelector('.auctioneer-body-gesture');this.final=document.querySelector('.auctioneer-body-final');this.caption=document.querySelector('.auctioneer-body-caption');this.globalNav=document.querySelector('.project-nav');this.navLabel=document.querySelector('.project-nav span:last-child');this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    render=()=>{if(!this.track)return;const p=this.getProgress(),r=this.track.getBoundingClientRect();
      const active=r.top<=innerHeight&&r.bottom>=0;
      if(active){this.navLabel.textContent='SCENE 09 · THE AUCTIONEER’S BODY';this.globalNav.style.opacity=1-range(p,.82,.90)}

      const captionIn=range(p,0,.045),captionOut=1-range(p,.82,.90);
      this.caption.style.opacity=captionIn*captionOut;

      const stillIn=range(p,0,.055),stillOut=1-range(p,.265,.315);
      this.still.style.opacity=stillIn*stillOut;
      this.still.style.transform='translate(-50%,-50%) scale(1)';

      const gestureIn=range(p,.265,.315),gestureOut=1-range(p,.585,.635);
      const approach=range(p,.34,.55);
      this.gesture.style.opacity=gestureIn*gestureOut;
      this.gesture.style.transform=`translate(-50%,-50%) scale(${this.reduced?1:mix(1,1.09,approach)})`;

      const finalIn=range(p,.585,.635),finalOut=1-range(p,.865,.94);
      const pullback=range(p,.64,.86);
      this.final.style.opacity=finalIn*finalOut;
      this.final.style.transform=`translate(-50%,-50%) scale(${this.reduced?1:mix(1.09,.90,pullback)})`;

      this.field.style.opacity=1-range(p,.94,.975);
      this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new AuctioneerBodyDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class DesireDirector {
    constructor(){this.track=document.querySelector('.desire-track');this.globalNav=document.querySelector('.project-nav');this.ground=document.querySelector('.desire-ground');this.threshold=document.querySelector('.desire-threshold');this.mark=document.querySelector('.desire-mark');this.coin=document.querySelector('.desire-coin');this.bible=document.querySelector('.desire-bible');this.cloud=document.querySelector('.desire-cloud');this.invitation=document.querySelector('.desire-invitation');this.progress=document.querySelector('.desire-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    reveal(element,inStart,inEnd,outStart,outEnd,transform){const appear=range(this.p,inStart,inEnd),leave=1-range(this.p,outStart,outEnd);element.style.opacity=appear*leave;transform?.(appear,leave)}
    render=()=>{if(!this.track)return;this.p=this.getProgress();const p=this.p;
      this.ground.style.opacity=range(p,.12,.25);this.globalNav.style.opacity=1-range(p,.005,.02);
      this.reveal(this.threshold,.02,.07,.13,.18,(a,l)=>this.threshold.style.transform=`scale(${mix(.985,1,a)})`);
      this.reveal(this.mark,.18,.23,.29,.34,(a,l)=>this.mark.style.transform=`scale(${mix(.97,1,a)})`);
      this.reveal(this.coin,.31,.36,.47,.52,(a,l)=>this.coin.style.transform=`scale(${mix(.97,1,a)})`);
      this.reveal(this.bible,.50,.56,.66,.71,(a,l)=>this.bible.style.transform=`translate3d(0,${mix(1.5,0,a)}vh,0)`);
      this.reveal(this.cloud,.69,.75,.84,.89,(a,l)=>this.cloud.style.transform=`translate3d(0,${mix(1.5,0,a)}vh,0)`);
      this.reveal(this.invitation,.87,.92,1.02,1.05,(a,l)=>this.invitation.style.transform=`scale(${mix(.985,1,a)})`);
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new DesireDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class BrandSystemDirector {
    constructor(){this.track=document.querySelector('.brand-system-track');this.declaration=document.querySelector('.brand-system-declaration');this.hero=document.querySelector('.brand-system-hero');this.detail=document.querySelector('.brand-system-detail');this.signature=document.querySelector('.brand-system-signature');this.progress=document.querySelector('.brand-system-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    show(element,p,a,b,c,d,transform){const enter=range(p,a,b),leave=1-range(p,c,d);element.style.opacity=enter*leave;transform?.(enter,leave)}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      this.show(this.declaration,p,.02,.08,.19,.25,(a,l)=>this.declaration.style.transform=`scale(${mix(.985,1,a)})`);
      this.show(this.hero,p,.27,.34,.53,.59,(a,l)=>this.hero.style.transform=`translate3d(0,${mix(1.2,0,a)}vh,0)`);
      this.show(this.detail,p,.61,.68,.79,.85,(a,l)=>this.detail.style.transform=`translate3d(0,${mix(1.2,0,a)}vh,0)`);
      this.show(this.signature,p,.87,.93,1.03,1.06,(a,l)=>this.signature.style.transform=`scale(${mix(.985,1,a)})`);
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new BrandSystemDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class ProductRevealDirector {
    constructor(){this.track=document.querySelector('.product-reveal-track');this.opening=document.querySelector('.product-reveal-opening');this.hero=document.querySelector('.product-reveal-hero');this.detail=document.querySelector('.product-reveal-detail');this.closing=document.querySelector('.product-reveal-closing');this.progress=document.querySelector('.product-reveal-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    show(element,p,a,b,c,d,transform){const enter=range(p,a,b),leave=1-range(p,c,d);element.style.opacity=enter*leave;transform?.(enter,leave)}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      this.show(this.opening,p,.02,.08,.17,.23,(a,l)=>this.opening.style.transform=`scale(${mix(.985,1,a)})`);
      this.show(this.hero,p,.25,.32,.56,.62,(a,l)=>this.hero.style.transform=`scale(${mix(.965,1,a)})`);
      this.show(this.detail,p,.64,.71,.81,.87,(a,l)=>this.detail.style.transform=`scale(${mix(.975,1,a)})`);
      this.show(this.closing,p,.89,.95,1.03,1.06,(a,l)=>this.closing.style.transform=`scale(${mix(.985,1,a)})`);
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }
  new ProductRevealDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class CollectionObjectsDirector {
    constructor(){this.track=document.querySelector('.collection-objects-track');this.opening=document.querySelector('.collection-opening');this.bible=document.querySelector('.collection-bible');this.coin=document.querySelector('.collection-coin');this.detail=document.querySelector('.collection-coin-detail');this.closing=document.querySelector('.collection-objects-closing');this.progress=this.track?.querySelector('.collection-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    show(element,p,a,b,c,d,transform){const enter=range(p,a,b),leave=1-range(p,c,d);element.style.opacity=enter*leave;transform?.(enter,leave)}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      this.show(this.opening,p,.02,.08,.14,.19,(a)=>this.opening.style.transform=`scale(${mix(.99,1,a)})`);
      this.show(this.bible,p,.21,.27,.47,.53,(a)=>this.bible.style.transform=`scale(${mix(.975,1,a)})`);
      this.show(this.coin,p,.55,.61,.74,.80,(a)=>this.coin.style.transform=`scale(${mix(.97,1,a)})`);
      this.show(this.detail,p,.78,.83,.90,.94,(a)=>this.detail.style.transform=`translate3d(${mix(1.2,0,a)}vw,0,0)`);
      this.show(this.closing,p,.94,.98,1.03,1.06,(a)=>this.closing.style.transform=`scale(${mix(.99,1,a)})`);
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }

  class CollectionEditionsDirector {
    constructor(){this.track=document.querySelector('.collection-editions-track');this.hero=document.querySelector('.editions-hero');this.spread=document.querySelector('.editions-spread');this.cover=document.querySelector('.editions-cover');this.progress=this.track?.querySelector('.collection-progress span');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    show(element,p,a,b,c,d,transform){const enter=range(p,a,b),leave=1-range(p,c,d);element.style.opacity=enter*leave;transform?.(enter,leave)}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      this.show(this.hero,p,.03,.10,.28,.34,(a)=>this.hero.style.transform=`scale(${mix(.975,1,a)})`);
      this.show(this.spread,p,.36,.43,.60,.66,(a)=>this.spread.style.transform=`scale(${mix(.98,1,a)})`);
      this.show(this.cover,p,.68,.75,.92,.98,(a)=>this.cover.style.transform=`translate3d(${mix(1.2,0,a)}vw,0,0)`);
      this.progress.style.transform=`scaleY(${p})`;this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }

  new CollectionObjectsDirector().start();
  new CollectionEditionsDirector().start();
})();

(() => {
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n));
  const smooth=t=>t*t*(3-2*t);
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)));

  class ReflectionDirector {
    constructor(){this.track=document.querySelector('.reflection-track');this.statement=document.querySelector('.reflection-stage h2');this.document=document.querySelector('.reflection-stage figure');this.ticking=false}
    getProgress(){const r=this.track.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
    render=()=>{if(!this.track)return;const p=this.getProgress();
      const textIn=range(p,.06,.18),documentIn=range(p,.24,.36),leave=1-range(p,.78,.90);
      this.statement.style.opacity=textIn*leave;
      this.document.style.opacity=documentIn*leave;
      this.ticking=false
    };
    request=()=>{if(this.ticking)return;this.ticking=true;requestAnimationFrame(this.render)};
    start(){addEventListener('scroll',this.request,{passive:true});addEventListener('resize',this.request,{passive:true});this.render()}
  }

  new ReflectionDirector().start();
})();
