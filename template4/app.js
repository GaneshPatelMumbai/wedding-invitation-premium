(() => {
  'use strict';

  const STORAGE_KEY = 'prathu_template4_royal_marathi_v1';

  // =========================================================================
  // 1. MARATHI DATE, DAY (वार) AUTO-FORMATTER & PRESET LIBRARY
  // =========================================================================
  const MARATHI_DAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const MARATHI_MONTHS = [
    'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
    'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर',
  ];
  const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

  const toMarathiDigits = (str) => String(str).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);

  function getMarathiDay(isoDate) {
    if (!isoDate) return '';
    const p = isoDate.split('-').map(Number);
    if (p.length !== 3 || p.some(Number.isNaN)) return '';
    return MARATHI_DAYS[new Date(p[0], p[1] - 1, p[2]).getDay()] || '';
  }

  function formatMarathiDate(isoDate) {
    if (!isoDate) return '';
    const p = isoDate.split('-').map(Number);
    if (p.length !== 3 || p.some(Number.isNaN)) return isoDate;
    return `${toMarathiDigits(p[2])} ${MARATHI_MONTHS[p[1] - 1] || ''} ${toMarathiDigits(p[0])}`;
  }

  const PRESETS = {
    ganeshCaptions: ['॥ श्री गणेशाय नमः ॥', 'श्री गणेशाच्या कृपेने मंगलारंभ', 'गणपती बाप्पा मोरया!'],
    ganeshMantras: [
      'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      'श्री गणेशाय नमः।\nमंगलमूर्ती मोरया, मंगलकार्यास शुभारंभ॥',
    ],
    familyTexts: [
      '[परिवाराचे नाव] परिवार\nआपणांस सस्नेह आमंत्रित करीत आहे.',
      '[परिवाराचे नाव] परिवाराचे आपणांस सहर्ष निमंत्रण!',
      'आनंदाच्या या मंगलप्रसंगी आपणांस सस्नेह निमंत्रण!',
      '[परिवाराचे नाव] परिवार आपल्या स्वागतास उत्सुक आहे.',
    ],
    coupleTexts: [
      'आमची लाडकी कन्या\n[वधूचे नाव]\nआणि\nआमचे लाडके सुपुत्र\n[वराचे नाव]\nयांचा शुभविवाह सोहळा आयोजित केला आहे.',
      'दोन मनांचा, दोन कुटुंबांचा सुंदर मिलाफ…',
      '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाहाचे सस्नेह निमंत्रण!',
      'एका नव्या आयुष्याची मंगल सुरुवात…',
    ],
    sakharpudaTexts: [
      'साखरेच्या गोडव्याने नात्याची गोड सुरुवात…\nसाखरपुडा समारंभास आपणांस सस्नेह निमंत्रण!',
      'दोन कुटुंबांच्या नात्याची गोड सुरुवात!',
    ],
    haladTexts: [
      'हळदीचा रंग, आनंदाचा संग…\nया मंगल सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.',
      'हळदीच्या शुभ रंगात रंगूया!',
      'हळद लागली, आनंदाची चाहूल झाली!',
    ],
    weddingTexts: [
      '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाह सोहळ्यास आपणांस सस्नेह निमंत्रण!',
      'मंगलाष्टकांच्या मंगल स्वरात, नव्या आयुष्याची सुरुवात…',
      'या मंगल क्षणी आपली उपस्थिती आणि शुभाशीर्वाद अपेक्षित आहेत.',
    ],
    receptionTexts: [
      'नव्या नात्याचा आनंद, नव्या प्रवासाचा उत्सव…\nस्वागत समारंभास आपले सहर्ष स्वागत!',
      'आपल्या उपस्थितीने आमचा आनंद द्विगुणित करावा.',
    ],
    closingTexts: [
      'आपली उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अनमोल आहेत.\nमनःपूर्वक धन्यवाद!',
      'आपल्या सदिच्छा आणि आशीर्वादांनी आमचा आनंद द्विगुणित करावा.\nमनःपूर्वक आभार!',
    ],
    rsvpButtons: ['उपस्थिती कळवा', 'RSVP करा', 'आयोजकांशी संपर्क साधा'],
  };

  function getDefaultData() {
    return {
      ganesh: {
        caption: '॥ श्री गणेशाय नमः ॥',
        mantra: 'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        customImage: '',
      },
      family: {
        heading: 'सस्नेह निमंत्रण',
        familyName: 'कुलकर्णी व देशमुख',
        text: '[परिवाराचे नाव] परिवार\nआपणांस सस्नेह आमंत्रित करीत आहे.',
      },
      couple: {
        brideName: 'स्नेहल',
        brideScript: 'Snehal',
        brideParents: 'सौ. सुनिता व श्री. प्रदीप देशमुख यांची लाडकी कन्या',
        bridePhoto: '',
        groomName: 'विवेक',
        groomScript: 'Vivek',
        groomParents: 'सौ. मंगल व श्री. सुभाष कुलकर्णी यांचे लाडके सुपुत्र',
        groomPhoto: '',
        announcementText:
          'आमची लाडकी कन्या\n[वधूचे नाव]\nआणि\nआमचे लाडके सुपुत्र\n[वराचे नाव]\nयांचा शुभविवाह सोहळा आयोजित केला आहे.',
      },
      events: [
        {
          id: 'sakharpuda',
          kind: 'sakharpuda',
          optional: true,
          enabled: true,
          heading: 'साखरपुडा समारंभ',
          date: '2027-02-12',
          time: 'संध्याकाळी ५:३० वाजता',
          venueName: 'मंगलमूर्ती लॉन्स व सभागृह',
          venueAddress: 'प्रभात रोड, डेक्कन जिमखाना, पुणे – ४११००४',
          dressCode: '',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Prabhat+Road+Pune',
          text: 'साखरेच्या गोडव्याने नात्याची गोड सुरुवात…\nसाखरपुडा समारंभास आपणास सस्नेह निमंत्रण!',
        },
        {
          id: 'halad',
          kind: 'halad',
          optional: true,
          enabled: true,
          heading: 'हळदी समारंभ',
          date: '2027-02-13',
          time: 'सकाळी १०:३० वाजता',
          venueName: 'सूर्यवंशी हेरिटेज वाडा अंगण',
          venueAddress: 'कोथरूड, पौड रोड, पुणे – ४११०३८',
          dressCode: 'पिवळा / पारंपरिक पोशाख',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Kothrud+Pune',
          text: 'हळदीचा रंग, आनंदाचा संग…\nया मंगल सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.',
        },
        {
          id: 'wedding',
          kind: 'wedding',
          optional: false,
          enabled: true,
          heading: 'शुभविवाह',
          date: '2027-02-14',
          time: 'दुपारी १२:२८ वाजता',
          venueName: 'श्री सिद्धिविनायक मंगल कार्यालय',
          venueAddress: 'लक्ष्मी रोड, सदाशिव पेठ, पुणे – ४११०३०',
          dressCode: '',
          mangalashtak: '॥ शुभमंगल सावधान ॥',
          mapsLink: 'https://maps.google.com/?q=Sadashiv+Peth+Pune',
          text: '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाह सोहळ्यास आपणांस सस्नेह निमंत्रण!',
        },
        {
          id: 'reception',
          kind: 'reception',
          optional: true,
          enabled: true,
          heading: 'स्वागत समारंभ',
          date: '2027-02-14',
          time: 'संध्याकाळी ७:०० वाजता',
          venueName: 'रॉयल पॅलेस बॅन्क्वेट्स',
          venueAddress: 'कोरेगाव पार्क, पुणे – ४११००१',
          dressCode: '',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Koregaon+Park+Pune',
          text: 'नव्या नात्याचा आनंद, नव्या प्रवासाचा उत्सव…\nस्वागत समारंभास आपले सहर्ष स्वागत!',
        },
      ],
      closing: {
        heading: 'शुभाशीर्वाद व मनःपूर्वक धन्यवाद',
        message: 'आपली उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अनमोल आहेत.\nमनःपूर्वक धन्यवाद!',
        brideFamily: 'देशमुख परिवार',
        groomFamily: 'कुलकर्णी परिवार',
      },
      rsvp: {
        enabled: true,
        heading: 'उपस्थिती कळवा',
        message: 'आपल्या आगमनाची आम्ही आतुरतेने वाट पाहत आहोत!',
        contactName: 'श्री. प्रदीप देशमुख / श्री. सुभाष कुलकर्णी',
        mobile: '+91 98220 12345',
        whatsapp: '919822012345',
        buttonText: 'उपस्थिती कळवा',
      },
    };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultData();
      return Object.assign(getDefaultData(), JSON.parse(raw));
    } catch (_) {
      return getDefaultData();
    }
  }

  function saveData(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  let data = loadData();

  const interpolateText = (tpl) =>
    String(tpl || '')
      .replace(/\[परिवाराचे नाव\]/g, data.family.familyName || '')
      .replace(/\[वधूचे नाव\]/g, data.couple.brideName || 'स्नेहल')
      .replace(/\[वराचे नाव\]/g, data.couple.groomName || 'विवेक');

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function buildGoogleCalendarUrl() {
    const wed = data.events.find((e) => e.kind === 'wedding') || data.events.find((e) => e.enabled) || data.events[0];
    const compact = ((wed && wed.date) || '2027-02-14').replace(/-/g, '');
    const location = wed ? [wed.venueName, wed.venueAddress].filter(Boolean).join(', ') : 'पुणे';
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${data.couple.brideName} आणि ${data.couple.groomName} — शुभविवाह सोहळा`,
      dates: `${compact}T063000Z/${compact}T103000Z`,
      details: wed ? `${interpolateText(wed.text)}\n\nमुहूर्त: ${wed.time || ''}\nस्थळ: ${location}` : 'शुभविवाह सोहळा',
      location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  const DEFAULT_GANESH_SVG = `
    <svg class="t4-ganesh-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="श्री गणेश">
      <defs>
        <linearGradient id="gRoyalGold" x1="18" y1="12" x2="102" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f2cf78"/>
          <stop offset="50%" stop-color="#b87e22"/>
          <stop offset="100%" stop-color="#7c1528"/>
        </linearGradient>
      </defs>
      <path d="M60 12 L71 26 H49 Z" fill="url(#gRoyalGold)"/>
      <path d="M44 30 C49 23 71 23 76 30" stroke="url(#gRoyalGold)" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M55 37 Q60 40 65 37" stroke="#b31b38" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="41.5" r="2.2" fill="#b31b38"/>
      <path d="M41 40 C26 39 20 53 26 65 C30 72 38 69 41 62" stroke="url(#gRoyalGold)" stroke-width="3.5" stroke-linecap="round" fill="rgba(236,208,134,0.18)"/>
      <path d="M79 40 C94 39 100 53 94 65 C90 72 82 69 79 62" stroke="url(#gRoyalGold)" stroke-width="3.5" stroke-linecap="round" fill="rgba(236,208,134,0.18)"/>
      <path d="M44 43 C44 33 76 33 76 43 C76 54 67 59 64 68 C62 75 68 81 74 78 C78 76 78 71 74 70" stroke="url(#gRoyalGold)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M49 48 Q52 46 55 48" stroke="#560d1b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M65 48 Q68 46 71 48" stroke="#560d1b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44 69 C35 76 35 93 48 99 C55 102 65 102 72 99 C85 93 85 76 76 69" stroke="url(#gRoyalGold)" stroke-width="3.8" stroke-linecap="round" fill="rgba(236,208,134,0.14)"/>
      <path d="M32 104 Q60 112 88 104" stroke="#b87e22" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="84" r="3" fill="#b31b38" opacity="0.85"/>
    </svg>
  `;

  // =========================================================================
  // 2. SUBTLE WEB AUDIO SYNTH (SILK PULL RUSTLE & ROYAL CHIME)
  // =========================================================================
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playRoyalRevealChime() {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [392.0, 493.88, 587.33, 783.99, 987.77]; // Warm G major royal shimmer chord
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.045 / (i * 0.35 + 1), now + i * 0.08 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 2.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 2.3);
      });
    } catch (_) {}
  }

  // =========================================================================
  // 3. ACT I: REAL-TIME VERLET PHYSICS CRIMSON SATIN RIBBON + DOORS + CURTAINS
  // =========================================================================
  const introOverlay = document.getElementById('t4-intro-overlay');
  const ribbonCanvas = document.getElementById('t4-ribbon-canvas');
  const pullPrompt = document.getElementById('t4-pull-prompt');
  const btnReplay = document.getElementById('t4-btn-replay');

  let introFinished = false;
  let introTimers = [];

  const rCtx = ribbonCanvas.getContext('2d');
  let rW = 600;
  let rH = 900;
  let rDpr = 1;

  // Verlet chain factory for silky hanging ribbon tails
  function makeTailChain(knotX, knotY, side, segCount = 13) {
    const pts = [];
    const segLen = Math.min(rW, rH) * 0.032;
    for (let i = 0; i < segCount; i++) {
      const t = i / (segCount - 1);
      // Natural S-curve matching Image 1's graceful draped ribbon tails!
      const curveX = side * (t * rW * 0.33 + Math.sin(t * Math.PI * 1.35) * rW * 0.045);
      const curveY = t * rH * 0.255 + Math.sin(t * Math.PI) * rH * 0.025;
      pts.push({
        x: knotX + curveX,
        y: knotY + curveY,
        ox: knotX + curveX,
        oy: knotY + curveY,
        baseDx: curveX,
        baseDy: curveY,
      });
    }
    return { pts, segLen, side };
  }

  const ribState = {
    untied: false,
    untiedAt: 0,
    pullT: 0,
    dragSide: 0, // -1 left, +1 right, 0 none
    pointerX: 0,
    pointerY: 0,
    dragStartY: 0,
    activePointerId: null,
    tugBounce: 0,
    leftTail: null,
    rightTail: null,
    burstParticles: [],
  };

  function getKnotPos() {
    return { x: rW * 0.5, y: rH * 0.505 };
  }

  function resizeRibbonCanvas() {
    const rect = ribbonCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rDpr = Math.min(2, window.devicePixelRatio || 1);
    rW = rect.width;
    rH = rect.height;
    ribbonCanvas.width = Math.round(rW * rDpr);
    ribbonCanvas.height = Math.round(rH * rDpr);
    rCtx.setTransform(rDpr, 0, 0, rDpr, 0, 0);

    const k = getKnotPos();
    if (!ribState.leftTail || !ribState.untied) {
      ribState.leftTail = makeTailChain(k.x, k.y, -1);
      ribState.rightTail = makeTailChain(k.x, k.y, 1);
    }
  }

  function spawnUntieBurst(cx, cy) {
    ribState.burstParticles = [];
    for (let i = 0; i < 64; i++) {
      const ang = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.3;
      const spd = 2.2 + Math.random() * 6.8;
      ribState.burstParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        r: 1.8 + Math.random() * 3.8,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        isPetal: i % 4 === 0,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
      });
    }
  }

  function triggerUntieSequence() {
    if (ribState.untied) return;
    ribState.untied = true;
    ribState.untiedAt = performance.now();
    ribState.dragSide = 0;
    ribState.pullT = 1;
    ribbonCanvas.classList.remove('is-dragging');
    ribbonCanvas.classList.add('is-untied');
    pullPrompt.classList.remove('visible');
    pullPrompt.classList.add('hidden');

    const k = getKnotPos();
    spawnUntieBurst(k.x, k.y);
    playRoyalRevealChime();

    // Give both ribbon tails an outward release impulse so they flutter gracefully downward
    [ribState.leftTail, ribState.rightTail].forEach((tail) => {
      if (!tail) return;
      tail.pts.forEach((p, idx) => {
        p.ox = p.x - tail.side * (1.2 + idx * 0.16);
        p.oy = p.y - (1.4 + Math.random() * 1.6);
      });
    });

    // Clear any prior timers
    introTimers.forEach(clearTimeout);
    introTimers = [];

    // 1) Slowly swing open the two royal crimson doors (~0.42s after knot bursts)
    introTimers.push(
      setTimeout(() => {
        introOverlay.classList.add('doors-opening');
      }, 420)
    );

    // 2) Doors open to reveal Royal Gold Silk Curtains & Welcome Crest (~1.6s)
    introTimers.push(
      setTimeout(() => {
        introOverlay.classList.add('curtains-hold');
      }, 1600)
    );

    // 3) Begin smooth 4-second curtain slide-off animation (~1.4s hold on curtains, then 4.0s glide!)
    introTimers.push(
      setTimeout(() => {
        introOverlay.classList.add('curtains-parting');
        document.body.classList.remove('t4-locked');
        introFinished = true;
      }, 3000)
    );

    // 4) Cleanly retire intro overlay ONLY AFTER the full 4-second curtain slide finishes (3000 + 4100 = 7100ms)
    introTimers.push(
      setTimeout(() => {
        introOverlay.classList.add('is-done');
      }, 7100)
    );
  }

  function resetOpeningSequence() {
    introTimers.forEach(clearTimeout);
    introTimers = [];
    introFinished = false;
    document.body.classList.add('t4-locked');
    introOverlay.classList.remove('doors-opening', 'curtains-hold', 'curtains-parting', 'is-done');
    ribbonCanvas.classList.remove('is-untied', 'is-dragging');
    ribState.untied = false;
    ribState.pullT = 0;
    ribState.dragSide = 0;
    ribState.burstParticles = [];
    resizeRibbonCanvas();
    pullPrompt.classList.remove('hidden');
    setTimeout(() => {
      if (!ribState.untied) pullPrompt.classList.add('visible');
    }, 350);
  }

  btnReplay.addEventListener('click', resetOpeningSequence);

  // Pointer Events on Ribbon Canvas (grab either left or right tail end and pull down!)
  function getCanvasLocal(e) {
    const rect = ribbonCanvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  ribbonCanvas.addEventListener('pointerdown', (e) => {
    if (ribState.untied || !ribState.leftTail || !ribState.rightTail) return;
    ensureAudio();
    const pos = getCanvasLocal(e);

    // Measure minimum distance to lower half of left or right ribbon tail
    let bestSide = 0;
    let bestDist = Infinity;
    [ribState.leftTail, ribState.rightTail].forEach((tail) => {
      for (let i = 4; i < tail.pts.length; i++) {
        const d = Math.hypot(pos.x - tail.pts[i].x, pos.y - tail.pts[i].y);
        if (d < bestDist) {
          bestDist = d;
          bestSide = tail.side;
        }
      }
    });

    // Also allow grabbing right below the bow loops to feel super forgiving & intuitive
    const k = getKnotPos();
    const hitRadius = Math.max(76, rW * 0.16);
    if (bestDist <= hitRadius || (pos.y > k.y - 20 && pos.y < k.y + rH * 0.34 && Math.abs(pos.x - k.x) < rW * 0.44)) {
      ribState.dragSide = bestSide || (pos.x < k.x ? -1 : 1);
      ribState.activePointerId = e.pointerId;
      ribState.pointerX = pos.x;
      ribState.pointerY = pos.y;
      ribState.dragStartY = pos.y;
      ribbonCanvas.setPointerCapture(e.pointerId);
      ribbonCanvas.classList.add('is-dragging');
    }
  });

  ribbonCanvas.addEventListener('pointermove', (e) => {
    if (ribState.untied || !ribState.dragSide || e.pointerId !== ribState.activePointerId) return;
    const pos = getCanvasLocal(e);
    ribState.pointerX = pos.x;
    ribState.pointerY = pos.y;

    const k = getKnotPos();
    const tail = ribState.dragSide < 0 ? ribState.leftTail : ribState.rightTail;
    const tipBaseY = k.y + tail.pts[tail.pts.length - 1].baseDy;
    const dyFromStart = Math.max(0, pos.y - ribState.dragStartY);
    const dyFromTip = Math.max(0, pos.y - (tipBaseY - 26));
    const pullPixels = Math.max(dyFromStart, dyFromTip * 0.92);
    const threshold = Math.max(105, rH * 0.135);

    ribState.pullT = Math.min(1, pullPixels / threshold);
    if (ribState.pullT >= 0.88) {
      triggerUntieSequence();
    }
  });

  function endRibbonDrag(e) {
    if (!ribState.dragSide || (e && e.pointerId !== ribState.activePointerId)) return;
    if (ribState.pullT >= 0.56) {
      triggerUntieSequence();
    } else {
      // Playful silk bounce recoil when tapped/released too early
      ribState.tugBounce = 1;
      ribState.dragSide = 0;
      ribState.activePointerId = null;
      ribbonCanvas.classList.remove('is-dragging');
    }
  }

  ribbonCanvas.addEventListener('pointerup', endRibbonDrag);
  ribbonCanvas.addEventListener('pointercancel', endRibbonDrag);

  function stepTailVerlet(tail, nowSec, isDragged) {
    const k = getKnotPos();
    const pts = tail.pts;
    const n = pts.length;
    const untiedElapsed = ribState.untied ? (performance.now() - ribState.untiedAt) * 0.001 : 0;

    // 1) Verlet Integration
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      if (!ribState.untied && i === 0) {
        p.x = k.x + tail.side * 4;
        p.y = k.y + 4;
        continue;
      }

      const damping = ribState.untied ? 0.985 : 0.9;
      const vx = (p.x - p.ox) * damping;
      const vy = (p.y - p.oy) * damping;
      p.ox = p.x;
      p.oy = p.y;

      if (ribState.untied) {
        // Free-falling silk ribbon with realistic air flutter & gravity!
        const flutter = Math.sin(nowSec * 5.5 + i * 0.55 + tail.side) * 0.36;
        p.x += vx + flutter + tail.side * 0.14;
        p.y += vy + 0.52 + untiedElapsed * 0.18;
      } else {
        // Gentle idle breeze + spring memory toward graceful sculpted S-curve
        const breeze = Math.sin(nowSec * 1.9 + i * 0.42 + (tail.side < 0 ? 0 : 1.7)) * (1.2 + i * 0.34);
        const targetX = k.x + p.baseDx + breeze;
        const targetY = k.y + p.baseDy + Math.cos(nowSec * 1.4 + i * 0.3) * 1.8 + ribState.tugBounce * 10 * (i / n);
        const pullStiff = isDragged ? 0.012 : 0.085;
        p.x += vx + (targetX - p.x) * pullStiff;
        p.y += vy + (targetY - p.y) * pullStiff + 0.18;
      }
    }

    // 2) Pin tip to user's pointer while dragging!
    if (isDragged && !ribState.untied) {
      const tip = pts[n - 1];
      tip.x += (ribState.pointerX - tip.x) * 0.55;
      tip.y += (ribState.pointerY - tip.y) * 0.55;
    }

    // 3) Distance Constraints (smooth lengthening as user pulls!)
    const extraLen = isDragged ? 1 + ribState.pullT * 0.48 : 1;
    const targetSeg = tail.segLen * extraLen;
    for (let iter = 0; iter < 6; iter++) {
      if (!ribState.untied) {
        pts[0].x = k.x + tail.side * 4;
        pts[0].y = k.y + 4;
      }
      if (isDragged && !ribState.untied) {
        pts[n - 1].x = ribState.pointerX;
        pts[n - 1].y = ribState.pointerY;
      }
      for (let i = 0; i < n - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const diff = (dist - targetSeg) / dist;
        if (!ribState.untied && i === 0) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else if (isDragged && !ribState.untied && i + 1 === n - 1) {
          a.x += dx * diff;
          a.y += dy * diff;
        } else {
          a.x += dx * diff * 0.5;
          a.y += dy * diff * 0.5;
          b.x -= dx * diff * 0.5;
          b.y -= dy * diff * 0.5;
        }
      }
    }
  }

  function drawSilkTail(tail, alpha) {
    const pts = tail.pts;
    const n = pts.length;
    const baseThick = Math.max(15, rW * 0.048);

    // Build smooth ribbon polygon using segment normals
    const leftEdge = [];
    const rightEdge = [];
    for (let i = 0; i < n; i++) {
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(n - 1, i + 1)];
      let tx = pNext.x - pPrev.x;
      let ty = pNext.y - pPrev.y;
      const len = Math.hypot(tx, ty) || 1;
      tx /= len;
      ty /= len;
      const nx = -ty;
      const ny = tx;
      const t = i / (n - 1);
      // Slight elegant ribbon flare toward cut tip + silky twist modulation
      const twist = 0.84 + 0.16 * Math.cos(t * Math.PI * 2.1);
      const halfW = baseThick * (0.48 + 0.24 * t) * twist;
      leftEdge.push({ x: pts[i].x + nx * halfW, y: pts[i].y + ny * halfW });
      rightEdge.push({ x: pts[i].x - nx * halfW, y: pts[i].y - ny * halfW });
    }

    rCtx.save();
    rCtx.globalAlpha = alpha;

    // Soft cast shadow on velvet door
    rCtx.shadowColor = 'rgba(18, 2, 5, 0.58)';
    rCtx.shadowBlur = 14;
    rCtx.shadowOffsetY = 7;

    rCtx.beginPath();
    rCtx.moveTo(leftEdge[0].x, leftEdge[0].y);
    for (let i = 1; i < n; i++) rCtx.lineTo(leftEdge[i].x, leftEdge[i].y);
    // Decorative V-notched swallowtail cut at ribbon end!
    const tip = pts[n - 1];
    const pBefore = pts[n - 2];
    const vdx = tip.x - pBefore.x;
    const vdy = tip.y - pBefore.y;
    const vlen = Math.hypot(vdx, vdy) || 1;
    rCtx.lineTo(tip.x - (vdx / vlen) * (baseThick * 0.42), tip.y - (vdy / vlen) * (baseThick * 0.42));
    for (let i = n - 1; i >= 0; i--) rCtx.lineTo(rightEdge[i].x, rightEdge[i].y);
    rCtx.closePath();

    // Rich crimson satin linear gradient along the tail
    const grad = rCtx.createLinearGradient(pts[0].x, pts[0].y, tip.x, tip.y);
    grad.addColorStop(0, '#4f0815');
    grad.addColorStop(0.24, '#8d1a2f');
    grad.addColorStop(0.48, '#b52c44');
    grad.addColorStop(0.7, '#700f22');
    grad.addColorStop(0.88, '#9f2339');
    grad.addColorStop(1, '#580a18');
    rCtx.fillStyle = grad;
    rCtx.fill();

    // Subtle satin center specular sheen & fine gold hem stitch
    rCtx.shadowColor = 'transparent';
    rCtx.strokeStyle = 'rgba(242, 206, 134, 0.42)';
    rCtx.lineWidth = 1.1;
    rCtx.stroke();

    // Highlight stripe down middle of silk tail
    rCtx.beginPath();
    rCtx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < n; i++) rCtx.lineTo(pts[i].x, pts[i].y);
    rCtx.strokeStyle = 'rgba(255, 198, 206, 0.16)';
    rCtx.lineWidth = baseThick * 0.34;
    rCtx.lineCap = 'round';
    rCtx.stroke();

    rCtx.restore();
  }

  function drawSatinBowAndSash(nowSec) {
    const k = getKnotPos();
    const untiedElapsed = ribState.untied ? (performance.now() - ribState.untiedAt) * 0.001 : 0;
    const sashAlpha = ribState.untied ? Math.max(0, 1 - untiedElapsed * 2.2) : 1;
    const bowAlpha = ribState.untied ? Math.max(0, 1 - untiedElapsed * 3.1) : 1;

    // 1) Horizontal Satin Sash spanning the doors (loosens & parts smoothly on untie!)
    if (sashAlpha > 0.01) {
      const sashH = Math.max(22, rW * 0.064);
      const partGap = ribState.untied ? untiedElapsed * rW * 0.9 : 0;
      const sag = ribState.pullT * 10 + Math.sin(nowSec * 1.6) * 1.2;

      rCtx.save();
      rCtx.globalAlpha = sashAlpha;
      rCtx.shadowColor = 'rgba(15, 2, 5, 0.55)';
      rCtx.shadowBlur = 14;
      rCtx.shadowOffsetY = 6;

      // Left sash half
      const gL = rCtx.createLinearGradient(0, k.y - sashH * 0.5, 0, k.y + sashH * 0.5);
      gL.addColorStop(0, '#4a0714');
      gL.addColorStop(0.32, '#9a2036');
      gL.addColorStop(0.55, '#bd334b');
      gL.addColorStop(0.8, '#6e0f20');
      gL.addColorStop(1, '#3b050f');

      rCtx.fillStyle = gL;
      // Left wing
      rCtx.beginPath();
      rCtx.moveTo(rW * 0.105, k.y - sashH * 0.52);
      rCtx.quadraticCurveTo(rW * 0.3, k.y - sashH * 0.38 + sag * 0.5, k.x - partGap, k.y - sashH * 0.28 + sag);
      rCtx.lineTo(k.x - partGap, k.y + sashH * 0.32 + sag);
      rCtx.quadraticCurveTo(rW * 0.3, k.y + sashH * 0.44 + sag * 0.5, rW * 0.105, k.y + sashH * 0.52);
      rCtx.closePath();
      rCtx.fill();

      // Right wing
      rCtx.beginPath();
      rCtx.moveTo(rW * 0.895, k.y - sashH * 0.52);
      rCtx.quadraticCurveTo(rW * 0.7, k.y - sashH * 0.38 + sag * 0.5, k.x + partGap, k.y - sashH * 0.28 + sag);
      rCtx.lineTo(k.x + partGap, k.y + sashH * 0.32 + sag);
      rCtx.quadraticCurveTo(rW * 0.7, k.y + sashH * 0.44 + sag * 0.5, rW * 0.895, k.y + sashH * 0.52);
      rCtx.closePath();
      rCtx.fill();

      rCtx.restore();
    }

    // 2) Sculpted Satin Bow Loops (shrink physically as user pulls that side's tail!)
    if (bowAlpha > 0.01) {
      const baseLoopW = rW * 0.22;
      const baseLoopH = rW * 0.115;
      const leftScale = ribState.dragSide === -1 ? Math.max(0.28, 1 - ribState.pullT * 0.72) : 1 - ribState.pullT * 0.18;
      const rightScale = ribState.dragSide === 1 ? Math.max(0.28, 1 - ribState.pullT * 0.72) : 1 - ribState.pullT * 0.18;
      const breathe = 1 + 0.018 * Math.sin(nowSec * 1.9);

      const drawLoop = (side, sc) => {
        const lw = baseLoopW * sc * breathe;
        const lh = baseLoopH * sc * breathe;
        rCtx.save();
        rCtx.globalAlpha = bowAlpha;
        rCtx.translate(k.x, k.y);
        rCtx.rotate(side * (-0.06 + ribState.pullT * 0.16));

        rCtx.shadowColor = 'rgba(14, 1, 4, 0.62)';
        rCtx.shadowBlur = 16;
        rCtx.shadowOffsetY = 8;

        const lg = rCtx.createLinearGradient(0, -lh, side * lw, lh);
        lg.addColorStop(0, '#5a0918');
        lg.addColorStop(0.35, '#a8253c');
        lg.addColorStop(0.58, '#c93c54');
        lg.addColorStop(0.82, '#731022');
        lg.addColorStop(1, '#440611');

        rCtx.fillStyle = lg;
        rCtx.beginPath();
        rCtx.moveTo(0, -lh * 0.16);
        rCtx.bezierCurveTo(side * lw * 0.58, -lh * 1.24, side * lw * 1.18, -lh * 0.72, side * lw * 1.02, lh * 0.12);
        rCtx.bezierCurveTo(side * lw * 0.9, lh * 0.88, side * lw * 0.35, lh * 0.76, 0, lh * 0.22);
        rCtx.closePath();
        rCtx.fill();

        // Deep inner satin pocket fold
        rCtx.shadowColor = 'transparent';
        rCtx.fillStyle = 'rgba(38, 3, 10, 0.56)';
        rCtx.beginPath();
        rCtx.moveTo(side * lw * 0.16, 0);
        rCtx.bezierCurveTo(side * lw * 0.52, -lh * 0.36, side * lw * 0.82, -lh * 0.18, side * lw * 0.74, lh * 0.1);
        rCtx.bezierCurveTo(side * lw * 0.62, lh * 0.32, side * lw * 0.34, lh * 0.2, side * lw * 0.16, 0);
        rCtx.closePath();
        rCtx.fill();

        // Subtle gold rim glint
        rCtx.strokeStyle = 'rgba(246, 212, 138, 0.35)';
        rCtx.lineWidth = 1.1;
        rCtx.stroke();
        rCtx.restore();
      };

      drawLoop(-1, leftScale);
      drawLoop(1, rightScale);

      // 3) Carved Antique-Gold 4-Petal Floral Brooch at Center Knot (matches Image 1!)
      const bRad = Math.max(18, rW * 0.056) * (1 - ribState.pullT * 0.14);
      const tremble = ribState.dragSide ? Math.sin(nowSec * 36) * ribState.pullT * 2.5 : 0;
      const tilt = ribState.dragSide * ribState.pullT * 0.22;

      rCtx.save();
      rCtx.globalAlpha = bowAlpha;
      rCtx.translate(k.x + tremble, k.y + ribState.pullT * 6);
      rCtx.rotate(tilt + Math.sin(nowSec * 1.2) * 0.025);
      rCtx.shadowColor = 'rgba(18, 2, 5, 0.65)';
      rCtx.shadowBlur = 12;
      rCtx.shadowOffsetY = 4;

      const bg = rCtx.createRadialGradient(-bRad * 0.25, -bRad * 0.25, 2, 0, 0, bRad * 1.15);
      bg.addColorStop(0, '#fff4cf');
      bg.addColorStop(0.38, '#ecc46e');
      bg.addColorStop(0.75, '#b67d26');
      bg.addColorStop(1, '#754911');

      // 4 sculpted lotus petals
      for (let i = 0; i < 4; i++) {
        rCtx.save();
        rCtx.rotate((Math.PI / 2) * i);
        rCtx.beginPath();
        rCtx.moveTo(0, 0);
        rCtx.quadraticCurveTo(bRad * 0.56, -bRad * 0.52, 0, -bRad * 1.12);
        rCtx.quadraticCurveTo(-bRad * 0.56, -bRad * 0.52, 0, 0);
        rCtx.fillStyle = bg;
        rCtx.fill();
        rCtx.strokeStyle = '#fff3ca';
        rCtx.lineWidth = 1;
        rCtx.stroke();
        rCtx.restore();
      }
      // 4 smaller diagonal gold leaves
      for (let i = 0; i < 4; i++) {
        rCtx.save();
        rCtx.rotate((Math.PI / 2) * i + Math.PI / 4);
        rCtx.beginPath();
        rCtx.moveTo(0, 0);
        rCtx.quadraticCurveTo(bRad * 0.3, -bRad * 0.36, 0, -bRad * 0.72);
        rCtx.quadraticCurveTo(-bRad * 0.3, -bRad * 0.36, 0, 0);
        rCtx.fillStyle = '#cf983c';
        rCtx.fill();
        rCtx.restore();
      }
      // Center jewel bead
      rCtx.beginPath();
      rCtx.arc(0, 0, bRad * 0.22, 0, Math.PI * 2);
      rCtx.fillStyle = '#fff6d8';
      rCtx.fill();
      rCtx.restore();
    }
  }

  function drawTailGrabHalos(nowSec) {
    if (ribState.untied || ribState.dragSide !== 0) return;
    [ribState.leftTail, ribState.rightTail].forEach((tail, idx) => {
      if (!tail) return;
      const tip = tail.pts[tail.pts.length - 1];
      const pulse = 0.5 + 0.5 * Math.sin(nowSec * 3.1 + idx * 1.2);
      rCtx.save();
      rCtx.beginPath();
      rCtx.arc(tip.x, tip.y, 13 + pulse * 10, 0, Math.PI * 2);
      rCtx.strokeStyle = `rgba(248, 220, 146, ${(0.25 + 0.45 * (1 - pulse)).toFixed(3)})`;
      rCtx.lineWidth = 1.6;
      rCtx.stroke();

      rCtx.beginPath();
      rCtx.arc(tip.x, tip.y, 4.5, 0, Math.PI * 2);
      rCtx.fillStyle = `rgba(255, 242, 198, ${(0.55 + 0.35 * pulse).toFixed(3)})`;
      rCtx.fill();
      rCtx.restore();
    });
  }

  function renderRibbonLoop(now) {
    if (introOverlay.classList.contains('is-done')) return;
    const nowSec = now * 0.001;
    ribState.tugBounce *= 0.88;

    rCtx.clearRect(0, 0, rW, rH);

    if (ribState.leftTail && ribState.rightTail) {
      stepTailVerlet(ribState.leftTail, nowSec, ribState.dragSide === -1);
      stepTailVerlet(ribState.rightTail, nowSec, ribState.dragSide === 1);

      const untiedElapsed = ribState.untied ? (now - ribState.untiedAt) * 0.001 : 0;
      const tailAlpha = ribState.untied ? Math.max(0, 1 - Math.max(0, untiedElapsed - 0.65) * 1.25) : 1;

      if (tailAlpha > 0.01) {
        drawSilkTail(ribState.leftTail, tailAlpha);
        drawSilkTail(ribState.rightTail, tailAlpha);
      }
      drawSatinBowAndSash(nowSec);
      drawTailGrabHalos(nowSec);
    }

    // Golden stardust & blush petal untie burst particles
    for (let i = ribState.burstParticles.length - 1; i >= 0; i--) {
      const p = ribState.burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.11;
      p.vx *= 0.985;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        ribState.burstParticles.splice(i, 1);
        continue;
      }
      rCtx.save();
      rCtx.globalAlpha = p.life;
      rCtx.translate(p.x, p.y);
      rCtx.rotate(p.rot);
      if (p.isPetal) {
        rCtx.fillStyle = '#f5a5b8';
        rCtx.beginPath();
        rCtx.ellipse(0, 0, p.r * 1.8, p.r * 0.9, 0, 0, Math.PI * 2);
        rCtx.fill();
      } else {
        rCtx.fillStyle = '#fce39c';
        rCtx.shadowColor = '#f2be4a';
        rCtx.shadowBlur = 8;
        rCtx.beginPath();
        rCtx.arc(0, 0, p.r, 0, Math.PI * 2);
        rCtx.fill();
      }
      rCtx.restore();
    }
  }

  // =========================================================================
  // 4. ACT II: SCENE CHOREOGRAPHY, ARTWORK MAPPING & 3D DEPTH STAGE
  // =========================================================================
  const AMBIENT_AURAS = {
    ganesh: 'radial-gradient(circle at 50% 42%, rgba(246, 212, 132, 0.28) 0%, transparent 64%)',
    family: 'radial-gradient(circle at 50% 48%, rgba(235, 165, 178, 0.22) 0%, transparent 62%)',
    bride: 'radial-gradient(circle at 50% 50%, rgba(245, 152, 174, 0.30) 0%, transparent 62%)',
    groom: 'radial-gradient(circle at 50% 50%, rgba(242, 204, 120, 0.28) 0%, transparent 62%)',
    couple: 'radial-gradient(circle at 50% 46%, rgba(248, 198, 146, 0.28) 0%, transparent 64%)',
    sakharpuda: 'radial-gradient(circle at 50% 68%, rgba(255, 224, 145, 0.36) 0%, transparent 62%)',
    halad: 'radial-gradient(circle at 50% 50%, rgba(255, 210, 72, 0.38) 0%, transparent 65%)',
    wedding: 'radial-gradient(circle at 50% 62%, rgba(255, 218, 125, 0.35) 0%, transparent 66%)',
    reception: 'radial-gradient(circle at 50% 50%, rgba(220, 118, 148, 0.26) 0%, transparent 65%)',
    closing: 'radial-gradient(circle at 50% 48%, rgba(246, 212, 132, 0.28) 0%, transparent 64%)',
    custom: 'radial-gradient(circle at 50% 50%, rgba(242, 196, 132, 0.26) 0%, transparent 64%)',
  };

  // Maps every scene type to one of the 5 uploaded interior artworks + procedural motion FX
  const SCENE_STYLE = {
    ganesh:     { art: 'diamond', zone: 't4-zone-center', mandalaOp: 0.42, mandalaDir: 1,  tasselsOp: 0.85, glintOp: 0 },
    family:     { art: 'arch',    zone: 't4-zone-arch',   mandalaOp: 0.14, mandalaDir: -1, tasselsOp: 0.45, glintOp: 0 },
    bride:      { art: 'circle',  zone: 't4-zone-circle', mandalaOp: 0.62, mandalaDir: -1, tasselsOp: 0.35, glintOp: 0 },
    groom:      { art: 'circle',  zone: 't4-zone-circle', mandalaOp: 0.62, mandalaDir: 1,  tasselsOp: 0.35, glintOp: 0 },
    couple:     { art: 'diamond', zone: 't4-zone-center', mandalaOp: 0.48, mandalaDir: 1,  tasselsOp: 0.72, glintOp: 0 },
    sakharpuda: { art: 'rings',   zone: 't4-zone-rings',  mandalaOp: 0.0,  mandalaDir: 1,  tasselsOp: 0.55, glintOp: 1 },
    halad:      { art: 'arch',    zone: 't4-zone-arch',   mandalaOp: 0.24, mandalaDir: -1, tasselsOp: 0.65, glintOp: 0 },
    wedding:    { art: 'mandap',  zone: 't4-zone-mandap', mandalaOp: 0.0,  mandalaDir: 1,  tasselsOp: 0.95, glintOp: 0 },
    reception:  { art: 'mandap',  zone: 't4-zone-mandap', mandalaOp: 0.0,  mandalaDir: -1, tasselsOp: 0.82, glintOp: 0 },
    closing:    { art: 'diamond', zone: 't4-zone-center', mandalaOp: 0.45, mandalaDir: 1,  tasselsOp: 0.78, glintOp: 0 },
    custom:     { art: 'arch',    zone: 't4-zone-arch',   mandalaOp: 0.20, mandalaDir: 1,  tasselsOp: 0.55, glintOp: 0 },
  };

  function buildSceneList() {
    const list = [
      { id: 'ganesh', title: 'श्री गणेश वंदना', styleKey: 'ganesh' },
      { id: 'family', title: data.family.heading || 'सस्नेह निमंत्रण', styleKey: 'family' },
      { id: 'bride', title: `वधू — ${data.couple.brideName}`, styleKey: 'bride' },
      { id: 'groom', title: `वर — ${data.couple.groomName}`, styleKey: 'groom' },
      { id: 'couple', title: 'वधू-वर परिचय', styleKey: 'couple' },
    ];
    data.events.forEach((ev) => {
      if (!ev.enabled) return;
      list.push({
        id: `ev-${ev.id}`,
        title: ev.heading || 'कार्यक्रम',
        styleKey: SCENE_STYLE[ev.kind] ? ev.kind : 'custom',
        event: ev,
      });
    });
    list.push({
      id: 'closing',
      title: data.rsvp.enabled ? 'शुभाशीर्वाद व RSVP' : 'शुभाशीर्वाद व आभार',
      styleKey: 'closing',
    });
    return list;
  }

  let scenes = buildSceneList();

  // DOM References
  const preloader = document.getElementById('t4-preloader');
  const preloaderBar = document.getElementById('t4-preloader-bar');
  const preloaderLabel = document.getElementById('t4-preloader-label');
  const progressRibbon = document.getElementById('t4-progress-ribbon');
  const scenePillText = document.getElementById('t4-scene-pill-text');
  const chapterRail = document.getElementById('t4-chapter-rail');
  const ambientAura = document.getElementById('t4-ambient-aura');
  const folioEl = document.getElementById('t4-folio');
  const scenesHost = document.getElementById('t4-scenes-host');
  const btnPrev = document.getElementById('t4-btn-prev');
  const btnNext = document.getElementById('t4-btn-next');
  const scrollHint = document.getElementById('t4-scroll-hint');
  const goldMandala = document.getElementById('t4-gold-mandala');
  const archTassels = document.getElementById('t4-arch-tassels');
  const ringGlint = document.getElementById('t4-ring-glint');
  const depthBackHost = document.getElementById('t4-depth-back');
  const depthFrontHost = document.getElementById('t4-depth-front');

  const artLayers = {
    diamond: document.getElementById('art-diamond'),
    arch: document.getElementById('art-arch'),
    circle: document.getElementById('art-circle'),
    rings: document.getElementById('art-rings'),
    mandap: document.getElementById('art-mandap'),
  };

  let sceneEls = [];
  let railDots = [];

  function renderEventHtml(ev, zoneClass) {
    const day = getMarathiDay(ev.date);
    const formattedDate = formatMarathiDate(ev.date);
    const isWedding = ev.kind === 'wedding';
    const timeLabel = isWedding ? 'मुहूर्त' : 'वेळ';

    return `
      <div class="${zoneClass}">
        <h2 class="t4-heading-main t4-z3">${escapeHtml(ev.heading)}</h2>
        ${
          isWedding
            ? `<p class="t4-parents-text t4-z2" style="font-weight:700;color:var(--crimson-700)">${escapeHtml(data.couple.brideName)} <span style="color:var(--lotus-pink)">♥</span> ${escapeHtml(data.couple.groomName)}</p>`
            : ''
        }
        ${isWedding && ev.mangalashtak ? `<p class="t4-mangalashtak t4-z2">${escapeHtml(ev.mangalashtak)}</p>` : ''}
        ${ev.text ? `<p class="t4-body-text t4-z2">${escapeHtml(interpolateText(ev.text))}</p>` : ''}
        <div class="t4-meta-box t4-z4">
          ${formattedDate ? `<div class="t4-meta-row"><span class="t4-meta-label">दिनांक:</span><span>${escapeHtml(formattedDate)}${day ? ` (${escapeHtml(day)})` : ''}</span></div>` : ''}
          ${ev.time ? `<div class="t4-meta-row"><span class="t4-meta-label">${timeLabel}:</span><span>${escapeHtml(ev.time)}</span></div>` : ''}
          ${ev.venueName ? `<div class="t4-meta-row"><span class="t4-meta-label">स्थळ:</span><span>${escapeHtml(ev.venueName)}</span></div>` : ''}
          ${ev.venueAddress ? `<div class="t4-meta-row" style="font-size:0.68rem;color:var(--maroon-soft)"><span>${escapeHtml(ev.venueAddress)}</span></div>` : ''}
          ${ev.dressCode ? `<div><span class="t4-dress-badge">पोशाख: ${escapeHtml(ev.dressCode)}</span></div>` : ''}
        </div>
        <div class="t4-action-row t4-z3">
          ${ev.mapsLink ? `<a class="t4-btn-outline" href="${escapeHtml(ev.mapsLink)}" target="_blank" rel="noopener">📍 Google Maps</a>` : ''}
          ${isWedding ? `<a class="t4-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">📅 Save the Date</a>` : ''}
        </div>
      </div>
    `;
  }

  function renderAllScenes() {
    scenes = buildSceneList();

    scenesHost.innerHTML = scenes
      .map((sc, idx) => {
        const st = SCENE_STYLE[sc.styleKey] || SCENE_STYLE.custom;
        let inner = '';

        if (sc.id === 'ganesh') {
          const ganeshMedia = data.ganesh.customImage
            ? `<img src="${escapeHtml(data.ganesh.customImage)}" alt="श्री गणेश" />`
            : DEFAULT_GANESH_SVG;
          inner = `
            <div class="${st.zone}">
              <div class="t4-ganesh-wrap">${ganeshMedia}</div>
              <h1 class="t4-heading-main t4-z3">${escapeHtml(data.ganesh.caption)}</h1>
              <div class="t4-lotus-divider t4-z1"><span>🪷</span></div>
              <p class="t4-mantra-text t4-z2">${escapeHtml(data.ganesh.mantra)}</p>
              <p class="t4-kicker t4-z1" style="margin-top:0.35rem">${escapeHtml(data.couple.groomName)} आणि ${escapeHtml(data.couple.brideName)} शुभविवाह सोहळा</p>
            </div>
          `;
        } else if (sc.id === 'family') {
          inner = `
            <div class="${st.zone}">
              <span class="t4-kicker t4-z1">॥ श्री गणेशाय नमः ॥</span>
              <h2 class="t4-heading-main t4-z3">${escapeHtml(data.family.heading)}</h2>
              <div class="t4-lotus-divider t4-z1"><span>✦</span></div>
              <p class="t4-body-text t4-z2" style="font-size:clamp(0.78rem,1.46vmin,0.96rem)">${escapeHtml(interpolateText(data.family.text))}</p>
              <p class="t4-parents-text t4-z1">शुभविवाह सोहळ्यास आपली सपरिवार उपस्थिती प्रार्थनीय आहे.</p>
            </div>
          `;
        } else if (sc.id === 'bride') {
          inner = `
            <div class="${st.zone}">
              <span class="t4-kicker t4-z1">॥ वधू परिचय ॥</span>
              ${data.couple.bridePhoto ? `<div class="t4-mini-portrait t4-z3"><img src="${escapeHtml(data.couple.bridePhoto)}" alt="वधू" /></div>` : ''}
              ${data.couple.brideScript ? `<div class="t4-script-accent t4-z3">${escapeHtml(data.couple.brideScript)}</div>` : ''}
              <h2 class="t4-spotlight-name-mr t4-z2">चि. सौ. का. ${escapeHtml(data.couple.brideName)}</h2>
              <div class="t4-lotus-divider t4-z1"><span>🪷</span></div>
              ${data.couple.brideParents ? `<p class="t4-parents-text t4-z1">${escapeHtml(data.couple.brideParents)}</p>` : ''}
            </div>
          `;
        } else if (sc.id === 'groom') {
          inner = `
            <div class="${st.zone}">
              <span class="t4-kicker t4-z1">॥ वर परिचय ॥</span>
              ${data.couple.groomPhoto ? `<div class="t4-mini-portrait t4-z3"><img src="${escapeHtml(data.couple.groomPhoto)}" alt="वर" /></div>` : ''}
              ${data.couple.groomScript ? `<div class="t4-script-accent t4-z3">${escapeHtml(data.couple.groomScript)}</div>` : ''}
              <h2 class="t4-spotlight-name-mr t4-z2">चि. ${escapeHtml(data.couple.groomName)}</h2>
              <div class="t4-lotus-divider t4-z1"><span>🪷</span></div>
              ${data.couple.groomParents ? `<p class="t4-parents-text t4-z1">${escapeHtml(data.couple.groomParents)}</p>` : ''}
            </div>
          `;
        } else if (sc.id === 'couple') {
          inner = `
            <div class="${st.zone}">
              <span class="t4-kicker t4-z1">॥ वधू-वर परिचय ॥</span>
              <h2 class="t4-heading-main t4-z3">${escapeHtml(data.couple.brideName)} <span style="color:var(--lotus-pink);-webkit-text-fill-color:var(--lotus-pink)">व</span> ${escapeHtml(data.couple.groomName)}</h2>
              <div class="t4-lotus-divider t4-z1"><span>🪷</span></div>
              <p class="t4-body-text t4-z2">${escapeHtml(interpolateText(data.couple.announcementText))}</p>
            </div>
          `;
        } else if (sc.event) {
          inner = renderEventHtml(sc.event, st.zone);
        } else if (sc.id === 'closing') {
          const signoff = [data.closing.brideFamily, data.closing.groomFamily].filter(Boolean).join(' व ');
          inner = `
            <div class="${st.zone}">
              <h2 class="t4-heading-main t4-z3">${escapeHtml(data.closing.heading)}</h2>
              <div class="t4-lotus-divider t4-z1"><span>🪷</span></div>
              <p class="t4-body-text t4-z2">${escapeHtml(data.closing.message)}</p>
              ${signoff ? `<p class="t4-signoff t4-z2">आपले स्नेहांकित, ${escapeHtml(signoff)}</p>` : ''}
              <div class="t4-action-row t4-z3">
                <a class="t4-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">📅 Save the Date</a>
                ${data.rsvp.enabled ? `<button class="t4-btn-outline" type="button" data-open-rsvp="true">💌 ${escapeHtml(data.rsvp.buttonText || 'उपस्थिती कळवा')}</button>` : ''}
              </div>
              ${
                data.rsvp.enabled && (data.rsvp.contactName || data.rsvp.mobile)
                  ? `<p class="t4-rsvp-contact-pill t4-z1">${escapeHtml(data.rsvp.contactName)}${data.rsvp.mobile ? ` • <a href="tel:${escapeHtml(data.rsvp.mobile)}" style="color:var(--crimson-700);text-decoration:none;font-weight:700">${escapeHtml(data.rsvp.mobile)}</a>` : ''}</p>`
                  : ''
              }
            </div>
          `;
        }

        return `<section class="t4-scene" data-scene-idx="${idx}">${inner}</section>`;
      })
      .join('');

    sceneEls = Array.from(scenesHost.querySelectorAll('.t4-scene'));

    chapterRail.innerHTML = scenes
      .map((sc, idx) => `<button class="t4-rail-dot" data-jump="${idx}" type="button" aria-label="${escapeHtml(sc.title)}"><span>${escapeHtml(sc.title)}</span></button>`)
      .join('');
    railDots = Array.from(chapterRail.querySelectorAll('.t4-rail-dot'));
    railDots.forEach((dot) => dot.addEventListener('click', () => goToScene(Number(dot.dataset.jump))));

    scenesHost.querySelectorAll('[data-open-rsvp]').forEach((btn) => btn.addEventListener('click', openRsvpModal));

    const maxIdx = Math.max(0, scenes.length - 1);
    targetProgress = Math.min(targetProgress, maxIdx);
    smoothProgress = Math.min(smoothProgress, maxIdx);
  }

  // =========================================================================
  // 5. BESPOKE 3D TELESCOPE / ASTEROID FLY-BY BLUSH LOTUS PETALS & GOLD ORBS
  // =========================================================================
  function makeBlushPetalSvg(variant) {
    if (variant === 'lotus') {
      return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lpG" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stop-color="#fff4e4"/>
            <stop offset="48%" stop-color="#f7b3c0"/>
            <stop offset="100%" stop-color="#c94b69"/>
          </radialGradient>
        </defs>
        <g opacity="0.95">
          <path d="M60 14 C75 34 78 66 60 94 C42 66 45 34 60 14 Z" fill="url(#lpG)" stroke="#f6d598" stroke-width="1"/>
          <path d="M60 92 C35 80 18 56 16 32 C40 36 56 58 60 92 Z" fill="url(#lpG)" opacity="0.9" stroke="#f6d598" stroke-width="0.9"/>
          <path d="M60 92 C85 80 102 56 104 32 C80 36 64 58 60 92 Z" fill="url(#lpG)" opacity="0.9" stroke="#f6d598" stroke-width="0.9"/>
          <path d="M60 96 C26 94 12 78 8 62 C28 60 48 72 60 96 Z" fill="#dc6683" opacity="0.78"/>
          <path d="M60 96 C94 94 108 78 112 62 C92 60 72 72 60 96 Z" fill="#dc6683" opacity="0.78"/>
          <circle cx="60" cy="76" r="5" fill="#f7d586"/>
        </g>
      </svg>`;
    }
    return `<svg viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pSingle" x1="15" y1="10" x2="65" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffdce2"/>
          <stop offset="52%" stop-color="#ee8ea3"/>
          <stop offset="100%" stop-color="#a82c4a"/>
        </linearGradient>
      </defs>
      <path d="M40 8 C64 34 68 78 40 112 C12 78 16 34 40 8 Z" fill="url(#pSingle)" stroke="rgba(248,218,148,0.65)" stroke-width="1.2"/>
      <path d="M40 18 C43 48 43 78 40 104" stroke="rgba(255,244,230,0.45)" stroke-width="1" stroke-linecap="round"/>
    </svg>`;
  }

  const FLYBY_SPECS = [
    { kind: 'lotus', dirX: -0.96, dirY: -0.34, rx: 35, ry: 28, arcY: -6, baseW: 11.5, cycle: 2.9, offset: 0.25, spin: 52, idleSpd: 0.55, phase: 0.4 },
    { kind: 'lotus', dirX: 0.96,  dirY: -0.38, rx: 35, ry: 29, arcY: 5,  baseW: 12.0, cycle: 3.1, offset: 0.85, spin: -48, idleSpd: 0.48, phase: 1.7 },
    { kind: 'lotus', dirX: -0.92, dirY: 0.44,  rx: 34, ry: 30, arcY: 6,  baseW: 11.0, cycle: 2.7, offset: 1.45, spin: 44, idleSpd: 0.52, phase: 2.9 },
    { kind: 'lotus', dirX: 0.92,  dirY: 0.46,  rx: 34, ry: 30, arcY: -6, baseW: 12.2, cycle: 3.3, offset: 2.15, spin: -54, idleSpd: 0.44, phase: 4.1 },
    { kind: 'petal', dirX: -0.98, dirY: 0.04,  rx: 32, ry: 24, arcY: -5, baseW: 5.8,  cycle: 2.2, offset: 0.12, spin: 125, idleSpd: 0.72, phase: 0.8 },
    { kind: 'petal', dirX: 0.98,  dirY: 0.10,  rx: 32, ry: 24, arcY: 6,  baseW: 5.6,  cycle: 2.1, offset: 0.68, spin: -118, idleSpd: 0.68, phase: 2.0 },
    { kind: 'petal', dirX: -0.84, dirY: -0.62, rx: 30, ry: 28, arcY: -4, baseW: 5.2,  cycle: 2.4, offset: 1.15, spin: 108, idleSpd: 0.64, phase: 3.3 },
    { kind: 'petal', dirX: 0.86,  dirY: -0.60, rx: 30, ry: 28, arcY: 5,  baseW: 5.4,  cycle: 2.3, offset: 1.72, spin: -112, idleSpd: 0.66, phase: 4.6 },
    { kind: 'petal', dirX: -0.88, dirY: 0.62,  rx: 31, ry: 29, arcY: 6,  baseW: 5.5,  cycle: 2.0, offset: 0.45, spin: 130, idleSpd: 0.74, phase: 1.3 },
    { kind: 'petal', dirX: 0.88,  dirY: 0.60,  rx: 31, ry: 29, arcY: -5, baseW: 5.6,  cycle: 2.2, offset: 1.35, spin: -120, idleSpd: 0.70, phase: 5.2 },
    { kind: 'petal', dirX: -0.94, dirY: -0.18, rx: 33, ry: 26, arcY: -7, baseW: 4.8,  cycle: 1.9, offset: 0.96, spin: 140, idleSpd: 0.78, phase: 2.6 },
    { kind: 'petal', dirX: 0.94,  dirY: 0.28,  rx: 33, ry: 26, arcY: 7,  baseW: 4.9,  cycle: 2.0, offset: 1.56, spin: -135, idleSpd: 0.76, phase: 3.9 },
  ];

  const flybyNodes = [];
  function initDepthField() {
    depthBackHost.innerHTML = '';
    depthFrontHost.innerHTML = '';
    flybyNodes.length = 0;

    FLYBY_SPECS.forEach((spec) => {
      const node = document.createElement('div');
      node.className = 't4-flyby-node';
      node.innerHTML = makeBlushPetalSvg(spec.kind);
      depthBackHost.appendChild(node);
      flybyNodes.push({ spec, el: node, inFront: false });
    });
  }

  // =========================================================================
  // 6. AMBIENT ROYAL GOLDEN EMBER & LIGHT-RAY FX CANVAS
  // =========================================================================
  const fxCanvas = document.getElementById('t4-fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxMotes = [];

  function initFxCanvas() {
    const resize = () => {
      fxCanvas.width = window.innerWidth;
      fxCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    fxMotes = Array.from({ length: 44 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.1 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.3,
    }));
  }

  function renderFxCanvas(tSec) {
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    fxCtx.clearRect(0, 0, w, h);

    // Subtle diagonal warm royal cathedral sunbeams
    const beamAlpha = 0.045 + 0.02 * Math.sin(tSec * 0.7);
    const bGrad = fxCtx.createLinearGradient(0, 0, w * 0.65, h * 0.85);
    bGrad.addColorStop(0, `rgba(255, 224, 146, ${beamAlpha.toFixed(3)})`);
    bGrad.addColorStop(0.5, 'rgba(255, 214, 128, 0)');
    bGrad.addColorStop(1, `rgba(235, 132, 156, ${(beamAlpha * 0.7).toFixed(3)})`);
    fxCtx.fillStyle = bGrad;
    fxCtx.fillRect(0, 0, w, h);

    // Rising golden diya embers & blush sparkles
    for (const m of fxMotes) {
      m.x += m.vx + Math.sin(tSec * 0.7 + m.phase) * 0.22;
      m.y += m.vy;
      if (m.y < -10) {
        m.y = h + 10;
        m.x = Math.random() * w;
      }
      if (m.x < -10) m.x = w + 10;
      if (m.x > w + 10) m.x = -10;
      const a = 0.18 + 0.45 * (0.5 + 0.5 * Math.sin(tSec * 2.1 + m.phase));
      fxCtx.beginPath();
      fxCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      fxCtx.fillStyle = m.warm
        ? `rgba(248, 216, 132, ${a.toFixed(3)})`
        : `rgba(248, 174, 192, ${(a * 0.85).toFixed(3)})`;
      fxCtx.fill();
    }
  }

  // =========================================================================
  // 7. SMOOTH VIRTUAL SCROLL + 3D POINTER TILT PARALLAX
  // =========================================================================
  let targetProgress = 0;
  let smoothProgress = 0;
  let lastWheelTime = 0;
  let lastNearestScene = -1;
  let lastFrameTime = performance.now();
  let isDrawerOpen = false;
  let isModalOpen = false;

  // Interactive 3D tilt (gives living 3D card & text depth while idle in-frame!)
  let pointerNormX = 0;
  let pointerNormY = 0;
  let smoothTiltX = 0;
  let smoothTiltY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!introFinished || isDrawerOpen || isModalOpen) return;
      pointerNormX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerNormY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  function goToScene(index) {
    targetProgress = Math.max(0, Math.min(scenes.length - 1, index));
    lastWheelTime = 0;
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (!introFinished || isDrawerOpen || isModalOpen) return;
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;
      delta = Math.max(-220, Math.min(220, delta));
      targetProgress = Math.max(0, Math.min(scenes.length - 1, targetProgress + delta / 520));
      lastWheelTime = performance.now();
    },
    { passive: false }
  );

  let touchStartY = 0;
  let touchStartProgress = 0;
  let touching = false;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (!introFinished || isDrawerOpen || isModalOpen || e.touches.length !== 1) return;
      touching = true;
      touchStartY = e.touches[0].clientY;
      touchStartProgress = targetProgress;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (!touching || !introFinished || isDrawerOpen || isModalOpen) return;
      const dy = touchStartY - e.touches[0].clientY;
      targetProgress = Math.max(0, Math.min(scenes.length - 1, touchStartProgress + dy / 330));
      lastWheelTime = performance.now();
    },
    { passive: true }
  );

  window.addEventListener('touchend', () => {
    touching = false;
    lastWheelTime = performance.now();
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (!introFinished || isDrawerOpen || isModalOpen) return;
    if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      goToScene(Math.round(targetProgress) + 1);
    } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      goToScene(Math.round(targetProgress) - 1);
    }
  });

  btnPrev.addEventListener('click', () => goToScene(Math.round(targetProgress) - 1));
  btnNext.addEventListener('click', () => goToScene(Math.round(targetProgress) + 1));

  // =========================================================================
  // 8. MAIN 60/120FPS ANIMATION LOOP (RIBBON + 3D STAGE + 3D TEXT + FLY-BY)
  // =========================================================================
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => t * t * (3 - 2 * t);

  function renderFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) * 0.001));
    lastFrameTime = now;
    const tSec = now * 0.001;

    // 1) Update Opening Physics Ribbon Canvas while Intro Overlay is visible
    renderRibbonLoop(now);

    // 2) Update Ambient Royal Ember Canvas
    renderFxCanvas(tSec);

    // 3) Magnetic Scene Settle & Cinema Damping
    if (!touching && lastWheelTime > 0 && now - lastWheelTime > 280) {
      const snapped = Math.round(targetProgress);
      const diff = snapped - targetProgress;
      if (Math.abs(diff) < 0.002) {
        targetProgress = snapped;
        lastWheelTime = 0;
      } else {
        targetProgress += diff * (1 - Math.exp(-5.5 * dt));
      }
    }

    smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-6.2 * dt));
    if (Math.abs(targetProgress - smoothProgress) < 0.0001) smoothProgress = targetProgress;

    const maxIdx = Math.max(1, scenes.length - 1);
    const nearestIdx = Math.round(smoothProgress);
    progressRibbon.style.width = `${((smoothProgress / maxIdx) * 100).toFixed(2)}%`;

    if (nearestIdx !== lastNearestScene && scenes[nearestIdx]) {
      lastNearestScene = nearestIdx;
      const sc = scenes[nearestIdx];
      scenePillText.textContent = sc.title;
      ambientAura.style.background = AMBIENT_AURAS[sc.styleKey] || AMBIENT_AURAS.custom;
      railDots.forEach((dot, i) => dot.classList.toggle('active', i === nearestIdx));
      btnPrev.disabled = nearestIdx <= 0;
      btnNext.disabled = nearestIdx >= scenes.length - 1;
      scrollHint.style.opacity = nearestIdx >= scenes.length - 1 ? '0.45' : '1';
    }

    // 4) Smooth 3D Interactive Pointer + Living Idle Breath Tilt on Royal Folio
    const targetTiltY = pointerNormX * 3.8 + Math.sin(tSec * 0.55) * 1.1;
    const targetTiltX = -pointerNormY * 3.2 + Math.cos(tSec * 0.48) * 0.9;
    smoothTiltX += (targetTiltX - smoothTiltX) * (1 - Math.exp(-4.5 * dt));
    smoothTiltY += (targetTiltY - smoothTiltY) * (1 - Math.exp(-4.5 * dt));
    folioEl.style.transform = `rotateX(${smoothTiltX.toFixed(2)}deg) rotateY(${smoothTiltY.toFixed(2)}deg)`;

    // 5) Cross-Dissolve Uploaded Interior Artworks & Procedural Motion Overlays
    const clamped = Math.max(0, Math.min(scenes.length - 1, smoothProgress));
    const i0 = Math.floor(clamped);
    const i1 = Math.min(scenes.length - 1, i0 + 1);
    const blend = smoothstep(clamped - i0);
    const st0 = SCENE_STYLE[scenes[i0].styleKey] || SCENE_STYLE.custom;
    const st1 = SCENE_STYLE[scenes[i1].styleKey] || SCENE_STYLE.custom;

    const artWeights = { diamond: 0, arch: 0, circle: 0, rings: 0, mandap: 0 };
    artWeights[st0.art] += 1 - blend;
    artWeights[st1.art] += blend;

    const kenBurns = 1.015 + 0.012 * Math.sin(tSec * 0.55);
    Object.keys(artLayers).forEach((k) => {
      const w = artWeights[k];
      const el = artLayers[k];
      el.style.opacity = w.toFixed(3);
      if (w > 0.01) {
        const sc = kenBurns + (1 - w) * 0.035;
        el.style.transform = `scale(${sc.toFixed(4)})`;
      }
    });

    // Rotating Gold Mandala Halo
    const mOp = lerp(st0.mandalaOp, st1.mandalaOp, blend);
    const mDir = blend < 0.5 ? st0.mandalaDir : st1.mandalaDir;
    const mDeg = mDir * (tSec * 4.5 + smoothProgress * 38);
    goldMandala.style.opacity = mOp.toFixed(3);
    goldMandala.style.transform = `translate3d(-50%, -50%, 0) rotate(${mDeg.toFixed(2)}deg) scale(${(1 + 0.025 * Math.sin(tSec * 0.9)).toFixed(4)})`;

    // Swaying Arch Pearl Tassels
    archTassels.style.opacity = lerp(st0.tasselsOp, st1.tasselsOp, blend).toFixed(3);

    // Engagement Solitaire Diamond Glint Sparkle (Sakharpuda!)
    const gOp = lerp(st0.glintOp, st1.glintOp, blend);
    if (gOp > 0.02) {
      const twinkle = Math.pow(0.5 + 0.5 * Math.sin(tSec * 3.8), 2.4);
      ringGlint.style.opacity = (gOp * (0.25 + 0.75 * twinkle)).toFixed(3);
      ringGlint.style.transform = `translate(-50%, -50%) scale(${(0.55 + 0.75 * twinkle).toFixed(3)}) rotate(${(tSec * 32).toFixed(1)}deg)`;
    } else {
      ringGlint.style.opacity = '0';
    }

    // 6) TRUE 3D TEXT ANIMATIONS & SCROLL DEPTH TRANSITIONS
    for (let i = 0; i < sceneEls.length; i++) {
      const el = sceneEls[i];
      const dist = i - smoothProgress; // 0 active, +1 upcoming, -1 passed
      const absDist = Math.abs(dist);

      if (absDist >= 0.98) {
        el.style.opacity = '0';
        el.classList.remove('is-active');
        continue;
      }

      const vis = smoothstep(Math.max(0, 1 - absDist * 1.24));
      const rotX = -dist * 20; // Incoming sweeps forward from -20deg, outgoing tilts back +20deg
      const rotY = dist * 8 + Math.sin(tSec * 0.7 + i) * 1.2;
      const transZ = -absDist * 120 + Math.sin(tSec * 1.1 + i) * 4; // Floating 3D depth breath!
      const transY = dist * 34;
      const blurPx = absDist * 5.2;

      el.style.opacity = vis.toFixed(3);
      el.style.transform = `translate3d(0, ${transY.toFixed(1)}px, ${transZ.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      el.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      el.classList.toggle('is-active', absDist < 0.35);
    }

    // 7) 3D TELESCOPE / ASTEROID FLY-BY BLUSH LOTUS PETALS
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minDim = Math.min(vw, vh * 1.48) * (vw <= 720 ? 0.78 : 1);

    for (let i = 0; i < flybyNodes.length; i++) {
      const item = flybyNodes[i];
      const sp = item.spec;
      const raw = (smoothProgress + sp.offset) % sp.cycle;
      const u = ((raw + sp.cycle) % sp.cycle) / sp.cycle;

      const shouldBeFront = u >= 0.48;
      if (shouldBeFront !== item.inFront) {
        item.inFront = shouldBeFront;
        (shouldBeFront ? depthFrontHost : depthBackHost).appendChild(item.el);
      }

      const z = lerp(1.75, 0.16, Math.pow(u, 1.18));
      const persp = 0.44 / z;
      const radialBoost = 1 + 0.56 * u * u;
      const idleAng = tSec * sp.idleSpd + sp.phase;
      const idleX = Math.cos(idleAng) * (6 + 7 * persp * 0.4);
      const idleY = Math.sin(idleAng * 0.85) * (5 + 6 * persp * 0.4);
      const arcCurve = Math.sin(u * Math.PI) * sp.arcY;

      const sx = (0.5 + (sp.dirX * sp.rx * persp * radialBoost) / 100) * vw + idleX;
      const sy = (0.5 + (sp.dirY * sp.ry * persp * radialBoost + arcCurve) / 100) * vh + idleY;

      const basePx = (sp.baseW / 100) * minDim;
      const sc = Math.max(0.18, Math.min(3.1, persp * 0.92));

      let blurPx = 0;
      if (u < 0.18) blurPx = ((0.18 - u) / 0.18) * 1.6;
      else if (u > 0.52) blurPx = Math.pow((u - 0.52) / 0.48, 1.45) * 10.5;

      const fadeIn = smoothstep(Math.min(1, u / 0.16));
      const fadeOut = u > 0.88 ? 1 - smoothstep((u - 0.88) / 0.12) : 1;
      const alpha = Math.max(0, Math.min(0.92, fadeIn * fadeOut * (0.45 + 0.5 * Math.min(1, u * 1.8))));

      const rotDeg = sp.spin * u + Math.sin(idleAng * 0.65) * 12 + sp.phase * 22;
      const tiltX = Math.sin(idleAng * 0.5 + u * 3.1) * 18;
      const tiltY = Math.cos(idleAng * 0.45 + u * 2.6) * 20;

      item.el.style.width = `${basePx.toFixed(1)}px`;
      item.el.style.height = `${basePx.toFixed(1)}px`;
      item.el.style.opacity = alpha.toFixed(3);
      item.el.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${rotDeg.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg) scale(${sc.toFixed(4)})`;
    }

    requestAnimationFrame(renderFrame);
  }

  // =========================================================================
  // 9. MARATHI TEMPLATE CUSTOMIZATION STUDIO DRAWER (FULL EDITOR)
  // =========================================================================
  const editorDrawer = document.getElementById('t4-editor-drawer');
  const editorBackdrop = document.getElementById('t4-editor-backdrop');
  const editorBody = document.getElementById('t4-editor-body');
  const btnCustomize = document.getElementById('t4-btn-customize');
  const btnEditorClose = document.getElementById('t4-editor-close');
  const btnEditorDone = document.getElementById('t4-btn-done');
  const btnReset = document.getElementById('t4-btn-reset');

  function openEditor() {
    isDrawerOpen = true;
    renderEditor();
    editorDrawer.classList.add('open');
    editorBackdrop.classList.add('open');
    editorDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeEditor() {
    isDrawerOpen = false;
    editorDrawer.classList.remove('open');
    editorBackdrop.classList.remove('open');
    editorDrawer.setAttribute('aria-hidden', 'true');
  }

  btnCustomize.addEventListener('click', openEditor);
  btnEditorClose.addEventListener('click', closeEditor);
  btnEditorDone.addEventListener('click', closeEditor);
  editorBackdrop.addEventListener('click', closeEditor);

  btnReset.addEventListener('click', () => {
    data = getDefaultData();
    saveData(data);
    renderAllScenes();
    renderEditor();
  });

  const renderPresetChips = (list, targetAttr) =>
    `<div class="ed-presets">${list
      .map((txt, i) => `<button type="button" class="ed-preset-chip" data-preset-target="${targetAttr}" data-preset-val="${escapeHtml(txt)}">पर्याय ${toMarathiDigits(i + 1)}</button>`)
      .join('')}</div>`;

  function readFileAsDataUrl(file, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  }

  function renderEditor() {
    const eventsHtml = data.events
      .map((ev, idx) => {
        const autoDay = getMarathiDay(ev.date);
        const presetList =
          ev.kind === 'sakharpuda' ? PRESETS.sakharpudaTexts :
          ev.kind === 'halad' ? PRESETS.haladTexts :
          ev.kind === 'wedding' ? PRESETS.weddingTexts :
          ev.kind === 'reception' ? PRESETS.receptionTexts : PRESETS.sakharpudaTexts;

        return `
          <div class="ed-card collapsed">
            <div class="ed-card-head">
              <span class="ed-card-title">🪷 ${escapeHtml(ev.heading || 'नवीन कार्यक्रम')}</span>
              <div class="ed-card-controls" onclick="event.stopPropagation()">
                ${idx > 0 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="-1">↑</button>` : ''}
                ${idx < data.events.length - 1 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="1">↓</button>` : ''}
                ${ev.optional ? `<label class="ed-toggle"><input type="checkbox" data-toggle-ev="${idx}" ${ev.enabled ? 'checked' : ''} /> चालू</label>` : `<span style="font-size:0.68rem;color:var(--gold-deep);font-weight:700">मुख्य</span>`}
                ${ev.kind === 'custom' ? `<button type="button" class="ed-mini-btn danger" data-del-ev="${idx}">✕</button>` : ''}
              </div>
            </div>
            <div class="ed-card-body">
              <div class="ed-field"><label>कार्यक्रमाचे नाव</label><input type="text" data-ev-idx="${idx}" data-ev-key="heading" value="${escapeHtml(ev.heading)}" /></div>
              <div class="ed-grid-2">
                <div class="ed-field"><label>दिनांक</label><input type="date" data-ev-idx="${idx}" data-ev-key="date" value="${escapeHtml(ev.date)}" /></div>
                <div class="ed-field"><label>वार (आपोआप)</label><input type="text" value="${escapeHtml(autoDay)}" readonly data-auto-day="${idx}" /></div>
              </div>
              <div class="ed-field"><label>${ev.kind === 'wedding' ? 'मुहूर्त / वेळ' : 'वेळ'}</label><input type="text" data-ev-idx="${idx}" data-ev-key="time" value="${escapeHtml(ev.time)}" /></div>
              <div class="ed-field"><label>स्थळाचे नाव</label><input type="text" data-ev-idx="${idx}" data-ev-key="venueName" value="${escapeHtml(ev.venueName)}" /></div>
              <div class="ed-field"><label>संपूर्ण पत्ता</label><input type="text" data-ev-idx="${idx}" data-ev-key="venueAddress" value="${escapeHtml(ev.venueAddress)}" /></div>
              ${ev.kind === 'halad' || ev.kind === 'custom' ? `<div class="ed-field"><label>पोशाख (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="dressCode" value="${escapeHtml(ev.dressCode || '')}" /></div>` : ''}
              ${ev.kind === 'wedding' ? `<div class="ed-field"><label>मंगलाष्टक ओळ (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="mangalashtak" value="${escapeHtml(ev.mangalashtak || '')}" /></div>` : ''}
              <div class="ed-field"><label>Google Maps Link (ऐच्छिक)</label><input type="url" data-ev-idx="${idx}" data-ev-key="mapsLink" value="${escapeHtml(ev.mapsLink || '')}" /></div>
              <div class="ed-field"><label>निमंत्रण संदेश</label><textarea rows="3" data-ev-idx="${idx}" data-ev-key="text">${escapeHtml(ev.text)}</textarea>${renderPresetChips(presetList, `ev:${idx}:text`)}</div>
            </div>
          </div>
        `;
      })
      .join('');

    editorBody.innerHTML = `
      <div class="ed-card">
        <div class="ed-card-head"><span class="ed-card-title">१. श्री गणेश वंदना</span></div>
        <div class="ed-card-body">
          <div class="ed-field"><label>गणेश प्रतिमा अपलोड (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="ganesh" /></div>
          <div class="ed-field"><label>मुख्य शीर्षक</label><input type="text" data-bind="ganesh.caption" value="${escapeHtml(data.ganesh.caption)}" />${renderPresetChips(PRESETS.ganeshCaptions, 'ganesh.caption')}</div>
          <div class="ed-field"><label>श्लोक / मंत्र</label><textarea rows="3" data-bind="ganesh.mantra">${escapeHtml(data.ganesh.mantra)}</textarea>${renderPresetChips(PRESETS.ganeshMantras, 'ganesh.mantra')}</div>
        </div>
      </div>
      <div class="ed-card collapsed">
        <div class="ed-card-head"><span class="ed-card-title">२. सप्रेम निमंत्रण</span></div>
        <div class="ed-card-body">
          <div class="ed-field"><label>शीर्षक</label><input type="text" data-bind="family.heading" value="${escapeHtml(data.family.heading)}" /></div>
          <div class="ed-field"><label>परिवाराचे नाव</label><input type="text" data-bind="family.familyName" value="${escapeHtml(data.family.familyName)}" /></div>
          <div class="ed-field"><label>निमंत्रण मजकूर</label><textarea rows="3" data-bind="family.text">${escapeHtml(data.family.text)}</textarea>${renderPresetChips(PRESETS.familyTexts, 'family.text')}</div>
        </div>
      </div>
      <div class="ed-card collapsed">
        <div class="ed-card-head"><span class="ed-card-title">३. वधू-वर परिचय</span></div>
        <div class="ed-card-body">
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचे नाव</label><input type="text" data-bind="couple.brideName" value="${escapeHtml(data.couple.brideName)}" /></div>
            <div class="ed-field"><label>वराचे नाव</label><input type="text" data-bind="couple.groomName" value="${escapeHtml(data.couple.groomName)}" /></div>
          </div>
          <div class="ed-field"><label>वधूचे आई-वडील (ऐच्छिक)</label><input type="text" data-bind="couple.brideParents" value="${escapeHtml(data.couple.brideParents)}" /></div>
          <div class="ed-field"><label>वराचे आई-वडील (ऐच्छिक)</label><input type="text" data-bind="couple.groomParents" value="${escapeHtml(data.couple.groomParents)}" /></div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचा फोटो (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="bride" /></div>
            <div class="ed-field"><label>वराचा फोटो (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="groom" /></div>
          </div>
          <div class="ed-field"><label>घोषणा मजकूर</label><textarea rows="4" data-bind="couple.announcementText">${escapeHtml(data.couple.announcementText)}</textarea>${renderPresetChips(PRESETS.coupleTexts, 'couple.announcementText')}</div>
        </div>
      </div>
      ${eventsHtml}
      <button type="button" id="ed-add-custom-ev" class="ed-add-event-btn">+ नवीन कार्यक्रम जोडा (Add Custom Event)</button>
      <div class="ed-card collapsed">
        <div class="ed-card-head">
          <span class="ed-card-title">शुभाशीर्वाद, आभार व RSVP</span>
          <div class="ed-card-controls" onclick="event.stopPropagation()">
            <label class="ed-toggle"><input type="checkbox" id="ed-toggle-rsvp" ${data.rsvp.enabled ? 'checked' : ''} /> RSVP</label>
          </div>
        </div>
        <div class="ed-card-body">
          <div class="ed-field"><label>आभार शीर्षक</label><input type="text" data-bind="closing.heading" value="${escapeHtml(data.closing.heading)}" /></div>
          <div class="ed-field"><label>आभार संदेश</label><textarea rows="3" data-bind="closing.message">${escapeHtml(data.closing.message)}</textarea>${renderPresetChips(PRESETS.closingTexts, 'closing.message')}</div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचे परिवार</label><input type="text" data-bind="closing.brideFamily" value="${escapeHtml(data.closing.brideFamily)}" /></div>
            <div class="ed-field"><label>वराचे परिवार</label><input type="text" data-bind="closing.groomFamily" value="${escapeHtml(data.closing.groomFamily)}" /></div>
          </div>
          <div class="ed-field"><label>RSVP संपर्क व्यक्ती</label><input type="text" data-bind="rsvp.contactName" value="${escapeHtml(data.rsvp.contactName)}" /></div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>मोबाईल</label><input type="text" data-bind="rsvp.mobile" value="${escapeHtml(data.rsvp.mobile)}" /></div>
            <div class="ed-field"><label>WhatsApp</label><input type="text" data-bind="rsvp.whatsapp" value="${escapeHtml(data.rsvp.whatsapp)}" /></div>
          </div>
          <div class="ed-field"><label>RSVP बटण</label><input type="text" data-bind="rsvp.buttonText" value="${escapeHtml(data.rsvp.buttonText)}" />${renderPresetChips(PRESETS.rsvpButtons, 'rsvp.buttonText')}</div>
        </div>
      </div>
    `;

    editorBody.querySelectorAll('.ed-card-head').forEach((h) => h.addEventListener('click', () => h.parentElement.classList.toggle('collapsed')));
    editorBody.querySelectorAll('[data-bind]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [sec, key] = inp.dataset.bind.split('.');
        data[sec][key] = inp.value;
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('[data-ev-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.evIdx);
        const key = inp.dataset.evKey;
        data.events[idx][key] = inp.value;
        if (key === 'date') {
          const df = editorBody.querySelector(`[data-auto-day="${idx}"]`);
          if (df) df.value = getMarathiDay(inp.value);
        }
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('.ed-preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = chip.dataset.presetTarget;
        const val = chip.dataset.presetVal;
        if (target.startsWith('ev:')) {
          const [, idxStr, key] = target.split(':');
          data.events[Number(idxStr)][key] = val;
          const inp = editorBody.querySelector(`[data-ev-idx="${idxStr}"][data-ev-key="${key}"]`);
          if (inp) inp.value = val;
        } else {
          const [sec, key] = target.split('.');
          data[sec][key] = val;
          const inp = editorBody.querySelector(`[data-bind="${target}"]`);
          if (inp) inp.value = val;
        }
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('[data-toggle-ev]').forEach((cb) => {
      cb.addEventListener('change', () => {
        data.events[Number(cb.dataset.toggleEv)].enabled = cb.checked;
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('[data-move-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.moveEv);
        const swap = idx + Number(btn.dataset.dir);
        if (swap < 0 || swap >= data.events.length) return;
        [data.events[idx], data.events[swap]] = [data.events[swap], data.events[idx]];
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });
    editorBody.querySelectorAll('[data-del-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        data.events.splice(Number(btn.dataset.delEv), 1);
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });
    const addBtn = document.getElementById('ed-add-custom-ev');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        data.events.push({
          id: `custom-${Date.now()}`,
          kind: 'custom',
          optional: true,
          enabled: true,
          heading: 'संगीत व मेहंदी सोहळा',
          date: '2027-02-13',
          time: 'संध्याकाळी ६:३० वाजता',
          venueName: 'मंगल लॉन्स',
          venueAddress: 'पुणे',
          dressCode: '',
          mangalashtak: '',
          mapsLink: '',
          text: 'आनंदाचे क्षण एकत्र साजरे करूया!',
        });
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    }
    const rsvpToggle = document.getElementById('ed-toggle-rsvp');
    if (rsvpToggle) {
      rsvpToggle.addEventListener('change', () => {
        data.rsvp.enabled = rsvpToggle.checked;
        saveData(data);
        renderAllScenes();
      });
    }
    editorBody.querySelectorAll('[data-upload]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const kind = inp.dataset.upload;
        const file = inp.files && inp.files[0];
        readFileAsDataUrl(file, (url) => {
          if (kind === 'ganesh') data.ganesh.customImage = url;
          else if (kind === 'bride') data.couple.bridePhoto = url;
          else if (kind === 'groom') data.couple.groomPhoto = url;
          saveData(data);
          renderAllScenes();
        });
      });
    });
  }

  // =========================================================================
  // 10. RSVP MODAL
  // =========================================================================
  const rsvpModal = document.getElementById('t4-rsvp-modal');
  const rsvpClose = document.getElementById('t4-rsvp-close');
  const rsvpForm = document.getElementById('t4-rsvp-form');
  const rsvpThanks = document.getElementById('t4-rsvp-thanks');
  const rsvpModalTitle = document.getElementById('t4-rsvp-modal-title');
  const rsvpModalMsg = document.getElementById('t4-rsvp-modal-msg');
  const rsvpWaLink = document.getElementById('t4-rsvp-whatsapp-link');

  function updateWhatsappHref() {
    const guest = document.getElementById('rsvp-guest-name').value.trim() || 'पाहुणे';
    const cnt = document.getElementById('rsvp-guest-count').value;
    const note = document.getElementById('rsvp-guest-note').value.trim();
    const num = (data.rsvp.whatsapp || '').replace(/\D/g, '');
    if (!num) {
      rsvpWaLink.style.display = 'none';
      return;
    }
    rsvpWaLink.style.display = 'inline-flex';
    const msg = `नमस्कार! मी ${guest} (${cnt} व्यक्ती), ${data.couple.brideName} आणि ${data.couple.groomName} यांच्या शुभविवाह सोहळ्यास सस्नेह उपस्थित राहणार आहे.${note ? `\nशुभेच्छा: ${note}` : ''}`;
    rsvpWaLink.href = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  }

  function openRsvpModal() {
    isModalOpen = true;
    rsvpModalTitle.textContent = data.rsvp.heading || 'उपस्थिती कळवा';
    rsvpModalMsg.textContent = data.rsvp.message || '';
    rsvpForm.hidden = false;
    rsvpThanks.hidden = true;
    updateWhatsappHref();
    rsvpModal.classList.add('open');
    rsvpModal.setAttribute('aria-hidden', 'false');
  }

  function closeRsvpModal() {
    isModalOpen = false;
    rsvpModal.classList.remove('open');
    rsvpModal.setAttribute('aria-hidden', 'true');
  }

  rsvpClose.addEventListener('click', closeRsvpModal);
  rsvpModal.addEventListener('click', (e) => {
    if (e.target === rsvpModal) closeRsvpModal();
  });
  ['rsvp-guest-name', 'rsvp-guest-count', 'rsvp-guest-note'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateWhatsappHref);
  });
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.hidden = true;
    rsvpThanks.hidden = false;
  });

  // =========================================================================
  // 11. ASSET PRELOADER & BOOT
  // =========================================================================
  function preloadAssets() {
    const imgs = Array.from(document.querySelectorAll('img'));
    let done = 0;
    const total = Math.max(1, imgs.length);

    const finishPreload = () => {
      preloaderLabel.textContent = 'शुभमंगल स्वागतम्!';
      setTimeout(() => {
        preloader.classList.add('hidden');
        resizeRibbonCanvas();
        // Gently arise the "Pull the Ribbon" prompt after doors settle
        setTimeout(() => {
          if (!ribState.untied) pullPrompt.classList.add('visible');
        }, 700);
      }, 250);
    };

    const bump = () => {
      done += 1;
      preloaderBar.style.width = `${Math.min(100, Math.round((done / total) * 100))}%`;
      if (done >= total) finishPreload();
    };

    imgs.forEach((im) => {
      if (im.complete && im.naturalWidth > 0) bump();
      else {
        im.addEventListener('load', bump, { once: true });
        im.addEventListener('error', bump, { once: true });
      }
    });
    setTimeout(finishPreload, 2200);
  }

  window.addEventListener('resize', resizeRibbonCanvas, { passive: true });

  // Boot Template 4
  initDepthField();
  initFxCanvas();
  renderAllScenes();
  resizeRibbonCanvas();
  preloadAssets();
  requestAnimationFrame(renderFrame);
})();
