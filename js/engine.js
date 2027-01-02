(function () {
  'use strict';

  /* =========================================================================
     TIROCINIO TEORICO — MOTORE MODULARE CONDIVISO
     Supporta pacchetti materia esterni tramite TIROCINIO.registerSubject(pack)
     Sistema NO-REPEAT: domande e urgenze risolte correttamente non si ripetono;
     solo quelle con risposta errata restano ripetibili finché non vengono superate.
     ========================================================================= */

  var COLS = 20, ROWS = 14, TILE = 32;
  var LOOK_SAVE_KEY = 'nurse_quest_look_v1';
  var CCE_DISCLAIMER = '⚠️ Avviso Didattico: Le cartelle cliniche, i parametri vitali e gli esami presenti in questa simulazione sono generati a scopo puramente formativo e non rappresentano dati reali di pazienti.';

  var registry = [];
  var registryMap = {};

  window.TIROCINIO = {
    subjects: registry,
    registerSubject: function (pack) {
      if (!pack || !pack.id) return;
      if (registryMap[pack.id]) {
        for (var i = 0; i < registry.length; i++) {
          if (registry[i].id === pack.id) { registry[i] = pack; break; }
        }
      } else {
        registry.push(pack);
      }
      registryMap[pack.id] = pack;
      if (domReady) {
        renderSubjectCards();
      }
    },
    getSubject: function (id) { return registryMap[id] || null; }
  };

  /* =========================================================================
     0. DIAGNOSTICA RUNTIME
     ========================================================================= */
  window.onerror = function (msg) {
    var b = document.getElementById('errorBanner');
    var t = document.getElementById('errorBannerText');
    if (b && t) {
      t.textContent = 'Errore runtime: ' + (msg || 'Errore sconosciuto');
      b.style.display = 'flex';
    }
    return false;
  };
  window.addEventListener('unhandledrejection', function (ev) {
    var msg = (ev && ev.reason && ev.reason.message) ? ev.reason.message : 'Promise non gestita';
    window.onerror(msg);
  });

  function deepClone(obj) {
    return obj ? JSON.parse(JSON.stringify(obj)) : obj;
  }

  function shuffleArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* =========================================================================
     1. STATO GLOBALE, LOOK CONDIVISO & STORAGE PER MATERIA
     ========================================================================= */
  var LOOK_OPTS = {
    skins: [
      { v: '#fde68a', n: 'Chiara' }, { v: '#fcd5b5', n: 'Pesca' },
      { v: '#f5cba7', n: 'Media' }, { v: '#d49a6a', n: 'Olivastra' },
      { v: '#8d5524', n: 'Scura' }
    ],
    hairs: [
      { v: '#3b2416', n: 'Castano' }, { v: '#0f172a', n: 'Nero' },
      { v: '#eab308', n: 'Biondo' }, { v: '#b91c1c', n: 'Rosso' },
      { v: '#c2410c', n: 'Rame' }, { v: '#cbd5e1', n: 'Argento' },
      { v: '#1d4ed8', n: 'Blu Notte' }
    ],
    hairStyles: [
      { v: 'short', n: 'Corti' }, { v: 'medium', n: 'Caschetto' },
      { v: 'long', n: 'Lunghi' }, { v: 'curly', n: 'Ricci' },
      { v: 'bun', n: 'Chignon' }
    ],
    uniforms: [
      { v: '#f8fafc', n: 'Bianco' }, { v: '#0284c7', n: 'Blu Chir.' },
      { v: '#10b981', n: 'Verde S.O.' }, { v: '#38bdf8', n: 'Azzurro' },
      { v: '#9f1239', n: 'Bordeaux' }, { v: '#7c3aed', n: 'Lilla' },
      { v: '#0f766e', n: 'Teal' }, { v: '#334155', n: 'Antracite' }
    ],
    pants: [
      { v: '#1e293b', n: 'Scuro' }, { v: '#1e3a8a', n: 'Blu Navy' },
      { v: '#e2e8f0', n: 'Bianco' }, { v: '#065f46', n: 'Verde S.O.' }
    ],
    accessories: [
      { v: 'none', n: 'Nessuno' }, { v: 'steth', n: 'Stetoscopio' },
      { v: 'glasses', n: 'Occhiali' }, { v: 'sun', n: 'Occhiali Sole' },
      { v: 'cap', n: 'Cuffia S.O.' }, { v: 'pro', n: 'Steto + Badge' }
    ]
  };
  var previewDir = 'down';

  function defaultLook() {
    return {
      name: 'Infermiere',
      skin: '#fde68a',
      hairColor: '#3b2416',
      hairStyle: 'short',
      uniform: '#f8fafc',
      pants: '#1e293b',
      accessory: 'steth'
    };
  }

  function loadSharedLook() {
    var def = defaultLook();
    try {
      var raw = window.localStorage.getItem(LOOK_SAVE_KEY);
      if (raw) return Object.assign(def, JSON.parse(raw));
      // Migrazione automatica dal salvataggio precedente Clinica 4
      var old = window.localStorage.getItem('nurse_quest_v2_clean');
      if (old) {
        var parsed = JSON.parse(old);
        if (parsed && parsed.look) return Object.assign(def, parsed.look);
      }
    } catch (e) {}
    return def;
  }

  var sharedLook = loadSharedLook();
  var memSaves = {};

  function saveSharedLook() {
    try { window.localStorage.setItem(LOOK_SAVE_KEY, JSON.stringify(sharedLook)); } catch (e) {}
    updateHud();
  }

  function defaultSubjectState(pack) {
    return {
      lv: 1, xp: 0, hp: 100, maxHp: 100,
      room: pack ? pack.startRoom : 'esterno',
      px: 9.5 * TILE, py: 9 * TILE, dir: 'up',
      studyMode: true, audioOn: true,
      beaten: [], studiedCards: [], medals: [], lodeDone: false,
      wrongLog: [],
      answeredCorrectIds: [],
      completedUrgencyIds: [],
      completedEgaIds: [],
      completedLabIds: [],
      stabilizedCases: [], bestGrade: '',
      correctTotal: 0, answeredTotal: 0, ecgScore: 0, labScore: 0
    };
  }

  function loadSubjectState(pack) {
    var def = defaultSubjectState(pack);
    if (!pack) return def;
    try {
      var raw = window.localStorage.getItem(pack.saveKey);
      if (raw) {
        var parsed = JSON.parse(raw);
        var merged = Object.assign(def, parsed);
        if (!Array.isArray(merged.answeredCorrectIds)) merged.answeredCorrectIds = [];
        if (!Array.isArray(merged.completedUrgencyIds)) merged.completedUrgencyIds = [];
        if (!Array.isArray(merged.completedEgaIds)) merged.completedEgaIds = [];
        if (!Array.isArray(merged.completedLabIds)) merged.completedLabIds = [];
        if (!Array.isArray(merged.wrongLog)) merged.wrongLog = [];
        if (!Array.isArray(merged.medals)) merged.medals = [];
        if (!Array.isArray(merged.studiedCards)) merged.studiedCards = [];
        if (!Array.isArray(merged.beaten)) merged.beaten = [];
        if (!Array.isArray(merged.stabilizedCases)) merged.stabilizedCases = [];
        return merged;
      }
    } catch (e) {
      if (memSaves[pack.saveKey]) return Object.assign(def, deepClone(memSaves[pack.saveKey]));
    }
    return def;
  }

  function saveSubjectState(pack, st) {
    if (!pack || !st) return;
    try { memSaves[pack.saveKey] = deepClone(st); } catch (e) {}
    try { window.localStorage.setItem(pack.saveKey, JSON.stringify(st)); } catch (e) {}
  }

  /* =========================================================================
     2. STATO RUNTIME PARTITA ATTIVA
     ========================================================================= */
  var domReady = false;
  var activePack = null;
  var state = defaultSubjectState(null);
  var runtimeBeds = {};
  var runtimeCce = {};
  var runtimeStaff = {};
  var runtimeRoaming = {};

  var canvas = null, ctx = null;
  var keys = { up: false, down: false, left: false, right: false };
  var walkTarget = null, activeTarget = null, activeProximityTarget = null;
  var lastProxTrigger = 0;
  var cam = { zoom: 1, ox: 0, oy: 0, w: 640, h: 448 };
  var tick = 0, lastTime = 0, inGame = false;
  var activeBattle = null, activeDexTab = 'schede', activeSheetId = '';
  var activeDocFollowUp = null, doctorNpcState = {};
  var activeUrgency = null, urgencyTimer = 0;
  var activeUrgencySeq = null;
  var newPatientPoolIdx = {};

  // Moduli opzionali (EGA / Monitor Minigiochi Lab / ECG Lab / Easter Egg Urologia)
  var activeMission = null;
  var missionPromptTimer = 0;
  var ecgPromptTimer = 0;
  var labPromptTimer = 0;
  var activeLabAlert = null;
  var activeMissionAnim = null;
  var uroWrongStreak = 0;
  var uroEasterEgg = { hatTimer: 0, birdsTimer: 0, drops: [], birds: [] };
  var activeMinigameCleanup = null;

  function saveState() {
    if (activePack) saveSubjectState(activePack, state);
    renderSubjectCards();
    updateHud();
  }

  /* =========================================================================
     3. SISTEMA NO-REPEAT (DOMANDE & URGENZE)
     ========================================================================= */
  function isQuestionMastered(qId) {
    if (!qId || !state || !Array.isArray(state.answeredCorrectIds)) return false;
    return state.answeredCorrectIds.indexOf(qId) !== -1;
  }

  function isUrgencyCompleted(urgId) {
    if (!urgId || !state || !Array.isArray(state.completedUrgencyIds)) return false;
    return state.completedUrgencyIds.indexOf(urgId) !== -1;
  }

  function noteUroAnswerOutcome(isCorrect) {
    if (!state || state.room !== 'ch_uro') { uroWrongStreak = 0; return; }
    if (isCorrect) {
      uroWrongStreak = 0;
    } else {
      uroWrongStreak += 1;
      if (uroWrongStreak >= 2) {
        uroWrongStreak = 0;
        uroEasterEgg.hatTimer = 10.0;
        playTone(300, 0.08, 'triangle', 0.07, 0);
        playTone(540, 0.14, 'triangle', 0.07, 0.09);
        showToast('🎩 Easter Egg Urologia! 2 errori di fila: clicca sul cappello in testa (10s)!');
      }
    }
  }

  function triggerUroHatBurst() {
    if (!state || state.room !== 'ch_uro' || uroEasterEgg.hatTimer <= 0) return;
    playTone(620, 0.07, 'sine', 0.07, 0);
    playTone(880, 0.09, 'sine', 0.07, 0.07);
    playTone(1120, 0.12, 'triangle', 0.06, 0.14);
    var tipX = state.px + 16, tipY = state.py - 16;
    for (var i = 0; i < 28; i++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      var spd = 1.6 + Math.random() * 2.8;
      uroEasterEgg.drops.push({
        x: tipX + (Math.random() - 0.5) * 5,
        y: tipY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.6,
        r: 1.8 + Math.random() * 2.0,
        life: 0.9 + Math.random() * 0.7
      });
    }
    uroEasterEgg.birds = [];
    for (var b = 0; b < 12; b++) {
      var bang = (b / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      var bspd = 1.3 + Math.random() * 1.25;
      uroEasterEgg.birds.push({
        x: tipX, y: tipY,
        vx: Math.cos(bang) * bspd,
        vy: Math.sin(bang) * bspd,
        phase: Math.random() * Math.PI * 2,
        scale: 0.85 + Math.random() * 0.35
      });
    }
    uroEasterEgg.birdsTimer = 10.0;
    showToast('💦 Effetto speciale Urologia! 12 creaturine alate in volo per la stanza (10s)!');
  }

  function recordQuestionOutcome(qId, isCorrect) {
    if (!qId || !state) return;
    noteUroAnswerOutcome(isCorrect);
    if (!Array.isArray(state.answeredCorrectIds)) state.answeredCorrectIds = [];
    if (!Array.isArray(state.wrongLog)) state.wrongLog = [];
    if (isCorrect) {
      if (state.answeredCorrectIds.indexOf(qId) === -1) state.answeredCorrectIds.push(qId);
      state.wrongLog = state.wrongLog.filter(function (id) { return id !== qId; });
    } else {
      // Se sbagliata NON viene aggiunta a answeredCorrectIds -> può ripetersi finché non viene data corretta
      if (state.wrongLog.indexOf(qId) === -1) state.wrongLog.push(qId);
    }
  }

  function recordUrgencyCompleted(urgId) {
    if (!urgId || !state) return;
    if (!Array.isArray(state.completedUrgencyIds)) state.completedUrgencyIds = [];
    if (state.completedUrgencyIds.indexOf(urgId) === -1) state.completedUrgencyIds.push(urgId);
  }

  function getTotalQuestionCount(pack) {
    if (!pack || !pack.questions) return 0;
    return Object.keys(pack.questions).length;
  }

  function getTotalUrgencyCount(pack) {
    if (!pack || !pack.urgencies) return 0;
    var tot = 0;
    Object.keys(pack.urgencies).forEach(function (k) {
      tot += (pack.urgencies[k] || []).length;
    });
    return tot;
  }

  function getMasteredCountForPack(pack, st) {
    if (!pack || !pack.questions || !st || !Array.isArray(st.answeredCorrectIds)) return 0;
    var c = 0;
    st.answeredCorrectIds.forEach(function (id) { if (pack.questions[id]) c++; });
    return c;
  }

  function getCompletedUrgenciesForPack(pack, st) {
    if (!pack || !pack.urgencies || !st || !Array.isArray(st.completedUrgencyIds)) return 0;
    var valid = {};
    Object.keys(pack.urgencies).forEach(function (k) {
      (pack.urgencies[k] || []).forEach(function (u) { valid[u.id] = true; });
    });
    var c = 0;
    st.completedUrgencyIds.forEach(function (id) { if (valid[id]) c++; });
    return c;
  }

  function pickUnmasteredQuestions(poolIds, maxCount) {
    if (!activePack || !Array.isArray(poolIds)) return [];
    var seen = {};
    var unique = [];
    poolIds.forEach(function (id) {
      if (id && !seen[id] && activePack.questions[id] && !isQuestionMastered(id)) {
        seen[id] = true;
        unique.push(id);
      }
    });
    var wrongFirst = [];
    var fresh = [];
    unique.forEach(function (id) {
      if (state.wrongLog.indexOf(id) !== -1) wrongFirst.push(id);
      else fresh.push(id);
    });
    var ordered = wrongFirst.concat(shuffleArray(fresh));
    return (typeof maxCount === 'number' && maxCount > 0) ? ordered.slice(0, maxCount) : ordered;
  }

  function getWardPool(roomId) {
    if (!activePack) return [];
    if (activePack.wardQuestions && activePack.wardQuestions[roomId]) {
      return activePack.wardQuestions[roomId].slice();
    }
    var rm = activePack.rooms[roomId];
    if (rm && rm.npcs && rm.npcs[0] && rm.npcs[0].qs) return rm.npcs[0].qs.slice();
    return [];
  }

  function getAvailableUrgencies(roomId) {
    if (!activePack || !activePack.urgencies || !activePack.urgencies[roomId]) return [];
    return activePack.urgencies[roomId].filter(function (sc) {
      return !isUrgencyCompleted(sc.id) && !isQuestionMastered(sc.qId);
    });
  }

  function pickQuestionForBed(roomId, preferredQId) {
    if (preferredQId && activePack.questions[preferredQId] && !isQuestionMastered(preferredQId)) {
      return preferredQId;
    }
    var avail = pickUnmasteredQuestions(getWardPool(roomId), 1);
    return avail.length ? avail[0] : null;
  }

  function pickQuestionForRoaming(roomId, rp) {
    var candidates = [];
    if (rp.qId) candidates.push(rp.qId);
    if (Array.isArray(rp.altQIds)) candidates = candidates.concat(rp.altQIds);
    var avail = pickUnmasteredQuestions(candidates, 1);
    if (avail.length) return avail[0];
    if (activePack.wardQuestions && activePack.wardQuestions[roomId]) {
      var wardAvail = pickUnmasteredQuestions(activePack.wardQuestions[roomId], 1);
      if (wardAvail.length) return wardAvail[0];
    }
    return null;
  }

  /* =========================================================================
     4. AUDIO WEB API, TOAST & MODALI
     ========================================================================= */
  var audioCtx = null;
  function getAudio() {
    if (!state.audioOn) return null;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    } catch (e) { return null; }
  }
  function playTone(freq, dur, type, vol, delay) {
    var c = getAudio();
    if (!c) return;
    try {
      var now = c.currentTime + (delay || 0);
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(vol || 0.05, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + dur);
    } catch (e) {}
  }
  function sfxBlip() { playTone(660, 0.06, 'triangle', 0.05, 0); }
  function sfxOk() { playTone(523, 0.08, 'triangle', 0.06, 0); playTone(659, 0.08, 'triangle', 0.06, 0.08); playTone(784, 0.14, 'triangle', 0.07, 0.16); }
  function sfxErr() { playTone(220, 0.12, 'sawtooth', 0.05, 0); playTone(165, 0.18, 'sawtooth', 0.05, 0.11); }
  function sfxHeal() { playTone(523, 0.08, 'sine', 0.07, 0); playTone(659, 0.08, 'sine', 0.07, 0.09); playTone(784, 0.08, 'sine', 0.07, 0.18); playTone(1046, 0.18, 'sine', 0.07, 0.27); }
  function sfxDoor() { playTone(440, 0.06, 'sine', 0.05, 0); playTone(554, 0.08, 'sine', 0.05, 0.06); }
  function sfxAlert() { playTone(880, 0.1, 'square', 0.05, 0); playTone(660, 0.12, 'square', 0.05, 0.12); playTone(880, 0.14, 'square', 0.05, 0.26); }

  var toastTimer = null;
  function showToast(msg) {
    var box = document.getElementById('toastBox');
    if (!box) return;
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('show'); }, 3200);
  }
  window.showSoonToast = function () { showToast('Modulo predisposto: crea un nuovo file in js/subjects/ per attivare questa materia!'); };

  function isAnyModalOpen() {
    var ids = ['dialogueModal', 'battleModal', 'explainModal', 'dexModal', 'resetModal', 'lookModal', 'pcModal', 'percorsoModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.classList.contains('show')) return true;
    }
    var subj = document.getElementById('subjectScreen');
    if (subj && !subj.classList.contains('hidden')) return true;
    return false;
  }
  window.isAnyModalOpen = isAnyModalOpen;

  function openModal(id) { var el = document.getElementById(id); if (el) el.classList.add('show'); }

  function closeAllModals() {
    ['dialogueModal', 'battleModal', 'explainModal', 'dexModal', 'resetModal', 'lookModal', 'pcModal', 'percorsoModal'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('show');
    });
  }
  window.closeAllModals = closeAllModals;

  window.closeModal = function (id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('show');
    if (id === 'pcModal' && typeof activeMinigameCleanup === 'function') {
      try { activeMinigameCleanup(); } catch (e) {}
      activeMinigameCleanup = null;
    }
    if (id === 'dialogueModal') {
      // Se era aperto un dialogo con paziente vagante senza rispondere, ripristina lo stato roam
      (runtimeRoaming[state.room] || []).forEach(function (rp) {
        if (rp.state === 'talking') { rp.state = 'roam'; rp.cooldown = 180; }
      });
      if (activeUrgencySeq && activeUrgencySeq.phase === 'doc_debrief_open') {
        activeUrgencySeq.doc.bubble = 'Riportiamo il paziente!';
        activeUrgencySeq.doc.bubbleColor = '#0284c7';
        activeUrgencySeq.phase = 'doc_exit_after_debrief';
      }
      if (activeMissionAnim && activeMissionAnim.active && activeMissionAnim.mode === 'wrong_debrief_open') {
        activeMissionAnim.doc.bubble = 'Fai più attenzione!';
        activeMissionAnim.doc.bubbleColor = '#0284c7';
        activeMissionAnim.mode = 'wrong_return';
      }
    }
  };

  function openLookModal() {
    try {
      sfxBlip();
      renderCustomizer('modalCustomizer');
      openModal('lookModal');
    } catch (e) {}
  }
  window.openLookModal = openLookModal;

  /* =========================================================================
     5. SCHERMATA INIZIALE (HUD MATERIE MODULARE) & AVVIO PARTITA
     ========================================================================= */
  function renderSubjectCards() {
    var grid = document.getElementById('subjectGrid');
    if (!grid) return;
    grid.innerHTML = registry.map(function (pack) {
      if (!pack.active) {
        return '<article class="subject-card locked-card" onclick="window.showSoonToast()">' +
          '<div>' +
            '<div class="card-top"><span class="card-icon">' + (pack.icon || '📦') + '</span><span class="card-badge badge-soon">PROSSIMAMENTE</span></div>' +
            '<h2 class="card-title">' + pack.title + '</h2>' +
            '<p class="card-topics">' + (pack.topics || '') + '</p>' +
          '</div>' +
          '<button type="button" class="btn-soon">IN PREPARAZIONE</button>' +
        '</article>';
      }
      var st = (activePack && activePack.id === pack.id) ? state : loadSubjectState(pack);
      var qTot = getTotalQuestionCount(pack);
      var qDone = getMasteredCountForPack(pack, st);
      var uTot = getTotalUrgencyCount(pack);
      var uDone = getCompletedUrgenciesForPack(pack, st);
      var medTot = (pack.medals || []).length;
      return '<article class="subject-card active-card" data-start-subj="' + pack.id + '">' +
        '<div>' +
          '<div class="card-top"><span class="card-icon">' + (pack.icon || '🩺') + '</span><span class="card-badge badge-active">ATTIVA</span></div>' +
          '<h2 class="card-title">' + pack.title + '</h2>' +
          '<p class="card-topics">' + (pack.topics || '') + '</p>' +
          '<div class="card-stats">' +
            '<div class="stat-item"><span>Livello / XP</span><strong>Lv. ' + (st.lv || 1) + ' · ' + (st.xp || 0) + ' XP</strong></div>' +
            '<div class="stat-item"><span>Medaglie</span><strong>' + (st.medals ? st.medals.length : 0) + ' / ' + medTot + '</strong></div>' +
            '<div class="stat-item"><span>Domande OK</span><strong>' + qDone + ' / ' + qTot + '</strong></div>' +
            '<div class="stat-item"><span>Urgenze OK</span><strong>' + uDone + ' / ' + uTot + '</strong></div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn-play" data-start-btn="' + pack.id + '">INIZIA TIROCINIO ▶</button>' +
      '</article>';
    }).join('');

    grid.querySelectorAll('[data-start-subj]').forEach(function (card) {
      var sid = card.getAttribute('data-start-subj');
      card.onclick = function () { window.startGame(sid); };
    });
    grid.querySelectorAll('[data-start-btn]').forEach(function (btn) {
      var sid = btn.getAttribute('data-start-btn');
      btn.onclick = function (e) { e.stopPropagation(); window.startGame(sid); };
    });
  }
  window.updateSubjectStats = renderSubjectCards;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cam.w = rect.width;
    cam.h = rect.height;
  }
  window.addEventListener('resize', resizeCanvas);

  function updateHud() {
    if (!activePack) return;
    var pName = (sharedLook && sharedLook.name) ? sharedLook.name : 'Infermiere';
    var isCamp = !!activePack.isCampus;
    var medTot = (activePack.medals || []).length || 6;
    var elLv = document.getElementById('hudLv');
    var elHp = document.getElementById('hudHp');
    var elMed = document.getElementById('hudMedals');
    var elMode = document.getElementById('btnMode');
    var elAud = document.getElementById('btnAudio');
    var elChip = document.getElementById('roomChip');
    var elUrg = document.getElementById('btnUrgency');
    var elSubj = document.getElementById('btnSubjects');
    var elDex = document.getElementById('btnDex');
    if (isCamp) {
      var totMed = 0, maxMed = 0, totXp = 0;
      registry.forEach(function (p) {
        if (!p.active) return;
        var st = loadSubjectState(p);
        totMed += (st.medals ? st.medals.length : 0);
        maxMed += (p.medals ? p.medals.length : 6);
        totXp += (st.xp || 0) + Math.max(0, (st.lv || 1) - 1) * 120;
      });
      if (elLv) elLv.textContent = pName + ' · CAMPUS';
      if (elHp) elHp.textContent = '⭐ ' + totXp + ' XP';
      if (elMed) elMed.textContent = '🏅 ' + totMed + '/' + (maxMed || 24);
      if (elSubj) elSubj.textContent = 'INIZIO';
      if (elDex) elDex.style.display = 'none';
      if (elMode) elMode.style.display = 'none';
    } else {
      if (elLv) elLv.textContent = pName + ' · LV.' + state.lv;
      if (elHp) elHp.textContent = 'HP ' + state.hp + '/' + state.maxHp;
      if (elMed) elMed.textContent = '🏅 ' + state.medals.length + '/' + medTot;
      if (elSubj) elSubj.textContent = 'MATERIE';
      if (elDex) elDex.style.display = '';
      if (elMode) elMode.style.display = '';
    }
    if (elMode) {
      elMode.textContent = state.studyMode ? 'MODO: STUDIO' : 'MODO: ESAME';
      elMode.className = 'hud-btn ' + (state.studyMode ? 'mode-studio' : 'mode-esame');
    }
    if (elAud) elAud.textContent = 'AUDIO: ' + (state.audioOn ? 'ON' : 'OFF');
    var rm = activePack.rooms[state.room];
    if (elChip && rm) {
      var mTag = '';
      if (activeMission) {
        if (!activeMission.sampleCollected) mTag = ' · 🧪 EGA: vai a ' + activeMission.bedName;
        else if (!activeMission.analyzed) mTag = ' · 🔬 Analizza campione EGA';
        else mTag = ' · 📋 Riporta a ' + activeMission.docName;
      }
      elChip.textContent = rm.name + mTag;
    }
    if (elUrg) {
      var hasWardUrg = !!(activePack.urgencies && activePack.urgencies[state.room] && activePack.urgencies[state.room].length);
      elUrg.classList.toggle('show', hasWardUrg);
    }
  }

  function ensureExteriorReturnDoor(pack) {
    if (!pack || !pack.active || !pack.rooms || !pack.startRoom) return;
    var ext = pack.rooms[pack.startRoom];
    if (!ext || !ext.isExterior) return;
    ext.doors = ext.doors || [];
    var hasRet = ext.doors.some(function (d) { return !!d.toCampus; });
    if (!hasRet) {
      ext.doors.push({ x: 9, y: 12, toCampus: 'campus_anno2', tx: 9.5, ty: 10, label: '◀ ROTONDA 2° ANNO', color: '#0ea5e9' });
      ext.doors.push({ x: 10, y: 12, toCampus: 'campus_anno2', tx: 9.5, ty: 10, label: '◀ ROTONDA 2° ANNO', color: '#0ea5e9' });
    }
  }

  function buildCampusPack() {
    var y2Subs = registry.filter(function (p) { return p.active && (p.year === 2 || !p.year); });
    var orderIds = ['clinica4', 'clinica3', 'chirurgia', 'farmacologia'];
    y2Subs.sort(function (a, b) {
      var ia = orderIds.indexOf(a.id), ib = orderIds.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    var branchSlots = [
      { dir: 'nw', x: 1, y: 4, color: '#0284c7' },
      { dir: 'sw', x: 1, y: 9, color: '#0d9488' },
      { dir: 'ne', x: 18, y: 4, color: '#e11d48' },
      { dir: 'se', x: 18, y: 9, color: '#7c3aed' }
    ];
    var y2Doors = [
      { x: 9, y: 12, to: 'campus_anni', tx: 9.5, ty: 3, label: '◀ ROTONDA ANNI', color: '#64748b' },
      { x: 10, y: 12, to: 'campus_anni', tx: 9.5, ty: 3, label: '◀ ROTONDA ANNI', color: '#64748b' }
    ];
    var y2Branches = ['south'];
    y2Subs.slice(0, 4).forEach(function (sub, idx) {
      var sl = branchSlots[idx];
      var st = loadSubjectState(sub);
      var mHave = st.medals ? st.medals.length : 0;
      var mTot = sub.medals ? sub.medals.length : 6;
      y2Doors.push({
        x: sl.x, y: sl.y,
        launchSubject: sub.id,
        label: (sub.icon || '🏥') + ' ' + sub.title.replace(/^Infermieristica\s+/i, '').toUpperCase() + ' (' + mHave + '/' + mTot + ')',
        color: sl.color
      });
      y2Branches.push(sl.dir);
    });

    return {
      id: '__campus__',
      isCampus: true,
      active: true,
      saveKey: 'nurse_quest_campus_v1',
      title: 'Campus Infermieristica',
      startRoom: 'campus_anni',
      hallRoom: 'campus_anni',
      medals: [],
      questions: {},
      urgencies: {},
      studySheets: {},
      rooms: {
        campus_anni: {
          name: 'ROTONDA ANNI DI CORSO — INFERMIERISTICA',
          isRoundabout: true,
          roundabout: {
            centerTitle: 'CDL INFERMIERISTICA',
            centerSub: 'SCEGLI L’ANNO',
            accent: '#38bdf8',
            branches: ['west', 'north', 'east']
          },
          doors: [
            { x: 1, y: 6, to: 'campus_anno1', tx: 16, ty: 6.5, label: '1° ANNO (COMING SOON)', color: '#f59e0b' },
            { x: 1, y: 7, to: 'campus_anno1', tx: 16, ty: 6.5, label: '1° ANNO (COMING SOON)', color: '#f59e0b' },
            { x: 9, y: 1, to: 'campus_anno2', tx: 9.5, ty: 10.5, label: '2° ANNO · 4 MATERIE ▶', color: '#22c55e' },
            { x: 10, y: 1, to: 'campus_anno2', tx: 9.5, ty: 10.5, label: '2° ANNO · 4 MATERIE ▶', color: '#22c55e' },
            { x: 18, y: 6, to: 'campus_anno3', tx: 3, ty: 6.5, label: '3° ANNO (COMING SOON)', color: '#f59e0b' },
            { x: 18, y: 7, to: 'campus_anno3', tx: 3, ty: 6.5, label: '3° ANNO (COMING SOON)', color: '#f59e0b' }
          ],
          props: [
            { kind: 'tree', x: 2, y: 2 }, { kind: 'tree', x: 4, y: 2 }, { kind: 'tree', x: 15, y: 2 }, { kind: 'tree', x: 17, y: 2 },
            { kind: 'tree', x: 2, y: 11 }, { kind: 'tree', x: 5, y: 11 }, { kind: 'tree', x: 14, y: 11 }, { kind: 'tree', x: 17, y: 11 },
            { kind: 'lamp', x: 6, y: 3 }, { kind: 'lamp', x: 13, y: 3 }, { kind: 'lamp', x: 6, y: 10 }, { kind: 'lamp', x: 13, y: 10 },
            { kind: 'bench', x: 4, y: 10 }, { kind: 'bench', x: 15, y: 10 }
          ],
          npcs: []
        },
        campus_anno2: {
          name: 'ROTONDA 2° ANNO — SCEGLI LA MATERIA',
          isRoundabout: true,
          roundabout: {
            centerTitle: '2° ANNO',
            centerSub: '4 MATERIE ATTIVE',
            accent: '#22c55e',
            branches: y2Branches
          },
          doors: y2Doors,
          props: [
            { kind: 'tree', x: 4, y: 1 }, { kind: 'tree', x: 15, y: 1 },
            { kind: 'tree', x: 4, y: 12 }, { kind: 'tree', x: 15, y: 12 },
            { kind: 'lamp', x: 6, y: 2 }, { kind: 'lamp', x: 13, y: 2 }, { kind: 'lamp', x: 6, y: 11 }, { kind: 'lamp', x: 13, y: 11 },
            { kind: 'flowerbed', x: 9, y: 1 }
          ],
          npcs: []
        },
        campus_anno1: {
          name: 'ROTONDA 1° ANNO — COMING SOON',
          isRoundabout: true,
          roundabout: {
            centerTitle: '1° ANNO',
            centerSub: 'COMING SOON',
            accent: '#f59e0b',
            branches: ['east', 'west', 'north']
          },
          doors: [
            { x: 18, y: 6, to: 'campus_anni', tx: 3, ty: 6.5, label: '◀ ROTONDA ANNI', color: '#64748b' },
            { x: 18, y: 7, to: 'campus_anni', tx: 3, ty: 6.5, label: '◀ ROTONDA ANNI', color: '#64748b' },
            { x: 1, y: 6, soonMsg: '🚧 1° Anno — Infermieristica di Base in preparazione (Coming Soon)!', label: '🚧 BASE (COMING SOON)', color: '#d97706' },
            { x: 9, y: 1, soonMsg: '🚧 1° Anno — Anatomia & Fisiologia in preparazione (Coming Soon)!', label: '🚧 ANATOMIA (COMING SOON)', color: '#d97706' }
          ],
          props: [
            { kind: 'tree', x: 3, y: 2 }, { kind: 'tree', x: 16, y: 2 },
            { kind: 'tree', x: 3, y: 11 }, { kind: 'tree', x: 16, y: 11 },
            { kind: 'lamp', x: 6, y: 3 }, { kind: 'lamp', x: 13, y: 3 }, { kind: 'bench', x: 9, y: 11 }
          ],
          npcs: []
        },
        campus_anno3: {
          name: 'ROTONDA 3° ANNO — COMING SOON',
          isRoundabout: true,
          roundabout: {
            centerTitle: '3° ANNO',
            centerSub: 'COMING SOON',
            accent: '#f59e0b',
            branches: ['west', 'east', 'north']
          },
          doors: [
            { x: 1, y: 6, to: 'campus_anni', tx: 16, ty: 6.5, label: '◀ ROTONDA ANNI', color: '#64748b' },
            { x: 1, y: 7, to: 'campus_anni', tx: 16, ty: 6.5, label: '◀ ROTONDA ANNI', color: '#64748b' },
            { x: 18, y: 6, soonMsg: '🚧 3° Anno — Area Critica & Emergenza in preparazione (Coming Soon)!', label: '🚑 AREA CRITICA (SOON)', color: '#d97706' },
            { x: 9, y: 1, soonMsg: '🚧 3° Anno — Tirocinio Avanzato in preparazione (Coming Soon)!', label: '🚧 AVANZATO (COMING SOON)', color: '#d97706' }
          ],
          props: [
            { kind: 'tree', x: 3, y: 2 }, { kind: 'tree', x: 16, y: 2 },
            { kind: 'tree', x: 3, y: 11 }, { kind: 'tree', x: 16, y: 11 },
            { kind: 'lamp', x: 6, y: 3 }, { kind: 'lamp', x: 13, y: 3 }, { kind: 'bench', x: 9, y: 11 }
          ],
          npcs: []
        }
      },
      beds: {},
      cce: {},
      ambientStaff: {
        campus_anni: [
          { id: 'camp_tut_1', name: 'Tutor Andrea', role: 'Guida Corso di Laurea', style: 'resident', speed: 0.34, x: 7 * TILE, y: 9.5 * TILE, wps: [[6.5, 9.5], [12.5, 9.5]], wpIdx: 0, dir: 'right', msg: 'Benvenuto alla Rotonda di Infermieristica! Sali verso Nord per il 2° Anno con tutte e 4 le materie attive, oppure esplora le strade del 1° e 3° Anno (Coming Soon)!' }
        ],
        campus_anno2: [
          { id: 'camp_tut_2', name: 'Tutor Nicole', role: 'Coordinatrice 2° Anno', style: 'nurse', speed: 0.34, x: 12 * TILE, y: 9.5 * TILE, wps: [[7, 9.5], [12, 9.5]], wpIdx: 0, dir: 'left', msg: 'Ecco le 4 strade del 2° Anno: Clinica 4, Clinica 3, Chirurgia e Farmacologia! Cammina verso qualsiasi ospedale e torna giù quando vuoi cambiare materia!' }
        ],
        campus_anno1: [
          { id: 'camp_tut_3', name: 'Tutor Stefano', role: 'Tutor 1° Anno', style: 'oss', speed: 0.32, x: 9.5 * TILE, y: 9.5 * TILE, wps: [[7.5, 9.5], [11.5, 9.5]], wpIdx: 0, dir: 'down', msg: 'I cantieri del 1° Anno sono in preparazione (Coming Soon)! Torna verso Est alla Rotonda degli Anni per accedere al 2° Anno.' }
        ],
        campus_anno3: [
          { id: 'camp_tut_4', name: 'Tutor Nicole', role: 'Tutor 3° Anno', style: 'oss', speed: 0.32, x: 9.5 * TILE, y: 9.5 * TILE, wps: [[7.5, 9.5], [11.5, 9.5]], wpIdx: 0, dir: 'down', msg: 'Area Critica & Emergenza del 3° Anno arriverà presto (Coming Soon)! Torna verso Ovest alla Rotonda degli Anni per il 2° Anno.' }
        ]
      },
      roamingPatients: {}
    };
  }

  function startCampus(roomId, spawnX, spawnY) {
    try {
      if (activePack && !activePack.isCampus) saveSubjectState(activePack, state);
      var cPack = buildCampusPack();
      activePack = cPack;
      state = defaultSubjectState(cPack);
      state.room = (roomId && cPack.rooms[roomId]) ? roomId : 'campus_anni';
      state.px = (typeof spawnX === 'number' ? spawnX : 9.5) * TILE;
      state.py = (typeof spawnY === 'number' ? spawnY : 10.2) * TILE;
      state.dir = 'up';

      runtimeBeds = {};
      runtimeCce = {};
      runtimeStaff = deepClone(cPack.ambientStaff || {});
      runtimeRoaming = {};
      activeDocFollowUp = null;
      activeUrgency = null;
      activeUrgencySeq = null;
      activeMission = null;
      activeMissionAnim = null;
      activeLabAlert = null;
      walkTarget = null;
      activeTarget = null;
      activeProximityTarget = null;

      getAudio();
      sfxBlip();
      closeAllModals();
      var sScreen = document.getElementById('subjectScreen');
      var gView = document.getElementById('gameView');
      if (sScreen) sScreen.classList.add('hidden');
      if (gView) gView.classList.add('active');
      inGame = true;
      updateHud();
      resizeCanvas();
      renderWorld();
      updateProximityBanner();
    } catch (err) {
      window.onerror(err && err.message ? err.message : 'Errore avvio Campus');
    }
  }
  window.startCampus = startCampus;

  function getTotalLabsCount(pack) {
    if (!pack) return 0;
    var tot = 0;
    if (pack.wardLabs) {
      Object.keys(pack.wardLabs).forEach(function (k) { tot += (pack.wardLabs[k] || []).length; });
    }
    if (pack.hasEcgLab && pack.ecgCases && pack.ecgCases.length) tot += pack.ecgCases.length;
    return tot;
  }

  function openPercorsoModal() {
    try {
      sfxBlip();
      if (activePack && !activePack.isCampus) saveSubjectState(activePack, state);
      var activeSubs = registry.filter(function (p) { return p.active; });
      var totQ = 0, doneQ = 0, totU = 0, doneU = 0, totM = 0, doneM = 0, totL = 0, doneL = 0;
      var totXp = 0, totAns = 0, totCorr = 0;

      var subRows = activeSubs.map(function (p) {
        var st = (activePack && activePack.id === p.id) ? state : loadSubjectState(p);
        var qT = getTotalQuestionCount(p), qD = getMasteredCountForPack(p, st);
        var uT = getTotalUrgencyCount(p), uD = getCompletedUrgenciesForPack(p, st);
        var mT = (p.medals || []).length, mD = (st.medals || []).length;
        var lT = getTotalLabsCount(p), lD = (st.completedLabIds || []).length;
        var xpSum = (st.xp || 0) + Math.max(0, (st.lv || 1) - 1) * 120;
        totQ += qT; doneQ += qD; totU += uT; doneU += uD; totM += mT; doneM += mD; totL += lT; doneL += lD;
        totXp += xpSum; totAns += (st.answeredTotal || 0); totCorr += (st.correctTotal || 0);
        var pct = qT ? Math.round((qD / qT) * 100) : 0;
        return { pack: p, st: st, qT: qT, qD: qD, uT: uT, uD: uD, mT: mT, mD: mD, lT: lT, lD: lD, xpSum: xpSum, pct: pct };
      });

      var accPct = totAns > 0 ? Math.round((totCorr / totAns) * 100) + '%' : '—';
      var globalPct = totQ ? Math.round((doneQ / totQ) * 100) : 0;

      var html =
        '<div class="percorso-summary">' +
          '<div class="percorso-kpi"><span>Completamento</span><strong>' + globalPct + '%</strong></div>' +
          '<div class="percorso-kpi"><span>Medaglie Totali</span><strong>🏅 ' + doneM + '/' + totM + '</strong></div>' +
          '<div class="percorso-kpi"><span>Domande OK</span><strong>' + doneQ + '/' + totQ + '</strong></div>' +
          '<div class="percorso-kpi"><span>Urgenze OK</span><strong>' + doneU + '/' + totU + '</strong></div>' +
          '<div class="percorso-kpi"><span>Minigiochi OK</span><strong>' + doneL + '/' + totL + '</strong></div>' +
          '<div class="percorso-kpi"><span>Accuratezza · XP</span><strong>' + accPct + ' · ' + totXp + '</strong></div>' +
        '</div>' +

        '<div class="percorso-year-block">' +
          '<div class="percorso-year-head"><span class="percorso-year-title">🛣️ 1° Anno · Corso di Laurea in Infermieristica</span><span class="percorso-badge-soon">COMING SOON</span></div>' +
          '<p style="margin:0;font-size:12.5px;color:#94a3b8;">Moduli in preparazione (Infermieristica di Base, Anatomia &amp; Fisiologia). Esplorabile dalla Rotonda degli Anni.</p>' +
        '</div>' +

        '<div class="percorso-year-block">' +
          '<div class="percorso-year-head"><span class="percorso-year-title">🏥 2° Anno · Materie Attive (' + subRows.length + ')</span><span class="percorso-badge-ok">' + doneM + '/' + totM + ' MEDAGLIE</span></div>' +
          '<div class="percorso-subj-grid">' +
            subRows.map(function (r) {
              var grade = r.st.bestGrade ? ('🏆 ' + r.st.bestGrade) : 'Non svolto';
              return '<div class="percorso-subj-card">' +
                '<div class="percorso-subj-top">' +
                  '<span class="percorso-subj-name">' + (r.pack.icon || '🏥') + ' ' + r.pack.title + '</span>' +
                  '<span style="font-family:var(--font-mono);font-size:11px;color:#7dd3fc;font-weight:800;">Lv.' + (r.st.lv || 1) + ' · ' + r.pct + '%</span>' +
                '</div>' +
                '<div class="percorso-bar-wrap"><div class="percorso-bar-fill" style="width:' + r.pct + '%;"></div></div>' +
                '<div class="percorso-mini-stats">' +
                  '<div><span>Medaglie</span><strong>🏅 ' + r.mD + '/' + r.mT + '</strong></div>' +
                  '<div><span>Domande</span><strong>' + r.qD + '/' + r.qT + '</strong></div>' +
                  '<div><span>Urgenze</span><strong>' + r.uD + '/' + r.uT + '</strong></div>' +
                  '<div><span>Minigiochi</span><strong>' + r.lD + '/' + r.lT + '</strong></div>' +
                  '<div><span>XP Materia</span><strong>' + r.xpSum + ' XP</strong></div>' +
                  '<div><span>Boss Finale</span><strong>' + grade + '</strong></div>' +
                '</div>' +
                '<button type="button" class="percorso-go-btn" data-percorso-go="' + r.pack.id + '">ENTRA IN ' + r.pack.title.replace(/^Infermieristica\s+/i, '').toUpperCase() + ' ▶</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="percorso-year-block" style="margin-bottom:0;">' +
          '<div class="percorso-year-head"><span class="percorso-year-title">🚑 3° Anno · Area Critica &amp; Tirocinio Avanzato</span><span class="percorso-badge-soon">COMING SOON</span></div>' +
          '<p style="margin:0;font-size:12.5px;color:#94a3b8;">Area Critica &amp; Emergenza e moduli del 3° Anno in preparazione. Esplorabile dalla Rotonda degli Anni.</p>' +
        '</div>';

      var bodyEl = document.getElementById('percorsoBody');
      if (bodyEl) {
        bodyEl.innerHTML = html;
        bodyEl.querySelectorAll('[data-percorso-go]').forEach(function (b) {
          b.onclick = function () {
            var sid = b.getAttribute('data-percorso-go');
            window.closeModal('percorsoModal');
            window.startGame(sid);
          };
        });
      }
      openModal('percorsoModal');
    } catch (e) {}
  }
  window.openPercorsoModal = openPercorsoModal;

  function startGame(subjectId) {
    try {
      var pack = registryMap[subjectId];
      if (!pack || !pack.active) { window.showSoonToast(); return; }
      ensureExteriorReturnDoor(pack);
      activePack = pack;
      state = loadSubjectState(pack);
      state.room = pack.startRoom;
      state.px = 9.5 * TILE;
      state.py = 9.5 * TILE;
      state.dir = 'up';
      activeSheetId = pack.defaultSheetId || (pack.studySheets && pack.studySheets[0] ? pack.studySheets[0].id : '');

      // Clona entità mutabili per la sessione corrente
      runtimeBeds = deepClone(pack.beds || {});
      runtimeCce = deepClone(pack.cce || {});
      runtimeStaff = deepClone(pack.ambientStaff || {});
      runtimeRoaming = deepClone(pack.roamingPatients || {});
      newPatientPoolIdx = {};
      doctorNpcState = {};
      activeDocFollowUp = null;
      activeUrgency = null;
      activeUrgencySeq = null;
      activeMission = null;
      activeMissionAnim = null;
      urgencyTimer = 0;
      missionPromptTimer = 0;
      ecgPromptTimer = 0;
      labPromptTimer = 0;
      activeLabAlert = null;
      uroWrongStreak = 0;
      uroEasterEgg = { hatTimer: 0, birdsTimer: 0, drops: [], birds: [] };
      walkTarget = null;
      activeTarget = null;
      activeProximityTarget = null;

      getAudio();
      sfxBlip();
      var sScreen = document.getElementById('subjectScreen');
      var gView = document.getElementById('gameView');
      if (sScreen) sScreen.classList.add('hidden');
      if (gView) gView.classList.add('active');
      inGame = true;
      updateHud();
      resizeCanvas();
      renderWorld();
      updateProximityBanner();
    } catch (err) {
      window.onerror(err && err.message ? err.message : 'Errore avvio gioco');
    }
  }
  window.startGame = startGame;

  function returnToSubjects() {
    sfxBlip();
    if (activePack && !activePack.isCampus) {
      saveSubjectState(activePack, state);
      startCampus('campus_anno2', 9.5, 10);
      showToast('🛣️ Tornato alla Rotonda del 2° Anno — scegli una strada o vai giù alla Rotonda Anni!');
      return;
    }
    inGame = false;
    keys = { up: false, down: false, left: false, right: false };
    walkTarget = null;
    activeUrgency = null;
    activeUrgencySeq = null;
    activeMission = null;
    activeMissionAnim = null;
    activeDocFollowUp = null;
    closeAllModals();
    document.getElementById('gameView').classList.remove('active');
    document.getElementById('subjectScreen').classList.remove('hidden');
    renderSubjectCards();
    renderCustomizer('startCustomizer');
  }
  window.openSubjectsModal = returnToSubjects;

  /* =========================================================================
     6. MOVIMENTO, COLLISIONI, WAYPOINTS & INTERAZIONI
     ========================================================================= */
  function moveAlongWaypoints(ent, speed, dt) {
    if (!ent || !ent.wps || !ent.wps.length) return;
    var dtSec = (typeof dt === 'number' && dt > 0 && dt < 0.2) ? dt : 0.016;
    if (ent.pauseTimer && ent.pauseTimer > 0) {
      ent.pauseTimer -= dtSec * 60;
      return;
    }
    var idx = ent.wpIdx || 0;
    var wp = ent.wps[idx];
    var tx = wp[0] * TILE;
    var ty = wp[1] * TILE;
    var dx = tx - ent.x;
    var dy = ty - ent.y;
    var dist = Math.hypot(dx, dy);
    if (dist < 2.5) {
      ent.x = tx; ent.y = ty;
      ent.wpIdx = (idx + 1) % ent.wps.length;
      ent.pauseTimer = 85 + Math.floor(Math.random() * 95);
    } else {
      var step = (speed || 0.36) * (dtSec * 60);
      if (step > dist) step = dist;
      ent.x += (dx / dist) * step;
      ent.y += (dy / dist) * step;
      ent.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    }
  }
  window.moveAlongWaypoints = moveAlongWaypoints;

  function isTileBlocked(tx, ty) {
    if (tx <= 0 || ty <= 0 || tx >= COLS - 1 || ty >= ROWS - 1) return true;
    var rm = activePack && activePack.rooms[state.room]; if (!rm) return true;
    if (rm.isExterior && ty < 5) return true;
    if (rm.pc && rm.pc.x === tx && rm.pc.y === ty) return true;
    if (rm.coffee && rm.coffee.x === tx && rm.coffee.y === ty) return true;
    if (rm.egaMachine && rm.egaMachine.x === tx && rm.egaMachine.y === ty) return true;
    if (rm.ecgTrainer && rm.ecgTrainer.x === tx && rm.ecgTrainer.y === ty) return true;
    if (rm.labStation && rm.labStation.x === tx && rm.labStation.y === ty) return true;
    var i;
    for (i = 0; i < rm.props.length; i++) {
      var p = rm.props[i];
      if (p.kind === 'scialitica' || p.overhead) continue;
      if (tx >= p.x && tx < p.x + (p.w || 1) && ty >= p.y && ty < p.y + (p.h || 1)) return true;
    }
    for (i = 0; i < rm.npcs.length; i++) {
      if (rm.npcs[i].x === tx && rm.npcs[i].y === ty) return true;
    }
    return false;
  }

  function movePlayer(dx, dy) {
    if (dx === 0 && dy === 0) return;
    var nx = state.px + dx, ny = state.py + dy, pad = 6;
    var blocked = [
      [nx + pad, ny + 12], [nx + TILE - pad, ny + 12],
      [nx + pad, ny + TILE - 3], [nx + TILE - pad, ny + TILE - 3]
    ].some(function (c) { return isTileBlocked(Math.floor(c[0] / TILE), Math.floor(c[1] / TILE)); });
    if (!blocked) { state.px = nx; state.py = ny; checkDoorStep(); }
  }

  function checkDoorStep() {
    var rm = activePack && activePack.rooms[state.room]; if (!rm) return;
    var ptx = Math.floor((state.px + 16) / TILE), pty = Math.floor((state.py + 18) / TILE);
    for (var i = 0; i < rm.doors.length; i++) {
      var d = rm.doors[i];
      var hit = (d.x === ptx && d.y === pty) ||
        (rm.isExterior && !d.toCampus && Math.abs((state.px + 16) - (10 * TILE)) < 26 && state.py <= 5.65 * TILE);
      if (hit) { enterDoor(d); return; }
    }
  }

  function enterDoor(d) {
    if (!d) return;
    if (d.soonMsg) {
      sfxBlip();
      walkTarget = null;
      showToast(d.soonMsg);
      // Piccolo passo indietro verso il centro rotonda per non riattivare in loop
      state.px = Math.max(2 * TILE, Math.min(17 * TILE, state.px + (d.x <= 2 ? 22 : (d.x >= 17 ? -22 : 0))));
      state.py = Math.max(2 * TILE, Math.min(11 * TILE, state.py + (d.y <= 2 ? 22 : (d.y >= 11 ? -22 : 0))));
      return;
    }
    if (d.launchSubject) {
      sfxDoor();
      startGame(d.launchSubject);
      return;
    }
    if (d.toCampus) {
      sfxDoor();
      startCampus(d.toCampus, d.tx, d.ty);
      return;
    }
    if (d.requireMedals && (!state.medals || state.medals.length < d.requireMedals)) {
      sfxErr();
      walkTarget = null;
      showToast('🔒 Servono tutte le ' + d.requireMedals + ' medaglie per accedere al Boss Clinico (' + (state.medals ? state.medals.length : 0) + '/' + d.requireMedals + ')!');
      state.py = Math.min(11 * TILE, state.py + 24);
      return;
    }
    if (activeDocFollowUp) {
      var pending = activeDocFollowUp;
      resetDoctorToHome(pending.docKey);
      activeDocFollowUp = null;
      showToast('👨‍⚕️ ' + pending.docName + ': controlla il Quaderno Errori nell’InfermierDex!');
    }
    sfxDoor();
    state.room = d.to;
    state.px = d.tx * TILE;
    state.py = d.ty * TILE;
    walkTarget = null;
    if (activeUrgencySeq && activeUrgencySeq.room !== state.room) {
      var prevBps = runtimeBeds[activeUrgencySeq.room] || [];
      if (activeUrgencySeq.type === 'correct' && activeUrgencySeq.nextPatient) {
        applyNewPatientToBed(activeUrgencySeq.room, activeUrgencySeq.bedIdx, activeUrgencySeq.nextPatient);
      } else if (prevBps[activeUrgencySeq.bedIdx]) {
        prevBps[activeUrgencySeq.bedIdx].empty = false;
      }
      activeUrgencySeq = null;
    }
    if (activeUrgency && activeUrgency.room !== state.room) activeUrgency = null;
    if (activeLabAlert && activeLabAlert.room !== state.room) activeLabAlert = null;
    if (activeMissionAnim && activeMissionAnim.roomId !== state.room) activeMissionAnim = null;
    urgencyTimer = 0;
    missionPromptTimer = 0;
    ecgPromptTimer = 0;
    labPromptTimer = 0;
    uroWrongStreak = 0;
    uroEasterEgg = { hatTimer: 0, birdsTimer: 0, drops: [], birds: [] };
    saveState();
  }

  function findNearbyTarget() {
    var rm = activePack && activePack.rooms[state.room]; if (!rm) return null;
    var pcx = state.px + 16, pcy = state.py + 16, best = null, bestDist = TILE * 2.6;
    function consider(obj, x, y, type, name, role, btnLabel) {
      var dist = Math.hypot(x * TILE + 16 - pcx, y * TILE + 16 - pcy);
      if (dist < bestDist) { bestDist = dist; best = { type: type, ref: obj, name: name, role: role, btnLabel: btnLabel }; }
    }
    if (rm.pc) {
      var hasCce = !!(runtimeCce[state.room] && runtimeCce[state.room].length);
      consider(
        rm.pc, rm.pc.x, rm.pc.y, 'pc',
        hasCce ? ('Cartelle Cliniche · ' + rm.name) : rm.pc.label,
        hasCce ? 'Cartelle Cliniche (4 Letti)' : (state.studiedCards.indexOf(rm.pc.sheetId) !== -1 ? 'Scheda studiata ✓' : 'Manuale (+40 XP)'),
        hasCce ? 'APRI CARTELLE' : 'APRI PC'
      );
    }
    if (rm.ecgTrainer) {
      var isEcgAlert = activeLabAlert && activeLabAlert.room === state.room && activeLabAlert.isEcg;
      consider(
        rm.ecgTrainer, rm.ecgTrainer.x, rm.ecgTrainer.y, 'ecg_game',
        isEcgAlert ? ('🚨 ' + rm.ecgTrainer.label) : rm.ecgTrainer.label,
        isEcgAlert ? 'ALLERTA MONITOR ECG IN ATTO!' : ('Monitor Dedicato ECG (Punti: ' + (state.ecgScore || 0) + ')'),
        isEcgAlert ? 'LEGGI ECG ▶' : 'GIOCA ECG'
      );
    }
    if (rm.labStation) {
      var lPool = (activePack.wardLabs && activePack.wardLabs[state.room]) ? activePack.wardLabs[state.room] : [];
      var lDone = lPool.filter(function (c) { return state.completedLabIds.indexOf(c.id) !== -1; }).length;
      var isLabAlert = activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg;
      consider(
        rm.labStation, rm.labStation.x, rm.labStation.y, 'ward_lab',
        isLabAlert ? ('🚨 ' + rm.labStation.label) : ('🖥️ ' + rm.labStation.label),
        isLabAlert ? 'ALLERTA MONITOR DEDICATO IN ATTO!' : ('Monitor Dedicato · ' + (lPool.length ? (lDone + '/' + lPool.length + ' sfide') : 'Minigioco Interattivo')),
        isLabAlert ? 'INTERVIENI ▶' : 'APRI MONITOR'
      );
    }
    if (rm.egaMachine) {
      var needEga = activeMission && activeMission.sampleCollected && !activeMission.analyzed;
      consider(rm.egaMachine, rm.egaMachine.x, rm.egaMachine.y, 'ega_machine', rm.egaMachine.label, needEga ? ('Analizza campione ' + activeMission.sampleType.toUpperCase()) : 'Analizzatore EGA / Esami Sangue', 'ANALIZZA');
    }
    if (rm.coffee) consider(rm.coffee, rm.coffee.x, rm.coffee.y, 'coffee', rm.coffee.label, 'Ricarica HP 100%', 'CAFFÈ');
    rm.npcs.forEach(function (n) {
      var hasRep = activeMission && activeMission.wardId === state.room && activeMission.analyzed && !n.isGuide;
      var lbl = n.isGuide ? 'INFO' : (hasRep ? 'REFERTO' : 'PARLA');
      consider(n, n.x, n.y, 'npc', n.isGuide ? (n.name + ' — Reception') : n.name, n.role, lbl);
    });
    (runtimeBeds[state.room] || []).forEach(function (bp, idx) {
      if (bp.empty) return;
      var isUrg = activeUrgency && activeUrgency.room === state.room && activeUrgency.bedIdx === idx;
      var isMissBed = activeMission && activeMission.wardId === state.room && activeMission.bedIdx === idx && !activeMission.sampleCollected;
      var isOrAlert = !isUrg && !isMissBed && rm.orLab && activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg;
      consider(
        bp, bp.x, bp.y, 'bed_patient',
        isUrg ? ('🚨 ' + bp.name) : (isMissBed ? ('🧪 ' + bp.name) : (isOrAlert ? ('🚨 ' + rm.orLab.label) : bp.name)),
        isUrg ? 'PEGGIORAMENTO CLINICO IN ATTO!' : (isMissBed ? ('Prelievo ' + activeMission.reqType.toUpperCase() + ' richiesto!') : (isOrAlert ? 'ALLERTA TAVOLO OPERATORIO IN ATTO!' : bp.role)),
        isUrg ? 'INTERVIENI' : (isMissBed ? 'PRELIEVO' : (isOrAlert ? 'OPERA ▶' : (rm.orLab ? 'TAVOLO S.O.' : 'CHECK')))
      );
    });
    (runtimeStaff[state.room] || []).forEach(function (a) { consider(a, a.x / TILE, a.y / TILE, 'ambient', a.name, a.role, 'PARLA'); });
    (runtimeRoaming[state.room] || []).forEach(function (rp) { consider(rp, rp.x / TILE, rp.y / TILE, 'roaming_patient', rp.name, rp.role, 'ASCOLTA'); });
    rm.doors.forEach(function (d) { consider(d, d.x, d.y, 'door', d.label, 'Entra nella stanza', 'ENTRA'); });
    return best;
  }

  function updateProximityBanner() {
    var b = document.getElementById('proximityBanner');
    if (!b) return;
    if (!inGame || isAnyModalOpen()) { b.classList.remove('show'); return; }
    activeTarget = findNearbyTarget();
    activeProximityTarget = activeTarget;
    if (!activeTarget) { b.classList.remove('show'); return; }
    document.getElementById('proxName').textContent = activeTarget.name;
    document.getElementById('proxRole').textContent = activeTarget.role;
    document.getElementById('proxActionBtn').textContent = activeTarget.btnLabel;
    b.classList.add('show');
  }

  function triggerProximityAction(e) {
    if (e) { e.stopPropagation(); e.preventDefault(); }
    var now = Date.now();
    if (now - lastProxTrigger < 240) return;
    lastProxTrigger = now;
    var target = activeProximityTarget || activeTarget || findNearbyTarget();
    if (!target) return;
    interactWith(target);
  }
  window.triggerProximityAction = triggerProximityAction;

  function interactWith(t) {
    if (!t || !activePack) return;
    if (t.type === 'coffee') {
      state.hp = state.maxHp; sfxHeal(); saveState(); showToast('☕ Caffè caldo! HP ripristinati al 100%.');
    } else if (t.type === 'ecg_game') {
      openECGGameModal();
    } else if (t.type === 'ward_lab') {
      if (t.ref && t.ref.type === 'ecg') openECGGameModal();
      else openWardLabModal(t.ref);
    } else if (t.type === 'ega_machine') {
      if (!activeMission || !activeMission.sampleCollected) {
        popupEgaMissionPrompt();
        return;
      }
      if (activeMission.analyzed) {
        showToast('✅ Campione già analizzato! Riportalo a ' + activeMission.docName + '.');
        return;
      }
      activeMission.analyzed = true; sfxOk(); saveState();
      var csAna = activeMission.caseObj;
      var anaRawCards = (csAna && Array.isArray(csAna.params) && csAna.params.length)
        ? '<div class="cce-pv-grid" style="margin:8px 0;">' + csAna.params.map(function (p) {
            return '<div class="cce-pv-item"><span class="cce-pv-label">' + p.name + '</span><span class="cce-pv-val">' + p.measured + '</span></div>';
          }).join('') + '</div>'
        : '<p>Referto stampato: <strong>' + (csAna ? csAna.summary : '') + '</strong></p>';
      document.getElementById('dlgTitle').textContent = '🔬 Analizzatore EGA / Esami — ' + activeMission.bedName;
      document.getElementById('dlgText').innerHTML =
        '<div class="cce-section"><div class="cce-section-title">Valori Misurati (Campione ' + activeMission.sampleType.toUpperCase() + ')</div>' + anaRawCards + '</div>' +
        '<p>Torna da <strong>' + activeMission.docName + '</strong> nel reparto per valutare il referto. I range normali di riferimento appariranno dopo la tua risposta.</p>';
      document.getElementById('dlgFoot').innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">OK</button>';
      openModal('dialogueModal');
    } else if (t.type === 'pc') {
      sfxBlip();
      if (runtimeCce[state.room] && runtimeCce[state.room].length) {
        openPCModal(state.room, (activeUrgency && activeUrgency.room === state.room) ? activeUrgency.bedIdx : 0);
      } else {
        activeSheetId = t.ref.sheetId;
        openDex('schede');
      }
    } else if (t.type === 'door') {
      enterDoor(t.ref);
    } else if (t.type === 'npc') {
      openNpcDialogue(t.ref);
    } else if (t.type === 'ambient') {
      sfxBlip();
      document.getElementById('dlgTitle').textContent = t.ref.name + ' · ' + t.ref.role;
      document.getElementById('dlgText').innerHTML = '<p style="margin-top:0;">"' + t.ref.msg + '"</p>';
      document.getElementById('dlgFoot').innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">OK</button>';
      openModal('dialogueModal');
    } else if (t.type === 'bed_patient') {
      openBedPatientDialogue(t.ref);
    } else if (t.type === 'roaming_patient') {
      openRoamingPatientQuestion(t.ref);
    }
  }

  /* =========================================================================
     7. URGENZE CLINICHE, BARELLA, SOCCORRITORI & DEBRIEFING
     ========================================================================= */
  function pickNextPatientForWard(roomId) {
    var pool = activePack && activePack.newPatientPool && activePack.newPatientPool[roomId];
    if (!pool || !pool.length) return null;
    var idx = newPatientPoolIdx[roomId] || 0;
    var item = pool[idx % pool.length];
    newPatientPoolIdx[roomId] = (idx + 1) % pool.length;
    return item;
  }

  function applyNewPatientToBed(roomId, bedIdx, nextPat) {
    if (!nextPat) return;
    var bps = runtimeBeds[roomId];
    var cces = runtimeCce[roomId];
    var bedNum = bedIdx + 1;
    if (bps && bps[bedIdx]) {
      bps[bedIdx].name = 'Letto ' + bedNum + ' — ' + nextPat.bedData.shortName;
      bps[bedIdx].role = nextPat.bedData.role;
      bps[bedIdx].bedStyle = nextPat.bedData.bedStyle;
      bps[bedIdx].hair = nextPat.bedData.hair;
      bps[bedIdx].qId = nextPat.bedData.qId;
      bps[bedIdx].note = nextPat.bedData.note;
      bps[bedIdx].empty = false;
    }
    if (cces && cces[bedIdx]) {
      cces[bedIdx] = {
        bed: 'Letto ' + bedNum,
        patient: nextPat.cceData.patient,
        dx: nextPat.cceData.dx,
        op: nextPat.cceData.op,
        day: nextPat.cceData.day,
        vitals: nextPat.cceData.vitals.map(function (v) { return { l: v.l, v: v.v, a: !!v.a }; }),
        labs: nextPat.cceData.labs,
        devices: nextPat.cceData.devices,
        handover: nextPat.cceData.handover
      };
    }
  }

  function moveSeqEntTo(ent, tx, ty, speed, dt) {
    var dx = tx - ent.x, dy = ty - ent.y, dist = Math.hypot(dx, dy);
    var step = speed * (dt * 60);
    if (dist <= Math.max(3.5, step)) { ent.x = tx; ent.y = ty; return true; }
    ent.x += (dx / dist) * step; ent.y += (dy / dist) * step;
    ent.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    return false;
  }

  function startUrgencySequence(type, urg, q, chosenIdx) {
    var roomId = urg.room;
    var rm = activePack.rooms[roomId];
    var bps = runtimeBeds[roomId] || [];
    var bp = bps[urg.bedIdx];
    if (!rm || !rm.doors || !rm.doors.length || !bp) return;

    var door = rm.doors[0];
    var doorX = door.x * TILE, doorY = door.y * TILE;
    var sideOffset = bp.x < 10 ? 1.35 : -1.35;
    var bedStandX = (bp.x + sideOffset) * TILE;
    var bedStandY = bp.y * TILE;
    var wardNpc = (rm.npcs && rm.npcs.find(function (n) { return !n.isGuide; })) || null;
    var docName = wardNpc ? wardNpc.name : 'Medico di Reparto';
    var docRole = wardNpc ? wardNpc.role : 'Medico di Guardia';
    var docStyle = wardNpc ? wardNpc.style : 'surgeon';
    var initDir = doorX > bedStandX ? 'left' : 'right';

    if (type === 'correct') {
      var nextPat = pickNextPatientForWard(roomId);
      activeUrgencySeq = {
        type: 'correct', room: roomId, bedIdx: urg.bedIdx, phase: 'doc_enter', timer: 0,
        doorX: doorX, doorY: doorY, bedStandX: bedStandX, bedStandY: bedStandY,
        docName: docName, docRole: docRole, hideWardNpcId: wardNpc ? wardNpc.id : null,
        nextPatient: nextPat, origHair: bp.hair, origBedStyle: bp.bedStyle,
        doc: { visible: true, x: doorX, y: doorY, dir: initDir, style: docStyle, bubble: 'Arrivo con la barella!', bubbleColor: '#0284c7' },
        oss: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'oss', bubble: '', bubbleColor: '#0ea5e9' },
        rescuer1: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'rescuer', bubble: '', bubbleColor: '#ea580c' },
        rescuer2: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'rescuer', bubble: '', bubbleColor: '#ea580c' },
        stretcher: { visible: true, x: doorX, y: doorY, hasPatient: false, hair: bp.hair, bedStyle: bp.bedStyle }
      };
      sfxDoor();
      showToast('👨‍⚕️ ' + docName + ' arriva con la barella al Letto ' + (urg.bedIdx + 1) + '!');
    } else {
      activeUrgencySeq = {
        type: 'wrong', room: roomId, bedIdx: urg.bedIdx, phase: 'doc_rush_in', timer: 0,
        doorX: doorX, doorY: doorY, bedStandX: bedStandX, bedStandY: bedStandY,
        wardHomeX: wardNpc ? wardNpc.x * TILE : doorX,
        wardHomeY: wardNpc ? wardNpc.y * TILE : doorY,
        docName: docName, docRole: docRole, hideWardNpcId: wardNpc ? wardNpc.id : null,
        qId: q.id, wrongIdx: chosenIdx, scenTitle: urg.scenario.title,
        origHair: bp.hair, origBedStyle: bp.bedStyle,
        doc: { visible: true, x: doorX, y: doorY, dir: initDir, style: docStyle, bubble: 'Incapace!!', bubbleColor: '#dc2626' },
        oss: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'oss', bubble: '', bubbleColor: '#0ea5e9' },
        rescuer1: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'rescuer', bubble: '', bubbleColor: '#ea580c' },
        rescuer2: { visible: false, x: doorX, y: doorY, dir: initDir, style: 'rescuer', bubble: '', bubbleColor: '#ea580c' },
        stretcher: { visible: false, x: doorX, y: doorY, hasPatient: false, hair: bp.hair, bedStyle: bp.bedStyle }
      };
      sfxAlert();
      showToast('😡 ' + docName + ' arriva di corsa: «Incapace! Ma cosa hai combinato?!»');
    }
  }

  function updateUrgencySequence(dt) {
    var seq = activeUrgencySeq;
    if (!seq || seq.room !== state.room) return;
    var bps = runtimeBeds[seq.room] || [];
    var bp = bps[seq.bedIdx];
    if (!bp) { activeUrgencySeq = null; return; }

    if (seq.type === 'correct') {
      if (seq.phase === 'doc_enter') {
        var arrived = moveSeqEntTo(seq.doc, seq.bedStandX, seq.bedStandY, 1.9, dt);
        seq.stretcher.x = seq.doc.x + (seq.doc.dir === 'left' ? -26 : (seq.doc.dir === 'right' ? 26 : 0));
        seq.stretcher.y = seq.doc.y + (seq.doc.dir === 'up' ? -22 : (seq.doc.dir === 'down' ? 22 : 4));
        if (arrived) {
          seq.phase = 'doc_thanks'; seq.timer = 2.0;
          seq.doc.bubble = 'Grazie per l’avviso!'; seq.doc.bubbleColor = '#16a34a';
          sfxOk();
          showToast('👨‍⚕️ ' + seq.docName + ': «Grazie per l’avviso tempestivo! Porto via subito il paziente.»');
        }
      } else if (seq.phase === 'doc_thanks') {
        seq.timer -= dt;
        if (seq.timer <= 0) {
          bp.empty = true;
          seq.stretcher.visible = true; seq.stretcher.hasPatient = true;
          seq.stretcher.hair = seq.origHair; seq.stretcher.bedStyle = seq.origBedStyle;
          seq.doc.bubble = 'Portiamo via il paziente'; seq.doc.bubbleColor = '#0284c7';
          seq.phase = 'doc_leave';
        }
      } else if (seq.phase === 'doc_leave') {
        var left = moveSeqEntTo(seq.doc, seq.doorX, seq.doorY, 1.8, dt);
        seq.stretcher.x = seq.doc.x + (seq.doc.dir === 'left' ? 26 : (seq.doc.dir === 'right' ? -26 : 0));
        seq.stretcher.y = seq.doc.y + 4;
        if (left) {
          seq.doc.visible = false; seq.stretcher.visible = false;
          seq.phase = 'pause_empty'; seq.timer = 1.9;
          sfxDoor();
          showToast('🛏️ Letto ' + (seq.bedIdx + 1) + ' libero — nuovo paziente in arrivo...');
        }
      } else if (seq.phase === 'pause_empty') {
        seq.timer -= dt;
        if (seq.timer <= 0) {
          seq.rescuer1.visible = true; seq.rescuer2.visible = true;
          seq.rescuer1.x = seq.doorX; seq.rescuer1.y = seq.doorY - 12;
          seq.rescuer2.x = seq.doorX; seq.rescuer2.y = seq.doorY + 14;
          seq.rescuer1.bubble = 'Nuovo paziente in arrivo!'; seq.rescuer2.bubble = '';
          seq.stretcher.visible = true; seq.stretcher.hasPatient = true;
          seq.stretcher.hair = seq.nextPatient ? seq.nextPatient.bedData.hair : '#475569';
          seq.stretcher.bedStyle = seq.nextPatient ? seq.nextPatient.bedData.bedStyle : 'normal';
          seq.stretcher.x = seq.doorX; seq.stretcher.y = seq.doorY;
          sfxDoor();
          showToast('🚑 Due soccorritori stanno portando un nuovo paziente al Letto ' + (seq.bedIdx + 1) + '!');
          seq.phase = 'rescuers_enter';
        }
      } else if (seq.phase === 'rescuers_enter') {
        var r1Ok = moveSeqEntTo(seq.rescuer1, seq.bedStandX, seq.bedStandY - 14, 1.7, dt);
        var r2Ok = moveSeqEntTo(seq.rescuer2, seq.bedStandX, seq.bedStandY + 14, 1.7, dt);
        seq.stretcher.x = (seq.rescuer1.x + seq.rescuer2.x) / 2;
        seq.stretcher.y = (seq.rescuer1.y + seq.rescuer2.y) / 2;
        if (r1Ok && r2Ok) {
          seq.phase = 'rescuers_transfer'; seq.timer = 1.1;
          seq.rescuer1.bubble = 'Spostiamo nel letto...';
        }
      } else if (seq.phase === 'rescuers_transfer') {
        seq.timer -= dt;
        if (seq.timer <= 0) {
          applyNewPatientToBed(seq.room, seq.bedIdx, seq.nextPatient);
          seq.stretcher.hasPatient = false;
          seq.rescuer1.bubble = 'Letto e Cartelle aggiornati!'; seq.rescuer1.bubbleColor = '#16a34a';
          sfxOk();
          var pLabel = seq.nextPatient ? seq.nextPatient.bedData.shortName : 'Nuovo paziente';
          showToast('✅ ' + pLabel + ' ricoverato al Letto ' + (seq.bedIdx + 1) + '!');
          seq.phase = 'rescuers_leave';
        }
      } else if (seq.phase === 'rescuers_leave') {
        var e1 = moveSeqEntTo(seq.rescuer1, seq.doorX, seq.doorY - 12, 1.85, dt);
        var e2 = moveSeqEntTo(seq.rescuer2, seq.doorX, seq.doorY + 14, 1.85, dt);
        seq.stretcher.x = (seq.rescuer1.x + seq.rescuer2.x) / 2;
        seq.stretcher.y = (seq.rescuer1.y + seq.rescuer2.y) / 2;
        if (e1 && e2) { sfxDoor(); activeUrgencySeq = null; urgencyTimer = 0; }
      }
    } else if (seq.type === 'wrong') {
      if (seq.phase === 'doc_rush_in') {
        var rushed = moveSeqEntTo(seq.doc, seq.bedStandX, seq.bedStandY - 8, 3.0, dt);
        if (rushed) {
          seq.phase = 'doc_call_oss'; seq.timer = 1.25;
          seq.doc.bubble = 'OSS! Barella SUBITO!'; seq.doc.bubbleColor = '#dc2626';
          showToast('📢 ' + seq.docName + ': «Incapace! OSS, porta subito la barella qui!»');
        }
      } else if (seq.phase === 'doc_call_oss') {
        seq.timer -= dt;
        if (seq.timer <= 0) {
          seq.oss.visible = true; seq.oss.x = seq.doorX; seq.oss.y = seq.doorY;
          seq.oss.bubble = 'Arrivo con la barella!';
          seq.stretcher.visible = true; seq.stretcher.hasPatient = false;
          seq.stretcher.x = seq.doorX; seq.stretcher.y = seq.doorY;
          sfxDoor(); seq.phase = 'oss_enter';
        }
      } else if (seq.phase === 'oss_enter') {
        var ossOk = moveSeqEntTo(seq.oss, seq.bedStandX, seq.bedStandY + 14, 2.2, dt);
        seq.stretcher.x = seq.oss.x; seq.stretcher.y = seq.oss.y + 4;
        if (ossOk) {
          bp.empty = true;
          seq.stretcher.hasPatient = true; seq.stretcher.hair = seq.origHair; seq.stretcher.bedStyle = seq.origBedStyle;
          seq.oss.bubble = 'Trasferisco subito!';
          seq.phase = 'doc_oss_load'; seq.timer = 1.0;
        }
      } else if (seq.phase === 'doc_oss_load') {
        seq.timer -= dt;
        if (seq.timer <= 0) { seq.phase = 'oss_leave'; }
      } else if (seq.phase === 'oss_leave') {
        var oOut = moveSeqEntTo(seq.oss, seq.doorX, seq.doorY, 2.1, dt);
        seq.stretcher.x = seq.oss.x; seq.stretcher.y = seq.oss.y + 4;
        if (oOut) {
          seq.oss.visible = false; seq.stretcher.visible = false;
          // Il letto resta vuoto finché medico e OSS non riportano il paziente dopo la spiegazione!
          seq.doc.bubble = 'Vieni qui!'; seq.doc.bubbleColor = '#dc2626';
          seq.phase = 'doc_to_player';
        }
      } else if (seq.phase === 'doc_to_player') {
        var dist = Math.hypot(state.px - seq.doc.x, state.py - seq.doc.y);
        if (dist < TILE * 1.55) {
          seq.phase = 'doc_debrief_open';
          seq.doc.bubble = '!';
          var detailsMap = activePack.urgencyDebriefDetails || {};
          openDoctorTeachingModal({
            docKey: null, docName: seq.docName, docRole: seq.docRole + ' · Debriefing Urgenza',
            qId: seq.qId, wrongIdx: seq.wrongIdx,
            patientName: 'Letto ' + (seq.bedIdx + 1) + ' (' + seq.scenTitle + ')',
            patientRef: null, targetedExplanation: detailsMap[seq.qId] || '',
            closeToast: '👨‍⚕️ ' + seq.docName + ' esce per andare a riportare il paziente al letto insieme all’OSS!',
            onCloseCallback: function () {
              if (activeUrgencySeq && activeUrgencySeq.phase === 'doc_debrief_open') {
                activeUrgencySeq.doc.bubble = 'Riportiamo il paziente!';
                activeUrgencySeq.doc.bubbleColor = '#0284c7';
                activeUrgencySeq.phase = 'doc_exit_after_debrief';
              }
            }
          });
        } else {
          moveSeqEntTo(seq.doc, state.px, state.py, 2.05, dt);
        }
      } else if (seq.phase === 'doc_exit_after_debrief') {
        bp.empty = true;
        var dExit = moveSeqEntTo(seq.doc, seq.doorX, seq.doorY, 1.95, dt);
        if (dExit) {
          sfxDoor();
          seq.doc.visible = false;
          seq.phase = 'doc_oss_return_pause';
          seq.timer = 0.85;
        }
      } else if (seq.phase === 'doc_oss_return_pause') {
        bp.empty = true;
        seq.timer -= dt;
        if (seq.timer <= 0) {
          seq.doc.visible = true;
          seq.doc.x = seq.doorX; seq.doc.y = seq.doorY - 20;
          seq.doc.bubble = 'Paziente stabilizzato!'; seq.doc.bubbleColor = '#0284c7';
          seq.oss.visible = true;
          seq.oss.x = seq.doorX; seq.oss.y = seq.doorY + 20;
          seq.oss.bubble = 'Spingo la barella'; seq.oss.bubbleColor = '#0ea5e9';
          seq.stretcher.visible = true;
          seq.stretcher.hasPatient = true;
          seq.stretcher.hair = seq.origHair;
          seq.stretcher.bedStyle = seq.origBedStyle;
          seq.stretcher.x = seq.doorX; seq.stretcher.y = seq.doorY;
          sfxDoor();
          showToast('👨‍⚕️ ' + seq.docName + ' e l’OSS riportano il paziente stabilizzato al Letto ' + (seq.bedIdx + 1) + ' con la barella!');
          seq.phase = 'doc_oss_return_enter';
        }
      } else if (seq.phase === 'doc_oss_return_enter') {
        bp.empty = true;
        var rd1 = moveSeqEntTo(seq.doc, seq.bedStandX, seq.bedStandY - 20, 1.55, dt);
        var ro1 = moveSeqEntTo(seq.oss, seq.bedStandX, seq.bedStandY + 20, 1.55, dt);
        seq.stretcher.x = (seq.doc.x + seq.oss.x) / 2;
        seq.stretcher.y = (seq.doc.y + seq.oss.y) / 2;
        if (rd1 && ro1) {
          seq.phase = 'doc_oss_return_transfer';
          seq.timer = 1.2;
          seq.doc.bubble = 'Sistemiamolo nel letto';
          seq.oss.bubble = 'Trasferisco al letto...';
        }
      } else if (seq.phase === 'doc_oss_return_transfer') {
        seq.timer -= dt;
        if (seq.timer <= 0) {
          bp.empty = false;
          seq.stretcher.hasPatient = false;
          seq.doc.bubble = 'Paziente sistemato!'; seq.doc.bubbleColor = '#16a34a';
          seq.oss.bubble = 'Porto via la barella'; seq.oss.bubbleColor = '#0ea5e9';
          sfxOk();
          showToast('✅ ' + seq.docName + ' e l’OSS hanno riportato il paziente stabilizzato al Letto ' + (seq.bedIdx + 1) + '!');
          seq.phase = 'doc_oss_return_leave';
        }
      } else if (seq.phase === 'doc_oss_return_leave') {
        var docBack = moveSeqEntTo(seq.doc, seq.wardHomeX, seq.wardHomeY, 1.85, dt);
        var ossBack = moveSeqEntTo(seq.oss, seq.doorX, seq.doorY, 1.95, dt);
        seq.stretcher.x = seq.oss.x; seq.stretcher.y = seq.oss.y + 4;
        if (ossBack) {
          seq.oss.visible = false;
          seq.stretcher.visible = false;
        }
        if (docBack && ossBack) {
          sfxDoor();
          activeUrgencySeq = null;
          urgencyTimer = 0;
        }
      }
    }
  }

  function triggerUrgencyForRoom(roomId, isManual) {
    var pool = getAvailableUrgencies(roomId);
    if (!pool.length) {
      if (isManual) showToast('✅ Hai già risolto correttamente tutte le urgenze di questo reparto!');
      return false;
    }
    var scen = pool[Math.floor(Math.random() * pool.length)];
    activeUrgency = { room: roomId, bedIdx: scen.bedIdx, scenario: scen, startedAt: Date.now() };
    urgencyTimer = 0;
    sfxAlert();
    showToast('🚨 PEGGIORAMENTO CLINICO: Letto ' + (scen.bedIdx + 1) + ' — ' + scen.title);
    return true;
  }

  function triggerUrgencyNow() {
    try {
      if (!inGame || isAnyModalOpen() || !activePack) return;
      if (!activePack.urgencies || !activePack.urgencies[state.room]) {
        showToast('Entra in uno dei 6 reparti specialistici per simulare un peggioramento clinico.');
        return;
      }
      if ((activeUrgencySeq && activeUrgencySeq.room === state.room) || (activeMissionAnim && activeMissionAnim.active)) {
        showToast('⏳ Attendi la conclusione dell’intervento in corso nel reparto.');
        return;
      }
      if (activeUrgency && activeUrgency.room === state.room) {
        showToast('🚨 Urgenza già attiva sul Letto ' + (activeUrgency.bedIdx + 1) + '! Vai al letto o apri Cartelle Cliniche.');
        return;
      }
      triggerUrgencyForRoom(state.room, true);
    } catch (e) {}
  }
  window.triggerUrgencyNow = triggerUrgencyNow;
  window.triggerClinicalWorsening = triggerUrgencyNow;

  function openUrgencyDecisionModal(urg) {
    var q = activePack.questions[urg.scenario.qId];
    if (!q) { activeUrgency = null; return; }
    sfxAlert();
    var letters = ['A', 'B', 'C', 'D'];
    var pvHtml = '<div class="cce-pv-grid" style="margin-bottom:10px;">' + urg.scenario.vitals.map(function (pv) {
      return '<div class="cce-pv-item ' + (pv.a ? 'alert' : '') + '"><span class="cce-pv-label">' + pv.l + '</span><span class="cce-pv-val">' + pv.v + '</span></div>';
    }).join('') + '</div>';
    document.getElementById('dlgTitle').textContent = '🚨 PEGGIORAMENTO CLINICO — Letto ' + (urg.bedIdx + 1);
    document.getElementById('dlgText').innerHTML =
      '<div class="cce-urgent-banner">🚨 ' + urg.scenario.title + '</div>' +
      pvHtml +
      '<p style="margin:0 0 10px;font-size:13.5px;color:#cbd5e1;">' + urg.scenario.labs + '</p>' +
      '<div class="question-box" style="font-size:15px;">' + q.q + '</div>' +
      '<div class="answers-list">' + q.opts.map(function (opt, i) {
        return '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-urg-ans="' + i + '"><span class="ans-badge">' + letters[i] + '</span><span>' + opt + '</span></button>';
      }).join('') + '</div>';
    document.getElementById('dlgFoot').innerHTML = '';
    document.querySelectorAll('[data-urg-ans]').forEach(function (btn) {
      btn.onclick = function () {
        var chosen = parseInt(btn.getAttribute('data-urg-ans'), 10);
        window.closeModal('dialogueModal');
        state.answeredTotal += 1;
        activeUrgency = null;
        urgencyTimer = 0;
        if (chosen === q.ans) {
          sfxHeal();
          state.correctTotal += 1;
          recordQuestionOutcome(q.id, true);
          recordUrgencyCompleted(urg.scenario.id);
          gainXp(40);
          state.hp = Math.min(state.maxHp, state.hp + 10);
          if (state.stabilizedCases.indexOf(urg.scenario.title) === -1) state.stabilizedCases.push(urg.scenario.title);
          saveState();
          showToast('✅ RISPOSTA CORRETTA! +40 XP · +10 HP — Il medico sta arrivando con la barella!');
          startUrgencySequence('correct', urg, q, chosen);
        } else {
          sfxErr();
          state.hp = Math.max(10, state.hp - 15);
          recordQuestionOutcome(q.id, false);
          saveState();
          startUrgencySequence('wrong', urg, q, chosen);
        }
      };
    });
    openModal('dialogueModal');
  }

  /* =========================================================================
     8. PAZIENTI AI LETTI, PAZIENTI VAGANTI & CONSULTO DEL DOTTORE
     ========================================================================= */
  function openBedPatientDialogue(bp) {
    var rm = activePack && activePack.rooms[state.room];
    var bps = runtimeBeds[state.room] || [];
    var idx = bps.indexOf(bp);
    if (activeUrgency && activeUrgency.room === state.room && activeUrgency.bedIdx === idx) {
      openUrgencyDecisionModal(activeUrgency);
      return;
    }
    if (activeMission && activeMission.wardId === state.room && activeMission.bedIdx === idx && !activeMission.sampleCollected) {
      openEgaBloodDrawModal(bp);
      return;
    }
    if (rm && rm.orLab && activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg) {
      openWardLabModal(rm.orLab);
      return;
    }
    sfxBlip();
    var nextQId = pickQuestionForBed(state.room, bp.qId);
    document.getElementById('dlgTitle').textContent = (rm && rm.orLab ? '🏥 ' : '🛏️ ') + bp.name + ' · ' + bp.role;
    var foot = document.getElementById('dlgFoot'); foot.innerHTML = '';
    if (!nextQId && !(rm && rm.orLab)) {
      document.getElementById('dlgText').innerHTML =
        '<p style="margin-top:0;"><strong>Nota clinica:</strong> ' + bp.note + '</p>' +
        '<div class="exp-block regola"><div class="exp-label">Reparto Completato</div>Hai già risposto correttamente a tutte le domande di questo reparto! Solo eventuali errori futuri potranno ripetersi.</div>';
      foot.innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">OK</button>';
      openModal('dialogueModal');
      return;
    }
    document.getElementById('dlgText').innerHTML =
      '<p style="margin-top:0;"><strong>Nota clinica:</strong> ' + bp.note + '</p>' +
      '<p>' + (rm && rm.orLab ? 'Vuoi avviare una procedura interattiva al <strong>Tavolo Operatorio</strong> oppure un controllo clinico rapido?' : 'Vuoi eseguire un controllo clinico rapido su questo paziente?') + '</p>';
    if (rm && rm.orLab) {
      var bLab = document.createElement('button');
      bLab.type = 'button'; bLab.className = 'btn-primary'; bLab.textContent = '🔬 PROCEDURA AL TAVOLO ▶';
      bLab.onclick = function () { window.closeModal('dialogueModal'); openWardLabModal(rm.orLab); };
      foot.appendChild(bLab);
    }
    if (nextQId) {
      var bCheck = document.createElement('button');
      bCheck.type = 'button'; bCheck.className = (rm && rm.orLab) ? 'btn-secondary' : 'btn-primary'; bCheck.textContent = 'CHECK CLINICO ▶';
      bCheck.onclick = function () { window.closeModal('dialogueModal'); startBattle({ id: 'bed_' + bp.name, name: bp.name, isBoss: false }, [nextQId], true); };
      foot.appendChild(bCheck);
    }
    openModal('dialogueModal');
  }

  function openRoamingPatientQuestion(rp) {
    var qId = pickQuestionForRoaming(state.room, rp);
    var q = qId ? activePack.questions[qId] : null;
    sfxBlip();
    if (!q || (rp.asked && rp.state === 'roam')) {
      document.getElementById('dlgTitle').textContent = rp.name + ' · ' + rp.role;
      document.getElementById('dlgText').innerHTML = '<p style="margin-top:0;">"Grazie mille infermiere, hai già chiarito tutti i nostri dubbi in modo impeccabile!"</p>';
      document.getElementById('dlgFoot').innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">OK</button>';
      openModal('dialogueModal'); return;
    }
    rp.state = 'talking'; rp.bubble = '!'; rp.activeQId = q.id; rp.cooldown = 240;
    var letters = ['A', 'B', 'C', 'D'];
    document.getElementById('dlgTitle').textContent = (rp.isOrStaff ? '🩺 ' + rp.name + ' (' + rp.role + ')' : '🙋 ' + rp.name + ' ti ferma!');
    document.getElementById('dlgText').innerHTML =
      '<p style="margin-top:0;font-style:italic;color:#bae6fd;">"' + (rp.qId === q.id ? rp.intro : (rp.isOrStaff ? 'Collega, verifica subito questo passaggio chirurgico!' : 'Scusi infermiere, posso farle una domanda clinica importante?')) + '"</p>' +
      '<div class="question-box" style="font-size:15px;">' + q.q + '</div>' +
      '<div class="answers-list">' + q.opts.map(function (opt, i) {
        return '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-rp-ans="' + i + '"><span class="ans-badge">' + letters[i] + '</span><span>' + opt + '</span></button>';
      }).join('') + '</div>';
    document.getElementById('dlgFoot').innerHTML = '';
    document.querySelectorAll('[data-rp-ans]').forEach(function (btn) {
      btn.onclick = function () {
        var chosen = parseInt(btn.getAttribute('data-rp-ans'), 10);
        window.closeModal('dialogueModal');
        state.answeredTotal += 1;
        if (chosen === q.ans) {
          sfxOk(); state.correctTotal += 1;
          recordQuestionOutcome(q.id, true);
          gainXp(20);
          rp.asked = true; rp.state = 'roam'; rp.bubble = '♥'; rp.bubbleTimer = 180;
          showToast('♥ Risposta esatta! ' + rp.name + ' ti ringrazia (+20 XP).');
        } else {
          sfxErr();
          recordQuestionOutcome(q.id, false);
          // Risposta sbagliata: la domanda resta ripetibile e il paziente corre dal DOTTORE (mai dal receptionist!)
          rp.asked = false;
          rp.cooldown = 360;
          rp.state = 'running_to_doc'; rp.bubble = '?'; rp.bubbleTimer = 300; rp.lastWrongIdx = chosen; rp.lastQId = q.id;
          showToast('? ' + rp.name + ' corre dal dottore a chiedere chiarimenti!');
        }
        saveState();
      };
    });
    openModal('dialogueModal');
  }

  function findDoctorForRoom(roomId, targetX, targetY) {
    var rm = activePack && activePack.rooms[roomId]; if (!rm) return null;
    var list = [];
    // 1. Medico di reparto (esclude SEMPRE receptionist isGuide e Boss)
    (rm.npcs || []).forEach(function (n) {
      if (!n.isGuide && !n.isBoss) {
        list.push({
          key: 'npc_' + n.id, isNpc: true, id: n.id, ref: n,
          name: n.name, role: n.role, style: n.style,
          x: n.x * TILE, y: n.y * TILE, homeX: n.x * TILE, homeY: n.y * TILE
        });
      }
    });
    // 2. Nella Hall, cerca il dottore/specializzando tra lo staff (mai receptionist né OSS!)
    if (!list.length) {
      (runtimeStaff[roomId] || []).forEach(function (a) {
        if (a.style === 'resident' || a.style === 'surgeon' || a.style === 'anesth' || a.style === 'stoma') {
          list.push({
            key: 'amb_' + a.id, isNpc: false, id: a.id, ref: a,
            name: a.name, role: a.role, style: a.style,
            x: a.x, y: a.y, homeX: a.x, homeY: a.y
          });
        }
      });
    }
    if (!list.length) return null;
    list.sort(function (a, b) {
      return Math.hypot(a.x - targetX, a.y - targetY) - Math.hypot(b.x - targetX, b.y - targetY);
    });
    return list[0];
  }

  function resetDoctorToHome(docKey) {
    if (!docKey || !doctorNpcState[docKey]) return;
    var ds = doctorNpcState[docKey];
    ds.mode = 'idle'; ds.x = ds.homeX; ds.y = ds.homeY; ds.dir = 'down'; ds.bubble = '';
  }

  function openDoctorTeachingModal(fu) {
    var q = activePack.questions[fu.qId];
    if (!q) { resetDoctorToHome(fu.docKey); activeDocFollowUp = null; return; }
    playTone(587, 0.08, 'triangle', 0.06, 0); playTone(880, 0.14, 'triangle', 0.06, 0.09);
    var letters = ['A', 'B', 'C', 'D'];
    var wrongText = (typeof fu.wrongIdx === 'number' && q.opts[fu.wrongIdx]) ? (letters[fu.wrongIdx] + ') ' + q.opts[fu.wrongIdx]) : 'Risposta errata';
    document.getElementById('dlgTitle').textContent = '👨‍⚕️ CHIARIMENTO DEL MEDICO — ' + fu.docName;
    document.getElementById('dlgText').innerHTML =
      '<p style="margin-top:0;font-size:13px;color:#94a3b8;font-weight:700;">' + fu.docName + ' · ' + fu.docRole + '</p>' +
      '<div class="study-card"><div style="font-size:12px;font-weight:800;color:#38bdf8;margin-bottom:4px;">DOMANDA DI ' + fu.patientName.toUpperCase() + '</div><div style="font-weight:700;">' + q.q + '</div></div>' +
      '<div class="exp-block" style="border-left-color:#ef4444;background:#2a1215;"><div class="exp-label" style="color:#f87171;">❌ Il tuo errore</div>' + wrongText + '</div>' +
      '<div class="exp-block regola"><div class="exp-label">✅ Risposta corretta</div>' + letters[q.ans] + ') ' + q.opts[q.ans] + '</div>' +
      (fu.targetedExplanation ? '<div class="exp-block" style="border-left-color:#f59e0b;background:#261a0c;"><div class="exp-label" style="color:#fbbf24;">🩺 Spiegazione mirata dell’errore</div>' + fu.targetedExplanation + '</div>' : '') +
      '<div class="exp-block"><div class="exp-label">Razionale Clinico</div>' + q.rat + '</div>' +
      '<div class="exp-block trucco"><div class="exp-label">Regola d’Oro</div>' + q.tip + '</div>';
    var foot = document.getElementById('dlgFoot'); foot.innerHTML = '';
    var btnOk = document.createElement('button');
    btnOk.type = 'button'; btnOk.className = 'btn-primary'; btnOk.style.width = '100%'; btnOk.textContent = 'HO CAPITO ▶';
    btnOk.onclick = function () {
      window.closeModal('dialogueModal');
      if (fu.docKey && doctorNpcState[fu.docKey]) {
        doctorNpcState[fu.docKey].mode = 'returning';
        doctorNpcState[fu.docKey].bubble = '✓';
      }
      if (fu.patientRef) { fu.patientRef.state = 'roam'; fu.patientRef.bubble = '✓'; fu.patientRef.bubbleTimer = 140; }
      activeDocFollowUp = null;
      if (typeof fu.onCloseCallback === 'function') fu.onCloseCallback();
      showToast(fu.closeToast || ('👨‍⚕️ ' + fu.docName + ' torna al suo posto. Domanda salvata nel Quaderno Errori!'));
    };
    foot.appendChild(btnOk);
    openModal('dialogueModal');
  }

  function updateDoctorFollowUp(dt) {
    var stepScale = dt * 60;
    Object.keys(doctorNpcState).forEach(function (k) {
      var ds = doctorNpcState[k];
      if (!ds || ds.room !== state.room) return;
      if (ds.mode === 'to_player') {
        var dx = state.px - ds.x, dy = state.py - ds.y, dist = Math.hypot(dx, dy);
        if (dist < TILE * 1.55) {
          ds.mode = 'explaining';
          if (activeDocFollowUp && activeDocFollowUp.docKey === k) openDoctorTeachingModal(activeDocFollowUp);
        } else {
          var spd = 1.75 * stepScale;
          ds.x += (dx / dist) * spd; ds.y += (dy / dist) * spd;
          ds.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
        }
      } else if (ds.mode === 'returning') {
        var rdx = ds.homeX - ds.x, rdy = ds.homeY - ds.y, rdist = Math.hypot(rdx, rdy);
        if (rdist < 4) {
          if (ds.staffRef) { ds.staffRef.x = ds.homeX; ds.staffRef.y = ds.homeY; }
          resetDoctorToHome(k);
        } else {
          var rspd = 1.65 * stepScale;
          ds.x += (rdx / rdist) * rspd; ds.y += (rdy / rdist) * rspd;
          ds.dir = Math.abs(rdx) > Math.abs(rdy) ? (rdx > 0 ? 'right' : 'left') : (rdy > 0 ? 'down' : 'up');
        }
      }
    });
  }

  function updateCrowd(dt) {
    var talkingToStaffId = null;
    (runtimeRoaming[state.room] || []).forEach(function (rp) {
      if (rp.state === 'at_doc' && rp.targetStaffId) talkingToStaffId = rp.targetStaffId;
    });
    (runtimeStaff[state.room] || []).forEach(function (a) {
      var ds = doctorNpcState['amb_' + a.id];
      if (ds && ds.mode !== 'idle') return;
      if (talkingToStaffId && a.id === talkingToStaffId) return;
      moveAlongWaypoints(a, a.speed, dt);
    });
    (runtimeRoaming[state.room] || []).forEach(function (rp) {
      if (rp.cooldown > 0) rp.cooldown -= dt * 60;
      if (rp.bubbleTimer > 0) { rp.bubbleTimer -= dt * 60; if (rp.bubbleTimer <= 0 && rp.state === 'roam') rp.bubble = ''; }
      if (rp.state === 'roam') {
        moveAlongWaypoints(rp, rp.speed, dt);
        if (!rp.asked && !(rp.cooldown > 0) && !activeUrgency && !activeUrgencySeq && !activeMissionAnim && Math.hypot(rp.x - state.px, rp.y - state.py) < TILE * 1.85) {
          var availQ = pickQuestionForRoaming(state.room, rp);
          if (availQ) {
            rp.bubble = '!'; rp.state = 'alert'; openRoamingPatientQuestion(rp);
          } else {
            rp.asked = true;
          }
        }
      } else if (rp.state === 'running_to_doc') {
        var liveDoc = findDoctorForRoom(state.room, rp.x, rp.y);
        var tgtX = liveDoc ? liveDoc.x : (rp.doctorTarget ? rp.doctorTarget.x : 10 * TILE);
        var tgtY = liveDoc ? liveDoc.y : (rp.doctorTarget ? rp.doctorTarget.y : 3 * TILE);
        var dx = tgtX - rp.x, dy = tgtY - rp.y, dist = Math.hypot(dx, dy);
        if (dist < 14) {
          rp.state = 'at_doc'; rp.bubble = '...'; rp.bubbleTimer = 85;
          rp.targetStaffId = (liveDoc && !liveDoc.isNpc) ? liveDoc.id : null;
        } else {
          var step = (rp.runSpeed || 1.8) * (dt * 60);
          rp.x += (dx / dist) * step; rp.y += (dy / dist) * step;
          rp.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
        }
      } else if (rp.state === 'at_doc') {
        rp.bubbleTimer -= dt * 60;
        if (rp.bubbleTimer <= 0) {
          rp.targetStaffId = null;
          var cons = findDoctorForRoom(state.room, rp.x, rp.y);
          if (cons && !activeDocFollowUp) {
            doctorNpcState[cons.key] = {
              room: state.room, mode: 'to_player',
              x: cons.x, y: cons.y, homeX: cons.homeX, homeY: cons.homeY,
              dir: 'down', bubble: '!', staffRef: !cons.isNpc ? cons.ref : null
            };
            activeDocFollowUp = {
              docKey: cons.key, docName: cons.name, docRole: cons.role,
              qId: rp.lastQId || rp.qId, wrongIdx: rp.lastWrongIdx,
              patientName: rp.name, patientRef: rp
            };
            rp.state = 'waiting_doc'; rp.bubble = '...';
            showToast('👨‍⚕️ ' + cons.name + ' sta venendo da te per chiarire l’errore!');
          } else {
            rp.state = 'roam'; rp.bubble = '✓'; rp.bubbleTimer = 120;
          }
        }
      }
    });
    updateDoctorFollowUp(dt);
  }

  /* =========================================================================
     9. CARTELLE CLINICHE (CCE), DIALOGHI NPC, BATTAGLIE & INFERMIERDEX
     ========================================================================= */
  function openPCModal(wardId, bedIdx) {
    try {
      var list = runtimeCce[wardId];
      var rm = activePack.rooms[wardId];
      if (!list || !list.length || !rm) return;
      var idx = (typeof bedIdx === 'number' && bedIdx >= 0 && bedIdx < list.length) ? bedIdx : 0;
      var rec = list[idx];
      var isUrg = activeUrgency && activeUrgency.room === wardId && activeUrgency.bedIdx === idx;
      var urgScen = isUrg ? activeUrgency.scenario : null;
      var vitalsToShow = urgScen ? urgScen.vitals : rec.vitals;
      var labsToShow = urgScen ? urgScen.labs : rec.labs;
      var handoverToShow = urgScen ? urgScen.handover : rec.handover;

      document.getElementById('pcModalTitle').textContent = '🖥️ Cartelle Cliniche — ' + rm.name;
      var body = document.getElementById('pcModalBody');
      var foot = document.getElementById('pcModalFoot');

      var tabsHtml = '<div class="cce-tabs">' + list.map(function (r, i) {
        var tabUrg = activeUrgency && activeUrgency.room === wardId && activeUrgency.bedIdx === i;
        return '<button type="button" class="cce-tab ' + (i === idx ? 'active ' : '') + (tabUrg ? 'urgent-tab' : '') + '" data-cce-bed="' + i + '">' + r.bed + (tabUrg ? '<br /><span style="font-size:9.5px;">⚠️ PEGGIORAMENTO</span>' : '') + '</button>';
      }).join('') + '</div>';

      var pvHtml = '<div class="cce-pv-grid">' + vitalsToShow.map(function (pv) {
        return '<div class="cce-pv-item ' + (pv.a ? 'alert' : '') + '"><span class="cce-pv-label">' + pv.l + '</span><span class="cce-pv-val">' + pv.v + '</span></div>';
      }).join('') + '</div>';

      body.innerHTML =
        '<div class="cce-disclaimer">' + CCE_DISCLAIMER + '</div>' +
        tabsHtml +
        (urgScen ? '<div class="cce-urgent-banner">🚨 PEGGIORAMENTO CLINICO IN ATTO: ' + urgScen.title + '</div>' : '') +
        '<div class="cce-section">' +
          '<div class="cce-section-title">Anagrafica Fittizia &amp; Inquadramento</div>' +
          '<div style="font-size:16px;font-weight:800;color:#f8fafc;margin-bottom:4px;">' + rec.bed + ' · ' + rec.patient + '</div>' +
          '<div style="font-size:13.5px;color:#cbd5e1;"><strong>Diagnosi:</strong> ' + rec.dx + '<br /><strong>Intervento/Percorso:</strong> ' + rec.op + '<br /><strong>Decorso:</strong> ' + rec.day + '</div>' +
        '</div>' +
        '<div class="cce-section"><div class="cce-section-title">Parametri Vitali &amp; Bilancio' + (urgScen ? ' (AGGIORNATI IN URGENZA)' : '') + '</div>' + pvHtml + '</div>' +
        '<div class="cce-section"><div class="cce-section-title">Esami Ematici / EGA / Monitoraggio</div><div style="font-family:var(--font-mono);font-size:13px;color:#e2e8f0;">' + labsToShow + '</div></div>' +
        '<div class="cce-section"><div class="cce-section-title">Presidi &amp; Terapia in Atto</div><div style="font-size:13.5px;color:#cbd5e1;">' + rec.devices + '</div></div>' +
        '<div class="cce-handover"><div class="cce-section-title" style="color:#7dd3fc;">Consegne Infermieristiche</div>' + handoverToShow + '</div>';

      body.querySelectorAll('[data-cce-bed]').forEach(function (btn) {
        btn.onclick = function () { sfxBlip(); openPCModal(wardId, parseInt(btn.getAttribute('data-cce-bed'), 10)); };
      });

      foot.innerHTML = '';
      var btnSheet = document.createElement('button');
      btnSheet.type = 'button'; btnSheet.className = 'btn-secondary'; btnSheet.textContent = '📖 SCHEDA STUDIO';
      btnSheet.onclick = function () {
        window.closeModal('pcModal');
        if (rm.pc && rm.pc.sheetId) activeSheetId = rm.pc.sheetId;
        openDex('schede');
      };

      var btnGoBed = document.createElement('button');
      btnGoBed.type = 'button'; btnGoBed.className = isUrg ? 'btn-danger' : 'btn-primary';
      btnGoBed.textContent = isUrg ? ('🚨 INTERVIENI SU ' + rec.bed.toUpperCase()) : ('🚶 VAI AL ' + rec.bed.toUpperCase());
      btnGoBed.onclick = function () {
        window.closeModal('pcModal');
        if (isUrg && activeUrgency) { openUrgencyDecisionModal(activeUrgency); return; }
        var bps = runtimeBeds[wardId] || [];
        var targetBed = bps[idx];
        if (targetBed) {
          var destX = (targetBed.x < 10 ? targetBed.x + 1.5 : targetBed.x - 1.5) * TILE;
          var destY = targetBed.y * TILE;
          walkTarget = { x: destX, y: destY };
          showToast('🚶 Ti stai dirigendo al ' + rec.bed + ' (' + targetBed.name + ')');
        }
      };

      foot.appendChild(btnSheet);
      foot.appendChild(btnGoBed);
      openModal('pcModal');
    } catch (e) {}
  }
  window.openPCModal = openPCModal;
  window.openCCEModal = openPCModal;
  window.openCartelleModal = openPCModal;

  function openNpcDialogue(npc) {
    sfxBlip();
    document.getElementById('dlgTitle').textContent = npc.name + ' · ' + npc.role;
    var textEl = document.getElementById('dlgText');
    var foot = document.getElementById('dlgFoot');
    foot.innerHTML = '';

    if (npc.isGuide) {
      textEl.innerHTML = activePack.guideHtml || '<p>Benvenuto in <strong>' + activePack.title + '</strong>!</p>';
      var bOk = document.createElement('button');
      bOk.type = 'button'; bOk.className = 'btn-primary'; bOk.textContent = 'HO CAPITO ▶';
      bOk.onclick = function () { window.closeModal('dialogueModal'); };
      foot.appendChild(bOk);
      openModal('dialogueModal');
      return;
    }

    if (activeMission && activeMission.wardId === state.room && activeMission.analyzed) {
      reportEgaMissionToDoc(npc);
      return;
    }

    if (npc.isBoss) {
      var bossAll = npc.qs || [];
      var bossRemaining = pickUnmasteredQuestions(bossAll);
      var bossDoneCount = bossAll.length - bossRemaining.length;
      var medTot = (activePack.medals || []).length;
      textEl.innerHTML =
        '<p style="margin-top:0;">Benvenuto nello <strong>Studio del Boss Clinico</strong> (' + bossAll.length + ' domande d’esame dedicate).</p>' +
        '<p>Medaglie: <strong>' + state.medals.length + '/' + medTot + '</strong>' +
        (activePack.hasLode ? (' · Approfondimenti ★: <strong>' + (state.lodeDone ? 'Completati ✓' : 'Da fare') + '</strong>') : '') +
        '<br />Domande Boss già superate: <strong>' + bossDoneCount + '/' + bossAll.length + '</strong></p>';
      if (!bossRemaining.length) {
        textEl.innerHTML += '<div class="exp-block regola"><div class="exp-label">Esame Completato</div>Hai già risposto correttamente a tutte le domande del Boss Clinico! Voto: <strong>' + (state.bestGrade || '30/30') + '</strong>.</div>';
        foot.innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">CHIUDI</button>';
      } else {
        var bS = document.createElement('button');
        bS.type = 'button'; bS.className = 'btn-primary';
        bS.textContent = bossDoneCount > 0 ? ('COMPLETA ESAME (' + bossRemaining.length + ' RIMASTE)') : ('INIZIA ESAME FINALE (' + bossRemaining.length + ' ROUND)');
        bS.onclick = function () { window.closeModal('dialogueModal'); startBattle(npc, bossRemaining); };
        foot.appendChild(bS);
      }
      openModal('dialogueModal');
      return;
    }

    // Medico di reparto o Sala Approfondimenti ★
    var pool = npc.isLode ? (npc.qs || []) : getWardPool(state.room);
    if (!pool.length) {
      textEl.innerHTML = '<p style="margin-top:0;">' + (npc.intro || npc.msg || ('Benvenuto in <strong>' + (activePack ? activePack.title : '') + '</strong>!')) + '</p>';
      var bOkInfo = document.createElement('button');
      bOkInfo.type = 'button'; bOkInfo.className = 'btn-primary'; bOkInfo.textContent = 'OK';
      bOkInfo.onclick = function () { window.closeModal('dialogueModal'); };
      foot.appendChild(bOkInfo);
      openModal('dialogueModal');
      return;
    }
    var remaining = pickUnmasteredQuestions(pool, npc.isLode ? pool.length : 4);
    var totalAvail = pickUnmasteredQuestions(pool).length;
    var masteredInWard = pool.length - totalAvail;

    if (!remaining.length) {
      textEl.innerHTML =
        '<div class="exp-block regola"><div class="exp-label">Completato al 100%</div>Hai già risposto correttamente a tutte le <strong>' + pool.length + ' domande</strong> di questa sezione! Nessuna domanda corretta viene ripetuta.</div>';
      if (activePack.hasEga && !npc.isLode) {
        var bM1 = document.createElement('button'); bM1.type = 'button'; bM1.className = 'btn-primary'; bM1.textContent = '🧪 MISSIONE EGA / ESAMI';
        bM1.onclick = function () { window.closeModal('dialogueModal'); assignEgaMission(npc); };
        foot.appendChild(bM1);
      }
      var bDone = document.createElement('button'); bDone.type = 'button'; bDone.className = 'btn-secondary'; bDone.textContent = 'CHIUDI';
      bDone.onclick = function () { window.closeModal('dialogueModal'); };
      foot.appendChild(bDone);
      openModal('dialogueModal');
      return;
    }

    textEl.innerHTML =
      '<p style="margin-top:0;">Pronto a sfidarmi su <strong>' + remaining.length + ' casi clinici</strong>' +
      (totalAvail > remaining.length ? (' (' + totalAvail + ' ancora da completare in reparto)') : '') + '?</p>' +
      '<p style="font-size:13px;color:#94a3b8;">Progresso reparto: <strong>' + masteredInWard + '/' + pool.length + '</strong> domande risolte correttamente.</p>';

    if (activePack.hasEga && !npc.isLode) {
      var bM = document.createElement('button'); bM.type = 'button'; bM.className = 'btn-secondary'; bM.textContent = '🧪 MISSIONE EGA / ESAMI';
      bM.onclick = function () { window.closeModal('dialogueModal'); assignEgaMission(npc); };
      foot.appendChild(bM);
    }
    var bF = document.createElement('button'); bF.type = 'button'; bF.className = 'btn-primary';
    bF.textContent = 'INIZIA SFIDA (' + remaining.length + ' DOMANDE) ▶';
    bF.onclick = function () { window.closeModal('dialogueModal'); startBattle(npc, remaining); };
    foot.appendChild(bF);
    openModal('dialogueModal');
  }

  function startBattle(npc, qIds, isErrorRetry) {
    var queue = qIds.map(function (id) { return activePack.questions[id]; }).filter(Boolean);
    if (!queue.length) { showToast('✅ Nessuna domanda rimanente da affrontare qui!'); return; }
    activeBattle = {
      npc: npc, queue: queue, idx: 0, score: 0,
      enemyHp: queue.length * 25, enemyMaxHp: queue.length * 25,
      isErrorRetry: !!isErrorRetry, locked: false
    };
    document.getElementById('battleTitle').textContent = npc.isBoss ? '👑 BOSS CLINICO' : (isErrorRetry ? '🩺 CHECK / RIPASSO' : '⚔️ ' + npc.name.toUpperCase());
    document.getElementById('enemyName').textContent = npc.name;
    document.getElementById('playerNameBattle').textContent = (sharedLook && sharedLook.name) ? sharedLook.name : 'Studente';
    document.getElementById('battleModeBadge').textContent = state.studyMode ? 'MODO: STUDIO' : 'MODO: ESAME';
    renderBattleRound();
    openModal('battleModal');
  }

  function renderBattleRound() {
    var b = activeBattle; if (!b) return; var q = b.queue[b.idx]; b.locked = false;
    document.getElementById('roundLabel').textContent = (b.idx + 1) + '/' + b.queue.length;
    document.getElementById('enemyHpBar').style.width = Math.max(0, Math.round((b.enemyHp / b.enemyMaxHp) * 100)) + '%';
    var pPct = Math.max(0, Math.round((state.hp / state.maxHp) * 100));
    var pBar = document.getElementById('playerHpBar'); pBar.style.width = pPct + '%'; pBar.style.background = pPct > 50 ? '#22c55e' : (pPct > 25 ? '#f59e0b' : '#ef4444');
    document.getElementById('enemyHpText').textContent = 'HP ' + b.enemyHp + '/' + b.enemyMaxHp;
    document.getElementById('playerHpText').textContent = 'HP ' + state.hp + '/' + state.maxHp;
    document.getElementById('playerLvLabel').textContent = 'Lv.' + state.lv;
    document.getElementById('questionText').textContent = q.q;
    var hb = document.getElementById('hintBox'); hb.textContent = '💡 ' + q.hint; hb.classList.remove('show');
    document.getElementById('btnHint').style.display = state.studyMode ? 'inline-block' : 'none';
    var list = document.getElementById('answersList'); list.innerHTML = '';
    ['A', 'B', 'C', 'D'].forEach(function (lettr, i) {
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ans-btn';
      btn.innerHTML = '<span class="ans-badge">' + lettr + '</span><span>' + q.opts[i] + '</span>';
      btn.onclick = function () { answerQuestion(i, btn); };
      list.appendChild(btn);
    });
  }

  function answerQuestion(chosenIdx, btnEl) {
    var b = activeBattle; if (!b || b.locked) return; b.locked = true;
    var q = b.queue[b.idx]; var correct = chosenIdx === q.ans; state.answeredTotal += 1;
    var buttons = document.querySelectorAll('#answersList .ans-btn');
    if (buttons[q.ans]) buttons[q.ans].classList.add('correct');
    if (correct) {
      sfxOk(); b.score += 1; b.enemyHp = Math.max(0, b.enemyHp - 25); state.correctTotal += 1;
      recordQuestionOutcome(q.id, true);
      gainXp(25);
    } else {
      sfxErr(); btnEl.classList.add('wrong'); state.hp = Math.max(10, state.hp - 15);
      var box = document.getElementById('battleBox'); box.classList.add('shake'); setTimeout(function () { box.classList.remove('shake'); }, 360);
      recordQuestionOutcome(q.id, false);
    }
    saveState();
    if (state.studyMode) {
      document.getElementById('explainTitle').textContent = correct ? '✅ CORRETTA (+25 XP)' : '❌ ERRATA — RIPASSIAMO (RIPETIBILE)';
      document.getElementById('explainBody').innerHTML =
        '<p style="margin-top:0;"><strong>Risposta esatta:</strong> ' + q.opts[q.ans] + '</p>' +
        '<div class="exp-block"><div class="exp-label">Razionale</div>' + q.rat + '</div>' +
        '<div class="exp-block regola"><div class="exp-label">Regola</div>' + q.reg + '</div>' +
        '<div class="exp-block trucco"><div class="exp-label">Regola d’Oro</div>' + q.tip + '</div>';
      document.getElementById('btnExplainContinue').onclick = advanceBattle;
      openModal('explainModal');
    } else {
      setTimeout(advanceBattle, 650);
    }
  }

  function advanceBattle() {
    window.closeModal('explainModal');
    var b = activeBattle; if (!b) return;
    b.idx += 1;
    if (b.idx < b.queue.length) renderBattleRound(); else finishBattle();
  }

  function finishBattle() {
    window.closeModal('battleModal');
    var b = activeBattle; activeBattle = null; if (!b) return;
    if (b.npc.isBoss) {
      var bossTotal = (b.npc.qs || []).length || b.queue.length;
      var bossMastered = (b.npc.qs || []).filter(isQuestionMastered).length;
      var pct = bossMastered / bossTotal;
      var grade = 'Non superato';
      if (pct >= 1 && (!activePack.hasLode || state.lodeDone)) grade = activePack.hasLode ? '30 e Lode' : '30/30';
      else if (pct >= 1) grade = '30/30';
      else if (pct >= 0.85) grade = '28/30';
      else if (pct >= 0.72) grade = '25/30';
      else if (pct >= 0.60) grade = '22/30';
      else if (pct >= 0.50) grade = '18/30';
      state.bestGrade = grade + ' (' + bossMastered + '/' + bossTotal + ')';
      gainXp(b.score * 20);
      saveState();
      document.getElementById('explainTitle').textContent = '👑 ESITO BOSS CLINICO: ' + grade;
      document.getElementById('explainBody').innerHTML =
        '<div class="study-card" style="text-align:center;"><h3>' + bossMastered + ' / ' + bossTotal + '</h3>' +
        '<p style="font-size:24px;font-weight:900;color:#fbbf24;">' + grade + '</p>' +
        (bossMastered < bossTotal ? '<p style="font-size:13px;color:#94a3b8;">Le domande sbagliate restano ripetibili: torna dal Boss per completarle!</p>' : '') +
        '</div>';
      document.getElementById('btnExplainContinue').onclick = function () { window.closeModal('explainModal'); };
      openModal('explainModal');
      return;
    }

    var rm = activePack.rooms[state.room];
    var wardPool = getWardPool(state.room);
    var wardMastered = wardPool.filter(isQuestionMastered).length;

    if (!b.isErrorRetry && b.score >= Math.ceil(b.queue.length * 0.6)) {
      if (state.beaten.indexOf(b.npc.id) === -1) state.beaten.push(b.npc.id);
      if (b.npc.isLode) { state.lodeDone = true; sfxHeal(); showToast('🌟 APPROFONDIMENTI ★ COMPLETATI! Ora puoi ottenere 30 e Lode!'); }
      gainXp(50); showToast('🏆 Sfida superata! +50 XP');
    }
    if (rm && rm.medal && state.medals.indexOf(rm.medal) === -1 && (wardMastered >= 3 || (!b.isErrorRetry && b.score >= Math.ceil(b.queue.length * 0.6)))) {
      state.medals.push(rm.medal); sfxHeal(); showToast('🏅 MEDAGLIA OTTENUTA: ' + rm.medalName + '!');
    }
    saveState();
  }

  function gainXp(amount) {
    state.xp += amount;
    while (state.xp >= state.lv * 100) {
      state.xp -= state.lv * 100; state.lv += 1; state.maxHp += 10; state.hp = state.maxHp;
      showToast('⬆️ LEVEL UP! Livello ' + state.lv + '!');
    }
  }
  window.confirmExitBattle = function () { window.closeModal('battleModal'); activeBattle = null; };

  /* =========================================================================
     10. INFERMIERDEX (SCHEDE STUDIO, QUADERNO ERRORI, PROGRESSI)
     ========================================================================= */
  function openDex(tab) {
    if (!activePack) return;
    activeDexTab = tab || 'schede';
    renderDex();
    openModal('dexModal');
  }
  window.openDexModal = openDex;

  function renderDex() {
    if (!activePack) return;
    var sheets = activePack.studySheets || [];
    var medals = activePack.medals || [];
    document.getElementById('errCountTab').textContent = state.wrongLog.length;
    document.querySelectorAll('.dex-tab').forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-tab') === activeDexTab); });
    var body = document.getElementById('dexBody'), foot = document.getElementById('dexFoot');
    foot.innerHTML = '<button type="button" class="btn-secondary" onclick="window.closeModal(\'dexModal\')">CHIUDI</button>';

    if (activeDexTab === 'schede') {
      if (!sheets.length) { body.innerHTML = '<div class="study-card"><h3>Nessuna scheda disponibile</h3></div>'; return; }
      var pills = sheets.map(function (s) {
        return '<button type="button" class="hud-btn ' + (s.id === activeSheetId ? 'accent' : '') + '" style="margin:0 4px 6px 0;" data-sheet="' + s.id + '">' +
          (state.studiedCards.indexOf(s.id) !== -1 ? '✓ ' : '') + s.title.split('.')[0] + '</button>';
      }).join('');
      var cur = sheets.find(function (s) { return s.id === activeSheetId; }) || sheets[0];
      activeSheetId = cur.id;
      var isDone = state.studiedCards.indexOf(cur.id) !== -1;
      body.innerHTML = '<div style="margin-bottom:10px;">' + pills + '</div><h3 style="margin:0 0 8px;color:#fbbf24;">' + cur.title + '</h3>' + cur.html +
        '<button type="button" class="' + (isDone ? 'btn-secondary' : 'btn-primary') + '" id="btnMarkStudied" style="width:100%;margin-top:8px;">' +
        (isDone ? '✓ Scheda studiata' : '✅ Segna come studiata (+40 XP)') + '</button>';
      body.querySelectorAll('[data-sheet]').forEach(function (b) { b.onclick = function () { activeSheetId = b.getAttribute('data-sheet'); renderDex(); }; });
      var ms = document.getElementById('btnMarkStudied');
      if (ms && !isDone) ms.onclick = function () { state.studiedCards.push(cur.id); gainXp(40); sfxOk(); saveState(); renderDex(); showToast('📖 +40 XP'); };
    } else if (activeDexTab === 'errori') {
      var validWrongs = state.wrongLog.filter(function (id) { return !!activePack.questions[id]; });
      if (!validWrongs.length) {
        body.innerHTML = '<div class="study-card"><h3>Nessun errore registrato!</h3><p style="margin:0;color:#94a3b8;">Le domande a cui rispondi correttamente non si ripetono. Solo gli errori finiscono qui per essere ripassati.</p></div>';
      } else {
        body.innerHTML = validWrongs.map(function (id) {
          var q = activePack.questions[id];
          return '<div class="study-card"><h3>' + q.area + '</h3><p><strong>' + q.q + '</strong></p><p style="color:#4ade80;">✓ ' + q.opts[q.ans] + '</p><div class="exam-tip">' + q.tip + '</div></div>';
        }).join('');
        var bR = document.createElement('button'); bR.type = 'button'; bR.className = 'btn-primary';
        bR.textContent = '🔁 RIPROVA ERRORI (' + validWrongs.length + ')';
        bR.onclick = function () { window.closeModal('dexModal'); startBattle({ id: 'retry', name: 'Ripasso Errori', isBoss: false }, validWrongs.slice(), true); };
        foot.insertBefore(bR, foot.firstChild);
      }
    } else {
      var acc = state.answeredTotal > 0 ? Math.round((state.correctTotal / state.answeredTotal) * 100) : 0;
      var qDone = getMasteredCountForPack(activePack, state);
      var qTot = getTotalQuestionCount(activePack);
      var uDone = getCompletedUrgenciesForPack(activePack, state);
      var uTot = getTotalUrgencyCount(activePack);
      body.innerHTML =
        '<div class="study-card"><h3>Statistiche — ' + activePack.title + '</h3>' +
        '<p>Lv. <strong>' + state.lv + '</strong> · XP <strong>' + state.xp + '/' + (state.lv * 100) + '</strong> · Precisione <strong>' + acc + '%</strong><br />' +
        'Domande completate (senza ripetizioni): <strong>' + qDone + ' / ' + qTot + '</strong><br />' +
        'Urgenze risolte (senza ripetizioni): <strong>' + uDone + ' / ' + uTot + '</strong><br />' +
        'Minigiochi Lab risolti: <strong>' + (state.completedLabIds ? state.completedLabIds.length : 0) + '</strong> (Punti Lab: <strong>' + ((state.labScore || 0) + (state.ecgScore || 0)) + '</strong>)<br />' +
        'Missioni EGA / Esami Sangue risolte: <strong>' + (state.completedEgaIds ? state.completedEgaIds.length : 0) + '</strong><br />' +
        'Schede PC studiate: <strong>' + state.studiedCards.length + ' / ' + sheets.length + '</strong><br />' +
        (activePack.hasLode ? ('Approfondimenti ★ (30 e Lode): <strong>' + (state.lodeDone ? 'Completati ✓' : 'Da completare') + '</strong><br />') : '') +
        'Boss Clinico: <strong>' + (state.bestGrade || 'Da affrontare') + '</strong></p>' +
        '<button type="button" class="btn-danger" id="btnOpenReset">RESET DATI MATERIA</button></div>' +
        '<div class="medal-grid">' + medals.map(function (m) {
          var e = state.medals.indexOf(m.id) !== -1;
          return '<div class="medal-item ' + (e ? 'earned' : '') + '"><span class="medal-icon">' + (e ? m.icon : '🔒') + '</span><div><div style="font-weight:800;font-size:13.5px;">' + m.name + '</div><div style="font-size:11.5px;color:#94a3b8;">' + (e ? 'Conquistata!' : 'Bloccata') + '</div></div></div>';
        }).join('') + '</div>';
      document.getElementById('btnOpenReset').onclick = function () { openModal('resetModal'); };
    }
  }

  /* =========================================================================
     11. MISSIONI EGA / ESAMI EMATICI PER REPARTO + MINIGIOCHI LAB + ECG LAB
     ========================================================================= */
  function getWardEgaPool(roomId) {
    if (!activePack) return [];
    if (activePack.wardEgaCases && activePack.wardEgaCases[roomId] && activePack.wardEgaCases[roomId].length) {
      return activePack.wardEgaCases[roomId];
    }
    return activePack.egaCases || [];
  }

  function assignEgaMission(npc) {
    if (!activePack) return;
    var roomId = state.room;
    var pool = getWardEgaPool(roomId);
    if (!pool.length) return;
    var unmastered = pool.filter(function (c) { return state.completedEgaIds.indexOf(c.id) === -1; });
    var pickFrom = unmastered.length ? unmastered : pool;
    var cs = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    var bps = runtimeBeds[roomId] || [];
    var bedIdx = (typeof cs.bedIdx === 'number' && bps[cs.bedIdx]) ? cs.bedIdx : Math.floor(Math.random() * Math.max(1, bps.length));
    var bp = bps[bedIdx] || { name: 'Letto 1', qId: '' };
    activeMission = {
      wardId: roomId, bedIdx: bedIdx, bedName: bp.name,
      docName: npc.name, docStyle: npc.style,
      reqType: cs.reqType, sampleCollected: false, sampleType: '',
      analyzed: false, caseObj: cs, isDanger: cs.isDanger, qId: bp.qId
    };
    saveState();
    sfxBlip();
    document.getElementById('dlgTitle').textContent = '🧪 MISSIONE ESAMI / EGA — ' + npc.name;
    document.getElementById('dlgText').innerHTML =
      '<p>«Preleva un campione <strong>' + cs.reqType.toUpperCase() + '</strong> al <strong>' + bp.name + '</strong> (' + (cs.focus || 'controllo ematochimico di reparto') + '), portalo all’<strong>Analizzatore EGA / Esami</strong> del reparto e poi riportami il referto per valutare se è nella norma o in pericolo!»</p>';
    document.getElementById('dlgFoot').innerHTML = '<button type="button" class="btn-primary" onclick="window.closeModal(\'dialogueModal\')">ACCETTA MISSIONE ▶</button>';
    openModal('dialogueModal');
  }

  function popupEgaMissionPrompt(npc) {
    if (!activePack || !activePack.hasEga) return;
    var pool = getWardEgaPool(state.room);
    if (!pool.length) return;
    var rm = activePack.rooms[state.room];
    var doc = npc || (rm && rm.npcs && rm.npcs.find(function (n) { return !n.isGuide && !n.isBoss; })) || { name: 'Medico di Reparto', style: 'surgeon' };
    sfxAlert();
    showToast('🧪 Richiesta EGA / Esami del sangue dal medico!');
    document.getElementById('dlgTitle').textContent = '🧪 RICHIESTA EGA / ESAMI — ' + doc.name;
    document.getElementById('dlgText').innerHTML =
      '<div class="cce-urgent-banner">🧪 Il medico ti chiede di eseguire un prelievo mirato per questo reparto!</div>' +
      '<p>Vuoi accettare ora la missione (prelievo arterioso/venoso al letto → Analizzatore EGA/Esami → valutazione referto con confronto range normali)?</p>';
    var foot = document.getElementById('dlgFoot'); foot.innerHTML = '';
    var bAcc = document.createElement('button'); bAcc.type = 'button'; bAcc.className = 'btn-primary'; bAcc.textContent = 'ACCETTA MISSIONE ▶';
    bAcc.onclick = function () { window.closeModal('dialogueModal'); assignEgaMission(doc); };
    var bNo = document.createElement('button'); bNo.type = 'button'; bNo.className = 'btn-secondary'; bNo.textContent = 'DOPO';
    bNo.onclick = function () { window.closeModal('dialogueModal'); };
    foot.appendChild(bAcc); foot.appendChild(bNo);
    openModal('dialogueModal');
  }

  function openEgaBloodDrawModal(bp) {
    sfxBlip();
    document.getElementById('dlgTitle').textContent = '🧪 Prelievo al Letto — ' + bp.name;
    document.getElementById('dlgText').innerHTML =
      '<p>Il medico ha chiesto un prelievo <strong>' + activeMission.reqType.toUpperCase() + '</strong>. Che tipo di prelievo esegui?</p>' +
      '<div class="answers-list">' +
        '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-pick-blood="arterioso"><span class="ans-badge">A</span><span>Prelievo ARTERIOSO (radiale / EGA)</span></button>' +
        '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-pick-blood="venoso"><span class="ans-badge">B</span><span>Prelievo VENOSO (periferico / ematochimici)</span></button>' +
      '</div>';
    document.getElementById('dlgFoot').innerHTML = '';
    document.querySelectorAll('[data-pick-blood]').forEach(function (btn) {
      btn.onclick = function () {
        var picked = btn.getAttribute('data-pick-blood');
        window.closeModal('dialogueModal');
        activeMission.sampleCollected = true;
        activeMission.sampleType = picked;
        if (picked !== activeMission.reqType) {
          sfxErr(); state.hp = Math.max(10, state.hp - 10);
          showToast('⚠️ Attenzione: hai prelevato un campione ' + picked.toUpperCase() + ' anziché ' + activeMission.reqType.toUpperCase() + '!');
        } else {
          sfxOk();
          showToast('🧪 Campione ' + picked.toUpperCase() + ' prelevato! Portalo all’Analizzatore EGA / Esami.');
        }
        saveState();
      };
    });
    openModal('dialogueModal');
  }

  function buildLabComparisonTable(cs) {
    if (!cs || !Array.isArray(cs.params) || !cs.params.length) {
      return buildRefRangesHtml(cs);
    }
    var rows = cs.params.map(function (p) {
      var st = p.status || 'ok';
      var valCls = st === 'ok' ? 'lab-val-ok' : (st === 'low' ? 'lab-val-low' : 'lab-val-alert');
      var badgeTxt = st === 'ok' ? '🟢 Norma' : (st === 'low' ? '🔵 Basso' : (st === 'crit' ? '🚨 Critico' : '🔴 Alto'));
      return '<tr>' +
        '<td><strong>' + p.name + '</strong></td>' +
        '<td class="' + valCls + '">' + p.measured + '</td>' +
        '<td style="font-family:var(--font-mono);color:#cbd5e1;">' + p.range + '</td>' +
        '<td><span class="lab-status-pill ' + st + '">' + badgeTxt + '</span></td>' +
      '</tr>';
    }).join('');
    return '<div class="study-card" style="margin-top:8px;">' +
      '<h3 style="margin-bottom:6px;">📊 Confronto Dati Misurati vs Range Normali</h3>' +
      '<div class="table-wrap"><table class="clin-table">' +
        '<tr><th>Parametro</th><th>Valore Misurato</th><th>Range Normale</th><th>Esito</th></tr>' +
        rows +
      '</table></div></div>';
  }

  function buildRefRangesHtml(cs) {
    if (!cs) return '';
    if (cs.reqType === 'arterioso') {
      return '<div class="exp-block regola"><div class="exp-label">Valori di Riferimento EGA Arterioso</div>' +
        '<ul style="margin:4px 0 0;padding-left:18px;font-size:13.5px;">' +
          '<li><strong>pH:</strong> 7,35 – 7,45 (&lt;7,35 acidosi · &gt;7,45 alcalosi)</li>' +
          '<li><strong>PaCO₂:</strong> 35 – 45 mmHg (&gt;45 ipercapnia · &lt;35 iperventilazione)</li>' +
          '<li><strong>HCO₃⁻:</strong> 22 – 26 mEq/L (componente metabolica)</li>' +
          '<li><strong>PaO₂:</strong> 80 – 100 mmHg (&lt;60 ipossiemia severa)</li>' +
        '</ul></div>';
    }
    return '<div class="exp-block regola"><div class="exp-label">Valori di Riferimento Ematici Venosi</div>' +
      '<ul style="margin:4px 0 0;padding-left:18px;font-size:13.5px;">' +
        '<li><strong>K⁺:</strong> 3,5 – 5,0 mEq/L (&gt;5,5–6,0 rischio aritmie fatali)</li>' +
        '<li><strong>Na⁺:</strong> 135 – 145 mEq/L</li>' +
        '<li><strong>Emoglobina (Hb):</strong> 12,0 – 16,0 g/dL (F) · 13,5 – 17,5 g/dL (M)</li>' +
        '<li><strong>Creatinina:</strong> 0,6 – 1,2 mg/dL · <strong>INR:</strong> 0,8 – 1,2</li>' +
      '</ul></div>';
  }

  function reportEgaMissionToDoc(npc) {
    var m = activeMission;
    var cs = m.caseObj;
    var rawCards = (Array.isArray(cs.params) && cs.params.length)
      ? '<div class="cce-pv-grid" style="margin-top:8px;">' + cs.params.map(function (p) {
          return '<div class="cce-pv-item"><span class="cce-pv-label">' + p.name + '</span><span class="cce-pv-val">' + p.measured + '</span></div>';
        }).join('') + '</div>'
      : '<strong>' + cs.summary + '</strong>';

    document.getElementById('dlgTitle').textContent = '📋 Referto Esami / EGA — ' + m.bedName;
    document.getElementById('dlgText').innerHTML =
      '<div class="cce-section"><div class="cce-section-title">Valori Misurati (Campione ' + m.sampleType.toUpperCase() + ')</div>' + rawCards + '</div>' +
      '<p><strong>' + npc.name + ':</strong> «Valuta i parametri appena misurati: sono nella norma oppure ci sono alterazioni pericolose per il paziente?»<br /><span style="font-size:12.5px;color:#94a3b8;">(I range di riferimento normali e il confronto completo verranno mostrati solo dopo la risposta!)</span></p>' +
      '<div class="answers-list">' +
        '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-mrep="ok"><span class="ans-badge">A</span><span>Nella norma / Stabile (nessun pericolo immediato)</span></button>' +
        '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-mrep="danger"><span class="ans-badge">B</span><span>Alterati / In pericolo (serve intervento urgente)</span></button>' +
      '</div>';
    document.getElementById('dlgFoot').innerHTML = '';
    document.querySelectorAll('[data-mrep]').forEach(function (btn) {
      btn.onclick = function () {
        var ans = btn.getAttribute('data-mrep');
        window.closeModal('dialogueModal');
        var expected = m.isDanger ? 'danger' : 'ok';
        state.answeredTotal += 1;
        var compareHtml = buildLabComparisonTable(cs);
        var detailBox =
          '<div class="study-card" style="margin-bottom:8px;"><div style="font-size:11.5px;font-weight:800;color:#7dd3fc;">QUADRO CLINICO IDENTIFICATO</div><div style="font-weight:800;font-size:14.5px;margin-top:2px;">' + cs.title + '</div></div>' +
          compareHtml +
          '<div class="exp-block"><div class="exp-label">Interpretazione Clinica</div>' + cs.explanation + '</div>';
        if (ans === expected) {
          noteUroAnswerOutcome(true);
          sfxHeal(); state.correctTotal += 1; gainXp(60);
          if (state.completedEgaIds.indexOf(cs.id) === -1) state.completedEgaIds.push(cs.id);
          document.getElementById('explainTitle').textContent = '✅ VALUTAZIONE CORRETTA (+60 XP)';
          document.getElementById('explainBody').innerHTML =
            '<p style="margin-top:0;"><strong>Esito confermato:</strong> ' + (m.isDanger ? 'Alterati / In pericolo (intervento urgente)' : 'Nella norma / Stabile') + '</p>' +
            detailBox;
          document.getElementById('btnExplainContinue').onclick = function () {
            window.closeModal('explainModal');
            if (m.isDanger) {
              showToast('👏 ' + npc.name + ': «Complimenti! Paziente in pericolo, arriva la barella! +60 XP»');
              startUrgencySequence('correct', { room: m.wardId, bedIdx: m.bedIdx, scenario: { title: cs.title } }, { id: m.qId }, 0);
            } else {
              showToast('👏 ' + npc.name + ': «Ottima lettura, esami nella norma! +60 XP»');
            }
          };
          openModal('explainModal');
        } else {
          noteUroAnswerOutcome(false);
          sfxErr(); state.hp = Math.max(10, state.hp - 15);
          document.getElementById('explainTitle').textContent = '❌ VALUTAZIONE ERRATA — CONFRONTO VALORI';
          document.getElementById('explainBody').innerHTML =
            '<div class="cce-urgent-banner">😡 ' + npc.name + ': «Controlla bene il confronto tra valori misurati e range normali qui sotto!»</div>' +
            detailBox;
          document.getElementById('btnExplainContinue').onclick = function () { window.closeModal('explainModal'); };
          openModal('explainModal');
        }
        activeMission = null;
        saveState();
      };
    });
    openModal('dialogueModal');
  }

  /* =========================================================================
     11B. MINIGIOCHI INTERATTIVI PER OGNI REPARTO (WARD LAB ENGINE)
     ========================================================================= */
  function buildWardLabVisual(type, cs, sliderVal) {
    if (type === 'stoma') {
      var stDiam = cs.stomaMm || 28;
      var cutMm = typeof sliderVal === 'number' ? sliderVal : (stDiam + 4);
      var stR = Math.max(16, Math.min(44, stDiam * 1.1));
      var cutR = Math.max(14, Math.min(54, cutMm * 1.1));
      var diff = cutMm - stDiam;
      var ringCol = (diff >= 1 && diff <= 2) ? '#4ade80' : (diff < 1 ? '#ef4444' : '#f59e0b');
      var stCol = cs.stomaColor || '#ef4444';
      return '<div class="minigame-stage">' +
        '<svg viewBox="0 0 360 135" style="width:100%;height:135px;display:block;">' +
          '<rect x="0" y="0" width="360" height="135" rx="10" fill="#071324" />' +
          '<rect x="20" y="14" width="145" height="106" rx="12" fill="#f5cba7" opacity="0.22" stroke="#94a3b8" stroke-dasharray="4 3" />' +
          '<circle cx="92" cy="67" r="' + cutR + '" fill="none" stroke="' + ringCol + '" stroke-width="3" stroke-dasharray="5 3" />' +
          '<circle cx="92" cy="67" r="' + stR + '" fill="' + stCol + '" stroke="#fecaca" stroke-width="2" />' +
          '<circle cx="92" cy="67" r="' + Math.round(stR * 0.35) + '" fill="#7f1d1d" />' +
          '<text x="188" y="34" fill="#7dd3fc" font-size="12" font-weight="800">STOMA-METRO DIGITALE</text>' +
          '<text x="188" y="56" fill="#f8fafc" font-size="13" font-weight="700">Diametro stoma: ' + stDiam + ' mm</text>' +
          '<text x="188" y="76" fill="' + ringCol + '" font-size="13" font-weight="900">Foro placca: ' + cutMm + ' mm (' + (diff >= 0 ? '+' : '') + diff + ' mm)</text>' +
          '<text x="188" y="96" fill="#cbd5e1" font-size="11.5">Aspetto: ' + (cs.aspect || 'Roseo/Umido') + '</text>' +
          '<text x="188" y="114" fill="#fbbf24" font-size="11">Cute: ' + (cs.skin || 'Integra') + '</text>' +
        '</svg>' +
        '<div class="minigame-slider-row">' +
          '<span style="font-family:var(--font-mono);font-size:11.5px;color:#94a3b8;">✂️ Simula foro placca:</span>' +
          '<input type="range" id="labSlider" min="' + Math.max(16, stDiam - 4) + '" max="' + (stDiam + 10) + '" value="' + cutMm + '" />' +
          '<span class="minigame-readout" id="labSliderVal">' + cutMm + ' mm</span>' +
        '</div></div>';
    }
    if (type === 'sala') {
      var bars = cs.tofBars || [100, 96, 95, 96];
      var tofPct = cs.tofPct !== undefined ? cs.tofPct : 96;
      var tofCol = tofPct >= 95 ? '#4ade80' : '#ef4444';
      var barsSvg = bars.map(function (b, idx) {
        var h = Math.max(6, Math.round(b * 0.72));
        return '<rect x="' + (28 + idx * 36) + '" y="' + (104 - h) + '" width="22" height="' + h + '" rx="3" fill="' + (tofPct >= 95 ? '#22c55e' : '#f59e0b') + '" />' +
          '<text x="' + (39 + idx * 36) + '" y="120" fill="#cbd5e1" font-size="10.5" font-weight="800" text-anchor="middle">T' + (idx + 1) + '</text>';
      }).join('');
      return '<div class="minigame-stage"><svg viewBox="0 0 380 130" style="width:100%;height:130px;display:block;">' +
        '<rect x="0" y="0" width="380" height="130" rx="10" fill="#05101a" />' +
        '<line x1="20" y1="36" x2="170" y2="36" stroke="#22c55e" stroke-dasharray="3 3" opacity="0.5" />' +
        barsSvg +
        '<text x="195" y="34" fill="#7dd3fc" font-size="12" font-weight="800">MONITOR SALA OPERATORIA</text>' +
        '<text x="195" y="60" fill="' + tofCol + '" font-size="22" font-weight="900">TOF: ' + tofPct + '%</text>' +
        '<text x="195" y="84" fill="#f8fafc" font-size="12">Checklist: ' + (cs.phase || 'Risveglio') + '</text>' +
        '<text x="195" y="104" fill="#fbbf24" font-size="12">Nota: ' + (cs.badge || 'Verifica sicurezza') + '</text>' +
      '</svg></div>';
    }
    if (type === 'shock') {
      var gauges = [
        { g: '14G', col: '#f97316', flow: '240 mL/m', w: 100 },
        { g: '16G', col: '#94a3b8', flow: '180 mL/m', w: 80 },
        { g: '18G', col: '#22c55e', flow: '90 mL/m', w: 50 },
        { g: '20G', col: '#ec4899', flow: '60 mL/m', w: 35 },
        { g: '22G', col: '#38bdf8', flow: '36 mL/m', w: 22 }
      ];
      return '<div class="minigame-stage">' +
        '<div class="cce-pv-grid" style="margin-bottom:10px;">' + (cs.vitals || []).map(function (v) {
          return '<div class="cce-pv-item ' + (v.a ? 'alert' : '') + '"><span class="cce-pv-label">' + v.l + '</span><span class="cce-pv-val">' + v.v + '</span></div>';
        }).join('') + '</div>' +
        '<div style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;margin-bottom:5px;">PORTATA AGOCANNULE (LEGGE DI POISEUILLE)</div>' +
        gauges.map(function (g) {
          return '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;font-family:var(--font-mono);font-size:11px;">' +
            '<span style="width:32px;font-weight:900;color:' + g.col + ';">' + g.g + '</span>' +
            '<div style="flex:1;height:8px;background:#0f172a;border-radius:4px;overflow:hidden;"><div style="width:' + g.w + '%;height:100%;background:' + g.col + ';"></div></div>' +
            '<span style="width:68px;text-align:right;color:#cbd5e1;">' + g.flow + '</span></div>';
        }).join('') + '</div>';
    }
    if (type === 'eras') {
      var opTime = cs.opTime || '10:00';
      return '<div class="minigame-stage"><svg viewBox="0 0 420 112" style="width:100%;height:112px;display:block;">' +
        '<rect x="0" y="0" width="420" height="112" rx="10" fill="#071324" />' +
        '<text x="210" y="22" fill="#7dd3fc" font-size="12" font-weight="900" text-anchor="middle">TIMELINE CHIRURGICA ERAS · INTERVENTO ORE ' + opTime + '</text>' +
        '<line x1="34" y1="62" x2="386" y2="62" stroke="#334155" stroke-width="4" stroke-linecap="round" />' +
        '<circle cx="60" cy="62" r="10" fill="#f59e0b" /><text x="60" y="88" fill="#fde68a" font-size="10.5" font-weight="800" text-anchor="middle">-6h Solidi</text>' +
        '<circle cx="170" cy="62" r="10" fill="#38bdf8" /><text x="170" y="88" fill="#bae6fd" font-size="10.5" font-weight="800" text-anchor="middle">-2h Liquidi</text>' +
        '<circle cx="285" cy="62" r="10" fill="#22c55e" /><text x="285" y="88" fill="#bbf7d0" font-size="10.5" font-weight="800" text-anchor="middle">-30/60m ATB</text>' +
        '<circle cx="375" cy="62" r="12" fill="#ef4444" /><text x="375" y="88" fill="#fecaca" font-size="10.5" font-weight="900" text-anchor="middle">S.O. ' + opTime + '</text>' +
        '<text x="210" y="42" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">' + (cs.badge || 'Verifica il protocollo ERAS') + '</text>' +
      '</svg></div>';
    }
    if (type === 'orto') {
      return '<div class="minigame-stage">' +
        '<div style="font-family:var(--font-mono);font-size:11.5px;color:#fbbf24;font-weight:800;margin-bottom:8px;">🦴 CHECK NEUROVASCOLARE ARTO (5 P) &amp; TVP</div>' +
        '<div class="fivep-grid">' + (cs.signs || []).map(function (s) {
          return '<div class="fivep-item ' + (s.a ? 'alert' : '') + '"><div style="font-family:var(--font-mono);font-size:10px;color:#94a3b8;">' + s.l + '</div><div style="font-weight:800;margin-top:2px;">' + s.v + '</div></div>';
        }).join('') + '</div></div>';
    }
    if (type === 'seno') {
      var opSide = cs.opSide || 'DX';
      var dxAlert = opSide === 'DX';
      return '<div class="minigame-stage"><svg viewBox="0 0 380 120" style="width:100%;height:120px;display:block;">' +
        '<rect x="0" y="0" width="380" height="120" rx="10" fill="#170b18" />' +
        '<rect x="18" y="18" width="96" height="84" rx="10" fill="' + (dxAlert ? 'rgba(239,68,68,0.25)' : 'rgba(34,197,94,0.22)') + '" stroke="' + (dxAlert ? '#ef4444' : '#22c55e') + '" stroke-width="2" />' +
        '<text x="66" y="48" fill="#f8fafc" font-size="13" font-weight="900" text-anchor="middle">ARTO DX</text>' +
        '<text x="66" y="72" fill="' + (dxAlert ? '#fca5a5' : '#86efac') + '" font-size="11" font-weight="800" text-anchor="middle">' + (dxAlert ? '⛔ OPERATO' : '✅ SICURO') + '</text>' +
        '<rect x="126" y="18" width="96" height="84" rx="10" fill="' + (!dxAlert ? 'rgba(239,68,68,0.25)' : 'rgba(34,197,94,0.22)') + '" stroke="' + (!dxAlert ? '#ef4444' : '#22c55e') + '" stroke-width="2" />' +
        '<text x="174" y="48" fill="#f8fafc" font-size="13" font-weight="900" text-anchor="middle">ARTO SX</text>' +
        '<text x="174" y="72" fill="' + (!dxAlert ? '#fca5a5' : '#86efac') + '" font-size="11" font-weight="800" text-anchor="middle">' + (!dxAlert ? '⛔ OPERATO' : '✅ SICURO') + '</text>' +
        '<text x="236" y="38" fill="#f9a8d4" font-size="11.5" font-weight="900">ISPEZIONE FERITA / REDON</text>' +
        '<text x="236" y="60" fill="#f8fafc" font-size="12">Ferita: ' + (cs.wound || 'Lineare') + '</text>' +
        '<text x="236" y="80" fill="#fde68a" font-size="12">Drenaggio: ' + (cs.drain || 'Vuoto OK') + '</text>' +
        '<text x="236" y="100" fill="#cbd5e1" font-size="11">TC: ' + (cs.temp || '36.6°C') + '</text>' +
      '</svg></div>';
    }
    if (type === 'stroke') {
      var hrs = cs.hours || 2.2;
      var inWin = hrs <= 4.5;
      var pct = Math.min(100, Math.round((hrs / 6) * 100));
      return '<div class="minigame-stage">' +
        '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;margin-bottom:6px;">' +
          '<span style="color:#7dd3fc;font-weight:800;">🧠 ESORDIO: ' + hrs + ' ORE FA</span>' +
          '<span style="color:' + (inWin ? '#4ade80' : '#f87171') + ';font-weight:900;">' + (inWin ? '✅ DENTRO FINESTRA 4,5h' : '⛔ OLTRE 4,5h') + '</span>' +
        '</div>' +
        '<div style="position:relative;height:14px;background:#0f172a;border-radius:999px;overflow:hidden;border:1px solid #334155;margin-bottom:10px;">' +
          '<div style="position:absolute;left:0;top:0;bottom:0;width:75%;background:rgba(34,197,94,0.22);border-right:2px dashed #fbbf24;"></div>' +
          '<div style="height:100%;width:' + pct + '%;background:' + (inWin ? '#22c55e' : '#ef4444') + ';"></div>' +
        '</div>' +
        '<div class="cce-pv-grid">' + (cs.signs || []).map(function (s) {
          return '<div class="cce-pv-item ' + (s.a ? 'alert' : '') + '"><span class="cce-pv-label">' + s.l + '</span><span class="cce-pv-val">' + s.v + '</span></div>';
        }).join('') + '</div></div>';
    }
    if (type === 'glico') {
      var val = cs.hgt || 52;
      var isAlert = val < 70 || val > 250;
      return '<div class="minigame-stage">' +
        '<div class="glico-screen ' + (isAlert ? 'alert' : '') + '">' +
          '<div style="font-size:11px;color:#94a3b8;text-transform:uppercase;">GLUCOMETRO DIGITALE · HGT CAPILLARE</div>' +
          '<div class="glico-num">' + val + ' <span style="font-size:16px;">mg/dL</span></div>' +
          '<div style="font-size:12.5px;color:#e2e8f0;margin-top:4px;">' + (cs.statusText || 'Paziente vigile') + '</div>' +
        '</div></div>';
    }
    if (type === 'dialisi' || type === 'epato') {
      return '<div class="minigame-stage">' +
        '<div style="font-family:var(--font-mono);font-size:12px;color:#7dd3fc;font-weight:900;margin-bottom:8px;">' + (type === 'dialisi' ? '🫘 MONITOR DIALISI &amp; FAV' : '🧬 MONITOR EPATO-PANCREATICO') + '</div>' +
        '<div class="cce-pv-grid">' + (cs.signs || []).map(function (s) {
          return '<div class="cce-pv-item ' + (s.a ? 'alert' : '') + '"><span class="cce-pv-label">' + s.l + '</span><span class="cce-pv-val">' + s.v + '</span></div>';
        }).join('') + '</div></div>';
    }
    if (type === 'pneumo') {
      var cuff = typeof sliderVal === 'number' ? sliderVal : (cs.cuffMmHg || 20);
      var cuffOk = cuff >= 12 && cuff <= 25;
      var cuffCol = cuffOk ? '#4ade80' : '#ef4444';
      var angle = -120 + (Math.min(60, Math.max(0, cuff)) / 60) * 240;
      var rad = (angle - 90) * Math.PI / 180;
      var nx = 85 + Math.cos(rad) * 38, ny = 70 + Math.sin(rad) * 38;
      return '<div class="minigame-stage">' +
        '<svg viewBox="0 0 380 122" style="width:100%;height:122px;display:block;">' +
          '<rect x="0" y="0" width="380" height="122" rx="10" fill="#0c1024" />' +
          '<circle cx="85" cy="70" r="46" fill="#0f172a" stroke="#475569" stroke-width="3" />' +
          '<path d="M 56 36 A 44 44 0 0 1 112 34" fill="none" stroke="#22c55e" stroke-width="6" />' +
          '<line x1="85" y1="70" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="' + cuffCol + '" stroke-width="3.5" stroke-linecap="round" />' +
          '<circle cx="85" cy="70" r="5" fill="#f8fafc" />' +
          '<text x="85" y="103" fill="' + cuffCol + '" font-size="11.5" font-weight="900" text-anchor="middle">' + cuff + ' mmHg</text>' +
          '<text x="155" y="32" fill="#c4b5fd" font-size="12" font-weight="900">MANOMETRO CUFFIA &amp; VENTURI</text>' +
          '<text x="155" y="54" fill="#f8fafc" font-size="12.5">SpO₂ attuale: ' + (cs.spo2 || '90%') + '</text>' +
          '<text x="155" y="74" fill="#fde68a" font-size="12">Target BPCO: 88–92% · Cuffia: 12–25 mmHg</text>' +
          '<text x="155" y="96" fill="#cbd5e1" font-size="11.5">Quadro: ' + (cs.badge || 'Valuta ossigeno / cannula') + '</text>' +
        '</svg>' +
        '<div class="venturi-strip">' +
          '<div class="venturi-chip" style="background:#1d4ed8;color:#fff;">24%<br/>Blu</div>' +
          '<div class="venturi-chip" style="background:#f8fafc;color:#0f172a;">28%<br/>Bianco</div>' +
          '<div class="venturi-chip" style="background:#ea580c;color:#fff;">31%<br/>Arancio</div>' +
          '<div class="venturi-chip" style="background:#eab308;color:#0f172a;">35%<br/>Giallo</div>' +
          '<div class="venturi-chip" style="background:#dc2626;color:#fff;">40%<br/>Rosso</div>' +
          '<div class="venturi-chip" style="background:#16a34a;color:#fff;">60%<br/>Verde</div>' +
        '</div>' +
        (cs.useCuffSlider ? (
          '<div class="minigame-slider-row">' +
            '<span style="font-family:var(--font-mono);font-size:11.5px;color:#94a3b8;">🩺 Regola cuffia:</span>' +
            '<input type="range" id="labSlider" min="0" max="60" value="' + cuff + '" />' +
            '<span class="minigame-readout" id="labSliderVal">' + cuff + ' mmHg</span>' +
          '</div>'
        ) : '') +
      '</div>';
    }
    if (type === 'uro') {
      var drained = cs.drainedMl || 2400;
      var irrig = typeof sliderVal === 'number' ? sliderVal : (cs.irrigMl || 2000);
      var realDiur = drained - irrig;
      var bagCol = cs.bagColor === 'red' ? '#dc2626' : (cs.bagColor === 'rose' ? '#fb7185' : '#fde047');
      var bagText = cs.bagColor === 'red' ? 'Rosso vivo / Coaguli!' : (cs.bagColor === 'rose' ? 'Rosa chiaro (Target)' : 'Giallo paglierino');
      return '<div class="minigame-stage">' +
        '<svg viewBox="0 0 380 126" style="width:100%;height:126px;display:block;">' +
          '<rect x="0" y="0" width="380" height="126" rx="10" fill="#071324" />' +
          '<rect x="18" y="16" width="84" height="94" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />' +
          '<rect x="24" y="42" width="72" height="62" rx="6" fill="' + bagCol + '" opacity="0.82" />' +
          '<text x="60" y="34" fill="#bae6fd" font-size="10" font-weight="800" text-anchor="middle">SACCA 3 VIE</text>' +
          '<text x="60" y="76" fill="#0f172a" font-size="11.5" font-weight="900" text-anchor="middle">' + drained + ' mL</text>' +
          '<text x="122" y="30" fill="#7dd3fc" font-size="12" font-weight="900">URO LAB · IRRIGAZIONE &amp; CATETERI</text>' +
          '<text x="122" y="52" fill="#f8fafc" font-size="12">Aspetto drenato: ' + bagText + '</text>' +
          '<text x="122" y="72" fill="#fde68a" font-size="12">Drenato: ' + drained + ' mL · Irrigato: ' + irrig + ' mL</text>' +
          '<text x="122" y="94" fill="' + (realDiur >= 200 ? '#4ade80' : '#f87171') + '" font-size="13.5" font-weight="900">Diuresi Reale: ' + realDiur + ' mL</text>' +
          '<text x="122" y="112" fill="#94a3b8" font-size="10.5">Scala French: 1 Fr = 0,33 mm · ' + (cs.badge || 'Catetere vescicale') + '</text>' +
        '</svg>' +
        (cs.useIrrSlider ? (
          '<div class="minigame-slider-row">' +
            '<span style="font-family:var(--font-mono);font-size:11.5px;color:#94a3b8;">💧 Simula irrigazione infusa:</span>' +
            '<input type="range" id="labSlider" min="1000" max="2400" step="100" value="' + irrig + '" />' +
            '<span class="minigame-readout" id="labSliderVal">' + irrig + ' mL</span>' +
          '</div>'
        ) : '') + '</div>';
    }
    if (type === 'chir' || type === 'trauma' || type === 'sala_ch') {
      var hdr = type === 'chir' ? '🔪 QUADRO CHIRURGIA GENERALE' : (type === 'trauma' ? '🦴 DIAFANOSCOPIO RX / TRAUMATOLOGIA' : '🏥 TAVOLO OPERATORIO · EQUIPE CHIRURGICA');
      var accent = type === 'chir' ? '#38bdf8' : (type === 'trauma' ? '#fbbf24' : '#4ade80');
      return '<div class="minigame-stage">' +
        '<div style="font-family:var(--font-mono);font-size:12px;color:' + accent + ';font-weight:900;margin-bottom:8px;">' + hdr + '</div>' +
        '<div class="cce-pv-grid">' + (cs.signs || []).map(function (s) {
          return '<div class="cce-pv-item ' + (s.a ? 'alert' : '') + '"><span class="cce-pv-label">' + s.l + '</span><span class="cce-pv-val">' + s.v + '</span></div>';
        }).join('') + '</div></div>';
    }
    return '';
  }

  function openWardLabModal(labStation) {
    if (!activePack || !labStation) return;
    if (activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg) activeLabAlert = null;
    labPromptTimer = 0;
    var roomId = state.room;
    var pool = (activePack.wardLabs && activePack.wardLabs[roomId]) ? activePack.wardLabs[roomId] : [];
    if (!pool.length) { showToast('Laboratorio in caricamento per questo reparto.'); return; }

    function pickCase() {
      var unmastered = pool.filter(function (c) { return state.completedLabIds.indexOf(c.id) === -1; });
      var list = unmastered.length ? unmastered : pool;
      return list[Math.floor(Math.random() * list.length)];
    }

    var cs = pickCase();
    var mode = 'quiz';
    var lastAnswer = null;
    var sliderVal = (labStation.type === 'stoma') ? ((cs.stomaMm || 28) + 4) : (labStation.type === 'uro' ? (cs.irrigMl || 2000) : (cs.cuffMmHg || 20));

    function renderLab() {
      if (typeof activeMinigameCleanup === 'function') {
        try { activeMinigameCleanup(); } catch (e) {}
        activeMinigameCleanup = null;
      }
      var body = document.getElementById('pcModalBody');
      var foot = document.getElementById('pcModalFoot');
      document.getElementById('pcModalTitle').textContent = (labStation.icon || '🔬') + ' ' + labStation.label;

      var doneCount = pool.filter(function (c) { return state.completedLabIds.indexOf(c.id) !== -1; }).length;
      var tabs = '<div class="ecg-lab-tabs">' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'quiz' ? 'active' : '') + '" data-lmode="quiz">🎮 Gioca (' + doneCount + '/' + pool.length + ')</button>' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'review' ? 'active' : '') + '" data-lmode="review" ' + (lastAnswer ? '' : 'disabled style="opacity:0.45;"') + '>🔬 Analisi</button>' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'guide' ? 'active' : '') + '" data-lmode="guide">📚 Guida Lab</button>' +
      '</div>';

      var useInteractive = !!(window.TIROCINIO_MINIGAMES && typeof window.TIROCINIO_MINIGAMES.mount === 'function');

      if (mode === 'quiz') {
        body.innerHTML = tabs +
          (useInteractive ? '<div id="mgInteractiveHost"></div>' : buildWardLabVisual(labStation.type, cs, sliderVal)) +
          '<div class="question-box" style="font-size:15px;">' + cs.q + '</div>' +
          '<div class="answers-list">' + cs.opts.map(function (o, i) {
            return '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-lans="' + i + '"><span class="ans-badge">' + ['A', 'B', 'C', 'D'][i] + '</span><span>' + o + '</span></button>';
          }).join('') + '</div>';

        if (useInteractive) {
          var mgHost = document.getElementById('mgInteractiveHost');
          activeMinigameCleanup = window.TIROCINIO_MINIGAMES.mount({
            container: mgHost, type: labStation.type, cs: cs,
            initialSlider: sliderVal, isReview: false,
            sfxBlip: sfxBlip, sfxOk: sfxOk, sfxErr: sfxErr
          });
        } else {
          var sl = document.getElementById('labSlider');
          if (sl) {
            sl.oninput = function () {
              sliderVal = parseInt(sl.value, 10);
              renderLab();
            };
          }
        }
        body.querySelectorAll('[data-lans]').forEach(function (btn) {
          btn.onclick = function () {
            var ch = parseInt(btn.getAttribute('data-lans'), 10);
            var ok = ch === cs.ans;
            lastAnswer = { ok: ok, chosenIdx: ch };
            state.answeredTotal += 1;
            if (ok) {
              noteUroAnswerOutcome(true);
              sfxOk(); state.correctTotal += 1; state.labScore = (state.labScore || 0) + 1; gainXp(45);
              if (state.completedLabIds.indexOf(cs.id) === -1) state.completedLabIds.push(cs.id);
              showToast('✅ Sfida Lab superata! +45 XP');
            } else {
              noteUroAnswerOutcome(false);
              sfxErr(); state.hp = Math.max(10, state.hp - 10);
              showToast('❌ Riprova! Questa sfida Lab resta ripetibile.');
            }
            saveState();
            mode = 'review';
            renderLab();
          };
        });
        foot.innerHTML = '<button type="button" class="btn-secondary" onclick="window.closeModal(\'pcModal\')">CHIUDI</button>';
      } else if (mode === 'review') {
        var banner = lastAnswer.ok
          ? '<div class="exp-block regola"><div class="exp-label">✅ Corretto (+45 XP)</div>Hai scelto: <strong>' + cs.opts[lastAnswer.chosenIdx] + '</strong></div>'
          : '<div class="cce-urgent-banner">❌ Risposta errata · Corretta: <strong>' + cs.opts[cs.ans] + '</strong></div>';
        body.innerHTML = tabs + banner +
          (useInteractive ? '<div id="mgInteractiveHost"></div>' : buildWardLabVisual(labStation.type, cs, cs.idealSlider !== undefined ? cs.idealSlider : sliderVal)) +
          '<div class="exp-block"><div class="exp-label">Razionale &amp; Procedura</div>' + cs.explain + '</div>' +
          '<div class="exp-block trucco"><div class="exp-label">Regola d’Oro del Lab</div>' + cs.tip + '</div>';
        if (useInteractive) {
          var mgHostRev = document.getElementById('mgInteractiveHost');
          activeMinigameCleanup = window.TIROCINIO_MINIGAMES.mount({
            container: mgHostRev, type: labStation.type, cs: cs,
            initialSlider: cs.idealSlider !== undefined ? cs.idealSlider : sliderVal, isReview: true,
            sfxBlip: sfxBlip, sfxOk: sfxOk, sfxErr: sfxErr
          });
        }
        foot.innerHTML =
          '<button type="button" class="btn-primary" id="btnNextLab">🔄 NUOVA SFIDA</button>' +
          '<button type="button" class="btn-secondary" onclick="window.closeModal(\'pcModal\')">CHIUDI</button>';
        document.getElementById('btnNextLab').onclick = function () {
          cs = pickCase();
          sliderVal = (labStation.type === 'stoma') ? ((cs.stomaMm || 28) + 4) : (labStation.type === 'uro' ? (cs.irrigMl || 2000) : (cs.cuffMmHg || 20));
          lastAnswer = null; mode = 'quiz'; renderLab();
        };
      } else {
        body.innerHTML = tabs + pool.map(function (item) {
          var solved = state.completedLabIds.indexOf(item.id) !== -1;
          return '<div class="study-card"><h3>' + (solved ? '✅ ' : '🔬 ') + item.title + '</h3>' +
            '<p style="margin:0 0 6px;">' + item.explain + '</p>' +
            '<div class="exam-tip">' + item.tip + '</div></div>';
        }).join('');
        foot.innerHTML = '<button type="button" class="btn-secondary" onclick="window.closeModal(\'pcModal\')">CHIUDI</button>';
      }

      body.querySelectorAll('[data-lmode]').forEach(function (b) {
        b.onclick = function () {
          var m = b.getAttribute('data-lmode');
          if (m === 'review' && !lastAnswer) return;
          mode = m; renderLab();
        };
      });
    }

    sfxBlip();
    renderLab();
    openModal('pcModal');
  }

  function popupWardLabPrompt(labStation) {
    if (!activePack || !labStation) return;
    var rm = activePack.rooms[state.room];
    activeLabAlert = { room: state.room, isEcg: false, station: labStation };
    sfxAlert();
    showToast('🚨 Allerta Monitor ' + (labStation.shortLabel || 'LAB') + ' in ' + (rm ? rm.name : 'reparto') + '!');
    document.getElementById('dlgTitle').textContent = '🚨 ALLERTA MONITOR · ' + (labStation.shortLabel || 'LAB');
    document.getElementById('dlgText').innerHTML =
      '<div class="cce-urgent-banner">' + (labStation.icon || '🖥️') + ' Il monitor dedicato <strong>' + labStation.label + '</strong> richiede un intervento immediato!</div>' +
      '<p>Vuoi aprire subito il monitor dedicato del reparto oppure raggiungerlo a piedi tra un attimo?</p>';
    var foot = document.getElementById('dlgFoot'); foot.innerHTML = '';
    var bGo = document.createElement('button'); bGo.type = 'button'; bGo.className = 'btn-primary'; bGo.textContent = 'APRI MONITOR ▶';
    bGo.onclick = function () { window.closeModal('dialogueModal'); openWardLabModal(labStation); };
    var bNo = document.createElement('button'); bNo.type = 'button'; bNo.className = 'btn-secondary'; bNo.textContent = 'VAI AL MONITOR DOPO';
    bNo.onclick = function () {
      window.closeModal('dialogueModal');
      showToast('🖥️ Il monitor ' + (labStation.shortLabel || 'LAB') + ' resta in allerta sul bancone!');
    };
    foot.appendChild(bGo); foot.appendChild(bNo);
    openModal('dialogueModal');
  }

  function popupEcgPrompt() {
    if (!activePack || !activePack.hasEcgLab) return;
    var rm = activePack.rooms[state.room];
    activeLabAlert = { room: state.room, isEcg: true, station: rm ? rm.ecgTrainer : null };
    sfxAlert();
    showToast('💓 Allerta Monitor ECG in Cardiologia!');
    document.getElementById('dlgTitle').textContent = '💓 ALLERTA TRACCIATO ECG — Cardiologia';
    document.getElementById('dlgText').innerHTML = '<div class="cce-urgent-banner">💓 Il monitor ECG dedicato richiede lettura immediata!</div><p>Vuoi aprire subito il monitor di lettura ECG oppure raggiungerlo sul bancone?</p>';
    var foot = document.getElementById('dlgFoot'); foot.innerHTML = '';
    var bGo = document.createElement('button'); bGo.type = 'button'; bGo.className = 'btn-primary'; bGo.textContent = 'LEGGI ECG ▶';
    bGo.onclick = function () { window.closeModal('dialogueModal'); openECGGameModal(); };
    var bNo = document.createElement('button'); bNo.type = 'button'; bNo.className = 'btn-secondary'; bNo.textContent = 'VAI AL MONITOR DOPO';
    bNo.onclick = function () {
      window.closeModal('dialogueModal');
      showToast('💓 Il monitor ECG resta in allerta sul bancone!');
    };
    foot.appendChild(bGo); foot.appendChild(bNo);
    openModal('dialogueModal');
  }

  function openECGGameModal() {
    if (activeLabAlert && activeLabAlert.room === state.room && activeLabAlert.isEcg) activeLabAlert = null;
    ecgPromptTimer = 0;
    var ecgCases = (activePack && activePack.ecgCases) ? activePack.ecgCases : [];
    if (!ecgCases.length) return;
    var idx = Math.floor(Math.random() * ecgCases.length);
    var cs = ecgCases[idx];
    var mode = 'quiz';
    var lastAnswer = null;
    var selectedWave = 'P';
    var rafId = 0, lastTs = 0, scrollX = 0, waveStepTimer = 0, autoTour = true;
    var wavesOrder = ['P', 'Q', 'R', 'S', 'T'];
    var pcModal = document.getElementById('pcModal');

    var WAVE_META = {
      P: { title: 'P · Depolarizzazione atriale', desc: 'Attivazione degli atri (nodo SA). Assente o caotica nella FA; presente prima del QRS nel sinusale.', x: 95, y: 78 },
      Q: { title: 'Q · Setto interventricolare', desc: 'Prima deflessione negativa del QRS. Una Q profonda/patologica può indicare necrosi pregressa.', x: 185, y: 126 },
      R: { title: 'R · Picco ventricolare', desc: 'Massima deflessione positiva: depolarizzazione rapida della massa ventricolare.', x: 225, y: 26 },
      S: { title: 'S · Fine depolarizzazione', desc: 'Deflessione negativa dopo R. Insieme a Q-R-S definisce la durata (< 0,12 s = stretto).', x: 265, y: 138 },
      T: { title: 'T · Ripolarizzazione ventricolare', desc: 'Recupero elettrico dei ventricoli. Osserva altezza/simmetria e il tratto ST che la precede.', x: 385, y: 66 }
    };

    function stopAnim() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }

    function sampleBeat(code, t) {
      if (code === 'sinus') {
        if (t > 0.12 && t < 0.24) return -Math.sin(((t - 0.12) / 0.12) * Math.PI) * 18;
        if (t >= 0.34 && t < 0.39) return 14;
        if (t >= 0.39 && t < 0.45) return -76;
        if (t >= 0.45 && t < 0.51) return 28;
        if (t >= 0.66 && t < 0.86) return -Math.sin(((t - 0.66) / 0.20) * Math.PI) * 30;
        return 0;
      }
      if (code === 'afib') {
        var f = Math.sin(t * Math.PI * 18) * 3.5 + Math.cos(t * Math.PI * 29) * 2;
        if (t >= 0.36 && t < 0.41) return 12;
        if (t >= 0.41 && t < 0.47) return -68;
        if (t >= 0.47 && t < 0.53) return 24;
        return f;
      }
      if (code === 'stemi') {
        if (t > 0.12 && t < 0.24) return -Math.sin(((t - 0.12) / 0.12) * Math.PI) * 16;
        if (t >= 0.34 && t < 0.39) return 14;
        if (t >= 0.39 && t < 0.45) return -72;
        if (t >= 0.45 && t < 0.50) return 18;
        if (t >= 0.50 && t < 0.84) return -34;
        if (t >= 0.84 && t < 0.95) return -14;
        return 0;
      }
      if (code === 'hyperk') {
        if (t > 0.14 && t < 0.22) return -Math.sin(((t - 0.14) / 0.08) * Math.PI) * 8;
        if (t >= 0.34 && t < 0.40) return 16;
        if (t >= 0.40 && t < 0.47) return -64;
        if (t >= 0.47 && t < 0.54) return 26;
        if (t >= 0.64 && t < 0.82) return -Math.pow(Math.sin(((t - 0.64) / 0.18) * Math.PI), 2) * 62;
        return 0;
      }
      return Math.sin(t * Math.PI * 2) * 56;
    }

    function drawStripCanvas(ts) {
      if (!pcModal || !pcModal.classList.contains('show')) { stopAnim(); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      var cvs = document.getElementById('ecgStripCanvas');
      if (cvs && mode === 'quiz') {
        var c = cvs.getContext('2d');
        var w = cvs.width, h = cvs.height, mid = h * 0.58;
        var speed = cs.code === 'vtach' ? 170 : 115;
        scrollX += dt * speed;
        c.fillStyle = '#05101a'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(148,163,184,0.14)'; c.lineWidth = 1;
        for (var gx = 0; gx < w; gx += 24) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, h); c.stroke(); }
        for (var gy = 0; gy < h; gy += 24) { c.beginPath(); c.moveTo(0, gy); c.lineTo(w, gy); c.stroke(); }
        c.strokeStyle = '#4ade80'; c.lineWidth = 2.6; c.beginPath();
        var beatW = cs.code === 'vtach' ? 68 : 155;
        for (var x = 0; x < w; x++) {
          var worldX = x + scrollX;
          var jitter = (cs.code === 'afib') ? ((Math.sin(worldX * 0.037) * 24) | 0) : 0;
          var t = ((worldX + jitter) % beatW) / beatW;
          var y = mid + sampleBeat(cs.code, t);
          if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      if (mode === 'review' && autoTour) {
        waveStepTimer += dt;
        if (waveStepTimer >= 1.7) {
          waveStepTimer = 0;
          selectedWave = wavesOrder[(wavesOrder.indexOf(selectedWave) + 1) % wavesOrder.length];
          syncReviewHighlight();
        }
      }
      rafId = requestAnimationFrame(drawStripCanvas);
    }

    function buildAnnotatedBeatSvg() {
      var w = 520, h = 175, mid = 112, pts = [];
      for (var px = 0; px <= w; px += 2) {
        pts.push(px + ',' + (mid + sampleBeat(cs.code, px / w)).toFixed(1));
      }
      var grid = '';
      for (var gx = 0; gx <= w; gx += 26) grid += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + h + '" stroke="rgba(148,163,184,0.14)" stroke-width="1" />';
      for (var gy = 0; gy <= h; gy += 28) grid += '<line x1="0" y1="' + gy + '" x2="' + w + '" y2="' + gy + '" stroke="rgba(148,163,184,0.14)" stroke-width="1" />';
      grid += '<line x1="0" y1="' + mid + '" x2="' + w + '" y2="' + mid + '" stroke="rgba(226,232,240,0.25)" stroke-dasharray="4 4" stroke-width="1" />';
      var labels = '';
      wavesOrder.forEach(function (k) {
        var m = WAVE_META[k], active = (selectedWave === k);
        var hiddenInAfib = (cs.code === 'afib' && k === 'P');
        var fill = hiddenInAfib ? '#64748b' : (active ? '#fbbf24' : '#38bdf8');
        var r = active ? 13 : 10;
        labels += '<g data-svg-wave="' + k + '" style="cursor:pointer;"><circle cx="' + m.x + '" cy="' + m.y + '" r="' + r + '" fill="rgba(15,23,42,0.92)" stroke="' + fill + '" stroke-width="' + (active ? 2.6 : 1.5) + '" /><text x="' + m.x + '" y="' + (m.y + 4) + '" fill="' + fill + '" font-size="11" font-weight="900" text-anchor="middle">' + k + '</text></g>';
      });
      return '<div class="ecg-stage"><svg id="ecgBeatSvg" viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:175px;display:block;">' + grid + '<polyline fill="none" stroke="#4ade80" stroke-width="3" points="' + pts.join(' ') + '" />' + labels + '</svg></div>';
    }

    function syncReviewHighlight() {
      var meta = WAVE_META[selectedWave] || WAVE_META.P;
      var box = document.getElementById('ecgWaveDetail');
      if (box) {
        var extra = (cs.code === 'afib' && selectedWave === 'P') ? ' <strong>(In questo tracciato FA l’onda P è assente.)</strong>' : '';
        box.innerHTML = '<div class="exp-label">' + meta.title + '</div>' + meta.desc + extra;
      }
      document.querySelectorAll('[data-w]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-w') === selectedWave); });
      var svg = document.getElementById('ecgBeatSvg');
      if (svg) {
        svg.querySelectorAll('[data-svg-wave]').forEach(function (g) {
          var k = g.getAttribute('data-svg-wave'), active = (k === selectedWave);
          var fill = (cs.code === 'afib' && k === 'P') ? '#64748b' : (active ? '#fbbf24' : '#38bdf8');
          var circ = g.querySelector('circle'), txt = g.querySelector('text');
          if (circ) { circ.setAttribute('stroke', fill); circ.setAttribute('stroke-width', active ? '2.6' : '1.5'); circ.setAttribute('r', active ? '13' : '10'); }
          if (txt) txt.setAttribute('fill', fill);
        });
      }
    }

    function render() {
      stopAnim();
      var body = document.getElementById('pcModalBody'), foot = document.getElementById('pcModalFoot');
      document.getElementById('pcModalTitle').textContent = mode === 'quiz' ? '💓 Sfida ECG · Cardiologia' : (mode === 'review' ? '🔬 Revisione Guidata P-Q-R-S-T' : '📚 Atlante Ritmi ECG');
      var tabs = '<div class="ecg-lab-tabs">' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'quiz' ? 'active' : '') + '" data-mode="quiz">🩺 Sfida</button>' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'review' ? 'active' : '') + '" data-mode="review" ' + (lastAnswer ? '' : 'disabled style="opacity:0.45;"') + '>🔬 PQRST</button>' +
        '<button type="button" class="ecg-lab-tab ' + (mode === 'guide' ? 'active' : '') + '" data-mode="guide">📚 Atlante</button></div>';

      if (mode === 'quiz') {
        body.innerHTML = tabs +
          '<div class="cce-disclaimer">Osserva il tracciato in scorrimento e scegli il quadro clinico.</div>' +
          '<div class="ecg-stage"><canvas id="ecgStripCanvas" width="540" height="175" style="width:100%;height:175px;display:block;"></canvas></div>' +
          '<div class="answers-list">' + cs.opts.map(function (o, i) {
            return '<button type="button" class="ans-btn" style="margin-bottom:8px;" data-ans="' + i + '"><span class="ans-badge">' + ['A', 'B', 'C', 'D'][i] + '</span><span>' + o + '</span></button>';
          }).join('') + '</div>';
        body.querySelectorAll('[data-ans]').forEach(function (btn) {
          btn.onclick = function () {
            var ch = parseInt(btn.getAttribute('data-ans'), 10), ok = ch === cs.ans;
            lastAnswer = { ok: ok, chosenIdx: ch };
            state.answeredTotal += 1;
            if (ok) { sfxOk(); state.correctTotal += 1; state.ecgScore = (state.ecgScore || 0) + 1; gainXp(50); showToast('✅ Esatto! +50 XP'); }
            else { sfxErr(); state.hp = Math.max(10, state.hp - 15); showToast('❌ Non proprio: ' + cs.name); }
            saveState();
            mode = 'review'; selectedWave = 'P'; waveStepTimer = 0; autoTour = true; render();
          };
        });
        foot.innerHTML = '<button type="button" class="btn-secondary" id="ecgClose">CHIUDI</button>';
      } else if (mode === 'review') {
        var banner = lastAnswer ? (lastAnswer.ok
          ? '<div class="exp-block regola"><div class="exp-label">✅ Corretto</div>Hai scelto <strong>' + cs.opts[lastAnswer.chosenIdx] + '</strong> · ' + cs.ruleOk + '</div>'
          : '<div class="cce-urgent-banner">❌ Hai scelto <strong>' + cs.opts[lastAnswer.chosenIdx] + '</strong> · Quadro reale: <strong>' + cs.name + '</strong>. ' + cs.ruleFail + '</div>') : '';
        body.innerHTML = tabs + banner +
          '<div class="cce-disclaimer">FC: <strong>' + cs.fc + '</strong> · PR: <strong>' + cs.pr + '</strong> · ST: <strong>' + cs.st + '</strong></div>' +
          buildAnnotatedBeatSvg() +
          '<div class="pqrst-bar">' + wavesOrder.map(function (k) { return '<button type="button" class="pqrst-btn ' + (selectedWave === k ? 'active' : '') + '" data-w="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
          '<div class="exp-block" id="ecgWaveDetail"></div>' +
          '<div class="exp-block trucco"><div class="exp-label">Trappola d’esame</div>' + cs.pitfall + '</div>';
        syncReviewHighlight();
        body.querySelectorAll('[data-w]').forEach(function (b) { b.onclick = function () { autoTour = false; selectedWave = b.getAttribute('data-w'); syncReviewHighlight(); }; });
        body.querySelectorAll('[data-svg-wave]').forEach(function (g) { g.onclick = function () { autoTour = false; selectedWave = g.getAttribute('data-svg-wave'); syncReviewHighlight(); }; });
        foot.innerHTML =
          '<button type="button" class="btn-secondary" id="ecgTourBtn">' + (autoTour ? '⏸ Stop Tour' : '▶ Tour PQRST') + '</button>' +
          '<button type="button" class="btn-primary" id="ecgNextBtn">🔄 NUOVA SFIDA</button>' +
          '<button type="button" class="btn-secondary" id="ecgClose">CHIUDI</button>';
        document.getElementById('ecgTourBtn').onclick = function () { autoTour = !autoTour; waveStepTimer = 0; render(); };
        document.getElementById('ecgNextBtn').onclick = function () {
          idx = (idx + 1) % ecgCases.length; cs = ecgCases[idx]; lastAnswer = null; scrollX = 0; mode = 'quiz'; render();
        };
      } else {
        body.innerHTML = tabs + ecgCases.map(function (c) {
          return '<div class="study-card"><h3>' + c.name + ' (' + c.fc + ')</h3><p style="margin:0 0 6px;">' + c.guide + '</p>' +
            '<div class="exp-block"><div class="exp-label">Onde</div>P: ' + c.pDesc + ' · QRS: ' + c.qrsDesc + ' · ST: ' + c.stDesc + '</div>' +
            '<div class="exp-block trucco"><div class="exp-label">Trappola</div>' + c.pitfall + '</div>' +
            '<div class="exp-block regola"><div class="exp-label">Condotta</div>' + c.ruleOk + '</div></div>';
        }).join('');
        foot.innerHTML = '<button type="button" class="btn-secondary" id="ecgClose">CHIUDI</button>';
      }
      body.querySelectorAll('[data-mode]').forEach(function (b) {
        b.onclick = function () { var m = b.getAttribute('data-mode'); if (m === 'review' && !lastAnswer) return; mode = m; render(); };
      });
      var cl = document.getElementById('ecgClose');
      if (cl) cl.onclick = function () { stopAnim(); window.closeModal('pcModal'); };
      lastTs = 0; rafId = requestAnimationFrame(drawStripCanvas);
    }
    render(); openModal('pcModal'); lastTs = 0; rafId = requestAnimationFrame(drawStripCanvas);
  }

  /* =========================================================================
     12. RENDERER 2.5D DETTAGLIATO + PERSONALIZZAZIONE PERSONAGGIO
     ========================================================================= */
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }

  function drawFloorLabel(text, cx, cy, borderColor, textColor) {
    ctx.save();
    ctx.font = 'bold 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    var w = ctx.measureText(text).width + 12, h = 15, x = cx - w / 2, y = cy - h + 3;
    ctx.fillStyle = 'rgba(10, 15, 28, 0.90)'; roundRect(ctx, x, y, w, h, 5); ctx.fill();
    ctx.strokeStyle = borderColor || '#38bdf8'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = textColor || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + h / 2 + 0.5); ctx.restore();
  }

  function drawTargetTorus(cx, cy, radius, labelText) {
    var pulse = (radius || 18) + Math.sin(tick * 0.22) * 4;
    ctx.save();
    ctx.strokeStyle = 'rgba(239,68,68,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, pulse, 0, Math.PI * 2); ctx.stroke();
    if (labelText) drawFloorLabel(labelText, cx, cy - pulse - 2, '#ef4444', '#fecaca');
    ctx.restore();
  }

  function drawChar(x, y, style, dir, frame, targetCtx, customLook) {
    var c = targetCtx || ctx;
    var moving = frame > 0;
    var stride = moving ? Math.sin(frame * 0.32) : 0;
    var bob = moving ? Math.abs(Math.sin(frame * 0.32)) * -1.8 : Math.sin(tick * 0.06) * 0.4;

    c.fillStyle = 'rgba(15, 23, 42, 0.28)';
    c.beginPath(); c.ellipse(x + 16, y + 29.5, 10.5, 4.2, 0, 0, Math.PI * 2); c.fill();

    var lk = customLook || (style === 'player' ? sharedLook : null);
    var coat = lk ? lk.uniform : '#f8fafc';
    var hair = lk ? lk.hairColor : '#3b2416';
    var skin = lk ? lk.skin : '#fde68a';
    var hairStyle = lk ? lk.hairStyle : 'short';
    var accessory = lk ? lk.accessory : 'none';
    var hat = null, collarColor = null, pantsColor = (lk && lk.pants) ? lk.pants : '#334155';

    if (!lk) {
      if (style === 'surgeon') { coat = '#10b981'; hat = '#059669'; collarColor = '#047857'; pantsColor = '#065f46'; }
      else if (style === 'stoma') { coat = '#0ea5e9'; hair = '#7c2d12'; collarColor = '#0369a1'; }
      else if (style === 'anesth') { coat = '#6366f1'; hat = '#4338ca'; collarColor = '#3730a3'; pantsColor = '#312e81'; }
      else if (style === 'oss') { coat = '#38bdf8'; hair = '#451a03'; collarColor = '#0284c7'; }
      else if (style === 'receptionist') { coat = '#0284c7'; hair = '#9a3412'; collarColor = '#f8fafc'; pantsColor = '#1e293b'; }
      else if (style === 'nurse') { coat = '#06b6d4'; hair = '#1e293b'; collarColor = '#0e7490'; }
      else if (style === 'resident') { coat = '#f8fafc'; hair = '#52525b'; collarColor = '#38bdf8'; }
      else if (style === 'visitor') { coat = '#f59e0b'; hair = '#292524'; collarColor = '#b45309'; pantsColor = '#475569'; }
      else if (style === 'patient') { coat = '#6ee7b7'; hair = '#64748b'; collarColor = '#10b981'; pantsColor = '#64748b'; }
      else if (style === 'patient2') { coat = '#f9a8d4'; hair = '#78350f'; collarColor = '#db2777'; pantsColor = '#64748b'; }
      else if (style === 'rescuer') { coat = '#ea580c'; hair = '#1e293b'; collarColor = '#9a3412'; pantsColor = '#1e293b'; }
      else if (style === 'boss') { coat = '#1e293b'; hair = '#cbd5e1'; collarColor = '#f8fafc'; pantsColor = '#0f172a'; }
    } else if (accessory === 'cap') { hat = '#0ea5e9'; }

    if (style === 'boss') {
      c.fillStyle = 'rgba(251, 191, 36, 0.26)';
      c.beginPath(); c.ellipse(x + 16, y + 18, 16, 15, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(251, 191, 36, 0.55)'; c.lineWidth = 1; c.stroke();
    }

    var leftLegOff = moving ? stride * 2.2 : 0;
    var rightLegOff = moving ? -stride * 2.2 : 0;
    c.fillStyle = pantsColor;
    roundRect(c, x + 10, y + 24.5 + leftLegOff * 0.5, 4.5, 5, 1.5); c.fill();
    roundRect(c, x + 17.5, y + 24.5 + rightLegOff * 0.5, 4.5, 5, 1.5); c.fill();
    c.fillStyle = '#0f172a';
    c.fillRect(x + 10, y + 28 + leftLegOff * 0.5, 4.5, 1.8);
    c.fillRect(x + 17.5, y + 28 + rightLegOff * 0.5, 4.5, 1.8);

    var armSwing = moving ? stride * 2.0 : 0;
    c.fillStyle = coat;
    roundRect(c, x + 5.2, y + 15 + bob + armSwing * 0.5, 3.6, 8.5, 1.8); c.fill();
    roundRect(c, x + 23.2, y + 15 + bob - armSwing * 0.5, 3.6, 8.5, 1.8); c.fill();
    c.fillStyle = skin;
    c.beginPath();
    c.arc(x + 7, y + 23.5 + bob + armSwing * 0.5, 1.6, 0, Math.PI * 2);
    c.arc(x + 25, y + 23.5 + bob - armSwing * 0.5, 1.6, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = coat; roundRect(c, x + 8, y + 14 + bob, 16, 12.5, 4); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(x + 9.5, y + 15 + bob, 3.5, 10);
    c.strokeStyle = 'rgba(15,23,42,0.38)'; c.lineWidth = 1;
    roundRect(c, x + 8, y + 14 + bob, 16, 12.5, 4); c.stroke();

    if (dir !== 'up') {
      c.fillStyle = collarColor || 'rgba(15,23,42,0.16)';
      c.beginPath(); c.moveTo(x + 13, y + 14 + bob); c.lineTo(x + 16, y + 17.5 + bob); c.lineTo(x + 19, y + 14 + bob); c.closePath(); c.fill();
    }

    if ((lk && (accessory === 'steth' || accessory === 'pro')) || (!lk && (style === 'player' || style === 'resident'))) {
      c.strokeStyle = style === 'resident' ? '#334155' : '#0284c7'; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(x + 11.5, y + 15 + bob);
      c.quadraticCurveTo(x + 11.5, y + 22 + bob, x + 16, y + 22 + bob);
      c.quadraticCurveTo(x + 20.5, y + 22 + bob, x + 20.5, y + 15 + bob);
      c.stroke();
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.arc(x + 16, y + 22.5 + bob, 1.9, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#475569'; c.lineWidth = 0.7; c.stroke();
    }
    if (lk && accessory === 'pro') {
      c.fillStyle = '#fbbf24'; roundRect(c, x + 19, y + 16.5 + bob, 3.8, 3.2, 0.8); c.fill();
      c.fillStyle = '#0f172a'; c.fillRect(x + 19.6, y + 17.5 + bob, 2.5, 0.9);
    }
    if (style === 'receptionist') {
      c.fillStyle = '#fbbf24'; c.fillRect(x + 18.5, y + 17 + bob, 3.8, 2.6);
      c.fillStyle = '#e0f2fe'; c.fillRect(x + 14.5, y + 14.5 + bob, 3, 4);
    } else if (style === 'rescuer') {
      c.fillStyle = '#facc15'; c.fillRect(x + 8.5, y + 19 + bob, 15, 2.5);
      c.fillStyle = '#fef08a'; c.fillRect(x + 8.5, y + 23 + bob, 15, 1.4);
    } else if (style === 'boss') {
      c.fillStyle = '#ef4444'; c.fillRect(x + 15, y + 15.5 + bob, 2, 8.5);
      c.fillStyle = '#fbbf24'; c.fillRect(x + 19, y + 17 + bob, 3, 2);
    } else if (style === 'surgeon' || style === 'stoma' || style === 'anesth' || style === 'nurse' || style === 'oss') {
      c.fillStyle = '#f8fafc'; c.fillRect(x + 18.5, y + 17 + bob, 3.5, 2.5);
      c.fillStyle = '#38bdf8'; c.fillRect(x + 18.5, y + 17 + bob, 3.5, 1);
      c.fillStyle = 'rgba(15,23,42,0.18)'; c.fillRect(x + 10, y + 21.5 + bob, 4, 3);
    }

    if (lk && hairStyle === 'medium') { c.fillStyle = hair; roundRect(c, x + 7.5, y + 7 + bob, 17, 10.5, 3); c.fill(); }
    if (lk && hairStyle === 'long') { c.fillStyle = hair; roundRect(c, x + 6.8, y + 6.5 + bob, 18.4, 15.5, 4); c.fill(); }
    if (lk && hairStyle === 'curly') {
      c.fillStyle = hair;
      c.beginPath();
      c.arc(x + 8.5, y + 8.5 + bob, 4.2, 0, Math.PI * 2);
      c.arc(x + 23.5, y + 8.5 + bob, 4.2, 0, Math.PI * 2);
      c.arc(x + 10.5, y + 3.2 + bob, 4.2, 0, Math.PI * 2);
      c.arc(x + 21.5, y + 3.2 + bob, 4.2, 0, Math.PI * 2);
      c.arc(x + 16, y + 2 + bob, 4.4, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = skin; c.beginPath(); c.arc(x + 16, y + 9 + bob, 7.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(15,23,42,0.22)'; c.lineWidth = 0.8; c.stroke();
    if (lk && hairStyle === 'bun' && !hat) { c.fillStyle = hair; c.beginPath(); c.arc(x + 16, y + 1.2 + bob, 3.6, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = hat || hair; c.beginPath(); c.arc(x + 16, y + 7.2 + bob, 7.9, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.24)'; c.beginPath(); c.ellipse(x + 13.5, y + 3.5 + bob, 2.6, 1.1, -0.35, 0, Math.PI * 2); c.fill();

    if (dir !== 'up') {
      var eyeShift = dir === 'left' ? -1.4 : (dir === 'right' ? 1.4 : 0);
      c.fillStyle = 'rgba(244, 63, 94, 0.18)';
      c.beginPath(); c.arc(x + 11.2 + eyeShift, y + 11 + bob, 1.4, 0, Math.PI * 2); c.arc(x + 20.8 + eyeShift, y + 11 + bob, 1.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.fillRect(x + 12 + eyeShift, y + 8 + bob, 2.1, 2.6); c.fillRect(x + 18 + eyeShift, y + 8 + bob, 2.1, 2.6);
      c.fillStyle = '#ffffff'; c.fillRect(x + 12.2 + eyeShift, y + 8.2 + bob, 0.8, 0.8); c.fillRect(x + 18.2 + eyeShift, y + 8.2 + bob, 0.8, 0.8);
      if (style === 'receptionist') {
        c.strokeStyle = '#1e293b'; c.lineWidth = 1.2;
        c.beginPath(); c.arc(x + 23.2, y + 9.2 + bob, 1.8, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.moveTo(x + 23, y + 10.5 + bob); c.lineTo(x + 19.5, y + 12.5 + bob); c.stroke();
      }
      if (lk && accessory === 'glasses') {
        c.strokeStyle = '#38bdf8'; c.lineWidth = 1.2;
        c.strokeRect(x + 10.5 + eyeShift, y + 7 + bob, 4.5, 4);
        c.strokeRect(x + 17 + eyeShift, y + 7 + bob, 4.5, 4);
        c.beginPath(); c.moveTo(x + 15 + eyeShift, y + 9 + bob); c.lineTo(x + 17 + eyeShift, y + 9 + bob); c.stroke();
      } else if (lk && accessory === 'sun') {
        c.fillStyle = '#0f172a';
        roundRect(c, x + 10.2 + eyeShift, y + 7 + bob, 5, 3.8, 1); c.fill();
        roundRect(c, x + 16.8 + eyeShift, y + 7 + bob, 5, 3.8, 1); c.fill();
        c.strokeStyle = '#fbbf24'; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(x + 15.2 + eyeShift, y + 8.5 + bob); c.lineTo(x + 16.8 + eyeShift, y + 8.5 + bob); c.stroke();
      }
    }
  }

  function renderCustomizer(containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var lk = sharedLook;
    el.innerHTML =
      '<div class="preview-box"><canvas class="preview-canvas" width="96" height="96" data-prev-canvas="' + containerId + '"></canvas>' +
      '<div class="preview-name" data-prev-name="' + containerId + '">' + (lk.name || 'Infermiere') + '</div>' +
      '<div class="preview-dir-row">' +
        [['down', 'Fronte'], ['left', 'SX'], ['right', 'DX'], ['up', 'Retro']].map(function (d) {
          return '<button type="button" class="preview-dir-btn ' + (previewDir === d[0] ? 'active' : '') + '" data-prev-dir="' + d[0] + '">' + d[1] + '</button>';
        }).join('') +
      '</div>' +
      '<button type="button" class="cust-rand-btn" data-cust-rand>🎲 Look Casuale</button>' +
      '</div>' +
      '<div class="cust-grid">' +
        '<div class="cust-group"><label>Nome Studente</label><input type="text" maxlength="16" class="cust-input" data-cust-name value="' + (lk.name || 'Infermiere').replace(/"/g, '&quot;') + '" /></div>' +
        '<div class="cust-group"><label>Carnagione</label><div class="swatch-row">' + LOOK_OPTS.skins.map(function (o) { return '<button type="button" class="swatch ' + (lk.skin === o.v ? 'active' : '') + '" style="background:' + o.v + '" title="' + o.n + '" data-cust="skin" data-val="' + o.v + '"></button>'; }).join('') + '</div></div>' +
        '<div class="cust-group"><label>Colore Capelli</label><div class="swatch-row">' + LOOK_OPTS.hairs.map(function (o) { return '<button type="button" class="swatch ' + (lk.hairColor === o.v ? 'active' : '') + '" style="background:' + o.v + '" title="' + o.n + '" data-cust="hairColor" data-val="' + o.v + '"></button>'; }).join('') + '</div></div>' +
        '<div class="cust-group"><label>Taglio Capelli</label><div class="pill-row">' + LOOK_OPTS.hairStyles.map(function (o) { return '<button type="button" class="pill-opt ' + (lk.hairStyle === o.v ? 'active' : '') + '" data-cust="hairStyle" data-val="' + o.v + '">' + o.n + '</button>'; }).join('') + '</div></div>' +
        '<div class="cust-group"><label>Colore Divisa</label><div class="swatch-row">' + LOOK_OPTS.uniforms.map(function (o) { return '<button type="button" class="swatch ' + (lk.uniform === o.v ? 'active' : '') + '" style="background:' + o.v + '" title="' + o.n + '" data-cust="uniform" data-val="' + o.v + '"></button>'; }).join('') + '</div></div>' +
        '<div class="cust-group"><label>Pantaloni</label><div class="swatch-row">' + LOOK_OPTS.pants.map(function (o) { return '<button type="button" class="swatch ' + ((lk.pants || '#1e293b') === o.v ? 'active' : '') + '" style="background:' + o.v + '" title="' + o.n + '" data-cust="pants" data-val="' + o.v + '"></button>'; }).join('') + '</div></div>' +
        '<div class="cust-group" style="grid-column:1 / -1;"><label>Accessori</label><div class="pill-row">' + LOOK_OPTS.accessories.map(function (o) { return '<button type="button" class="pill-opt ' + (lk.accessory === o.v ? 'active' : '') + '" data-cust="accessory" data-val="' + o.v + '">' + o.n + '</button>'; }).join('') + '</div></div>' +
      '</div>';

    var inp = el.querySelector('[data-cust-name]');
    if (inp) {
      inp.oninput = function () {
        sharedLook.name = inp.value.trim() || 'Infermiere';
        document.querySelectorAll('[data-prev-name]').forEach(function (n) { n.textContent = sharedLook.name; });
        saveSharedLook();
      };
    }
    el.querySelectorAll('[data-prev-dir]').forEach(function (btn) {
      btn.onclick = function () {
        sfxBlip();
        previewDir = btn.getAttribute('data-prev-dir');
        renderCustomizer('startCustomizer');
        renderCustomizer('modalCustomizer');
      };
    });
    var randBtn = el.querySelector('[data-cust-rand]');
    if (randBtn) {
      randBtn.onclick = function () {
        sfxOk();
        function pick(arr) { return arr[Math.floor(Math.random() * arr.length)].v; }
        sharedLook.skin = pick(LOOK_OPTS.skins);
        sharedLook.hairColor = pick(LOOK_OPTS.hairs);
        sharedLook.hairStyle = pick(LOOK_OPTS.hairStyles);
        sharedLook.uniform = pick(LOOK_OPTS.uniforms);
        sharedLook.pants = pick(LOOK_OPTS.pants);
        sharedLook.accessory = pick(LOOK_OPTS.accessories);
        saveSharedLook();
        renderCustomizer('startCustomizer');
        renderCustomizer('modalCustomizer');
      };
    }
    el.querySelectorAll('[data-cust]').forEach(function (btn) {
      btn.onclick = function () {
        sfxBlip();
        sharedLook[btn.getAttribute('data-cust')] = btn.getAttribute('data-val');
        saveSharedLook();
        renderCustomizer('startCustomizer');
        renderCustomizer('modalCustomizer');
      };
    });
  }

  function renderPreviewCanvases() {
    document.querySelectorAll('[data-prev-canvas]').forEach(function (pc) {
      var pctx = pc.getContext('2d');
      if (!pctx) return;
      pctx.clearRect(0, 0, 96, 96);
      pctx.save();
      pctx.scale(2.6, 2.6);
      drawChar(2.5, 2.5, 'player', previewDir || 'down', tick * 0.7, pctx, sharedLook);
      pctx.restore();
    });
  }

  function drawRoundaboutBg(rm) {
    var rb = rm.roundabout || {};
    var branches = rb.branches || [];
    var cx = 320, cy = 224;
    // Prato del campus
    var grass = ctx.createLinearGradient(0, 0, 0, 448);
    grass.addColorStop(0, '#4ade80'); grass.addColorStop(0.5, '#22c55e'); grass.addColorStop(1, '#16a34a');
    ctx.fillStyle = grass; ctx.fillRect(0, 0, 640, 448);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (var s = 0; s < 448; s += 32) ctx.fillRect(0, s, 640, 16);
    for (var f = 0; f < 34; f++) {
      var fx = ((f * 107) % 600) + 20, fy = ((f * 67) % 410) + 18;
      ctx.fillStyle = 'rgba(21,128,61,0.34)'; ctx.fillRect(fx, fy, 3, 5);
      if (f % 3 === 0) {
        ctx.fillStyle = f % 6 === 0 ? '#fef08a' : '#ffffff';
        ctx.beginPath(); ctx.arc(fx + 2, fy - 2, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Strade asfaltate che si diramano dalla rotonda
    ctx.save();
    ctx.lineCap = 'round';
    function drawRoadSeg(x1, y1, x2, y2) {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 66;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 56;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)'; ctx.lineWidth = 2.6;
      ctx.setLineDash([10, 10]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (branches.indexOf('north') !== -1) drawRoadSeg(cx, cy, cx, 0);
    if (branches.indexOf('south') !== -1) drawRoadSeg(cx, cy, cx, 448);
    if (branches.indexOf('west') !== -1) drawRoadSeg(cx, cy, 0, cy);
    if (branches.indexOf('east') !== -1) drawRoadSeg(cx, cy, 640, cy);
    if (branches.indexOf('nw') !== -1) drawRoadSeg(cx - 48, cy - 30, 0, 4.5 * TILE);
    if (branches.indexOf('sw') !== -1) drawRoadSeg(cx - 48, cy + 30, 0, 9.5 * TILE);
    if (branches.indexOf('ne') !== -1) drawRoadSeg(cx + 48, cy - 30, 640, 4.5 * TILE);
    if (branches.indexOf('se') !== -1) drawRoadSeg(cx + 48, cy + 30, 640, 9.5 * TILE);

    // Anello della rotonda
    ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(cx, cy, 94, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(cx, cy, 88, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(248,250,252,0.75)'; ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.arc(cx, cy, 64, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Aiuola centrale della rotonda
    ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(cx, cy, 37, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(cx, cy, 31, 0, Math.PI * 2); ctx.fill();
    // Monumento / emblema centrale
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rb.accent || '#38bdf8'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = rb.accent || '#38bdf8';
    ctx.fillRect(cx - 3.5, cy - 9, 7, 18); ctx.fillRect(cx - 9, cy - 3.5, 18, 7);

    drawFloorLabel(rb.centerTitle || rm.name, cx, cy - 42, rb.accent || '#38bdf8', '#ffffff');
    if (rb.centerSub) drawFloorLabel(rb.centerSub, cx, cy + 54, '#fbbf24', '#fef08a');
    ctx.restore();
  }

  function drawExteriorModern(titleText) {
    var sky = ctx.createLinearGradient(0, 0, 0, 160);
    sky.addColorStop(0, '#0ea5e9'); sky.addColorStop(0.55, '#38bdf8'); sky.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 640, 164);

    var sunGrad = ctx.createRadialGradient(576, 36, 6, 576, 36, 48);
    sunGrad.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
    sunGrad.addColorStop(0.45, 'rgba(253, 224, 71, 0.35)');
    sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGrad; ctx.beginPath(); ctx.arc(576, 36, 48, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(576, 36, 13, 0, Math.PI * 2); ctx.fill();

    var cx = (tick * 0.14) % 740 - 60;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath(); ctx.arc(cx, 32, 15, 0, Math.PI * 2); ctx.arc(cx + 18, 27, 20, 0, Math.PI * 2); ctx.arc(cx + 38, 33, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(224,242,254,0.82)';
    var cx2 = (cx + 340) % 740 - 60;
    ctx.beginPath(); ctx.arc(cx2, 46, 13, 0, Math.PI * 2); ctx.arc(cx2 + 16, 41, 18, 0, Math.PI * 2); ctx.arc(cx2 + 34, 47, 12, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.fillRect(10, 108, 34, 52); ctx.fillRect(48, 122, 26, 38);
    ctx.fillRect(564, 114, 30, 46); ctx.fillRect(598, 100, 34, 60);

    ctx.fillStyle = '#15803d';
    for (var hx = 0; hx < 640; hx += 22) { ctx.beginPath(); ctx.arc(hx + 11, 160, 14, Math.PI, Math.PI * 2); ctx.fill(); }

    var grass = ctx.createLinearGradient(0, 160, 0, 448);
    grass.addColorStop(0, '#4ade80'); grass.addColorStop(0.5, '#22c55e'); grass.addColorStop(1, '#16a34a');
    ctx.fillStyle = grass; ctx.fillRect(0, 160, 640, 288);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    for (var ls = 160; ls < 448; ls += 32) ctx.fillRect(0, ls, 640, 16);

    for (var i = 0; i < 40; i++) {
      var gx = ((i * 97) % 610) + 15, gy = 175 + ((i * 61) % 250);
      if (gx > 236 && gx < 404) continue;
      ctx.fillStyle = 'rgba(21,128,61,0.38)'; ctx.fillRect(gx, gy, 3, 5); ctx.fillRect(gx + 4, gy + 1, 2, 4);
      if (i % 4 === 0) {
        ctx.fillStyle = (i % 8 === 0) ? '#fef08a' : (i % 12 === 0 ? '#ffffff' : '#fbcfe8');
        ctx.beginPath(); ctx.arc(gx + 2, gy - 2, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.fillStyle = '#94a3b8'; roundRect(ctx, 8 * TILE - 4, 5 * TILE, 4 * TILE + 8, 9 * TILE, 6); ctx.fill();
    ctx.fillStyle = '#e2e8f0'; roundRect(ctx, 8 * TILE, 5 * TILE, 4 * TILE, 9 * TILE, 4); ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    for (var sy = 5 * TILE; sy < 14 * TILE; sy += 24) {
      ctx.fillRect(8 * TILE + 4, sy, 4 * TILE - 8, 1.5);
      ctx.fillRect(10 * TILE - 0.75, sy, 1.5, 24);
    }
    ctx.fillStyle = '#0369a1'; roundRect(ctx, 9 * TILE + 6, 5 * TILE + 2, 52, 14, 3); ctx.fill();
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1; ctx.strokeRect(9 * TILE + 9, 5 * TILE + 5, 46, 8);

    ctx.fillStyle = 'rgba(15,23,42,0.22)'; ctx.fillRect(3 * TILE - 6, 5 * TILE, 14 * TILE + 12, 12);
    var bldg = ctx.createLinearGradient(0, 1 * TILE, 0, 5 * TILE);
    bldg.addColorStop(0, '#ffffff'); bldg.addColorStop(0.75, '#f1f5f9'); bldg.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = bldg; roundRect(ctx, 3 * TILE, 1 * TILE, 14 * TILE, 4 * TILE, 10); ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5; ctx.stroke();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.fillRect(3 * TILE + 2, 3 * TILE + 16, 14 * TILE - 4, 3);
    ctx.fillRect(8 * TILE + 26, 1 * TILE + 20, 4, 3 * TILE + 10);
    ctx.fillRect(11 * TILE + 2, 1 * TILE + 20, 4, 3 * TILE + 10);

    ctx.fillStyle = '#0284c7'; roundRect(ctx, 3 * TILE - 5, 1 * TILE, 14 * TILE + 10, 21, 8); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(3 * TILE, 1 * TILE + 2, 14 * TILE, 3);
    ctx.fillStyle = '#0369a1'; ctx.fillRect(3 * TILE - 4, 1 * TILE + 18, 14 * TILE + 8, 3);

    for (var wx = 4; wx <= 15; wx++) {
      if (wx === 9 || wx === 10) continue;
      var winX = wx * TILE + 4, winY = 2 * TILE + 6;
      ctx.fillStyle = '#38bdf8'; roundRect(ctx, winX, winY, 22, 26, 4); ctx.fill();
      ctx.fillStyle = '#0284c7'; ctx.fillRect(winX, winY + 13, 22, 13);
      ctx.fillStyle = 'rgba(255,255,255,0.52)'; ctx.fillRect(winX + 3, winY + 3, 5, 20);
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(winX + 10, winY + 3, 2.5, 20);
      ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 1.4; ctx.strokeRect(winX, winY, 22, 26);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(winX - 2, winY + 26, 26, 3);
    }

    ctx.fillStyle = '#ffffff'; roundRect(ctx, 9 * TILE + 14, 1 * TILE + 23, 36, 36, 8); ctx.fill();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.fillRect(9 * TILE + 27, 1 * TILE + 29, 10, 24); ctx.fillRect(9 * TILE + 20, 1 * TILE + 36, 24, 10);

    ctx.fillStyle = '#0369a1'; roundRect(ctx, 9 * TILE - 4, 3 * TILE + 26, 72, 9, 4); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(9 * TILE - 2, 3 * TILE + 27, 68, 2);
    ctx.fillStyle = '#0ea5e9'; roundRect(ctx, 9 * TILE + 2, 4 * TILE + 2, 60, 30, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(9 * TILE + 6, 4 * TILE + 4, 11, 26); ctx.fillRect(10 * TILE + 6, 4 * TILE + 4, 8, 26);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(9 * TILE + 22, 4 * TILE + 2, 20, 3);
    ctx.fillStyle = '#082f49'; ctx.fillRect(10 * TILE - 1, 4 * TILE + 2, 2, 30);
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5; ctx.strokeRect(9 * TILE + 2, 4 * TILE + 2, 60, 30);

    drawFloorLabel(titleText || 'OSPEDALE', 10 * TILE, 1 * TILE - 4, '#fbbf24', '#ffffff');
  }

  function drawRoomBase(rm, roomKey) {
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var x = c * TILE, y = r * TILE;
        if (r === 0 || c === 0 || r === ROWS - 1 || c === COLS - 1) {
          ctx.fillStyle = rm.wall; ctx.fillRect(x, y, TILE, TILE);
          ctx.fillStyle = rm.wallTop || '#64748b'; ctx.fillRect(x, y, TILE, 7);
          if (r === 0 && c > 0 && c < COLS - 1) {
            ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x, y + 18, TILE, 2);
            ctx.fillStyle = 'rgba(15,23,42,0.35)'; ctx.fillRect(x, y + TILE - 4, TILE, 4);
          }
        } else {
          ctx.fillStyle = ((r + c) % 2 === 0) ? rm.floor : rm.floorAlt;
          ctx.fillRect(x, y, TILE, TILE);
          ctx.strokeStyle = 'rgba(15,23,42,0.045)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, TILE, TILE);
        }
      }
    }
    var topShadow = ctx.createLinearGradient(0, TILE, 0, TILE + 12);
    topShadow.addColorStop(0, 'rgba(15, 23, 42, 0.22)'); topShadow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = topShadow; ctx.fillRect(TILE, TILE, (COLS - 2) * TILE, 12);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath(); ctx.ellipse(6.5 * TILE, 6.5 * TILE, 44, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(13.5 * TILE, 6.5 * TILE, 44, 18, 0, 0, Math.PI * 2); ctx.fill();

    var isBoss = (activePack && roomKey === activePack.bossRoom);
    var isHall = (activePack && roomKey === activePack.hallRoom);
    var isLode = (activePack && activePack.lodeRoom && roomKey === activePack.lodeRoom);

    if (!isBoss) {
      var clkX = 6 * TILE + 16, clkY = 16;
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(clkX, clkY, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(clkX, clkY); ctx.lineTo(clkX, clkY - 4.5); ctx.moveTo(clkX, clkY); ctx.lineTo(clkX + 3.5, clkY + 1.2); ctx.stroke();
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(clkX, clkY, 1.1, 0, Math.PI * 2); ctx.fill();

      var nbX = 14 * TILE + 4, nbY = 8;
      ctx.fillStyle = '#1e293b'; roundRect(ctx, nbX, nbY, 24, 16, 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(nbX + 2, nbY + 2, 20, 12);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(nbX + 4, nbY + 4, 9, 2.5);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(nbX + 4, nbY + 8, 15, 1.5); ctx.fillRect(nbX + 4, nbY + 11, 11, 1.5);
    }

    if (isHall) {
      if (rm.splitHall) {
        // Hall divisa: Sinistra = Ala Laboratorio (viola/ciano) · Destra = Ala Clinica & Terapia (azzurro/smeraldo)
        ctx.fillStyle = 'rgba(124, 58, 237, 0.08)';
        ctx.fillRect(TILE, TILE, 9 * TILE, (ROWS - 2) * TILE);
        ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
        ctx.fillRect(10 * TILE, TILE, 9 * TILE, (ROWS - 2) * TILE);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(10 * TILE, 2 * TILE); ctx.lineTo(10 * TILE, (ROWS - 1) * TILE); ctx.stroke();
        ctx.setLineDash([]);
        drawFloorLabel(rm.splitHall.leftLabel || '🧪 ALA LABORATORIO', 4.6 * TILE, 2.25 * TILE, '#7c3aed', '#f5f3ff');
        drawFloorLabel(rm.splitHall.rightLabel || '🏥 ALA CLINICA & TERAPIA', 15.4 * TILE, 2.25 * TILE, '#0284c7', '#e0f2fe');
      }
      ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
      ctx.fillRect(9.5 * TILE, 2 * TILE, 2 * TILE, 10 * TILE);
      ctx.fillRect(2 * TILE, 7 * TILE + 4, 16 * TILE, TILE - 8);
      ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
      ctx.beginPath(); ctx.arc(10.5 * TILE, 9.2 * TILE, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.fillRect(10.5 * TILE - 3, 9.2 * TILE - 10, 6, 20);
      ctx.fillRect(10.5 * TILE - 10, 9.2 * TILE - 3, 20, 6);
    } else if (isBoss) {
      ctx.fillStyle = '#991b1b'; roundRect(ctx, 9 * TILE + 8, 6 * TILE, TILE + 16, 6 * TILE, 6); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)'; ctx.lineWidth = 1;
      ctx.strokeRect(9 * TILE + 13, 6 * TILE + 5, TILE + 6, 6 * TILE - 10);
    } else if (isLode) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
      ctx.beginPath(); ctx.arc(10.5 * TILE, 7.5 * TILE, 34, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)'; ctx.lineWidth = 2; ctx.stroke();
    }

    // Tendine ospedaliere perimetrali + box letti + scritte di riconoscimento (Preoperatoria / Postoperatoria / Blocco S.O.)
    if (rm.curtainTheme) {
      var ct = rm.curtainTheme;
      var cMain = ct.main || '#bae6fd';
      var cPleat = ct.pleat || '#38bdf8';
      var cDark = ct.dark || '#0284c7';
      var doors = rm.doors || [];
      function nearDoor(tx, ty) {
        for (var di = 0; di < doors.length; di++) {
          if (Math.abs(doors[di].x - tx) <= 1 && Math.abs(doors[di].y - ty) <= 1) return true;
        }
        return false;
      }
      ctx.save();
      // 1. Tendine lungo il perimetro superiore e inferiore (escludendo le porte)
      for (var tc = 1; tc <= COLS - 2; tc++) {
        // Bordo superiore (sotto il muro r=0)
        if (!nearDoor(tc, 1)) {
          var ux = tc * TILE, uy = TILE;
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(ux, uy, TILE, 2.5);
          ctx.fillStyle = cMain; ctx.fillRect(ux, uy + 2.5, TILE, 11);
          for (var p1 = 0; p1 < 4; p1++) {
            ctx.fillStyle = (p1 % 2 === 0) ? cPleat : 'rgba(255,255,255,0.45)';
            ctx.fillRect(ux + p1 * 8 + 1, uy + 3, 3, 10);
          }
          ctx.fillStyle = cDark; ctx.fillRect(ux, uy + 12.5, TILE, 1.8);
        }
        // Bordo inferiore (sopra il muro r=ROWS-1)
        if (!nearDoor(tc, ROWS - 2)) {
          var bx = tc * TILE, by = (ROWS - 1) * TILE - 13;
          ctx.fillStyle = cDark; ctx.fillRect(bx, by, TILE, 1.8);
          ctx.fillStyle = cMain; ctx.fillRect(bx, by + 1.8, TILE, 9);
          for (var p2 = 0; p2 < 4; p2++) {
            ctx.fillStyle = (p2 % 2 === 0) ? cPleat : 'rgba(255,255,255,0.45)';
            ctx.fillRect(bx + p2 * 8 + 1, by + 2, 3, 8.5);
          }
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(bx, by + 10.8, TILE, 2.2);
        }
      }
      // 2. Tendine lungo il perimetro sinistro e destro (escludendo le porte!)
      for (var tr = 1; tr <= ROWS - 2; tr++) {
        // Sinistra
        if (!nearDoor(1, tr)) {
          var lx = TILE, ly = tr * TILE;
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(lx, ly, 2.5, TILE);
          ctx.fillStyle = cMain; ctx.fillRect(lx + 2.5, ly, 11, TILE);
          for (var p3 = 0; p3 < 4; p3++) {
            ctx.fillStyle = (p3 % 2 === 0) ? cPleat : 'rgba(255,255,255,0.45)';
            ctx.fillRect(lx + 3, ly + p3 * 8 + 1, 10, 3);
          }
          ctx.fillStyle = cDark; ctx.fillRect(lx + 12.5, ly, 1.8, TILE);
        }
        // Destra
        if (!nearDoor(COLS - 2, tr)) {
          var rx = (COLS - 1) * TILE - 14, ry = tr * TILE;
          ctx.fillStyle = cDark; ctx.fillRect(rx, ry, 1.8, TILE);
          ctx.fillStyle = cMain; ctx.fillRect(rx + 1.8, ry, 10, TILE);
          for (var p4 = 0; p4 < 4; p4++) {
            ctx.fillStyle = (p4 % 2 === 0) ? cPleat : 'rgba(255,255,255,0.45)';
            ctx.fillRect(rx + 2, ry + p4 * 8 + 1, 9.5, 3);
          }
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(rx + 11.8, ry, 2.2, TILE);
        }
      }
      // 3. Box tendine attorno a ogni barella/letto della stanza (Holding / Recovery Bay)
      (ct.bays || []).forEach(function (bay) {
        var x1 = bay.x * TILE - 8, y1 = bay.y * TILE - 10;
        var bw = (bay.w || 2) * TILE + 16, bh = (bay.h || 1) * TILE + 20;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        roundRect(ctx, x1, y1, bw, bh, 8); ctx.stroke();
        ctx.setLineDash([]);
        // Tendine raccolte ai due angoli laterali del box
        ctx.fillStyle = cMain; roundRect(ctx, x1 - 2, y1 + 4, 8, bh - 8, 3); ctx.fill();
        ctx.fillStyle = cPleat; ctx.fillRect(x1, y1 + 6, 3, bh - 12);
        ctx.fillStyle = cMain; roundRect(ctx, x1 + bw - 6, y1 + 4, 8, bh - 8, 3); ctx.fill();
        ctx.fillStyle = cPleat; ctx.fillRect(x1 + bw - 3, y1 + 6, 3, bh - 12);
        if (bay.label) drawFloorLabel(bay.label, x1 + bw / 2, y1 - 3, cDark, '#ffffff');
      });
      ctx.restore();
    }

    // Insegna luminosa a parete + scritte di riconoscimento sul pavimento
    if (rm.zoneSign) {
      var zs = rm.zoneSign;
      ctx.save();
      // Insegna ospedaliera centrata sulla parete superiore
      var signW = 248, signX = (640 - signW) / 2, signY = 5;
      ctx.fillStyle = '#0f172a'; roundRect(ctx, signX, signY, signW, 21, 5); ctx.fill();
      ctx.strokeStyle = zs.accent || '#38bdf8'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = zs.textCol || '#f8fafc';
      ctx.font = 'bold 10.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(zs.wallTitle || rm.name, 320, signY + 14.5);

      // Scritta grande discreta sul pavimento per riconoscimento immediato
      if (zs.floorTitle) {
        var fy = (zs.floorY || 7.6) * TILE;
        ctx.fillStyle = zs.floorBg || 'rgba(2, 132, 199, 0.09)';
        roundRect(ctx, 185, fy - 18, 270, 34, 8); ctx.fill();
        ctx.strokeStyle = zs.floorBorder || 'rgba(2, 132, 199, 0.28)'; ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]); roundRect(ctx, 185, fy - 18, 270, 34, 8); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = zs.floorTextCol || '#0369a1';
        ctx.font = '900 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText(zs.floorTitle, 320, fy - 1);
        if (zs.floorSub) {
          ctx.font = 'bold 9.5px monospace';
          ctx.fillText(zs.floorSub, 320, fy + 11);
        }
      }
      ctx.restore();
    }
  }

  function drawDoorTile(d, isExterior, allDoors) {
    if (!isExterior) {
      var dx = d.x * TILE, dy = d.y * TILE, col = d.color || '#0284c7';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)'; roundRect(ctx, dx + 1, dy + 1, 30, 30, 6); ctx.fill();
      ctx.fillStyle = col; roundRect(ctx, dx + 3, dy + 3, 26, 26, 5); ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)'; roundRect(ctx, dx + 6, dy + 6, 20, 9, 2.5); ctx.fill();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)'; ctx.fillRect(dx + 7, dy + 19, 18, 2.5);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)'; ctx.lineWidth = 1; roundRect(ctx, dx + 3, dy + 3, 26, 26, 5); ctx.stroke();
      // Salta solo la seconda etichetta se esiste una porta gemella immediatamente prima con lo stesso label
      var isTwinSecond = Array.isArray(allDoors) && allDoors.some(function (o) {
        return o !== d && o.label === d.label && ((o.x === d.x - 1 && o.y === d.y) || (o.y === d.y - 1 && o.x === d.x));
      });
      if (!isTwinSecond) {
        var lx = Math.max(58, Math.min(582, dx + 16));
        var ly = d.y <= 1 ? (dy + 40) : (dy - 4);
        drawFloorLabel(d.label, lx, ly, col, '#ffffff');
      }
    } else if (d.toCampus) {
      if (d.x === 10) {
        var sdx = 9 * TILE, sdy = d.y * TILE;
        ctx.fillStyle = 'rgba(14, 165, 233, 0.85)'; roundRect(ctx, sdx + 4, sdy + 6, 56, 20, 6); ctx.fill();
        drawFloorLabel(d.label, 10 * TILE, sdy + 2, d.color || '#0ea5e9', '#ffffff');
      }
    } else if (d.x === 10) {
      drawFloorLabel(d.label, 10 * TILE, d.y * TILE + 28, d.color || '#38bdf8', '#ffffff');
    }
  }

  function drawPropItem(p) {
    var px = p.x * TILE, py = p.y * TILE;
    if (p.kind === 'tree') {
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 30, 15, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#78350f'; roundRect(ctx, px + 12, py + 17, 8, 14, 2); ctx.fill();
      ctx.fillStyle = '#92400e'; ctx.fillRect(px + 14, py + 18, 2, 12);
      ctx.fillStyle = '#14532d'; ctx.beginPath(); ctx.arc(px + 17, py + 14, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(px + 16, py + 11.5, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(px + 13, py + 8.5, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(px + 11, py + 6.5, 4.5, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'lamp') {
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 30, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.fillRect(px + 12, py + 27, 8, 3);
      ctx.fillStyle = '#334155'; ctx.fillRect(px + 14.5, py + 9, 3, 19);
      ctx.fillStyle = 'rgba(254,240,138,0.28)'; ctx.beginPath(); ctx.arc(px + 16, py + 8, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(px + 16, py + 8, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e293b'; roundRect(ctx, px + 11, py + 2, 10, 3, 1.5); ctx.fill();
    } else if (p.kind === 'flowerbed') {
      ctx.fillStyle = '#94a3b8'; roundRect(ctx, px - 2, py + 10, 66, 20, 7); ctx.fill();
      ctx.fillStyle = '#78350f'; roundRect(ctx, px, py + 12, 62, 16, 5); ctx.fill();
      ctx.fillStyle = '#15803d'; roundRect(ctx, px + 2, py + 13, 58, 14, 5); ctx.fill();
      ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(px + 12, py + 20, 3.2, 0, Math.PI * 2); ctx.arc(px + 38, py + 18, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(px + 25, py + 22, 3.2, 0, Math.PI * 2); ctx.arc(px + 50, py + 21, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(px + 19, py + 16, 2.2, 0, Math.PI * 2); ctx.arc(px + 44, py + 23, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'bench') {
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, px + 2, py + 26, 28, 4, 2); ctx.fill();
      ctx.fillStyle = '#334155'; ctx.fillRect(px + 4, py + 12, 3, 16); ctx.fillRect(px + 25, py + 12, 3, 16);
      ctx.fillStyle = '#92400e'; roundRect(ctx, px + 2, py + 12, 28, 5, 2); ctx.fill();
      ctx.fillStyle = '#b45309'; roundRect(ctx, px + 2, py + 18, 28, 6, 2); ctx.fill();
      ctx.fillStyle = '#d97706'; ctx.fillRect(px + 4, py + 19, 24, 1.5);
    } else if (p.kind === 'ambulance') {
      ctx.fillStyle = 'rgba(15,23,42,0.26)'; ctx.beginPath(); ctx.ellipse(px + 48, py + 56, 45, 7.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; roundRect(ctx, px + 4, py + 10, 88, 42, 8); ctx.fill();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 4, py + 34, 88, 6);
      ctx.fillStyle = '#facc15'; ctx.fillRect(px + 4, py + 32, 88, 2);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 24, py + 16, 4, 12); ctx.fillRect(px + 20, py + 20, 12, 4);
      ctx.fillStyle = '#38bdf8'; roundRect(ctx, px + 64, py + 15, 22, 15, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(px + 67, py + 17, 5, 11);
      ctx.fillStyle = '#fef08a'; ctx.fillRect(px + 89, py + 36, 4, 6);
      ctx.fillStyle = '#475569'; ctx.fillRect(px + 3, py + 45, 90, 4);
      var sirenRed = (tick % 24 < 12);
      ctx.fillStyle = sirenRed ? 'rgba(239,68,68,0.35)' : 'rgba(56,189,248,0.35)';
      ctx.beginPath(); ctx.arc(px + 47, py + 7, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sirenRed ? '#ef4444' : '#38bdf8'; roundRect(ctx, px + 40, py + 4, 14, 6, 3); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(px + 24, py + 52, 8, 0, Math.PI * 2); ctx.arc(px + 72, py + 52, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(px + 24, py + 52, 3.5, 0, Math.PI * 2); ctx.arc(px + 72, py + 52, 3.5, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'bed') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; roundRect(ctx, px + 2, py + 29, 28, 4.5, 2); ctx.fill();
      ctx.fillStyle = '#475569'; roundRect(ctx, px + 1, py + 1, 30, 30, 5); ctx.fill();
      ctx.fillStyle = '#334155'; roundRect(ctx, px + 1, py + 1, 30, 6, 4); ctx.fill();
      ctx.fillStyle = '#f8fafc'; roundRect(ctx, px + 3, py + 4, 26, 25, 3.5); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; roundRect(ctx, px + 7, py + 5.5, 18, 6.5, 2.5); ctx.fill();
      ctx.fillStyle = '#ffffff'; roundRect(ctx, px + 8, py + 6, 16, 5, 2); ctx.fill();
      ctx.fillStyle = '#0284c7'; roundRect(ctx, px + 4, py + 14, 24, 14, 3); ctx.fill();
      ctx.fillStyle = '#bae6fd'; ctx.fillRect(px + 4, py + 13.5, 24, 2.5);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(px + 1, py + 11, 2, 12); ctx.fillRect(px + 29, py + 11, 2, 12);
    } else if (p.kind === 'optable') {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.16)'; ctx.beginPath(); ctx.arc(px + 16, py + 16, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, px + 3, py + 27, 26, 4, 2); ctx.fill();
      ctx.fillStyle = '#475569'; roundRect(ctx, px + 2, py + 3, 28, 26, 4); ctx.fill();
      ctx.fillStyle = '#16a34a'; roundRect(ctx, px + 5, py + 6, 22, 20, 3); ctx.fill();
      ctx.strokeStyle = '#86efac'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 5, py + 14); ctx.lineTo(px + 27, py + 14); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(px - 1, py + 11, 3, 8); ctx.fillRect(px + 30, py + 11, 3, 8);
    } else if (p.kind === 'ecg') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 28, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.fillRect(px + 14, py + 23, 4, 5); ctx.fillRect(px + 10, py + 26, 12, 2.5);
      ctx.fillStyle = '#0f172a'; roundRect(ctx, px + 3, py + 3, 26, 21, 4); ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#05101a'; ctx.fillRect(px + 5, py + 5, 22, 14);
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 1.4; ctx.beginPath();
      var phase = (tick * 0.7) % 18;
      ctx.moveTo(px + 6, py + 12); ctx.lineTo(px + 6 + phase * 0.45, py + 12);
      ctx.lineTo(px + 8 + phase * 0.45, py + 7.5); ctx.lineTo(px + 10 + phase * 0.45, py + 16.5);
      ctx.lineTo(px + 12 + phase * 0.45, py + 12); ctx.lineTo(px + 26, py + 12); ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px + 6, py + 17, 10, 1.5);
      ctx.fillStyle = (tick % 30 < 15) ? '#4ade80' : '#166534'; ctx.beginPath(); ctx.arc(px + 25, py + 21, 1.4, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'crash') {
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, px + 4, py + 27, 24, 4, 2); ctx.fill();
      ctx.fillStyle = '#dc2626'; roundRect(ctx, px + 4, py + 5, 24, 23, 4); ctx.fill();
      ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.fillRect(px + 7, py + 9, 18, 3);
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(px + 9, py + 14.5, 14, 1.5); ctx.fillRect(px + 9, py + 19, 14, 1.5); ctx.fillRect(px + 9, py + 23.5, 14, 1.5);
      ctx.fillStyle = '#1e293b'; roundRect(ctx, px + 8, py + 1, 16, 6, 2); ctx.fill();
      ctx.fillStyle = '#22c55e'; ctx.fillRect(px + 10, py + 2.5, 6, 3); ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 18, py + 2.5, 4, 3);
    } else if (p.kind === 'trolley') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; roundRect(ctx, px + 4, py + 26, 24, 4, 2); ctx.fill();
      ctx.fillStyle = '#94a3b8'; roundRect(ctx, px + 3, py + 5, 26, 22, 4); ctx.fill();
      ctx.fillStyle = '#f1f5f9'; roundRect(ctx, px + 5, py + 7, 22, 18, 3); ctx.fill();
      ctx.fillStyle = '#38bdf8'; roundRect(ctx, px + 7, py + 9, 18, 5, 1.5); ctx.fill();
      ctx.fillStyle = '#ef4444'; roundRect(ctx, px + 7, py + 16, 6, 6, 1.5); ctx.fill();
      ctx.fillStyle = '#22c55e'; roundRect(ctx, px + 15, py + 16, 5, 6, 1.5); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.fillRect(px + 22, py + 16, 3, 6);
    } else if (p.kind === 'cabinet') {
      ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.fillRect(px + 4, py + 29, 24, 3);
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, px + 3, py + 2, 26, 28, 4); ctx.fill();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(px + 6, py + 5, 20, 10);
      ctx.fillStyle = '#0284c7'; ctx.fillRect(px + 8, py + 9, 3, 5); ctx.fillStyle = '#22c55e'; ctx.fillRect(px + 13, py + 8, 3, 6); ctx.fillStyle = '#f59e0b'; ctx.fillRect(px + 18, py + 10, 3, 4);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 16, py + 16); ctx.lineTo(px + 16, py + 29); ctx.stroke();
      ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 14.5, py + 19, 3, 8); ctx.fillRect(px + 12, py + 21.5, 8, 3);
    } else if (p.kind === 'screen') {
      ctx.fillStyle = 'rgba(15,23,42,0.16)'; ctx.fillRect(px + 11, py + 28, 10, 3);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, px + 10, py + 2, 12, 27, 3); ctx.fill();
      ctx.fillStyle = '#bae6fd'; ctx.fillRect(px + 12, py + 4, 8, 23);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(px + 12, py + 11); ctx.lineTo(px + 20, py + 11); ctx.moveTo(px + 12, py + 19); ctx.lineTo(px + 20, py + 19); ctx.stroke();
    } else if (p.kind === 'chair') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; roundRect(ctx, px + 7, py + 25, 18, 4, 2); ctx.fill();
      ctx.fillStyle = '#334155'; ctx.fillRect(px + 8, py + 23, 2.5, 4); ctx.fillRect(px + 21.5, py + 23, 2.5, 4);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, px + 7, py + 11, 18, 14, 4); ctx.fill();
      ctx.fillStyle = '#0369a1'; roundRect(ctx, px + 6.5, py + 7, 19, 6, 3); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px + 9, py + 13, 14, 2);
    } else if (p.kind === 'gel') {
      ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 29, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#64748b'; ctx.fillRect(px + 11, py + 26, 10, 3);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(px + 14.5, py + 12, 3, 15);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, px + 10.5, py + 5, 11, 11, 3); ctx.fill();
      ctx.fillStyle = '#7dd3fc'; roundRect(ctx, px + 12, py + 7, 8, 7, 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(px + 14, py + 3, 4, 2.5);
    } else if (p.kind === 'bin') {
      ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 29, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#eab308'; roundRect(ctx, px + 7, py + 9, 18, 19, 3.5); ctx.fill();
      ctx.fillStyle = '#1e293b'; roundRect(ctx, px + 7, py + 7, 18, 5, 2.5); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.fillRect(px + 10, py + 17, 12, 3);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 14, py + 16, 4, 5);
    } else if (p.kind === 'reception') {
      var dw = (p.w || 3) * TILE;
      ctx.fillStyle = 'rgba(15,23,42,0.24)'; roundRect(ctx, px + 2, py + 26, dw - 4, 6.5, 3); ctx.fill();
      ctx.fillStyle = '#0c4a6e'; roundRect(ctx, px, py + 4, dw, 24, 6); ctx.fill();
      ctx.fillStyle = '#92400e'; roundRect(ctx, px + 1, py + 12, dw - 2, 15, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      for (var sx = px + 8; sx < px + dw - 6; sx += 10) ctx.fillRect(sx, py + 13, 2, 13);
      ctx.fillStyle = '#e0f2fe'; roundRect(ctx, px + 2, py + 4, dw - 4, 5, 2.5); ctx.fill();
      ctx.fillStyle = '#1e293b'; roundRect(ctx, px + 10, py - 3, 18, 13, 2.5); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px + 12, py - 1, 14, 9);
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(px + 14, py + 1, 8, 2); ctx.fillRect(px + 14, py + 4, 10, 1.5);
      ctx.fillStyle = '#f8fafc'; roundRect(ctx, px + dw - 20, py + 1, 10, 7, 1.5); ctx.fill();
      ctx.fillStyle = '#0284c7'; ctx.fillRect(px + dw - 18, py + 2.5, 6, 2);
      if (p.label) drawFloorLabel(p.label, px + dw / 2, py + 32, '#38bdf8', '#e0f2fe');
    } else if (p.kind === 'plant') {
      ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 30, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9a3412'; roundRect(ctx, px + 9, py + 18, 14, 12, 3); ctx.fill();
      ctx.fillStyle = '#c2410c'; roundRect(ctx, px + 8, py + 16, 16, 4, 2); ctx.fill();
      ctx.fillStyle = '#14532d'; ctx.beginPath(); ctx.arc(px + 17, py + 14, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(px + 16, py + 12, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(px + 13.5, py + 9.5, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(px + 19, py + 10, 4, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'labbench') {
      var lw = (p.w || 2) * TILE;
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, px + 2, py + 26, lw - 4, 5, 2); ctx.fill();
      ctx.fillStyle = '#334155'; roundRect(ctx, px + 1, py + 10, lw - 2, 18, 4); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; roundRect(ctx, px, py + 5, lw, 9, 3); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(px + 2, py + 6, lw - 4, 2.5);
      // Portaprovette colorate sul bancone
      ctx.fillStyle = '#475569'; ctx.fillRect(px + 6, py + 2, 16, 5);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px + 8, py - 2, 2.5, 7);
      ctx.fillStyle = '#a855f7'; ctx.fillRect(px + 12.5, py - 3, 2.5, 8);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(px + 17, py - 1, 2.5, 6);
      // Vassoio campioni a destra
      if (lw >= 48) {
        ctx.fillStyle = '#0f172a'; roundRect(ctx, px + lw - 24, py + 1, 18, 10, 2); ctx.fill();
        ctx.fillStyle = '#06b6d4'; ctx.fillRect(px + lw - 22, py + 3, 14, 5);
      }
      ctx.fillStyle = '#64748b'; ctx.fillRect(px + 5, py + 17, lw - 10, 1.5);
      ctx.fillRect(px + 5, py + 22, lw - 10, 1.5);
    } else if (p.kind === 'microscope') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 28, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, px + 4, py + 13, 24, 15, 3); ctx.fill();
      ctx.fillStyle = '#f8fafc'; roundRect(ctx, px + 5, py + 11, 22, 6, 2); ctx.fill();
      // Base + stativo microscopio
      ctx.fillStyle = '#1e293b'; roundRect(ctx, px + 9, py + 13, 14, 4, 1.5); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(px + 19, py + 4, 3.5, 11);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(px + 11, py + 3, 9, 3.5);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px + 12.5, py + 6.5, 4, 4.5);
      ctx.fillStyle = (tick % 30 < 15) ? '#fde047' : '#38bdf8';
      ctx.fillRect(px + 12, py + 12, 6, 1.6);
    } else if (p.kind === 'beakers') {
      ctx.fillStyle = 'rgba(15,23,42,0.20)'; ctx.beginPath(); ctx.ellipse(px + 16, py + 28, 11, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#475569'; roundRect(ctx, px + 3, py + 14, 26, 14, 3); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; roundRect(ctx, px + 3, py + 11, 26, 6, 2); ctx.fill();
      // Beuta sinistra (ciano)
      ctx.fillStyle = '#06b6d4'; ctx.beginPath(); ctx.moveTo(px + 6, py + 14); ctx.lineTo(px + 14, py + 14); ctx.lineTo(px + 11.5, py + 6); ctx.lineTo(px + 8.5, py + 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1; ctx.stroke();
      // Beuta destra (viola)
      ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.moveTo(px + 17, py + 14); ctx.lineTo(px + 25, py + 14); ctx.lineTo(px + 22.5, py + 5); ctx.lineTo(px + 19.5, py + 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1; ctx.stroke();
      // Bollicine animate
      var bShift = (tick >> 2) % 6;
      ctx.fillStyle = '#ecfeff'; ctx.beginPath(); ctx.arc(px + 10, py + 11 - bShift * 0.7, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f5d0fe'; ctx.beginPath(); ctx.arc(px + 21, py + 10 - ((bShift + 3) % 6) * 0.7, 1.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'fumehood') {
      var fw = (p.w || 2) * TILE;
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; ctx.fillRect(px + 2, py + 28, fw - 4, 4);
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, px + 1, py + 1, fw - 2, 28, 4); ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.4; ctx.stroke();
      // Vetro di sicurezza + flusso laminare verticale animato
      ctx.fillStyle = '#0f172a'; ctx.fillRect(px + 4, py + 6, fw - 8, 14);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.28)'; ctx.fillRect(px + 5, py + 7, fw - 10, 12);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)'; ctx.lineWidth = 1;
      var flowY = (tick >> 1) % 10;
      for (var fx = px + 10; fx < px + fw - 8; fx += 10) {
        ctx.beginPath(); ctx.moveTo(fx, py + 7 + (flowY % 5)); ctx.lineTo(fx, py + 11 + (flowY % 5)); ctx.stroke();
      }
      ctx.fillStyle = (tick % 30 < 15) ? '#22c55e' : '#15803d';
      ctx.beginPath(); ctx.arc(px + fw - 7, py + 3.5, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#334155'; ctx.fillRect(px + 4, py + 22, fw - 8, 5);
      if (p.label) drawFloorLabel(p.label, px + fw / 2, py - 3, '#0ea5e9', '#e0f2fe');
    }
  }

  function drawBedPatientItem(bp, isUrg, isMissBed) {
    var bx = bp.x * TILE, by = bp.y * TILE;
    if (bp.empty) { drawFloorLabel('LETTO LIBERO', bx + 16, by - 4, '#38bdf8', '#e0f2fe'); return; }
    if (isUrg) {
      var pulse = 18 + Math.sin(tick * 0.22) * 4;
      ctx.save(); ctx.strokeStyle = 'rgba(239, 68, 68, 0.88)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(bx + 16, by + 16, pulse, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(bx + 16, by + 9, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = bp.hair || '#475569'; ctx.beginPath(); ctx.arc(bx + 16, by + 7, 5.2, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.fillRect(bx + 13.5, by + 9.2, 1.8, 1); ctx.fillRect(bx + 16.7, by + 9.2, 1.8, 1);
    var blanketCol = bp.bedStyle === 'or' ? '#15803d' : (bp.bedStyle === 'cast' ? '#3b82f6' : (bp.bedStyle === 'drain' ? '#db2777' : '#0284c7'));
    ctx.fillStyle = blanketCol; roundRect(ctx, bx + 4, by + 13.5, 24, 14.5, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(bx + 4.5, by + 13.5, 23, 2.2);
    ctx.fillStyle = 'rgba(15,23,42,0.12)'; ctx.fillRect(bx + 5, by + 22, 22, 1.5);
    if (bp.bedStyle === 'cast') {
      ctx.fillStyle = '#f8fafc'; roundRect(ctx, bx + 18, by + 17.5, 8, 9.5, 2); ctx.fill();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx + 18, by + 20.5); ctx.lineTo(bx + 26, by + 20.5); ctx.moveTo(bx + 18, by + 23.5); ctx.lineTo(bx + 26, by + 23.5); ctx.stroke();
    }
    if (bp.bedStyle === 'oxygen') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)'; roundRect(ctx, bx + 13, by + 9.5, 6, 3.5, 1.5); ctx.fill();
      ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + 19, by + 11.5); ctx.lineTo(bx + 24, by + 14); ctx.stroke();
    }
    if (bp.bedStyle === 'drain') {
      ctx.fillStyle = '#f43f5e'; roundRect(ctx, bx + 1.5, by + 19.5, 4.5, 7, 1.5); ctx.fill();
      ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + 4, by + 19.5); ctx.lineTo(bx + 8, by + 17); ctx.stroke();
    }
    ctx.fillStyle = '#64748b'; ctx.fillRect(bx + 27, by + 18, 6, 2);
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(bx + 29, by - 4, 2, 23);
    ctx.fillStyle = '#bae6fd'; roundRect(ctx, bx + 27, by - 3.5, 5.5, 7, 1.5); ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 0.8; ctx.stroke();
    if (tick % 28 < 14) { ctx.fillStyle = '#38bdf8'; ctx.fillRect(bx + 29, by + 4.5 + ((tick % 14) * 0.25), 2, 2); }
    if (isUrg) drawFloorLabel('🚨 URGENZA', bx + 16, by - 4, '#ef4444', '#fecaca');
    else if (isMissBed) drawTargetTorus(bx + 16, by + 16, 18, '🧪 PRELIEVO EGA');
  }

  function drawPcStation(pc, hasCce, isUrg, labelY) {
    var pcx = pc.x * TILE, pcy = pc.y * TILE;
    ctx.fillStyle = 'rgba(15,23,42,0.20)'; roundRect(ctx, pcx + 2, pcy + 26, 28, 4, 2); ctx.fill();
    ctx.fillStyle = '#334155'; roundRect(ctx, pcx + 2, pcy + 14, 28, 14, 3); ctx.fill();
    ctx.fillStyle = '#0f172a'; roundRect(ctx, pcx + 4, pcy + 3, 24, 16, 3.5); ctx.fill();
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = isUrg ? ((tick % 20 < 10) ? '#ef4444' : '#dc2626') : '#0369a1';
    ctx.fillRect(pcx + 6, pcy + 5, 20, 12);
    ctx.fillStyle = isUrg ? '#fef08a' : '#7dd3fc'; ctx.fillRect(pcx + 8, pcy + 7, 10, 2);
    ctx.fillStyle = isUrg ? '#fecaca' : '#bae6fd'; ctx.fillRect(pcx + 8, pcy + 11, 14, 1.5); ctx.fillRect(pcx + 8, pcy + 14, 9, 1.5);
    ctx.fillStyle = '#cbd5e1'; ctx.fillRect(pcx + 6, pcy + 21, 14, 3.5);
    ctx.fillStyle = '#e2e8f0'; roundRect(ctx, pcx + 22, pcy + 21, 3.5, 4, 1.5); ctx.fill();
    drawFloorLabel(hasCce ? 'Cartelle Cliniche' : 'PC', pcx + 16, typeof labelY === 'number' ? labelY : (pcy - 2), isUrg ? '#ef4444' : '#fbbf24', '#ffe066');
  }

  function drawCoffeeStation(coffee) {
    var cx = coffee.x * TILE, cy = coffee.y * TILE;
    ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, cx + 4, cy + 27, 24, 4, 2); ctx.fill();
    ctx.fillStyle = '#78350f'; roundRect(ctx, cx + 5, cy + 4, 22, 24, 4); ctx.fill();
    ctx.fillStyle = '#92400e'; ctx.fillRect(cx + 6, cy + 5, 20, 5);
    ctx.fillStyle = '#fbbf24'; roundRect(ctx, cx + 8, cy + 8, 16, 7, 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.fillRect(cx + 21, cy + 9.5, 2, 2);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(cx + 9, cy + 17, 14, 8);
    ctx.fillStyle = '#f8fafc'; roundRect(ctx, cx + 13, cy + 19, 6, 5, 1.5); ctx.fill();
    var sOff = (tick >> 2) % 8;
    ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.fillRect(cx + 12, cy - sOff, 2, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.fillRect(cx + 17, cy - ((sOff + 4) % 8), 2, 3.5);
  }

  function drawStretcher(st) {
    if (!st || !st.visible) return;
    var sx = Math.round(st.x), sy = Math.round(st.y);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)'; ctx.beginPath(); ctx.ellipse(sx + 16, sy + 27, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#475569'; roundRect(ctx, sx + 1, sy + 7, 30, 18, 4); ctx.fill();
    ctx.fillStyle = '#f8fafc'; roundRect(ctx, sx + 3, sy + 9, 26, 14, 3); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.fillRect(sx + 4, sy + 24, 4, 3); ctx.fillRect(sx + 24, sy + 24, 4, 3);
    if (st.hasPatient) {
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(sx + 8, sy + 16, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = st.hair || '#475569'; ctx.beginPath(); ctx.arc(sx + 7, sy + 14.5, 4.2, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = st.bedStyle === 'or' ? '#15803d' : (st.bedStyle === 'cast' ? '#3b82f6' : (st.bedStyle === 'drain' ? '#db2777' : '#0284c7'));
      roundRect(ctx, sx + 12, sy + 10, 16, 12, 3); ctx.fill();
    }
    ctx.restore();
  }

  function drawSeqBubble(ent) {
    if (!ent || !ent.visible || !ent.bubble) return;
    drawFloorLabel(ent.bubble, Math.round(ent.x) + 16, Math.round(ent.y) - 6, ent.bubbleColor || '#38bdf8', '#ffffff');
  }

  function drawUrgencySequence() {
    var seq = activeUrgencySeq;
    if (!seq || seq.room !== state.room) return;
    // Ordine di profondità Y: entità in alto prima della barella, così il paziente sulla barella resta sempre ben visibile!
    var docMoving = (seq.phase !== 'doc_thanks' && seq.phase !== 'doc_call_oss' && seq.phase !== 'doc_oss_load' && seq.phase !== 'doc_debrief_open' && seq.phase !== 'doc_oss_return_transfer' && seq.phase !== 'doc_oss_return_pause');
    var ossMoving = (seq.phase !== 'doc_oss_load' && seq.phase !== 'doc_oss_return_transfer');
    if (seq.doc && seq.doc.visible && (seq.phase === 'doc_oss_return_enter' || seq.phase === 'doc_oss_return_transfer')) {
      drawChar(Math.round(seq.doc.x), Math.round(seq.doc.y), seq.doc.style, seq.doc.dir, docMoving ? tick : 0);
      drawSeqBubble(seq.doc);
      if (seq.stretcher && seq.stretcher.visible) drawStretcher(seq.stretcher);
      if (seq.oss && seq.oss.visible) {
        drawChar(Math.round(seq.oss.x), Math.round(seq.oss.y), seq.oss.style, seq.oss.dir, ossMoving ? tick : 0);
        drawSeqBubble(seq.oss);
      }
      return;
    }
    if (seq.stretcher && seq.stretcher.visible) drawStretcher(seq.stretcher);
    if (seq.oss && seq.oss.visible) {
      drawChar(Math.round(seq.oss.x), Math.round(seq.oss.y), seq.oss.style, seq.oss.dir, ossMoving ? tick : 0);
      drawSeqBubble(seq.oss);
    }
    if (seq.rescuer1 && seq.rescuer1.visible) { drawChar(Math.round(seq.rescuer1.x), Math.round(seq.rescuer1.y), 'rescuer', seq.rescuer1.dir, tick); drawSeqBubble(seq.rescuer1); }
    if (seq.rescuer2 && seq.rescuer2.visible) { drawChar(Math.round(seq.rescuer2.x), Math.round(seq.rescuer2.y), 'rescuer', seq.rescuer2.dir, tick); }
    if (seq.doc && seq.doc.visible) {
      drawChar(Math.round(seq.doc.x), Math.round(seq.doc.y), seq.doc.style, seq.doc.dir, docMoving ? tick : 0);
      drawSeqBubble(seq.doc);
    }
  }

  function renderWorld() {
    if (!ctx || !activePack) return;
    var rm = activePack.rooms[state.room]; if (!rm) return;
    var rect = canvas.getBoundingClientRect();
    var cw = rect.width || cam.w || 640, ch = rect.height || cam.h || 448;
    if (Math.abs(cw - cam.w) > 1 || Math.abs(ch - cam.h) > 1) resizeCanvas();

    var isMobile = window.innerWidth < 768;
    var zoom = isMobile ? Math.max(cw / 420, ch / 340) : Math.min(cw / 640, ch / 448);
    if (!isFinite(zoom) || zoom <= 0) zoom = 1;
    var viewW = cw / zoom, viewH = ch / zoom;
    var ox = state.px + 16 - viewW / 2, oy = state.py + 16 - viewH / 2;
    if (viewW < 640) ox = Math.max(0, Math.min(640 - viewW, ox)); else ox = (640 - viewW) / 2;
    if (viewH < 448) oy = Math.max(0, Math.min(448 - viewH, oy)); else oy = (448 - viewH) / 2;
    cam.zoom = zoom; cam.ox = ox; cam.oy = oy;

    ctx.save();
    ctx.fillStyle = '#090e1a'; ctx.fillRect(0, 0, cw, ch);
    ctx.scale(zoom, zoom); ctx.translate(-ox, -oy);

    if (rm.isExterior) drawExteriorModern(activePack.exteriorTitle || activePack.title.toUpperCase());
    else if (rm.isRoundabout) drawRoundaboutBg(rm);
    else drawRoomBase(rm, state.room);

    rm.doors.forEach(function (d) { drawDoorTile(d, rm.isExterior, rm.doors); });
    rm.props.forEach(drawPropItem);

    (runtimeBeds[state.room] || []).forEach(function (bp, idx) {
      var isUrg = activeUrgency && activeUrgency.room === state.room && activeUrgency.bedIdx === idx;
      var isMissBed = activeMission && activeMission.wardId === state.room && activeMission.bedIdx === idx && !activeMission.sampleCollected;
      drawBedPatientItem(bp, isUrg, isMissBed);
      if (!isUrg && !isMissBed && rm.orLab && activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg) {
        drawTargetTorus(bp.x * TILE + 16, bp.y * TILE + 16, 22, '🚨 INTERVENTO S.O.');
      }
    });

    if (rm.pc) {
      var pcUrg = activeUrgency && activeUrgency.room === state.room;
      drawPcStation(rm.pc, !!(runtimeCce[state.room] && runtimeCce[state.room].length), pcUrg, rm.pc.y * TILE - 2);
    }
    if (rm.labStation) {
      var lx = rm.labStation.x * TILE, ly = rm.labStation.y * TILE;
      var isLabAlert = activeLabAlert && activeLabAlert.room === state.room && !activeLabAlert.isEcg;
      var blinkAlert = isLabAlert && (tick % 20 < 10);
      var lCol = blinkAlert ? '#ef4444' : (rm.labStation.color || '#22c55e');
      if (isLabAlert) drawTargetTorus(lx + 16, ly + 16, 18, '');
      // Base scrivania + monitor dedicato stile ECG
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, lx + 2, ly + 26, 28, 4, 2); ctx.fill();
      ctx.fillStyle = '#334155'; roundRect(ctx, lx + 3, ly + 20, 26, 7, 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; roundRect(ctx, lx + 3, ly + 2, 26, 20, 4); ctx.fill();
      ctx.strokeStyle = isLabAlert ? (blinkAlert ? '#ef4444' : '#f59e0b') : lCol; ctx.lineWidth = isLabAlert ? 2 : 1.5; ctx.stroke();
      ctx.fillStyle = isLabAlert ? '#1f0b10' : '#05101a'; ctx.fillRect(lx + 5, ly + 5, 22, 13);
      // Traccia/indicatore live sul monitor dedicato
      ctx.strokeStyle = isLabAlert ? '#fb7185' : lCol; ctx.lineWidth = 1.5; ctx.beginPath();
      var lp = (tick * 0.75) % 16;
      ctx.moveTo(lx + 6, ly + 12); ctx.lineTo(lx + 6 + lp * 0.45, ly + 12);
      ctx.lineTo(lx + 8 + lp * 0.45, ly + 7.5); ctx.lineTo(lx + 10 + lp * 0.45, ly + 15.5);
      ctx.lineTo(lx + 12 + lp * 0.45, ly + 12); ctx.lineTo(lx + 26, ly + 12); ctx.stroke();
      // Tastiera / LED di stato sul bancone del monitor
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(lx + 6, ly + 22, 11, 3);
      ctx.fillStyle = isLabAlert ? '#ef4444' : lCol; ctx.fillRect(lx + 19, ly + 22, 3, 3);
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(lx + 23, ly + 22, 3, 3);
      drawFloorLabel(
        isLabAlert ? ('🚨 ' + (rm.labStation.shortLabel || 'LAB')) : (rm.labStation.shortLabel || 'LAB'),
        lx + 16, ly - 15,
        isLabAlert ? '#ef4444' : (rm.labStation.color || '#22c55e'),
        '#ffffff'
      );
    }
    if (rm.ecgTrainer) {
      var ex = rm.ecgTrainer.x * TILE, ey = rm.ecgTrainer.y * TILE;
      var isEcgAlert = activeLabAlert && activeLabAlert.room === state.room && activeLabAlert.isEcg;
      var blinkEcg = isEcgAlert && (tick % 20 < 10);
      if (isEcgAlert) drawTargetTorus(ex + 16, ey + 16, 18, '');
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, ex + 2, ey + 26, 28, 4, 2); ctx.fill();
      ctx.fillStyle = '#064e3b'; roundRect(ctx, ex + 3, ey + 3, 26, 24, 4); ctx.fill();
      ctx.strokeStyle = isEcgAlert ? (blinkEcg ? '#ef4444' : '#f59e0b') : '#22c55e'; ctx.lineWidth = isEcgAlert ? 2 : 1.2; ctx.stroke();
      ctx.fillStyle = '#05101a'; ctx.fillRect(ex + 5, ey + 6, 22, 13);
      ctx.strokeStyle = isEcgAlert ? '#fb7185' : '#4ade80'; ctx.lineWidth = 1.5; ctx.beginPath();
      var ep = (tick * 0.8) % 16;
      ctx.moveTo(ex + 6, ey + 13); ctx.lineTo(ex + 6 + ep * 0.45, ey + 13);
      ctx.lineTo(ex + 8 + ep * 0.45, ey + 8); ctx.lineTo(ex + 10 + ep * 0.45, ey + 17);
      ctx.lineTo(ex + 12 + ep * 0.45, ey + 13); ctx.lineTo(ex + 26, ey + 13); ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(ex + 6, ey + 21, 8, 2.5);
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(ex + 16, ey + 21, 4, 2.5);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(ex + 22, ey + 21, 4, 2.5);
      drawFloorLabel(isEcgAlert ? '🚨 ECG LAB' : 'ECG LAB', ex + 16, ey - 15, isEcgAlert ? '#ef4444' : '#22c55e', '#ffffff');
    }
    if (rm.egaMachine) {
      var needEga = activeMission && activeMission.sampleCollected && !activeMission.analyzed;
      var gx = rm.egaMachine.x * TILE, gy = rm.egaMachine.y * TILE;
      if (needEga) drawTargetTorus(gx + 16, gy + 16, 18, '');
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; roundRect(ctx, gx + 3, gy + 26, 26, 4, 2); ctx.fill();
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, gx + 4, gy + 4, 24, 24, 4); ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#0f172a'; roundRect(ctx, gx + 6, gy + 6, 20, 11, 2); ctx.fill();
      ctx.fillStyle = needEga ? ((tick % 20 < 10) ? '#f59e0b' : '#fbbf24') : '#38bdf8'; ctx.fillRect(gx + 8, gy + 8, 12, 3);
      ctx.fillStyle = '#4ade80'; ctx.fillRect(gx + 8, gy + 13, 15, 2);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(gx + 7, gy + 20, 9, 4);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(gx + 19, gy + 19, 6, 7);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(gx + 20, gy + 21, 4, 1); ctx.fillRect(gx + 20, gy + 23.5, 4, 1);
      drawFloorLabel(needEga ? '🔬 ANALIZZA EGA' : 'EGA/ESAMI', gx + 16, gy - 2, needEga ? '#ef4444' : '#38bdf8', '#ffffff');
    }
    if (rm.coffee) drawCoffeeStation(rm.coffee);

    rm.npcs.forEach(function (n) {
      if (activeUrgencySeq && activeUrgencySeq.room === state.room && activeUrgencySeq.hideWardNpcId === n.id) return;
      var ds = doctorNpcState['npc_' + n.id];
      var nx = (ds && ds.mode !== 'idle') ? Math.round(ds.x) : n.x * TILE;
      var ny = (ds && ds.mode !== 'idle') ? Math.round(ds.y) : n.y * TILE;
      var hasRep = activeMission && activeMission.wardId === state.room && activeMission.analyzed && !n.isGuide;
      if (hasRep) drawTargetTorus(nx + 16, ny + 16, 18, '📋 REFERTO');
      drawChar(nx, ny, n.style, (ds && ds.mode !== 'idle') ? ds.dir : 'down', (ds && (ds.mode === 'to_player' || ds.mode === 'returning')) ? tick : 0);
      if (ds && ds.mode !== 'idle' && ds.bubble) {
        ctx.fillStyle = ds.bubble === '!' ? '#ef4444' : '#22c55e'; roundRect(ctx, nx + 9, ny - 15, 14, 13, 3); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ds.bubble, nx + 16, ny - 5); return;
      }
      if (n.isGuide) {
        var fy = Math.sin(tick * 0.1) * 2;
        ctx.fillStyle = '#38bdf8'; roundRect(ctx, nx + 10, ny - 14 + fy, 12, 12, 3); ctx.fill();
        ctx.fillStyle = '#082f49'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('i', nx + 16, ny - 4 + fy); return;
      }
      var remCount = n.isBoss ? pickUnmasteredQuestions(n.qs || []).length : pickUnmasteredQuestions(n.isLode ? (n.qs || []) : getWardPool(state.room)).length;
      var done = remCount === 0;
      ctx.fillStyle = hasRep ? '#f59e0b' : (done ? '#22c55e' : '#fbbf24');
      roundRect(ctx, nx + 10, ny - 13, 12, 12, 3); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(hasRep ? '?' : (done ? '✓' : '!'), nx + 16, ny - 4);
    });

    (runtimeStaff[state.room] || []).forEach(function (a) {
      var ds = doctorNpcState['amb_' + a.id];
      var ax = (ds && ds.mode !== 'idle') ? Math.round(ds.x) : Math.round(a.x);
      var ay = (ds && ds.mode !== 'idle') ? Math.round(ds.y) : Math.round(a.y);
      var adir = (ds && ds.mode !== 'idle') ? ds.dir : a.dir;
      var amov = (ds && ds.mode === 'explaining') ? 0 : tick;
      drawChar(ax, ay, a.style, adir, amov);
      if (ds && ds.mode !== 'idle' && ds.bubble) {
        ctx.fillStyle = ds.bubble === '!' ? '#ef4444' : '#22c55e'; roundRect(ctx, ax + 9, ay - 15, 14, 13, 3); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ds.bubble, ax + 16, ay - 5);
      }
    });

    (runtimeRoaming[state.room] || []).forEach(function (rp) {
      drawChar(Math.round(rp.x), Math.round(rp.y), rp.style, rp.dir, rp.state === 'at_doc' || rp.state === 'talking' ? 0 : tick);
      if (rp.bubble) {
        ctx.fillStyle = rp.bubble === '?' ? '#ef4444' : (rp.bubble === '♥' ? '#ec4899' : '#fbbf24');
        roundRect(ctx, Math.round(rp.x) + 9, Math.round(rp.y) - 14, 14, 13, 3); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(rp.bubble, Math.round(rp.x) + 16, Math.round(rp.y) - 4);
      }
    });

    drawUrgencySequence();
    drawChar(state.px, state.py, 'player', state.dir, (keys.up || keys.down || keys.left || keys.right || walkTarget) ? tick : 0);

    // Lampada scialitica sospesa sul tavolo operatorio (disegnata sopra il piano centrale con alone luminoso)
    (rm.props || []).forEach(function (p) {
      if (p.kind !== 'scialitica') return;
      var sx = p.x * TILE + 16, sy = p.y * TILE + 16;
      ctx.save();
      var cone = ctx.createRadialGradient(sx, sy + 18, 6, sx, sy + 18, 46);
      cone.addColorStop(0, 'rgba(254, 249, 195, 0.36)');
      cone.addColorStop(1, 'rgba(254, 249, 195, 0)');
      ctx.fillStyle = cone; ctx.beginPath(); ctx.arc(sx, sy + 18, 46, 0, Math.PI * 2); ctx.fill();
      // Braccio articolato a soffitto
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx - 22, sy - 28); ctx.lineTo(sx - 8, sy - 14); ctx.lineTo(sx, sy - 4); ctx.stroke();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx - 22, sy - 28); ctx.lineTo(sx - 8, sy - 14); ctx.lineTo(sx, sy - 4); ctx.stroke();
      // Cupola lampada scialitica + 5 LED chirurgici
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(sx, sy - 4, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(sx, sy - 4, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(sx, sy - 4, 3, 0, Math.PI * 2); ctx.fill();
      for (var li = 0; li < 5; li++) {
        var la = (li / 5) * Math.PI * 2 + tick * 0.01;
        ctx.beginPath(); ctx.arc(sx + Math.cos(la) * 6.5, sy - 4 + Math.sin(la) * 6.5, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });

    // Easter Egg Urologia: Cappello + spruzzo liquido bianco + 12 uccellini in volo (stesso stile 2.5D pixel-art!)
    if (state.room === 'ch_uro' && uroEasterEgg.hatTimer > 0) {
      var hx = state.px + 16;
      var hy = state.py - 2 + Math.sin(tick * 0.25) * 1.4;
      ctx.save();
      // Base del cappello (due sfere laterali cartoon)
      ctx.fillStyle = '#f4a29e'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(hx - 5.5, hy + 2, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(hx + 5.5, hy + 2, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Fusto verticale del cappello
      ctx.fillStyle = '#f8b4b4';
      roundRect(ctx, hx - 4.2, hy - 14, 8.4, 15, 3.5); ctx.fill(); ctx.stroke();
      // Punta arrotondata (glande cartoon)
      ctx.fillStyle = '#f472b6';
      ctx.beginPath(); ctx.arc(hx, hy - 14.5, 5.2, Math.PI, Math.PI * 2); ctx.lineTo(hx + 5.2, hy - 12); ctx.lineTo(hx - 5.2, hy - 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.ellipse(hx - 1.5, hy - 16, 1.5, 0.9, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (state.room === 'ch_uro' && uroEasterEgg.drops.length) {
      ctx.save();
      uroEasterEgg.drops.forEach(function (d) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }
    if (state.room === 'ch_uro' && uroEasterEgg.birdsTimer > 0 && uroEasterEgg.birds.length) {
      ctx.save();
      uroEasterEgg.birds.forEach(function (b) {
        var flap = Math.sin(tick * 0.45 + b.phase) * 5;
        var dirFlip = b.vx < 0 ? -1 : 1;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.scale(dirFlip * b.scale, b.scale);
        // Ali bianche svolazzanti
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(-1, -4 + flap * 0.5, 5.5, 2.8, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Piccolo corpo cartoon stile cappello + occhietto
        ctx.fillStyle = '#f4a29e'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(-6, -2.5, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(-6, 2.5, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f8b4b4';
        roundRect(ctx, -5, -3.2, 10, 6.4, 2.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f472b6';
        ctx.beginPath(); ctx.arc(5.2, 0, 3.4, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.fillRect(3.2, -1.5, 1.5, 1.5);
        ctx.restore();
      });
      ctx.restore();
    }
    ctx.restore();
  }

  /* =========================================================================
     13. LOOP PRINCIPALE & INIZIALIZZAZIONE
     ========================================================================= */
  function loop(now) {
    if (!lastTime) lastTime = now;
    var dt = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
    lastTime = now;
    tick += 1;

    if (!inGame || document.getElementById('lookModal').classList.contains('show')) {
      renderPreviewCanvases();
    }
    if (inGame && activePack && !isAnyModalOpen()) {
      var spd = 2.6 * (dt * 60), dx = 0, dy = 0;
      if (keys.up) { dy = -spd; state.dir = 'up'; walkTarget = null; }
      else if (keys.down) { dy = spd; state.dir = 'down'; walkTarget = null; }
      else if (keys.left) { dx = -spd; state.dir = 'left'; walkTarget = null; }
      else if (keys.right) { dx = spd; state.dir = 'right'; walkTarget = null; }
      else if (walkTarget) {
        var vx = walkTarget.x - state.px, vy = walkTarget.y - state.py, dist = Math.hypot(vx, vy);
        if (dist < 4) walkTarget = null;
        else { dx = (vx / dist) * spd; dy = (vy / dist) * spd; }
      }
      movePlayer(dx, dy);
      updateCrowd(dt);
      updateUrgencySequence(dt);

      // Aggiorna timer & fisica Easter Egg Urologia
      if (state.room === 'ch_uro') {
        if (uroEasterEgg.hatTimer > 0) {
          uroEasterEgg.hatTimer = Math.max(0, uroEasterEgg.hatTimer - dt);
        }
        if (uroEasterEgg.drops.length) {
          var nextDrops = [];
          uroEasterEgg.drops.forEach(function (d) {
            d.x += d.vx * (dt * 60);
            d.y += d.vy * (dt * 60);
            d.vy += 0.14 * (dt * 60);
            d.life -= dt;
            if (d.life > 0) nextDrops.push(d);
          });
          uroEasterEgg.drops = nextDrops;
        }
        if (uroEasterEgg.birdsTimer > 0) {
          uroEasterEgg.birdsTimer = Math.max(0, uroEasterEgg.birdsTimer - dt);
          uroEasterEgg.birds.forEach(function (b) {
            b.x += b.vx * (dt * 60);
            b.y += (b.vy + Math.sin(tick * 0.14 + b.phase) * 0.45) * (dt * 60);
            if (b.x < TILE + 8 || b.x > (COLS - 1) * TILE - 8) b.vx = -b.vx;
            if (b.y < TILE + 12 || b.y > (ROWS - 1) * TILE - 12) b.vy = -b.vy;
            b.x = Math.max(TILE + 8, Math.min((COLS - 1) * TILE - 8, b.x));
            b.y = Math.max(TILE + 12, Math.min((ROWS - 1) * TILE - 12, b.y));
          });
          if (uroEasterEgg.birdsTimer <= 0) uroEasterEgg.birds = [];
        }
      }

      var rm = activePack.rooms[state.room];
      if (!activeUrgency && !activeUrgencySeq && !activeDocFollowUp) {
        if (rm && rm.ecgTrainer && activePack.hasEcgLab && !activeLabAlert) {
          ecgPromptTimer += dt;
          if (ecgPromptTimer >= 16) { ecgPromptTimer = 0; popupEcgPrompt(); }
        }
        var activeLabObj = rm ? (rm.labStation || rm.orLab) : null;
        if (activeLabObj && !activeLabAlert) {
          var wLabs = (activePack.wardLabs && activePack.wardLabs[state.room]) ? activePack.wardLabs[state.room] : [];
          var remLabs = wLabs.filter(function (c) { return state.completedLabIds.indexOf(c.id) === -1; });
          if (remLabs.length > 0) {
            labPromptTimer += dt;
            if (labPromptTimer >= 14) { labPromptTimer = 0; popupWardLabPrompt(activeLabObj); }
          }
        }
        if (activePack.urgencies && activePack.urgencies[state.room]) {
          if (getAvailableUrgencies(state.room).length > 0) {
            urgencyTimer += dt;
            if (urgencyTimer >= 6 && Math.random() < 0.05) triggerUrgencyForRoom(state.room, false);
            else if (urgencyTimer >= 12) triggerUrgencyForRoom(state.room, false);
          }
          if (activePack.hasEga && rm && rm.egaMachine && !activeMission) {
            missionPromptTimer += dt;
            var egaThr = (rm.ecgTrainer || rm.labStation || rm.orLab) ? 24 : 11;
            if (missionPromptTimer >= egaThr && Math.random() < 0.03) {
              missionPromptTimer = 0; popupEgaMissionPrompt();
            }
          }
        }
      }
      renderWorld();
      updateProximityBanner();
    }
    window.requestAnimationFrame(loop);
  }

  function init() {
    domReady = true;
    canvas = document.getElementById('gameCanvas');
    ctx = canvas ? canvas.getContext('2d') : null;

    renderSubjectCards();
    renderCustomizer('startCustomizer');
    renderCustomizer('modalCustomizer');

    document.getElementById('btnSubjects').onclick = returnToSubjects;
    document.getElementById('btnMode').onclick = function () {
      state.studyMode = !state.studyMode; sfxBlip(); saveState();
      showToast(state.studyMode ? 'MODO: STUDIO attivo' : 'MODO: ESAME attivo');
    };
    document.getElementById('btnDex').onclick = function () { openDex('schede'); };
    document.getElementById('btnAudio').onclick = function () { state.audioOn = !state.audioOn; saveState(); if (state.audioOn) sfxBlip(); };

    var proxBannerEl = document.getElementById('proximityBanner');
    var proxBtnEl = document.getElementById('proxActionBtn');
    if (proxBannerEl) proxBannerEl.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    if (proxBtnEl) {
      proxBtnEl.addEventListener('pointerdown', triggerProximityAction);
      proxBtnEl.addEventListener('click', triggerProximityAction);
    }

    document.getElementById('btnA').onclick = function () {
      if (document.getElementById('explainModal').classList.contains('show')) {
        var cont = document.getElementById('btnExplainContinue');
        if (cont && cont.onclick) cont.onclick(); else window.closeModal('explainModal');
      } else triggerProximityAction();
    };
    document.getElementById('btnB').onclick = function () {
      ['pcModal', 'dexModal', 'dialogueModal', 'lookModal', 'percorsoModal'].forEach(function (id) { window.closeModal(id); });
    };
    document.getElementById('btnHint').onclick = function () { document.getElementById('hintBox').classList.toggle('show'); };
    document.getElementById('btnExplainContinue').onclick = function () {
      if (activeBattle) advanceBattle(); else window.closeModal('explainModal');
    };
    document.querySelectorAll('.dex-tab').forEach(function (t) {
      t.onclick = function () { activeDexTab = t.getAttribute('data-tab'); renderDex(); };
    });
    document.getElementById('btnConfirmReset').onclick = function () {
      if (!activePack) return;
      state = defaultSubjectState(activePack);
      state.room = activePack.startRoom;
      saveState();
      window.closeModal('resetModal'); window.closeModal('dexModal');
      showToast('Tutti i progressi di ' + activePack.title + ' sono stati azzerati (domande e urgenze sbloccate).');
    };

    document.querySelectorAll('.dpad-btn').forEach(function (btn) {
      var dir = btn.getAttribute('data-dir'), setP = function (v) { keys[dir] = v; btn.classList.toggle('pressed', v); };
      btn.addEventListener('pointerdown', function (e) { e.preventDefault(); setP(true); });
      btn.addEventListener('pointerup', function () { setP(false); });
      btn.addEventListener('pointerleave', function () { setP(false); });
      btn.addEventListener('pointercancel', function () { setP(false); });
    });
    if (canvas) {
      canvas.addEventListener('pointerdown', function (e) {
        if (!inGame || isAnyModalOpen()) return;
        var rect = canvas.getBoundingClientRect();
        var sx = e.clientX - rect.left, sy = e.clientY - rect.top;
        var wx = (sx / cam.zoom) + cam.ox;
        var wy = (sy / cam.zoom) + cam.oy;
        // Clic sul cappello dell'Easter Egg in Urologia!
        if (state.room === 'ch_uro' && uroEasterEgg.hatTimer > 0) {
          if (wx >= state.px - 6 && wx <= state.px + 38 && wy >= state.py - 28 && wy <= state.py + 14) {
            triggerUroHatBurst();
            return;
          }
        }
        walkTarget = {
          x: Math.max(TILE, Math.min((COLS - 2) * TILE, wx - 16)),
          y: Math.max(TILE, Math.min((ROWS - 2) * TILE, wy - 16))
        };
      });
    }
    window.addEventListener('keydown', function (e) {
      if (!inGame) return;
      var k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') keys.up = true;
      else if (k === 'arrowdown' || k === 's') keys.down = true;
      else if (k === 'arrowleft' || k === 'a') keys.left = true;
      else if (k === 'arrowright' || k === 'd') keys.right = true;
      else if (k === 'x' && !isAnyModalOpen()) openDex('schede');
      else if (k === 'escape') { ['pcModal', 'dexModal', 'dialogueModal', 'resetModal', 'lookModal', 'percorsoModal'].forEach(function (id) { window.closeModal(id); }); }
      else if ((k === ' ' || k === 'enter' || k === 'z') && !isAnyModalOpen()) { e.preventDefault(); triggerProximityAction(); }
    });
    window.addEventListener('keyup', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') keys.up = false;
      else if (k === 'arrowdown' || k === 's') keys.down = false;
      else if (k === 'arrowleft' || k === 'a') keys.left = false;
      else if (k === 'arrowright' || k === 'd') keys.right = false;
    });

    window.requestAnimationFrame(loop);
  }

  // Espone helper interni per test automatici diagnostici
  window.TIROCINIO._debug = function () {
    return {
      getState: function () { return state; },
      getActivePack: function () { return activePack; },
      getRuntimeRoaming: function () { return runtimeRoaming; },
      getRuntimeStaff: function () { return runtimeStaff; },
      getActiveDocFollowUp: function () { return activeDocFollowUp; },
      getActiveUrgency: function () { return activeUrgency; },
      findDoctorForRoom: findDoctorForRoom,
      getAvailableUrgencies: getAvailableUrgencies,
      pickUnmasteredQuestions: pickUnmasteredQuestions,
      recordQuestionOutcome: recordQuestionOutcome,
      recordUrgencyCompleted: recordUrgencyCompleted,
      triggerUrgencyForRoom: triggerUrgencyForRoom,
      renderWorld: renderWorld
    };
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
