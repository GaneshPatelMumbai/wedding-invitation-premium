(() => {
  'use strict';

  const TOTAL_FRAMES = 360;
  const CRITICAL_FRAMES = 40;

  // DOM Elements
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderStatus = document.getElementById('preloader-status');

  const stageExterior = document.getElementById('stage-exterior');
  const exteriorFrame = document.getElementById('exterior-frame');
  const doorwayPortal = document.getElementById('doorway-portal');
  const doorLeft = document.getElementById('door-left');
  const doorRight = document.getElementById('door-right');
  const doorwayDepthVeil = document.getElementById('doorway-depth-veil');
  const enterPromptBtn = document.getElementById('enter-prompt-btn');

  const stageJourney = document.getElementById('stage-journey');
  const journeyCamera = document.getElementById('journey-camera');
  const videoCanvas = document.getElementById('video-canvas');
  const ctx =
    videoCanvas.getContext('2d', { alpha: false, desynchronized: true }) ||
    videoCanvas.getContext('2d');
  const courtyardLive = document.getElementById('courtyard-live');
  const scrollCue = document.getElementById('scroll-cue');
  const progressBar = document.getElementById('scroll-progress-bar');

  const overlayCouple = document.getElementById('overlay-couple');
  const overlayHaldi = document.getElementById('overlay-haldi');
  const overlayEngagement = document.getElementById('overlay-engagement');

  const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
  const replayBtn = document.getElementById('replay-btn');

  // Decoded GPU-ready frames (ImageBitmap or HTMLImageElement)
  const frames = new Array(TOTAL_FRAMES);

  // Playback & Smooth Scroll State
  let hasEntered = false;
  let isTransitioning = false;

  // Silky inertial scroll controller (smooths chunky mouse-wheel ticks)
  let wheelActive = false;
  let targetScrollY = 0;
  let currentScrollY = 0;
  let programmaticScroll = false;

  // Video progress damping (delta-time independent)
  let targetProgress = 0;
  let smoothProgress = 0;
  let lastDrawnExact = -1;
  let lastTimestamp = performance.now();

  // =========================================================================
  // 1. OFF-MAIN-THREAD FRAME DECODING & PROGRESSIVE PRELOADING
  // =========================================================================
  function frameSrc(index1Based) {
    const padded = String(index1Based).padStart(4, '0');
    return `assets/frames/frame_${padded}.webp?v=2`;
  }

  function loadImageElement(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (img.decode) {
          img.decode().then(() => resolve(img)).catch(() => resolve(img));
        } else {
          resolve(img);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function loadDecodedFrame(index0Based) {
    if (frames[index0Based]) return frames[index0Based];
    const src = frameSrc(index0Based + 1);

    // Prefer fetch + createImageBitmap so decoding happens completely off the main thread
    if (typeof createImageBitmap === 'function') {
      try {
        const res = await fetch(src);
        if (res.ok) {
          const blob = await res.blob();
          const bmp = await createImageBitmap(blob);
          frames[index0Based] = bmp;
          return bmp;
        }
      } catch (_) {
        // Fallback below
      }
    }

    const img = await loadImageElement(src);
    frames[index0Based] = img;
    return img;
  }

  async function preloadAssets() {
    const coreAssets = [
      'assets/processed/facade.png',
      'assets/processed/door_left.png',
      'assets/processed/door_right.png',
      'assets/processed/ext_tree.png',
      'assets/processed/courtyard_nobells.webp',
      'assets/processed/bell_left.png',
      'assets/processed/bell_right.png',
      'assets/processed/courtyard_leaves.png',
    ];

    // Preload opening frames + every 9th frame across the whole timeline for instant scrub coverage
    const keySpreadIndices = [];
    for (let i = 0; i < CRITICAL_FRAMES; i++) keySpreadIndices.push(i);
    for (let i = CRITICAL_FRAMES; i < TOTAL_FRAMES; i += 9) keySpreadIndices.push(i);

    const totalCritical = coreAssets.length + keySpreadIndices.length;
    let loaded = 0;

    const bump = (label) => {
      loaded += 1;
      const pct = Math.min(100, Math.round((loaded / totalCritical) * 100));
      preloaderBar.style.width = `${pct}%`;
      if (label) preloaderStatus.textContent = label;
    };

    // 1) Core motion-graphic layers
    await Promise.all(
      coreAssets.map((src) =>
        loadImageElement(src).then(() => bump('Lighting the Wada Diyas…'))
      )
    );

    // 2) Opening + spread keyframes decoded off-thread
    const batchSize = 14;
    for (let s = 0; s < keySpreadIndices.length; s += batchSize) {
      const slice = keySpreadIndices.slice(s, s + batchSize);
      await Promise.all(
        slice.map((idx) =>
          loadDecodedFrame(idx).then(() => bump('Preparing Smooth Courtyard Walk…'))
        )
      );
    }

    // Draw frame 0 immediately
    drawBlendedFrame(0, true);

    // Reveal opening Wada scene
    preloaderStatus.textContent = 'Welcome to the Wada';
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 240);

    // 3) Stream all remaining intermediate frames silently in background
    streamRemainingFrames();
  }

  async function streamRemainingFrames() {
    // Pass A: Fill every 3rd frame first for rapid mid-density coverage
    const passA = [];
    const passB = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (frames[i]) continue;
      if (i % 3 === 0) passA.push(i);
      else passB.push(i);
    }

    const queue = passA.concat(passB);
    const concurrency = 12;

    for (let i = 0; i < queue.length; i += concurrency) {
      const chunk = queue.slice(i, i + concurrency);
      await Promise.all(chunk.map((idx) => loadDecodedFrame(idx)));
    }
  }

  // =========================================================================
  // 2. ROYAL CARVED WOODEN DOOR OPENING SOUND (WEB AUDIO API)
  //    Heavy antique latch release + deep teak-wood swing + slow hinge creak
  //    with warm Wada stone-courtyard reverb
  // =========================================================================
  function createCourtyardReverb(ac, seconds = 1.5, decay = 2.6) {
    const rate = ac.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ac.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        // Low-passed warm stone reflection noise
        const white = Math.random() * 2 - 1;
        prev = prev * 0.72 + white * 0.28;
        data[i] = prev * env * 0.6;
      }
    }
    const convolver = ac.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  function playRoyalDoorSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ac = new AudioCtx();
      if (ac.state === 'suspended') ac.resume();

      const now = ac.currentTime;
      const master = ac.createGain();
      master.gain.setValueAtTime(0.85, now);
      master.connect(ac.destination);

      const reverb = createCourtyardReverb(ac, 1.55, 2.5);
      const wetGain = ac.createGain();
      wetGain.gain.setValueAtTime(0.42, now);
      reverb.connect(wetGain);
      wetGain.connect(master);

      const connectBoth = (node) => {
        node.connect(master);
        node.connect(reverb);
      };

      // A) Antique brass latch unbolting (0.00s - 0.20s)
      const latchThud = ac.createOscillator();
      const latchGain = ac.createGain();
      latchThud.type = 'triangle';
      latchThud.frequency.setValueAtTime(98, now);
      latchThud.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      latchGain.gain.setValueAtTime(0.001, now);
      latchGain.gain.linearRampToValueAtTime(0.28, now + 0.012);
      latchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      latchThud.connect(latchGain);
      connectBoth(latchGain);
      latchThud.start(now);
      latchThud.stop(now + 0.2);

      // Subtle warm brass ring of door handle
      [412, 745].forEach((freq, idx) => {
        const ring = ac.createOscillator();
        const rg = ac.createGain();
        ring.type = 'sine';
        ring.frequency.setValueAtTime(freq, now + 0.015);
        rg.gain.setValueAtTime(0.0001, now + 0.015);
        rg.gain.linearRampToValueAtTime(idx === 0 ? 0.055 : 0.028, now + 0.028);
        rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
        ring.connect(rg);
        connectBoth(rg);
        ring.start(now + 0.015);
        ring.stop(now + 0.36);
      });

      // B) Deep heavy royal teak-wood door movement rumble (0.08s - 2.35s)
      const noiseLen = Math.floor(ac.sampleRate * 2.5);
      const noiseBuf = ac.createBuffer(1, noiseLen, ac.sampleRate);
      const nd = noiseBuf.getChannelData(0);
      let brown = 0;
      for (let i = 0; i < noiseLen; i++) {
        const white = Math.random() * 2 - 1;
        brown = (brown + 0.035 * white) / 1.035;
        nd[i] = brown * 3.2;
      }

      const rumbleSrc = ac.createBufferSource();
      rumbleSrc.buffer = noiseBuf;

      const woodLP = ac.createBiquadFilter();
      woodLP.type = 'lowpass';
      woodLP.frequency.setValueAtTime(165, now + 0.08);
      woodLP.frequency.linearRampToValueAtTime(220, now + 0.95);
      woodLP.frequency.linearRampToValueAtTime(125, now + 2.25);

      const woodBody = ac.createBiquadFilter();
      woodBody.type = 'bandpass';
      woodBody.frequency.setValueAtTime(92, now + 0.08);
      woodBody.Q.setValueAtTime(2.2, now + 0.08);

      const rumbleGain = ac.createGain();
      rumbleGain.gain.setValueAtTime(0.0001, now + 0.06);
      rumbleGain.gain.linearRampToValueAtTime(0.42, now + 0.45);
      rumbleGain.gain.setValueAtTime(0.38, now + 1.35);
      rumbleGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.38);

      rumbleSrc.connect(woodLP);
      woodLP.connect(rumbleGain);
      rumbleSrc.connect(woodBody);
      woodBody.connect(rumbleGain);
      connectBoth(rumbleGain);
      rumbleSrc.start(now + 0.06);
      rumbleSrc.stop(now + 2.45);

      // C) Slow organic antique iron-hinge wooden creak (0.14s - 2.10s)
      // Stick-slip frequency modulation gives authentic slow palace-door character
      const creakOsc = ac.createOscillator();
      creakOsc.type = 'sawtooth';
      creakOsc.frequency.setValueAtTime(128, now + 0.14);
      creakOsc.frequency.linearRampToValueAtTime(178, now + 0.65);
      creakOsc.frequency.linearRampToValueAtTime(152, now + 1.2);
      creakOsc.frequency.linearRampToValueAtTime(192, now + 1.65);
      creakOsc.frequency.linearRampToValueAtTime(118, now + 2.12);

      // Subtle stick-slip grain LFO modulating hinge pitch
      const grainLfo = ac.createOscillator();
      const grainDepth = ac.createGain();
      grainLfo.type = 'sine';
      grainLfo.frequency.setValueAtTime(14, now + 0.14);
      grainLfo.frequency.linearRampToValueAtTime(9.5, now + 1.3);
      grainLfo.frequency.linearRampToValueAtTime(6.5, now + 2.1);
      grainDepth.gain.setValueAtTime(14, now + 0.14);
      grainDepth.gain.linearRampToValueAtTime(9, now + 2.1);
      grainLfo.connect(grainDepth);
      grainDepth.connect(creakOsc.frequency);

      // Warm wooden resonator filter (keeps creak rich & mellow, never harsh)
      const creakBP = ac.createBiquadFilter();
      creakBP.type = 'bandpass';
      creakBP.frequency.setValueAtTime(320, now + 0.14);
      creakBP.frequency.linearRampToValueAtTime(420, now + 1.0);
      creakBP.frequency.linearRampToValueAtTime(260, now + 2.1);
      creakBP.Q.setValueAtTime(3.6, now + 0.14);

      const creakLP = ac.createBiquadFilter();
      creakLP.type = 'lowpass';
      creakLP.frequency.setValueAtTime(760, now + 0.14);

      const creakGain = ac.createGain();
      creakGain.gain.setValueAtTime(0.0001, now + 0.14);
      creakGain.gain.linearRampToValueAtTime(0.085, now + 0.42);
      creakGain.gain.linearRampToValueAtTime(0.045, now + 0.92);
      creakGain.gain.linearRampToValueAtTime(0.075, now + 1.48);
      creakGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.14);

      creakOsc.connect(creakBP);
      creakBP.connect(creakLP);
      creakLP.connect(creakGain);
      connectBoth(creakGain);

      creakOsc.start(now + 0.14);
      grainLfo.start(now + 0.14);
      creakOsc.stop(now + 2.18);
      grainLfo.stop(now + 2.18);

      // D) Soft heavy wooden settle as doors finish swinging wide (~2.02s)
      const settleOsc = ac.createOscillator();
      const settleGain = ac.createGain();
      settleOsc.type = 'sine';
      settleOsc.frequency.setValueAtTime(66, now + 2.02);
      settleOsc.frequency.exponentialRampToValueAtTime(34, now + 2.26);
      settleGain.gain.setValueAtTime(0.0001, now + 2.02);
      settleGain.gain.linearRampToValueAtTime(0.14, now + 2.05);
      settleGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
      settleOsc.connect(settleGain);
      connectBoth(settleGain);
      settleOsc.start(now + 2.02);
      settleOsc.stop(now + 2.35);
    } catch (_) {
      // Ignore if audio is blocked by browser policy
    }
  }

  // =========================================================================
  // 3. ONE-TAKE CINEMATIC DOOR OPENING & CONNECTED COURTYARD DOLLY ZOOM
  //    Zero cut, zero duplicate image — real live courtyard sits directly behind
  //    the chroma-keyed doors and glides through a slight cinematic closeup!
  // =========================================================================
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeInOutQuart = (t) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  function applyClosedState() {
    exteriorFrame.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
    exteriorFrame.style.opacity = '1';
    doorLeft.style.transform = '';
    doorRight.style.transform = '';
    doorLeft.style.filter = '';
    doorRight.style.filter = '';
    doorwayDepthVeil.style.opacity = '0.48';
    // Real courtyard waits right behind the doors in subtle interior shade & framing
    journeyCamera.style.transform = 'translate3d(0, 0, 0) scale(1.06)';
    journeyCamera.style.filter = 'brightness(0.84)';
  }

  applyClosedState();

  function triggerDoorEntrance() {
    if (isTransitioning || hasEntered) return;
    isTransitioning = true;

    playRoyalDoorSound();
    stageExterior.classList.add('is-opening');

    const startTime = performance.now();
    const TOTAL_DURATION = 4.05; // seconds for complete unbroken cinema move

    function stepEntrance(now) {
      const elapsed = (now - startTime) * 0.001;

      // 1) Slow royal carved doors swing open (0.04s -> 2.15s)
      const doorP = easeInOutCubic(clamp01((elapsed - 0.04) / 2.11));
      const angle = doorP * 112;
      const doorShade = (1 - 0.28 * doorP).toFixed(3);
      doorLeft.style.transform = `rotateY(${(-angle).toFixed(2)}deg)`;
      doorRight.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      doorLeft.style.filter = `brightness(${doorShade})`;
      doorRight.style.filter = `brightness(${doorShade})`;

      // Threshold interior shadow lifts as sunlight pours through the opening doors
      const veilOpacity = 0.48 * (1 - easeOutCubic(clamp01(elapsed / 1.85)));
      doorwayDepthVeil.style.opacity = veilOpacity.toFixed(3);

      // 2) Optical exponential dolly zoom straight through the open doorway (0.72s -> 3.08s)
      // Exponential scaling matches real physical camera motion toward a doorway!
      const zoomRaw = clamp01((elapsed - 0.72) / 2.36);
      const zoomP = easeInOutQuart(zoomRaw);
      const extScale = Math.pow(6.35, zoomP);
      exteriorFrame.style.transform = `translate3d(-50%, -50%, 0) scale(${extScale.toFixed(4)})`;

      // Softly dissolve remaining outer wooden frame ONLY after doorway fills the viewport
      const edgeFade = clamp01((zoomRaw - 0.76) / 0.24);
      const extOpacity = 1 - edgeFade * edgeFade * (3 - 2 * edgeFade);
      exteriorFrame.style.opacity = extOpacity.toFixed(3);

      // 3) Real live inner courtyard glides smoothly into a slight cinematic closeup
      //    (1.06 -> 1.15 as we cross the threshold), then settles gracefully to 1.00!
      let ctScale;
      if (elapsed <= 2.68) {
        const pushP = easeInOutSine(clamp01((elapsed - 0.65) / 2.03));
        ctScale = 1.06 + 0.09 * pushP; // slight cinematic closeup to 1.15x
      } else {
        const settleP = easeInOutSine(clamp01((elapsed - 2.68) / (TOTAL_DURATION - 2.68)));
        ctScale = 1.15 - 0.15 * settleP; // gently breathes back to full 1.00x courtyard
      }

      const brightP = easeOutCubic(clamp01((elapsed - 0.35) / 1.95));
      const ctBright = 0.84 + 0.16 * brightP;

      journeyCamera.style.transform = `translate3d(0, 0, 0) scale(${ctScale.toFixed(4)})`;
      journeyCamera.style.filter =
        ctBright >= 0.999 ? 'none' : `brightness(${ctBright.toFixed(3)})`;

      if (elapsed < TOTAL_DURATION) {
        requestAnimationFrame(stepEntrance);
      } else {
        // Land cleanly in full resting second scene — zero edit, zero jump!
        journeyCamera.style.transform = 'translate3d(0, 0, 0) scale(1)';
        journeyCamera.style.filter = 'none';
        hasEntered = true;
        isTransitioning = false;
        stageExterior.classList.add('is-hidden');
        document.body.classList.remove('locked');
        document.body.classList.add('entered');
        scrollCue.classList.add('visible');
        window.scrollTo(0, 0);
        targetScrollY = 0;
        currentScrollY = 0;
        wheelActive = false;
        syncProgressFromScroll(0);
      }
    }

    requestAnimationFrame(stepEntrance);
  }

  doorwayPortal.addEventListener('click', triggerDoorEntrance);
  enterPromptBtn.addEventListener('click', triggerDoorEntrance);
  doorwayPortal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerDoorEntrance();
    }
  });

  // Replay Entrance button
  replayBtn.addEventListener('click', () => {
    wheelActive = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    hasEntered = false;
    isTransitioning = false;
    targetScrollY = 0;
    currentScrollY = 0;
    targetProgress = 0;
    smoothProgress = 0;
    drawBlendedFrame(0, true);
    courtyardLive.style.opacity = '1';
    courtyardLive.style.visibility = 'visible';
    document.body.classList.remove('entered');
    document.body.classList.add('locked');
    stageExterior.classList.remove('is-hidden', 'is-opening');
    applyClosedState();
  });

  // =========================================================================
  // 4. SILKY INERTIAL WHEEL SCROLLING + NATIVE SCROLL SYNC
  // =========================================================================
  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  // Smooth desktop mouse wheel ticks so each scroll notch glides effortlessly
  window.addEventListener(
    'wheel',
    (e) => {
      if (!hasEntered || e.ctrlKey || e.metaKey) return;
      e.preventDefault();

      // Normalize deltaMode (pixels vs lines vs pages)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      // Clamp extreme spikes while keeping fast flicks responsive
      delta = Math.max(-260, Math.min(260, delta));

      if (!wheelActive) {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
        wheelActive = true;
      }

      // Slightly gentle multiplier makes the video pan feel lush and cinematic
      targetScrollY = Math.max(0, Math.min(getMaxScrollY(), targetScrollY + delta * 0.82));
    },
    { passive: false }
  );

  // If the user drags the scrollbar, uses touch, or presses keys, hand control smoothly back
  window.addEventListener(
    'scroll',
    () => {
      if (programmaticScroll) {
        programmaticScroll = false;
        return;
      }
      // Native scroll (scrollbar drag, touch, keyboard)
      wheelActive = false;
      currentScrollY = window.scrollY;
      targetScrollY = window.scrollY;
      syncProgressFromScroll(window.scrollY);
    },
    { passive: true }
  );

  window.addEventListener(
    'touchstart',
    () => {
      wheelActive = false;
    },
    { passive: true }
  );

  window.addEventListener(
    'keydown',
    (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        wheelActive = false;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      targetScrollY = Math.min(targetScrollY, getMaxScrollY());
      currentScrollY = Math.min(currentScrollY, getMaxScrollY());
      syncProgressFromScroll(window.scrollY);
    },
    { passive: true }
  );

  // Chapter Dot Smooth Glide Navigation
  chapterDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      if (!hasEntered) return;
      const target = parseFloat(dot.dataset.target);
      let destY = 0;
      if (target > 1) {
        destY = document.getElementById('stage-finale').offsetTop;
      } else {
        const scrollable = Math.max(1, stageJourney.offsetHeight - window.innerHeight);
        destY = stageJourney.offsetTop + target * scrollable;
      }
      currentScrollY = window.scrollY;
      targetScrollY = Math.max(0, Math.min(getMaxScrollY(), destY));
      wheelActive = true;
    });
  });

  function syncProgressFromScroll(scrollY) {
    const journeyTop = stageJourney.offsetTop;
    const scrollable = Math.max(1, stageJourney.offsetHeight - window.innerHeight);
    const scrolled = scrollY - journeyTop;
    targetProgress = Math.max(0, Math.min(1, scrolled / scrollable));

    // Overall page progress bar
    const docScrollable = Math.max(1, getMaxScrollY());
    const pagePct = Math.max(0, Math.min(100, (scrollY / docScrollable) * 100));
    progressBar.style.width = `${pagePct.toFixed(2)}%`;

    // Active chapter dot
    let activeIdx = 0;
    if (scrolled > scrollable + window.innerHeight * 0.15) {
      activeIdx = 4; // Blessings / Finale
    } else if (targetProgress >= 0.55) {
      activeIdx = 3; // Engagement
    } else if (targetProgress >= 0.33) {
      activeIdx = 2; // Haldi
    } else if (targetProgress >= 0.16) {
      activeIdx = 1; // Couple
    } else {
      activeIdx = 0; // Courtyard
    }

    chapterDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  // =========================================================================
  // 5. SUB-FRAME FRACTIONAL BLENDING CANVAS RENDERER
  // =========================================================================
  function getNearestFrame(index) {
    if (frames[index]) return frames[index];
    for (let offset = 1; offset < 30; offset++) {
      if (index - offset >= 0 && frames[index - offset]) return frames[index - offset];
      if (index + offset < TOTAL_FRAMES && frames[index + offset]) return frames[index + offset];
    }
    return null;
  }

  function drawBlendedFrame(exactFrame, force = false) {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, exactFrame));
    if (!force && Math.abs(clamped - lastDrawnExact) < 0.0025) return;

    const f0 = Math.floor(clamped);
    const f1 = Math.min(TOTAL_FRAMES - 1, f0 + 1);
    const frac = clamped - f0;

    const img0 = getNearestFrame(f0);
    if (!img0) return;

    const w = videoCanvas.width;
    const h = videoCanvas.height;

    ctx.globalAlpha = 1;
    ctx.drawImage(img0, 0, 0, w, h);

    // Sub-frame optical cross-dissolve eliminates visible frame stepping when scrolling slowly
    if (frac > 0.015 && f1 !== f0) {
      const img1 = frames[f1];
      if (img1 && img1 !== img0) {
        ctx.globalAlpha = frac;
        ctx.drawImage(img1, 0, 0, w, h);
        ctx.globalAlpha = 1;
      }
    }

    lastDrawnExact = clamped;
  }

  /**
   * Smooth trapezoidal envelope returning 0..1 across [inStart..inEnd..outStart..outEnd]
   */
  function envelope(p, inStart, inEnd, outStart, outEnd) {
    if (p <= inStart || p >= outEnd) return 0;
    if (p < inEnd) {
      const t = (p - inStart) / (inEnd - inStart);
      return t * t * (3 - 2 * t);
    }
    if (p > outStart) {
      const t = (outEnd - p) / (outEnd - outStart);
      return t * t * (3 - 2 * t);
    }
    return 1;
  }

  // =========================================================================
  // 6. MAIN DELTA-TIME-INDEPENDENT 60/120FPS ANIMATION LOOP
  // =========================================================================
  function renderLoop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) * 0.001));
    lastTimestamp = now;

    // 1) Update smooth inertial scroll position if wheel/dot glide is active
    if (wheelActive && hasEntered) {
      const scrollEase = 1 - Math.exp(-6.8 * dt);
      const diff = targetScrollY - currentScrollY;
      if (Math.abs(diff) > 0.35) {
        currentScrollY += diff * scrollEase;
        programmaticScroll = true;
        window.scrollTo(0, currentScrollY);
        syncProgressFromScroll(currentScrollY);
      } else {
        currentScrollY = targetScrollY;
        programmaticScroll = true;
        window.scrollTo(0, currentScrollY);
        syncProgressFromScroll(currentScrollY);
        wheelActive = false;
      }
    }

    // 2) Frame-rate-independent cinema damping on video progress
    const progressEase = 1 - Math.exp(-8.5 * dt);
    const pDiff = targetProgress - smoothProgress;
    if (Math.abs(pDiff) > 0.00005) {
      smoothProgress += pDiff * progressEase;
    } else {
      smoothProgress = targetProgress;
    }

    // 3) Draw sub-frame blended video canvas
    const exactFrame = smoothProgress * (TOTAL_FRAMES - 1);
    drawBlendedFrame(exactFrame);

    // 4) Live Motion Graphic Courtyard (Frame 1) smooth crossfade
    const liveAlpha = Math.max(0, Math.min(1, 1 - smoothProgress / 0.032));
    courtyardLive.style.opacity = liveAlpha.toFixed(3);
    courtyardLive.style.visibility = liveAlpha > 0.008 ? 'visible' : 'hidden';

    if (hasEntered) {
      scrollCue.classList.toggle('visible', smoothProgress < 0.022);
    }

    // 5) Keyframe Overlay 1: ADARSH weds SHIVPRIYA (Image 4 ~ centered courtyard, fades out before pan)
    const coupleAlpha = envelope(smoothProgress, 0.165, 0.20, 0.24, 0.272);
    overlayCouple.style.opacity = coupleAlpha.toFixed(3);
    overlayCouple.style.transform = `translate3d(0, ${((1 - coupleAlpha) * 20).toFixed(1)}px, 0) scale(${(0.96 + coupleAlpha * 0.04).toFixed(3)})`;

    // 6) Keyframe Overlay 2: Haldi Ceremony (Image 5 ~ p = 0.35-0.48)
    const haldiAlpha = envelope(smoothProgress, 0.33, 0.37, 0.455, 0.495);
    overlayHaldi.style.opacity = haldiAlpha.toFixed(3);
    overlayHaldi.style.transform = `translate3d(0, ${((1 - haldiAlpha) * 24).toFixed(1)}px, 0)`;

    // 7) Keyframe Overlay 3: Engagement Ceremony (Image 6 ~ p = 0.58-0.69)
    const engAlpha = envelope(smoothProgress, 0.565, 0.605, 0.685, 0.725);
    overlayEngagement.style.opacity = engAlpha.toFixed(3);
    overlayEngagement.style.transform = `translate3d(0, ${((1 - engAlpha) * 24).toFixed(1)}px, 0)`;

    requestAnimationFrame(renderLoop);
  }

  // =========================================================================
  // 7. AMBIENT FLOATING SUNLIGHT MOTES PARTICLE SYSTEM
  // =========================================================================
  function createParticleSystem(canvasId, count, isActiveFn) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const pctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.clientWidth || 1280;
      canvas.height = canvas.clientHeight || 720;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.5,
      vx: 0.14 + Math.random() * 0.26,
      vy: -0.08 - Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.24 + Math.random() * 0.52,
      warm: Math.random() > 0.35,
    }));

    function tick(t) {
      if (isActiveFn && !isActiveFn()) {
        requestAnimationFrame(tick);
        return;
      }
      pctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = t * 0.001;

      for (const m of motes) {
        m.x += m.vx + Math.sin(time * 0.8 + m.phase) * 0.18;
        m.y += m.vy + Math.cos(time * 0.6 + m.phase) * 0.12;

        if (m.x > canvas.width + 10) m.x = -10;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }

        const pulse = 0.6 + 0.4 * Math.sin(time * 2.1 + m.phase);
        const a = m.alpha * pulse;

        pctx.beginPath();
        pctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        pctx.fillStyle = m.warm
          ? `rgba(255, 224, 138, ${a.toFixed(3)})`
          : `rgba(245, 168, 66, ${a.toFixed(3)})`;
        pctx.fill();
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 8. FINALE REVEAL OBSERVER
  // =========================================================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal-item').forEach((el) => {
    revealObserver.observe(el);
  });

  // Boot
  preloadAssets();
  createParticleSystem('exterior-particles', 34, () => !hasEntered && !isTransitioning);
  createParticleSystem('journey-particles', 26, () => hasEntered);
  requestAnimationFrame(renderLoop);
})();
