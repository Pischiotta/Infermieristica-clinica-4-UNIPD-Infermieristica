(function () {
  'use strict';

  function rr(c, x, y, w, h, r) {
    var rad = Math.min(r || 6, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function drawGridBg(c, w, h, bg, gridCol) {
    c.fillStyle = bg || '#050e1c';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = gridCol || 'rgba(56,189,248,0.08)';
    c.lineWidth = 1;
    for (var gx = 0; gx <= w; gx += 20) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, h); c.stroke(); }
    for (var gy = 0; gy <= h; gy += 20) { c.beginPath(); c.moveTo(0, gy); c.lineTo(w, gy); c.stroke(); }
  }

  function mountInteractiveStage(opts) {
    var host = opts.container;
    var type = opts.type;
    var cs = opts.cs || {};
    var sfxBlip = opts.sfxBlip || function () {};
    var sfxOk = opts.sfxOk || function () {};
    var sfxErr = opts.sfxErr || function () {};
    var isReview = !!opts.isReview;

    if (!host) return function () {};

    var rafId = 0;
    var frame = 0;
    var alive = true;

    // Stato interattivo per ciascun minigioco grafico
    var st = {
      // stoma
      cutMm: (typeof opts.initialSlider === 'number') ? opts.initialSlider : ((cs.stomaMm || 28) + 4),
      plaqueApplied: isReview,
      // sala TOF
      tofTriggered: isReview,
      tofAnim: isReview ? 1 : 0,
      // shock
      selectedGauge: isReview ? 0 : 3,
      drops: [],
      // eras
      selectedEraIdx: isReview ? 1 : 0,
      // orto 5P
      inspectedOrto: isReview ? { 0: true, 1: true, 2: true, 3: true } : {},
      castOpened: isReview,
      // seno
      armTested: isReview ? ((cs.opSide || 'DX') === 'DX' ? 'SX' : 'DX') : '',
      redonChecked: isReview,
      // stroke
      fastTested: isReview,
      pumpStopped: isReview && (cs.q || '').indexOf('Interrompi') !== -1,
      // glico
      dropApplied: isReview,
      glicoProgress: isReview ? 1 : 0,
      // dialisi
      favListened: isReview,
      // epato
      epatoTested: isReview,
      // pneumo
      cuffMmHg: (typeof opts.initialSlider === 'number') ? opts.initialSlider : (cs.cuffMmHg || 20),
      venturiIdx: isReview ? 1 : 4,
      // uro
      irrigMl: (typeof opts.initialSlider === 'number') ? opts.initialSlider : (cs.irrigMl || 2000),
      pinzAlert: false,
      // chir
      chirTest: isReview ? 0 : -1,
      // trauma
      rxMode: isReview ? 'RMN' : 'RX',
      scanX: 0,
      // sala_ch
      undockStep: isReview ? 5 : 0,
      clampedOrder: isReview ? ['A', 'V'] : [],
      orHotspot: isReview ? 0 : -1,
      // preop_ch
      preopChecks: isReview ? { 0: true, 1: true, 2: true, 3: true } : {},
      preopPos: isReview ? 'flank' : 'trend',
      // postop_ch
      drainIdx: isReview ? 1 : 0,
      // farmacologia: pk_lab, pd_lab, gal_lab, dol_lab, cv_lab, chem_lab
      pkRoute: isReview ? 'EV' : 'OS',
      pkCyp: 'NORM',
      pkUrine: 'NORM',
      pdMode: isReview ? 'COMP' : 'AGO',
      pdGprot: 'Gs',
      galMl: (typeof opts.initialSlider === 'number') ? opts.initialSlider : (cs.targetMl || 3),
      galSyr: '50UI',
      galHood: isReview,
      dolAntidote: isReview ? 'NALOX' : 'NONE',
      cvSeg: isReview ? 'ANSA' : 'TCD',
      cvCheck: '',
      chemTab: isReview ? 'INS' : 'ATB'
    };

    var W = 520, H = 205;
    var toolbarHtml = '';
    var statusText = '🎮 Interagisci con lo strumento grafico qui sopra prima di rispondere!';
    var statusCls = '';

    var GAUGES = [
      { g: '14G', name: 'Arancio', col: '#f97316', flow: 240, speed: 5.2 },
      { g: '16G', name: 'Grigio', col: '#cbd5e1', flow: 180, speed: 4.1 },
      { g: '18G', name: 'Verde', col: '#22c55e', flow: 90, speed: 2.8 },
      { g: '20G', name: 'Rosa', col: '#ec4899', flow: 60, speed: 1.9 },
      { g: '22G', name: 'Blu', col: '#38bdf8', flow: 36, speed: 1.2 }
    ];

    var VENTURI = [
      { pct: '24%', name: 'Blu', bg: '#1d4ed8', fg: '#fff', lpm: '2 L/m', spo2: 90 },
      { pct: '28%', name: 'Bianco', bg: '#f8fafc', fg: '#0f172a', lpm: '4 L/m', spo2: 91 },
      { pct: '31%', name: 'Arancio', bg: '#ea580c', fg: '#fff', lpm: '6 L/m', spo2: 94 },
      { pct: '35%', name: 'Giallo', bg: '#eab308', fg: '#0f172a', lpm: '8 L/m', spo2: 96 },
      { pct: '40%', name: 'Rosso', bg: '#dc2626', fg: '#fff', lpm: '10 L/m', spo2: 98 },
      { pct: '60%', name: 'Verde', bg: '#16a34a', fg: '#fff', lpm: '15 L/m', spo2: 100 }
    ];

    // Costruzione toolbar specifica per ciascuno dei 15 tipi
    if (type === 'stoma') {
      var sd = cs.stomaMm || 28;
      toolbarHtml =
        '<span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">✂️ Foro placca:</span>' +
        '<button type="button" class="mg-tool-btn" data-mg="stoma_dec">-1 mm</button>' +
        '<input type="range" id="mgStomaRange" min="' + Math.max(16, sd - 4) + '" max="' + (sd + 10) + '" value="' + st.cutMm + '" style="flex:1;min-width:100px;accent-color:#38bdf8;" />' +
        '<button type="button" class="mg-tool-btn" data-mg="stoma_inc">+1 mm</button>' +
        '<button type="button" class="mg-tool-btn active" data-mg="stoma_apply">✂️ TAGLIA &amp; APPLICA</button>';
      statusText = '✂️ Regola il foro della placca con le forbici e clicca "TAGLIA & APPLICA" per testare la tenuta!';
    } else if (type === 'sala') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="tof_fire">⚡ INVIA STIMOLO TOF (T1–T4)</button>' +
        '<span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">Osserva il rapporto T4/T1 live sul monitor</span>';
      statusText = '⚡ Premi "INVIA STIMOLO TOF" per misurare in tempo reale il blocco neuromuscolare residuo!';
    } else if (type === 'shock') {
      toolbarHtml = GAUGES.map(function (g, i) {
        return '<button type="button" class="mg-tool-btn ' + (i === st.selectedGauge ? 'active' : '') + '" data-mg="gauge" data-idx="' + i + '" style="border-color:' + g.col + ';">💉 ' + g.g + ' (' + g.flow + ' mL/m)</button>';
      }).join('');
      statusText = '💧 Clicca le diverse agocannule (14G–22G) per osservare in diretta la portata di infusione (Legge di Poiseuille)!';
    } else if (type === 'eras') {
      var eraSteps = ['-6h Solidi', '-2h Liquidi/CHO', '-30/60m ATB', 'S.O. ' + (cs.opTime || '10:00'), 'Post-Op ERAS'];
      toolbarHtml = eraSteps.map(function (lbl, i) {
        return '<button type="button" class="mg-tool-btn ' + (i === st.selectedEraIdx ? 'active' : '') + '" data-mg="era" data-idx="' + i + '">🕒 ' + lbl + '</button>';
      }).join('');
      statusText = '🕒 Tocca le fasi sulla timeline ERAS per verificare le finestre temporali sull’orologio chirurgico!';
    } else if (type === 'orto') {
      var oSigns = (cs.signs || []).slice(0, 4);
      toolbarHtml = oSigns.map(function (s, i) {
        return '<button type="button" class="mg-tool-btn" data-mg="orto_chk" data-idx="' + i + '">👆 Controlla ' + s.l + '</button>';
      }).join('') + '<button type="button" class="mg-tool-btn danger" data-mg="orto_saw">🪚 Simula Apertura Gesso</button>';
      statusText = '🦴 Clicca sui punti dell’arto (o sui pulsanti) per completare il check neurovascolare delle 5 P!';
    } else if (type === 'seno') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn" data-mg="seno_arm" data-val="DX">🩺 Prova Bracciale su ARTO DX</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="seno_arm" data-val="SX">🩺 Prova Bracciale su ARTO SX</button>' +
        '<button type="button" class="mg-tool-btn active" data-mg="seno_redon">🔍 Ispeziona Soffietto Redon</button>';
      statusText = '🩹 Clicca direttamente su ARTO DX / ARTO SX sul disegno (o sui pulsanti) e controlla il vuoto del Redon!';
    } else if (type === 'stroke') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="stroke_fast">🧠 Esegui Esame FAST / Pupille</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="stroke_stop">🛑 Simula STOP Pompa r-tPA</button>';
      statusText = '🧠 Avvia l’esame FAST animato e verifica finestra 4,5h, PA e stato pompa r-tPA!';
    } else if (type === 'glico') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="glico_drop">🩸 Applica Goccia di Sangue sulla Striscia</button>';
      statusText = '🩸 Clicca "Applica Goccia" (o tocca la striscia sul glucometro) per rilevare l’HGT capillare live!';
    } else if (type === 'dialisi') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="dial_listen">🩺 Palpa / Ausculta Thrill sulla FAV</button>';
      statusText = '🩺 Clicca sullo stetoscopio / braccio FAV per verificare dal vivo il fremito (thrill) e il monitor ECG!';
    } else if (type === 'epato') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="epato_test">🤲 Esegui Test Flapping Tremor &amp; Bilancio</button>';
      statusText = '🧬 Attiva la verifica clinica sul monitor epato-pancreatico per osservare i segni dal vivo!';
    } else if (type === 'pneumo') {
      toolbarHtml =
        '<div style="width:100%;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:4px;">' +
        VENTURI.map(function (v, i) {
          return '<button type="button" class="mg-venturi-btn ' + (i === st.venturiIdx ? 'selected' : '') + '" data-mg="venturi" data-idx="' + i + '" style="background:' + v.bg + ';color:' + v.fg + ';">' + v.pct + '<br/>' + v.name + '</button>';
        }).join('') + '</div>' +
        '<span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">🩺 Cuffia:</span>' +
        '<button type="button" class="mg-tool-btn" data-mg="cuff_dec">-2</button>' +
        '<input type="range" id="mgCuffRange" min="0" max="60" value="' + st.cuffMmHg + '" style="flex:1;min-width:95px;accent-color:#a78bfa;" />' +
        '<button type="button" class="mg-tool-btn" data-mg="cuff_inc">+2</button>';
      statusText = '🫁 Scegli una valvola Venturi colorata per agganciarla alla maschera e regola la lancetta del manometro cuffia (zona verde)!';
    } else if (type === 'uro') {
      toolbarHtml =
        '<span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">💧 Irrigato:</span>' +
        '<input type="range" id="mgUroRange" min="0" max="' + (cs.drainedMl || 2600) + '" step="100" value="' + st.irrigMl + '" style="flex:1;min-width:100px;accent-color:#38bdf8;" />' +
        '<button type="button" class="mg-tool-btn danger" data-mg="uro_pinza">⚠️ Testa Pinza Catetere</button>';
      statusText = '💧 Muovi lo slider dell’irrigazione per vedere la Diuresi Reale in diretta nella sacca a 3 vie!';
    } else if (type === 'chir') {
      var cBtns = ['👆 Chvostek (Viso)', '🩹 Trousseau (Mano)', '✋ Segno di Murphy', '🩺 Doppler AAA / ABI'];
      toolbarHtml = cBtns.map(function (b, i) {
        return '<button type="button" class="mg-tool-btn" data-mg="chir_exam" data-idx="' + i + '">' + b + '</button>';
      }).join('');
      statusText = '🔪 Esegui le manovre semeiologiche bedside cliccando sul paziente o sui pulsanti!';
    } else if (type === 'trauma') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn ' + (st.rxMode === 'RX' ? 'active' : '') + '" data-mg="rx_mode" data-val="RX">🦴 Modalità RX Standard</button>' +
        '<button type="button" class="mg-tool-btn ' + (st.rxMode === 'RMN' ? 'active' : '') + '" data-mg="rx_mode" data-val="RMN">🧲 Commuta in RMN (Scansione)</button>';
      statusText = '🦴 Osserva la lastra sul diafanoscopio e prova a commutare in RMN per rivelare lesioni invisibili ai raggi X!';
    } else if (type === 'sala_ch') {
      var isUndock = (cs.id === 'labch_s1');
      var isVessels = (cs.id === 'labch_s2');
      if (isUndock) {
        var uSteps = ['1. Chiama Team', '2. Stop & Libera Strumenti', '3. Scollega Bracci', '4. Allontana Carrello', '5. Converti Open'];
        toolbarHtml = uSteps.map(function (s, i) {
          return '<button type="button" class="mg-step-pill ' + (i < st.undockStep ? 'done' : '') + '" data-mg="undock" data-idx="' + i + '">' + s + '</button>';
        }).join('');
        statusText = '🏥 Tocca in ordine i 5 step dell’Emergency Undocking per scollegare il robot dal tavolo operatorio!';
      } else if (isVessels) {
        toolbarHtml =
          '<button type="button" class="mg-tool-btn danger" data-mg="clamp" data-val="A">✂️ Clampa ARTERIA (Rossa)</button>' +
          '<button type="button" class="mg-tool-btn" data-mg="clamp" data-val="V" style="border-color:#38bdf8;">✂️ Clampa VENA (Blu)</button>' +
          '<button type="button" class="mg-tool-btn" data-mg="clamp_reset">🔄 Reset Clamp</button>';
        statusText = '🏥 Simula la sequenza di clampaggio vascolare sul campo operatorio (Arteria vs Vena)!';
      } else {
        var hBtns = ['🔬 Anastomosi Whipple', '🩺 Uretere SX & Milza', '🦴 Fissatore Esterno DCO'];
        toolbarHtml = hBtns.map(function (b, i) {
          return '<button type="button" class="mg-tool-btn" data-mg="or_hot" data-idx="' + i + '">' + b + '</button>';
        }).join('');
        statusText = '🏥 Ispeziona i bersagli chirurgici critici illuminati dalla scialitica!';
      }
    } else if (type === 'preop_ch') {
      var pChecks = ['☑️ Identità & Lato', '☑️ ASA & Consenso', '☑️ Digiuno ERAS (-2h)', '☑️ Profilassi ATB'];
      toolbarHtml = pChecks.map(function (lbl, i) {
        return '<button type="button" class="mg-step-pill ' + (st.preopChecks[i] ? 'done' : '') + '" data-mg="preop_chk" data-idx="' + i + '">' + lbl + '</button>';
      }).join('') +
        '<button type="button" class="mg-tool-btn active" data-mg="preop_pos" data-val="trend">📐 Trendelenburg</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="preop_pos" data-val="flank">📐 Flank Laterale</button>';
      statusText = '📋 Spunta i controlli Sign-In preoperatori e commuta il posizionamento sul tavolo (Trendelenburg vs Flank)!';
    } else if (type === 'postop_ch') {
      var dBtns = ['🟡 Sieroso', '🔴 Ematico Vivo', '🟢 Biliare', '🟠 Torbido / Pancreatico'];
      toolbarHtml = dBtns.map(function (lbl, i) {
        return '<button type="button" class="mg-tool-btn ' + (i === st.drainIdx ? 'active' : '') + '" data-mg="postop_drain" data-idx="' + i + '">' + lbl + '</button>';
      }).join('');
      statusText = '🧴 Clicca i flaconi di drenaggio della Recovery Room per analizzarne il significato clinico e il rischio di deiscenza!';
    } else if (type === 'pk_lab') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn ' + (st.pkRoute === 'EV' ? 'active' : '') + '" data-mg="pk_route" data-val="EV">💉 Via EV (100%)</button>' +
        '<button type="button" class="mg-tool-btn ' + (st.pkRoute === 'OS' ? 'active' : '') + '" data-mg="pk_route" data-val="OS">💊 Via OS (1° Passaggio)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pk_cyp" data-val="IND">⚡ Induttore CYP</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="pk_cyp" data-val="INIB">🛑 Inibitore CYP</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pk_urine" data-val="BAS">🧪 Alcalinizza Urine</button>';
      statusText = '🧪 Simula Via EV/OS, Induzione/Inibizione CYP450 e Intrappolamento Ionico sulla curva plasmatica ADME!';
    } else if (type === 'pd_lab') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="pd_mode" data-val="AGO">🟢 Agonista Solo</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pd_mode" data-val="COMP">🟡 + Antag. Competitivo</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="pd_mode" data-val="NONCOMP">🔴 + Non Competitivo</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pd_g" data-val="Gs">Gs (↑cAMP)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pd_g" data-val="Gi">Gi (↓cAMP)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="pd_g" data-val="Gq">Gq (PLC/IP3)</button>';
      statusText = '📈 Testa Agonista, Antagonista Competitivo (sposta EC₅₀) vs Non Competitivo (abbassa Emax) e le Proteine G!';
    } else if (type === 'gal_lab') {
      toolbarHtml =
        '<span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">💉 Volume:</span>' +
        '<button type="button" class="mg-tool-btn" data-mg="gal_dec">-0.5</button>' +
        '<input type="range" id="mgGalRange" min="0.5" max="10" step="0.5" value="' + st.galMl + '" style="flex:1;min-width:90px;accent-color:#38bdf8;" />' +
        '<button type="button" class="mg-tool-btn" data-mg="gal_inc">+0.5</button>' +
        '<button type="button" class="mg-tool-btn active" data-mg="gal_syr" data-val="50UI">50 UI (1 tacca=1 UI)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="gal_syr" data-val="100UI">100 UI (1 tacca=2 UI)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="gal_hood">🌀 Cappa Laminare</button>';
      statusText = '🧪 Regola lo stantuffo della siringa, confronta le tacche 50 UI vs 100 UI e attiva la Cappa a Flusso Laminare Verticale!';
    } else if (type === 'dol_lab') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="dol_anti" data-val="NALOX">💉 Naloxone EV</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="dol_anti" data-val="NAC">🧪 N-Acetilcisteina (&lt;10h)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="dol_anti" data-val="PARA">💊 Paracetamolo Ped.</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="dol_anti" data-val="KETO">🛑 Stop Ketorolac (&gt;5 gg)</button>';
      statusText = '👁️ Osserva pupilla (miosi), respiro (FR) e fegato (NAPQI): testa l’antidoto o il provvedimento salvavita sul monitor!';
    } else if (type === 'cv_lab') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="cv_seg" data-val="ANSA">💧 Ansa (Furosemide)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="cv_seg" data-val="TCD">💧 TCD (Tiazidico)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="cv_seg" data-val="COLL">💧 Collettore (Spironol.)</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="cv_chk" data-val="ACE">🫁 Tosse ACEi→Sartano</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="cv_chk" data-val="INR">🩸 Check INR / DOAC</button>';
      statusText = '🫀 Clicca i segmenti del nefrone per vedere gli scambi Na⁺/K⁺/Ca²⁺ e verifica SRAA, INR e DOAC!';
    } else if (type === 'chem_lab') {
      toolbarHtml =
        '<button type="button" class="mg-tool-btn active" data-mg="chem_tab" data-val="ATB">🦠 Spettro Antibiotici</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="chem_tab" data-val="ONCO">🎯 Target Oncologici</button>' +
        '<button type="button" class="mg-tool-btn" data-mg="chem_tab" data-val="INS">💉 Curve Insuline</button>' +
        '<button type="button" class="mg-tool-btn danger" data-mg="chem_tab" data-val="MET">⚠️ Metformina / Lattati</button>';
      statusText = '🧬 Esplora lo spettro β-lattamine/Vancomicina, i target Antineoplastici/mAb e le curve di Insuline & Metformina!';
    }

    host.innerHTML =
      '<div class="mg-canvas-wrap">' +
        '<canvas class="mg-canvas" id="mgCanvas" width="' + W + '" height="' + H + '"></canvas>' +
        '<div class="mg-toolbar" id="mgToolbar">' + toolbarHtml + '</div>' +
      '</div>' +
      '<div class="mg-live-status ' + statusCls + '" id="mgLiveStatus">' + statusText + '</div>';

    var cv = host.querySelector('#mgCanvas');
    var c = cv ? cv.getContext('2d') : null;
    var statusEl = host.querySelector('#mgLiveStatus');

    function setStatus(txt, cls) {
      if (!statusEl) return;
      statusEl.textContent = txt;
      statusEl.className = 'mg-live-status' + (cls ? (' ' + cls) : '');
    }

    function syncActiveButtons(selAttr, matchVal) {
      host.querySelectorAll('[data-mg="' + selAttr + '"]').forEach(function (b) {
        var v = b.getAttribute('data-idx') !== null ? b.getAttribute('data-idx') : b.getAttribute('data-val');
        b.classList.toggle('active', String(v) === String(matchVal));
        b.classList.toggle('selected', String(v) === String(matchVal));
      });
    }

    // Binding eventi toolbar
    var stomaRange = host.querySelector('#mgStomaRange');
    if (stomaRange) {
      stomaRange.oninput = function () {
        st.cutMm = parseInt(stomaRange.value, 10);
        st.plaqueApplied = false;
        setStatus('✂️ Diametro foro impostato a ' + st.cutMm + ' mm (Stoma: ' + (cs.stomaMm || 28) + ' mm). Clicca "TAGLIA & APPLICA"!', '');
      };
    }
    var cuffRange = host.querySelector('#mgCuffRange');
    if (cuffRange) {
      cuffRange.oninput = function () {
        st.cuffMmHg = parseInt(cuffRange.value, 10);
        var ok = st.cuffMmHg >= 12 && st.cuffMmHg <= 25;
        setStatus('🩺 Manometro cuffia: ' + st.cuffMmHg + ' mmHg — ' + (ok ? '✅ ZONA VERDE SICURA (12–25 mmHg)!' : (st.cuffMmHg > 25 ? '🚨 TROPPO ALTA! Rischio ischemia tracheale!' : '⚠️ TROPPO BASSA! Rischio microaspirazione!')), ok ? 'ok' : 'danger');
      };
    }
    var uroRange = host.querySelector('#mgUroRange');
    if (uroRange) {
      uroRange.oninput = function () {
        st.irrigMl = parseInt(uroRange.value, 10);
        var realD = (cs.drainedMl || 2600) - st.irrigMl;
        setStatus('💧 Drenato ' + (cs.drainedMl || 2600) + ' mL − Irrigato ' + st.irrigMl + ' mL = DIURESI REALE ' + realD + ' mL!', realD >= 200 ? 'ok' : 'warn');
      };
    }
    var galRange = host.querySelector('#mgGalRange');
    if (galRange) {
      galRange.oninput = function () {
        st.galMl = parseFloat(galRange.value);
        setStatus('💉 Volume aspirato in siringa: ' + st.galMl.toFixed(1) + ' mL · Scala ' + st.galSyr + ' — verifica la dose prescritta!', 'ok');
      };
    }

    host.querySelectorAll('[data-mg]').forEach(function (btn) {
      btn.onclick = function () {
        var act = btn.getAttribute('data-mg');
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        var val = btn.getAttribute('data-val');

        if (act === 'stoma_dec' || act === 'stoma_inc') {
          st.cutMm = Math.max(16, Math.min(48, st.cutMm + (act === 'stoma_inc' ? 1 : -1)));
          st.plaqueApplied = false;
          if (stomaRange) stomaRange.value = st.cutMm;
          sfxBlip();
          setStatus('✂️ Foro impostato a ' + st.cutMm + ' mm (Stoma: ' + (cs.stomaMm || 28) + ' mm).', '');
        } else if (act === 'stoma_apply') {
          st.plaqueApplied = true;
          var diff = st.cutMm - (cs.stomaMm || 28);
          if (diff >= 1 && diff <= 2) {
            sfxOk();
            setStatus('✅ PERFETTO! Foro di ' + st.cutMm + ' mm (+' + diff + ' mm): cute protetta e nessuna compressione!', 'ok');
          } else if (diff < 1) {
            sfxErr();
            setStatus('🚨 TROPPO STRETTO (' + st.cutMm + ' mm): comprime la mucosa con rischio ischemia/edema!', 'danger');
          } else {
            sfxErr();
            setStatus('⚠️ TROPPO LARGO (+' + diff + ' mm): cute peristomale esposta a infiltrazione ed erosione chimica!', 'warn');
          }
        } else if (act === 'tof_fire') {
          st.tofTriggered = true; st.tofAnim = 0.01;
          sfxBlip();
          var pct = cs.tofPct !== undefined ? cs.tofPct : 96;
          setStatus('⚡ Stimolazione TOF (T1–T4) rilevata: TOF = ' + pct + '% — ' + (pct >= 95 ? '✅ Recupero neuromuscolare completo (≥95%)!' : '🚨 Blocco residuo (<95%): NON estubare!'), pct >= 95 ? 'ok' : 'danger');
        } else if (act === 'gauge') {
          st.selectedGauge = idx; sfxBlip();
          syncActiveButtons('gauge', idx);
          var g = GAUGES[idx];
          setStatus('💉 Agocannula ' + g.g + ' (' + g.name + '): portata ' + g.flow + ' mL/min — ' + (g.flow >= 180 ? '✅ Ideale per rianimazione rapida in Shock!' : 'ℹ️ Portata ridotta rispetto a 14G–16G.'), g.flow >= 180 ? 'ok' : 'warn');
        } else if (act === 'era') {
          st.selectedEraIdx = idx; sfxBlip();
          syncActiveButtons('era', idx);
          var msgs = [
            '🍽️ -6 ore prima S.O.: stop ai cibi solidi.',
            '🥤 -2 ore prima S.O.: consentiti liquidi chiari e carico di carboidrati (ERAS).',
            '💉 -30/60 minuti dall’incisione: profilassi antibiotica chirurgica!',
            '🏥 Ingresso in Sala Operatoria: checklist, normotermia e analgesia epidurale.',
            '🚶 Post-Op ERAS: mobilizzazione e alimentazione precoci, rimozione precoce SNG/CV.'
          ];
          setStatus(msgs[idx] || '', 'ok');
        } else if (act === 'orto_chk') {
          st.inspectedOrto[idx] = true; sfxBlip();
          btn.classList.add('active');
          var s = (cs.signs || [])[idx];
          if (s) setStatus('🦴 Rilevato [' + s.l + ']: ' + s.v + (s.a ? ' — ⚠️ SEGNO DI ALLARME!' : ' — Nella norma.'), s.a ? 'danger' : 'ok');
        } else if (act === 'orto_saw') {
          st.castOpened = !st.castOpened; sfxOk();
          setStatus(st.castOpened ? '🪚 Gesso bivalvato/aperto: decompressione immediata della loggia! (Fasciotomia entro 4–6h se compartimentale)' : '🦴 Gesso chiuso: osserva la pressione nella loggia!', st.castOpened ? 'ok' : 'warn');
        } else if (act === 'seno_arm') {
          st.armTested = val;
          var isOp = (val === (cs.opSide || 'DX'));
          if (isOp) { sfxErr(); setStatus('⛔ ERRORE! ARTO ' + val + ' è il lato OPERATO: MAI PA, prelievi o lacci emostatici (rischio linfedema)!', 'danger'); }
          else { sfxOk(); setStatus('✅ CORRETTO! ARTO ' + val + ' è il lato SICURO per pressione arteriosa e prelievi.', 'ok'); }
        } else if (act === 'seno_redon') {
          st.redonChecked = true; sfxBlip();
          setStatus('🔍 Ispezione Redon: ' + (cs.drain || 'Vuoto OK') + ' · Ferita: ' + (cs.wound || 'Lineare') + ' · TC: ' + (cs.temp || '36.6°C'), 'warn');
        } else if (act === 'stroke_fast') {
          st.fastTested = true; sfxBlip();
          setStatus('🧠 Esame FAST completato · Esordio ' + (cs.hours || 2.3) + 'h fa · Verifica soglia 4,5h, PA <185/110 e FeSS!', 'warn');
        } else if (act === 'stroke_stop') {
          st.pumpStopped = !st.pumpStopped; sfxOk();
          setStatus(st.pumpStopped ? '🛑 Pompa r-tPA ARRESTATA! Allerta immediata neurologo + TC encefalo urgente!' : '💧 Pompa r-tPA in infusione attiva.', st.pumpStopped ? 'danger' : 'warn');
        } else if (act === 'glico_drop') {
          st.dropApplied = true; st.glicoProgress = 0.05; sfxBlip();
          setStatus('🩸 Analisi striscia reattiva in corso...', '');
        } else if (act === 'dial_listen') {
          st.favListened = true;
          var noThrill = JSON.stringify(cs.signs || []).indexOf('ASSENTE') !== -1;
          if (noThrill) { sfxErr(); setStatus('🚨 SILENZIO ACUSTICO! Thrill e soffio ASSENTI sulla FAV → sospetta TROMBOSI ACUTA!', 'danger'); }
          else { sfxOk(); setStatus('🩺 Monitor FAV / Dialisi ispezionato: verifica K⁺/ECG o liquido torbido CAPD!', 'warn'); }
        } else if (act === 'epato_test') {
          st.epatoTested = true; sfxBlip();
          setStatus('🧬 Segni epato-pancreatici rilevati sul monitor: valuta subito la terapia/urgenza prioritaria!', 'warn');
        } else if (act === 'venturi') {
          st.venturiIdx = idx; sfxBlip();
          syncActiveButtons('venturi', idx);
          var vv = VENTURI[idx];
          var bpcoSafe = (idx <= 1);
          setStatus('😷 Valvola Venturi ' + vv.pct + ' (' + vv.name + ' · ' + vv.lpm + ') agganciata → SpO₂ stimata ' + vv.spo2 + '% ' + (bpcoSafe ? '✅ Ideale nella BPCO ipercapnica (target 88–92%)!' : '⚠️ FiO₂ alta: occhio al rischio ipercapnia nella BPCO!'), bpcoSafe ? 'ok' : 'warn');
        } else if (act === 'cuff_dec' || act === 'cuff_inc') {
          st.cuffMmHg = Math.max(0, Math.min(60, st.cuffMmHg + (act === 'cuff_inc' ? 2 : -2)));
          if (cuffRange) cuffRange.value = st.cuffMmHg;
          sfxBlip();
          var cok = st.cuffMmHg >= 12 && st.cuffMmHg <= 25;
          setStatus('🩺 Pressione cuffia: ' + st.cuffMmHg + ' mmHg — ' + (cok ? '✅ ZONA VERDE SICURA (12–25 mmHg)!' : '🚨 Fuori range sicuro!'), cok ? 'ok' : 'danger');
        } else if (act === 'uro_pinza') {
          st.pinzAlert = true; sfxErr();
          setStatus('🚨 ALLARME! IL CATETERE VESCICALE NON VA MAI PINZATO (danneggia la valvola del palloncino)!', 'danger');
        } else if (act === 'chir_exam') {
          st.chirTest = idx; sfxBlip();
          syncActiveButtons('chir_exam', idx);
          var cMsgs = [
            '👆 Chvostek: percussione nervo facciale → contrazione muscoli facciali (ipocalcemia post-tiroidectomia!).',
            '🩹 Trousseau: bracciale > PAS 3 min → spasmo carpale "mano d’ostetrico" (ipocalcemia → Calcio gluconato EV!).',
            '✋ Segno di Murphy: arresto brusco dell’inspirazione in ipocondrio DX → Colecistite acuta (VLS ≤ 72h)!',
            '🩺 Doppler Vascolare: AAA ≥ 5,0–5,5 cm (Laplace T=P×r) · ABI < 0,9 arteriopatia (< 0,5 ischemia grave)!'
          ];
          setStatus(cMsgs[idx] || '', 'warn');
        } else if (act === 'rx_mode') {
          st.rxMode = val; st.scanX = 0; sfxBlip();
          syncActiveButtons('rx_mode', val);
          setStatus(val === 'RMN' ? '🧲 Modalità RMN attiva: la scansione rivela la lesione nascosta della fisi (Salter-Harris V) / legamenti / dischi!' : '🦴 Modalità RX Standard: ottima per fratture e 4 segni artrosi, ma può non mostrare Salter-Harris Tipo V!', val === 'RMN' ? 'ok' : '');
        } else if (act === 'undock') {
          if (idx === st.undockStep) {
            st.undockStep += 1; btn.classList.add('done'); sfxOk();
            if (st.undockStep >= 5) setStatus('✅ EMERGENCY UNDOCKING COMPLETATO IN 5 PASSI! Conversione open pronta!', 'ok');
            else setStatus('✅ Step ' + st.undockStep + '/5 corretto! Prosegui con il passo successivo.', 'ok');
          } else if (idx > st.undockStep) {
            btn.classList.add('err'); sfxErr();
            setTimeout(function () { btn.classList.remove('err'); }, 450);
            setStatus('🚨 Ordine errato! Prima di questo step devi completare lo step ' + (st.undockStep + 1) + '!', 'danger');
          }
        } else if (act === 'clamp') {
          if (st.clampedOrder.indexOf(val) === -1) st.clampedOrder.push(val);
          sfxBlip();
          var first = st.clampedOrder[0];
          setStatus('✂️ Sequenza clampata: ' + st.clampedOrder.map(function (x) { return x === 'A' ? 'ARTERIA' : 'VENA'; }).join(' → ') +
            (first === 'A' ? ' (✅ Corretta per NEFRECTOMIA · ⚠️ Opps per Feocromocitoma!)' : ' (✅ Corretta per FEOCROMOCITOMA · ⚠️ Congestione nel RENE!)'), 'warn');
        } else if (act === 'clamp_reset') {
          st.clampedOrder = []; sfxBlip();
          setStatus('🔄 Clamp rimossi: riprova la sequenza vascolare!', '');
        } else if (act === 'or_hot') {
          st.orHotspot = idx; sfxBlip();
          syncActiveButtons('or_hot', idx);
          var hMsgs = [
            '🔬 Whipple: 3 anastomosi — la pancreatico-digiunostomia è la più critica (fistola → emorragia da erosione)!',
            '🩺 Colon SX: margini ≥5 cm, ≥12 linfonodi, proteggi URETERE SX e MILZA! HIPEC = 42°C.',
            '🦴 Politrauma / Gustilo III: lavaggio + antibiotico EV + FISSATORE ESTERNO (Damage Control)!'
          ];
          setStatus(hMsgs[idx] || '', 'ok');
        } else if (act === 'preop_chk') {
          st.preopChecks[idx] = !st.preopChecks[idx]; sfxOk();
          btn.classList.toggle('done', !!st.preopChecks[idx]);
          var doneN = Object.keys(st.preopChecks).filter(function (k) { return st.preopChecks[k]; }).length;
          setStatus('📋 Sign-In Preoperatorio: ' + doneN + '/4 controlli confermati! ' + (doneN === 4 ? '✅ Paziente pronto per l’ingresso in Sala Intraoperatoria!' : 'Completa tutti i controlli.'), doneN === 4 ? 'ok' : '');
        } else if (act === 'preop_pos') {
          st.preopPos = val; sfxBlip();
          syncActiveButtons('preop_pos', val);
          setStatus(val === 'trend'
            ? '📐 Trendelenburg (pelvi/robotica): superficie antiscivolo dedicata, NO shoulder braces (AORN), protezione occhi e vigilanza edema vie aeree!'
            : '📐 Posizione Flank (rene): testa/colonna in asse, supporto toracico MAI nell’ascella, braccio abdotto <90°, cinghia sul bacino!', 'ok');
        } else if (act === 'postop_drain') {
          st.drainIdx = idx; sfxBlip();
          syncActiveButtons('postop_drain', idx);
          var dMsgs = [
            '🟡 Drenaggio SIEROSO chiaro: decorso post-operatorio generalmente regolare, monitorare quantità.',
            '🔴 Drenaggio EMATICO VIVO abbondante + tachicardia: sospetta EMORRAGIA post-operatoria → avvisa subito il chirurgo!',
            '🟢 Drenaggio BILIARE (verdastro): sospetta lesione/deiscenza delle vie biliari o dell’anastomosi epatico-digiunale!',
            '🟠 Drenaggio TORBIDO / PANCREATICO (amilasi ↑) o salivare: allarme FISTOLA PANCREATICA (Whipple) o DEISCENZA ESOFAGEA (mediastinite)!'
          ];
          setStatus(dMsgs[idx] || '', idx === 0 ? 'ok' : 'danger');
        } else if (act === 'pk_route') {
          st.pkRoute = val; sfxBlip(); syncActiveButtons('pk_route', val);
          setStatus(val === 'EV'
            ? '💉 Via EV: biodisponibilità 100%, picco plasmatico immediato (attenzione a tossicità/embolie, azione non reversibile)!'
            : '💊 Via OS: assorbimento tenue (75% in 1–3h) soggetto a METABOLISMO DI PRIMO PASSAGGIO epatico (vena porta)!', 'ok');
        } else if (act === 'pk_cyp') {
          st.pkCyp = (st.pkCyp === val) ? 'NORM' : val; sfxBlip(); syncActiveButtons('pk_cyp', st.pkCyp);
          setStatus(st.pkCyp === 'IND'
            ? '⚡ INDUZIONE CYP450 (es. fenobarbital, fumo): ↑ metabolismo → ↓ concentrazione plasmatica → rischio FALLIMENTO terapeutico!'
            : (st.pkCyp === 'INIB' ? '🛑 INIBIZIONE CYP450 (o metabolizzatore lento CYP2D6): ↓ metabolismo → ↑ concentrazione plasmatica 2–5x → TOSSICITÀ!' : '✅ Metabolismo CYP450 basale nella finestra terapeutica.'), st.pkCyp === 'INIB' ? 'danger' : 'warn');
        } else if (act === 'pk_urine') {
          st.pkUrine = (st.pkUrine === 'BAS') ? 'ACID' : 'BAS'; sfxOk();
          setStatus(st.pkUrine === 'BAS'
            ? '🧪 URINE BASICHE (alcalinizzazione): intrappola ACIDI DEBOLI (es. aspirina, fenobarbital) in forma ionizzata A⁻ → ↑ escrezione renale!'
            : '🧪 URINE ACIDE (es. ac. ascorbico): intrappola BASI DEBOLI in forma protonata BH⁺ → ↑ escrezione renale!', 'ok');
        } else if (act === 'pd_mode') {
          st.pdMode = val; sfxBlip(); syncActiveButtons('pd_mode', val);
          setStatus(val === 'AGO'
            ? '🟢 Agonista puro: si lega e attiva il recettore raggiungendo Emax (100%) con EC₅₀ basale.'
            : (val === 'COMP' ? '🟡 Antagonista COMPETITIVO (reversibile): sposta la curva a DESTRA (↑ EC₅₀ = ↓ potenza), ma Emax è raggiungibile aumentando l’agonista!' : '🔴 Antagonista NON COMPETITIVO (irreversibile/allosterico): ABBASSA Emax anche a dosi altissime di agonista!'), val === 'NONCOMP' ? 'danger' : 'ok');
        } else if (act === 'pd_g') {
          st.pdGprot = val; sfxBlip(); syncActiveButtons('pd_g', val);
          setStatus(val === 'Gs' ? '⚡ Proteina Gs: attiva adenilato ciclasi → ↑ cAMP (es. recettori β₁/β₂ adrenergici)!' : (val === 'Gi' ? '🧊 Proteina Gi: inibisce adenilato ciclasi → ↓ cAMP, apre canali K⁺ (es. α₂, oppioidi)!' : '🔥 Proteina Gq: attiva Fosfolipasi C (PLC) → IP₃ + DAG → ↑ Ca²⁺ intracellulare (es. α₁)!'), 'ok');
        } else if (act === 'gal_dec' || act === 'gal_inc') {
          st.galMl = Math.max(0.5, Math.min(10, Math.round((st.galMl + (act === 'gal_inc' ? 0.5 : -0.5)) * 2) / 2));
          if (galRange) galRange.value = st.galMl;
          sfxBlip();
          setStatus('💉 Volume aspirato: ' + st.galMl.toFixed(1) + ' mL — Ricorda: 1,8 g = 1800 mg (= 3 fiale da 600 mg)!', 'ok');
        } else if (act === 'gal_syr') {
          st.galSyr = val; sfxBlip(); syncActiveButtons('gal_syr', val);
          setStatus(val === '50UI'
            ? '💉 Siringa da 50 UI: ogni tacchetta corrisponde a 1 UI! (NB: 1 UI insulina ≠ 1 UI eparina!)'
            : '💉 Siringa da 100 UI: ogni tacchetta corrisponde a 2 UI! Massima attenzione a non raddoppiare la dose!', 'warn');
        } else if (act === 'gal_hood') {
          st.galHood = !st.galHood; sfxOk();
          setStatus(st.galHood ? '🌀 CAPPA A FLUSSO LAMINARE VERTICALE ATTIVA: protegge sia il preparato sterile sia l’operatore da antineoplastici mutageni/cancerogeni!' : '⚠️ Cappa spenta: mai preparare antiblastici senza cappa a flusso laminare verticale!', st.galHood ? 'ok' : 'danger');
        } else if (act === 'dol_anti') {
          st.dolAntidote = val;
          if (val === 'NALOX') { sfxOk(); setStatus('💉 NALOXONE EV: antagonista puro oppioidi! Risolve miosi, coma e depressione respiratoria (FR 3 → 14 atti/min)!', 'ok'); }
          else if (val === 'NAC') { sfxOk(); setStatus('🧪 N-ACETILCISTEINA entro 10h: ripristina glutatione epatico neutralizzando il metabolita tossico NAPQI da paracetamolo!', 'ok'); }
          else if (val === 'PARA') { sfxOk(); setStatus('💊 PARACETAMOLO: 1ª scelta nel bambino! Mai aspirina <16 anni (rischio Sindrome di Reye)!', 'ok'); }
          else { sfxErr(); setStatus('🛑 KETOROLAC (Toradol): il FANS più gastrolesivo! Max 5 giorni di terapia, NON usarlo come antipiretico!', 'danger'); }
        } else if (act === 'cv_seg') {
          st.cvSeg = val; sfxBlip(); syncActiveButtons('cv_seg', val);
          setStatus(val === 'ANSA'
            ? '💧 DIURETICI ANSA (Furosemide): bloccano Na⁺/K⁺/2Cl⁻ → elimina 15–20% Na⁺, perde K⁺, Ca²⁺ (utile in ipercalcemia!), Mg²⁺ + ototossicità!'
            : (val === 'TCD' ? '💧 TIAZIDICI (Idroclorotiazide/Clortalidone): bloccano Na⁺/Cl⁻ nel TCD → AUMENTANO riassorbimento Ca²⁺ (osteoporosi), ↓ tolleranza glucosio!' : '💧 RISPARMIATORI K⁺ (Spironolattone/Eplerenone/Amiloride): tubuli collettori → RISCHIO IPERKALIEMIA con ACEi/Sartani!'), 'ok');
        } else if (act === 'cv_chk') {
          st.cvCheck = val; sfxBlip();
          setStatus(val === 'ACE'
            ? '🫁 ACE-inibitori accumulano bradichinina → tosse secca & angioedema! I SARTANI (ARB) bloccano AT1 SENZA tosse (ma MAI ACEi+Sartano insieme!).'
            : '🩸 Warfarin: latenza 3–4 gg, monitor INR, MAI in gravidanza! Rivaroxaban (DOAC anti-Xa): assumere a STOMACO PIENO!', 'warn');
        } else if (act === 'chem_tab') {
          st.chemTab = val; sfxBlip(); syncActiveButtons('chem_tab', val);
          setStatus(val === 'ATB'
            ? '🦠 β-Lattamine: battericidi parete (Amoxicillina+Clavulanico, Ceftriaxone meningiti, Piperacillina/Ceftazidima Pseudomonas, Ceftarolina/Vancomicina MRSA)!'
            : (val === 'ONCO' ? '🎯 Ciclofosfamide→cistite emorragica · Cisplatino→nefro/ototossico · Doxorubicina/Trastuzumab→cardiotossici · Vinca blocco polim. vs Tassani depolim.!' : (val === 'INS' ? '💉 Insuline: Lispro/Aspart (-15 min), Regolare (-30/45 min, EV), Glargine basale (pH 4, 1v/die, MAI EV)! Microinfusori = SOLO rapide!' : '⚠️ METFORMINA: 1ª scelta DM2 sovrappeso (anti-iperglicemizzante), MA controindicata in IR/ipossia/shock per rischio ACIDOSI LATTICA!')), val === 'MET' ? 'danger' : 'ok');
        }
      };
    });

    // Click diretto sul canvas per aree interattive grafiche!
    if (cv) {
      cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        var cx = (e.clientX - r.left) * (W / (r.width || W));
        var cy = (e.clientY - r.top) * (H / (r.height || H));
        if (type === 'seno') {
          if (cx < 200) {
            var targetArm = cx < 110 ? 'DX' : 'SX';
            var bArm = host.querySelector('[data-mg="seno_arm"][data-val="' + targetArm + '"]');
            if (bArm) bArm.click();
          } else {
            var bRed = host.querySelector('[data-mg="seno_redon"]');
            if (bRed) bRed.click();
          }
        } else if (type === 'glico') {
          var bG = host.querySelector('[data-mg="glico_drop"]');
          if (bG) bG.click();
        } else if (type === 'dialisi') {
          var bD = host.querySelector('[data-mg="dial_listen"]');
          if (bD) bD.click();
        } else if (type === 'sala') {
          var bT = host.querySelector('[data-mg="tof_fire"]');
          if (bT) bT.click();
        } else if (type === 'trauma') {
          var nextM = st.rxMode === 'RX' ? 'RMN' : 'RX';
          var bR = host.querySelector('[data-mg="rx_mode"][data-val="' + nextM + '"]');
          if (bR) bR.click();
        } else if (type === 'sala_ch' && cs.id === 'labch_s2') {
          var bV = host.querySelector('[data-mg="clamp"][data-val="' + (cy < 105 ? 'A' : 'V') + '"]');
          if (bV) bV.click();
        }
      });
    }

    // Motore di rendering animato 60fps per tutti i 15 minigiochi
    function renderFrame() {
      if (!alive || !c) return;
      frame += 1;
      drawGridBg(c, W, H);

      if (type === 'stoma') {
        var stMm = cs.stomaMm || 28;
        var diff = st.cutMm - stMm;
        var stR = Math.max(22, Math.min(52, stMm * 1.35));
        var cutR = Math.max(18, Math.min(64, st.cutMm * 1.35));
        var ringCol = (diff >= 1 && diff <= 2) ? '#4ade80' : (diff < 1 ? '#ef4444' : '#f59e0b');
        var pulse = Math.sin(frame * 0.08) * 1.3;
        // Cute addominale + placca
        c.fillStyle = '#f5cba7'; rr(c, 22, 18, 195, 168, 16); c.fill();
        c.strokeStyle = '#d97706'; c.lineWidth = 2; c.stroke();
        if (st.plaqueApplied) {
          c.fillStyle = 'rgba(226, 232, 240, 0.85)';
          c.beginPath(); c.arc(119, 102, 74, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#f5cba7';
          c.beginPath(); c.arc(119, 102, cutR, 0, Math.PI * 2); c.fill();
        }
        // Linea di taglio con forbici animate
        c.save(); c.setLineDash([6, 4]); c.strokeStyle = ringCol; c.lineWidth = 3;
        c.beginPath(); c.arc(119, 102, cutR, 0, Math.PI * 2); c.stroke(); c.restore();
        var sAng = frame * 0.04;
        var scX = 119 + Math.cos(sAng) * cutR, scY = 102 + Math.sin(sAng) * cutR;
        c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(scX, scY, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0f172a'; c.font = 'bold 9px sans-serif'; c.textAlign = 'center'; c.fillText('✂', scX, scY + 3);
        // Stoma roseo pulsante
        c.fillStyle = cs.stomaColor || '#e11d48';
        c.beginPath(); c.arc(119, 102, stR + pulse, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#fecdd3'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#881337'; c.beginPath(); c.arc(119, 102, stR * 0.34, 0, Math.PI * 2); c.fill();
        // Pannello telemetria destra
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('STOMA-METRO DIGITALE LIVE', 238, 36);
        c.fillStyle = '#f8fafc'; c.font = 'bold 15px sans-serif'; c.fillText('Diametro Stoma: ' + stMm + ' mm', 238, 66);
        c.fillStyle = ringCol; c.font = 'bold 16px monospace'; c.fillText('Foro Placca: ' + st.cutMm + ' mm (' + (diff >= 0 ? '+' : '') + diff + ' mm)', 238, 94);
        c.fillStyle = '#cbd5e1'; c.font = '13px sans-serif'; c.fillText('Aspetto: ' + (cs.aspect || 'Roseo / Umido'), 238, 122);
        c.fillStyle = '#fde68a'; c.fillText('Cute: ' + (cs.skin || 'Integra'), 238, 146);
        c.fillStyle = st.plaqueApplied ? ringCol : '#94a3b8'; c.font = 'bold 12px monospace';
        c.fillText(st.plaqueApplied ? ((diff >= 1 && diff <= 2) ? '✅ ADESIONE PERFETTA!' : (diff < 1 ? '🚨 ISCHEMIA DA COMPRESSIONE!' : '⚠️ RISCHIO INFILTRAZIONE!')) : 'Regola e premi TAGLIA & APPLICA', 238, 174);
      } else if (type === 'sala') {
        if (st.tofTriggered && st.tofAnim < 1) st.tofAnim = Math.min(1, st.tofAnim + 0.045);
        var bars = cs.tofBars || [100, 96, 95, 96];
        var tofPct = cs.tofPct !== undefined ? cs.tofPct : 96;
        var tofCol = tofPct >= 95 ? '#4ade80' : '#ef4444';
        // Oscilloscopio TOF
        c.fillStyle = '#031217'; rr(c, 16, 16, 236, 172, 10); c.fill();
        c.strokeStyle = '#22c55e'; c.lineWidth = 1.6; c.stroke();
        c.strokeStyle = 'rgba(34,197,94,0.35)'; c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(26, 48); c.lineTo(240, 48); c.stroke(); c.setLineDash([]);
        for (var bi = 0; bi < 4; bi++) {
          var prog = Math.max(0, Math.min(1, st.tofAnim * 4 - bi));
          var bh = Math.round(bars[bi] * 1.08 * prog);
          c.fillStyle = tofPct >= 95 ? '#22c55e' : '#f59e0b';
          rr(c, 40 + bi * 48, 158 - bh, 28, Math.max(4, bh), 4); c.fill();
          c.fillStyle = '#cbd5e1'; c.font = 'bold 12px monospace'; c.textAlign = 'center';
          c.fillText('T' + (bi + 1), 54 + bi * 48, 176);
        }
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('MONITOR NEUROMUSCOLARE TOF', 270, 38);
        c.fillStyle = st.tofTriggered ? tofCol : '#64748b'; c.font = 'bold 30px monospace';
        c.fillText(st.tofTriggered ? ('TOF ' + tofPct + '%') : 'TOF ---%', 270, 82);
        c.fillStyle = '#f8fafc'; c.font = '13.5px sans-serif'; c.fillText('Fase: ' + (cs.phase || 'Risveglio S.O.'), 270, 114);
        c.fillStyle = '#fde68a'; c.fillText('Soglia estubazione: ≥ 95%', 270, 140);
        c.fillStyle = '#94a3b8'; c.font = '12px monospace'; c.fillText(cs.badge || 'Premi ⚡ INVIA STIMOLO', 270, 168);
      } else if (type === 'shock') {
        var g = GAUGES[st.selectedGauge];
        // Sacca flebo animata + camera gocciolamento live!
        c.fillStyle = '#0f172a'; rr(c, 22, 16, 110, 172, 10); c.fill();
        c.strokeStyle = g.col; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#bae6fd'; rr(c, 44, 24, 66, 54, 8); c.fill();
        c.fillStyle = '#0369a1'; c.font = 'bold 11px monospace'; c.textAlign = 'center'; c.fillText('NaCl 0,9%', 77, 54);
        // Camera gocciolamento + gocce animate a velocità reale Poiseuille!
        c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.strokeRect(66, 82, 22, 46);
        var dropY = 86 + ((frame * g.speed) % 38);
        c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(77, dropY, 4.2, 0, Math.PI * 2); c.fill();
        // Agocannula colorata in basso
        c.fillStyle = g.col; rr(c, 46, 140, 62, 22, 6); c.fill();
        c.fillStyle = '#0f172a'; c.font = 'bold 13px monospace'; c.fillText(g.g, 77, 156);
        // Monitor trauma + barre Poiseuille
        c.textAlign = 'left';
        c.fillStyle = '#fbbf24'; c.font = 'bold 13px monospace'; c.fillText('SIMULATORE PORTATA POISEUILLE (r⁴)', 152, 32);
        (cs.vitals || []).slice(0, 3).forEach(function (v, vi) {
          c.fillStyle = v.a ? 'rgba(153,27,27,0.55)' : '#0f172a';
          rr(c, 152 + vi * 118, 42, 110, 42, 7); c.fill();
          c.strokeStyle = v.a ? '#ef4444' : '#334155'; c.lineWidth = 1.4; c.stroke();
          c.fillStyle = '#94a3b8'; c.font = '10px monospace'; c.fillText(v.l, 160 + vi * 118, 57);
          c.fillStyle = v.a ? '#fecaca' : '#f8fafc'; c.font = 'bold 13px monospace'; c.fillText(v.v, 160 + vi * 118, 75);
        });
        GAUGES.forEach(function (gg, gi) {
          var y = 100 + gi * 18;
          var active = gi === st.selectedGauge;
          c.fillStyle = active ? '#fbbf24' : '#94a3b8'; c.font = 'bold 11px monospace'; c.fillText(gg.g, 152, y + 10);
          c.fillStyle = '#0f172a'; rr(c, 186, y, 240, 12, 4); c.fill();
          var bw = Math.round((gg.flow / 240) * 240);
          c.fillStyle = gg.col; rr(c, 186, y, bw, 12, 4); c.fill();
          if (active) { c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; rr(c, 186, y, bw, 12, 4); c.stroke(); }
          c.fillStyle = '#e2e8f0'; c.fillText(gg.flow + ' mL/m', 434, y + 10);
        });
      } else if (type === 'eras') {
        // Orologio chirurgico animato + timeline cliccabile
        var cx = 92, cy = 102, rad = 66;
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#38bdf8'; c.lineWidth = 3; c.stroke();
        var angles = [-150, -90, -25, 0, 55];
        var handAng = ((angles[st.selectedEraIdx] || 0) - 90) * Math.PI / 180;
        c.strokeStyle = '#fbbf24'; c.lineWidth = 3.5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(handAng) * 44, cy + Math.sin(handAng) * 44); c.stroke();
        c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#7dd3fc'; c.font = 'bold 12px monospace'; c.textAlign = 'center'; c.fillText('S.O. ' + (cs.opTime || '10:00'), cx, cy + 44);
        // Timeline destra
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('TIMELINE INTERATTIVA ERAS', 184, 34);
        c.fillStyle = '#f8fafc'; c.font = 'bold 13px sans-serif'; c.fillText(cs.badge || 'Percorso Perioperatorio', 184, 58);
        c.strokeStyle = '#334155'; c.lineWidth = 5; c.beginPath(); c.moveTo(196, 118); c.lineTo(490, 118); c.stroke();
        var cols = ['#f59e0b', '#38bdf8', '#22c55e', '#ef4444', '#a78bfa'];
        var labs = ['-6h', '-2h', '-45m', 'S.O.', 'Post'];
        for (var ei = 0; ei < 5; ei++) {
          var ex = 204 + ei * 70;
          var sel = ei === st.selectedEraIdx;
          if (sel) { c.fillStyle = 'rgba(251,191,36,0.28)'; c.beginPath(); c.arc(ex, 118, 18 + Math.sin(frame * 0.15) * 2, 0, Math.PI * 2); c.fill(); }
          c.fillStyle = cols[ei]; c.beginPath(); c.arc(ex, 118, sel ? 13 : 10, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#e2e8f0'; c.font = 'bold 11px monospace'; c.textAlign = 'center'; c.fillText(labs[ei], ex, 148);
        }
      } else if (type === 'orto') {
        // Illustrazione arto con gesso + hotspot 5P + indicatore pressione compartimentale
        c.fillStyle = '#0f172a'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = st.castOpened ? '#22c55e' : '#f59e0b'; c.lineWidth = 2; c.stroke();
        // Arto stilizzato + gesso
        c.fillStyle = '#f5cba7'; rr(c, 36, 78, 195, 42, 18); c.fill();
        c.fillStyle = st.castOpened ? 'rgba(226,232,240,0.45)' : '#e2e8f0';
        rr(c, 64, 72, 125, 54, 10); c.fill();
        c.strokeStyle = st.castOpened ? '#22c55e' : '#94a3b8'; c.lineWidth = 2; c.stroke();
        if (st.castOpened) {
          c.strokeStyle = '#22c55e'; c.setLineDash([5, 3]);
          c.beginPath(); c.moveTo(64, 99); c.lineTo(189, 99); c.stroke(); c.setLineDash([]);
        }
        // Dita (cianotiche/pallide finché non si apre il gesso!)
        c.fillStyle = st.castOpened ? '#fda4af' : '#93c5fd';
        for (var di = 0; di < 4; di++) { rr(c, 224, 80 + di * 10, 18, 7, 3); c.fill(); }
        c.fillStyle = '#fde68a'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
        c.fillText(st.castOpened ? '✅ GESSO APERTO · PRESSIONE ↓' : '⚠️ GESSO CHIUSO · CHECK 5 P', 141, 42);
        // Pannello destro segni 5P
        c.textAlign = 'left';
        c.fillStyle = '#fbbf24'; c.font = 'bold 13px monospace'; c.fillText('ISPEZIONE 5 P / TVP', 284, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var rev = !!st.inspectedOrto[si];
          var y = 46 + si * 34;
          c.fillStyle = rev ? (s.a ? 'rgba(153,27,27,0.5)' : 'rgba(20,83,45,0.45)') : '#0f172a';
          rr(c, 284, y, 220, 28, 6); c.fill();
          c.strokeStyle = rev ? (s.a ? '#ef4444' : '#22c55e') : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = '#cbd5e1'; c.font = 'bold 11px monospace'; c.fillText(s.l + ': ' + (rev ? s.v : 'Tocca per ispezionare'), 294, y + 18);
        });
      } else if (type === 'seno') {
        var opS = cs.opSide || 'DX';
        // Schema braccia DX / SX cliccabili
        ['DX', 'SX'].forEach(function (side, si) {
          var bx = 18 + si * 116;
          var isOp = side === opS;
          var tested = st.armTested === side;
          c.fillStyle = isOp ? 'rgba(239,68,68,0.22)' : 'rgba(34,197,94,0.2)';
          rr(c, bx, 20, 104, 164, 12); c.fill();
          c.strokeStyle = tested ? '#fbbf24' : (isOp ? '#ef4444' : '#22c55e'); c.lineWidth = tested ? 3 : 2; c.stroke();
          // Disegno braccio + bracciale PA se testato
          c.fillStyle = '#f5cba7'; rr(c, bx + 36, 48, 32, 86, 12); c.fill();
          if (tested) {
            c.fillStyle = isOp ? '#ef4444' : '#0284c7';
            rr(c, bx + 30, 68, 44, 24, 5); c.fill();
          }
          c.fillStyle = '#f8fafc'; c.font = 'bold 13px monospace'; c.textAlign = 'center';
          c.fillText('ARTO ' + side, bx + 52, 38);
          c.fillStyle = isOp ? '#fca5a5' : '#86efac'; c.font = 'bold 11px monospace';
          c.fillText(isOp ? '⛔ OPERATO' : '✅ SICURO', bx + 52, 162);
        });
        // Soffietto Redon animato a destra
        var rx = 258;
        c.fillStyle = '#0f172a'; rr(c, rx, 20, 244, 164, 12); c.fill();
        c.strokeStyle = '#ec4899'; c.lineWidth = 2; c.stroke();
        var expanded = (cs.drain || '').toLowerCase().indexOf('espanso') !== -1 || (cs.drain || '').toLowerCase().indexOf('perso') !== -1;
        var bh = expanded ? 72 : 44;
        c.fillStyle = expanded ? '#f59e0b' : '#22c55e';
        rr(c, rx + 22, 120 - bh / 2, 54, bh, 8); c.fill();
        c.fillStyle = '#0f172a'; c.font = 'bold 10px monospace'; c.textAlign = 'center';
        c.fillText(expanded ? 'ESPANSO' : 'VUOTO OK', rx + 49, 124);
        c.textAlign = 'left';
        c.fillStyle = '#f9a8d4'; c.font = 'bold 12.5px monospace'; c.fillText('REDON & FERITA', rx + 92, 46);
        c.fillStyle = '#f8fafc'; c.font = '12px sans-serif'; c.fillText('Ferita: ' + (cs.wound || 'Lineare'), rx + 92, 74);
        c.fillStyle = '#fde68a'; c.fillText('Drain: ' + (cs.drain || 'Vuoto OK'), rx + 92, 100);
        c.fillStyle = '#cbd5e1'; c.fillText('TC: ' + (cs.temp || '36.6°C'), rx + 92, 126);
        c.fillStyle = '#94a3b8'; c.font = '11px monospace'; c.fillText('Clicca braccia o Redon!', rx + 92, 160);
      } else if (type === 'stroke') {
        var hrs = cs.hours || 2.3;
        var inW = hrs <= 4.5;
        // Barra countdown 4,5h animata
        c.fillStyle = '#7dd3fc'; c.font = 'bold 13px monospace'; c.textAlign = 'left';
        c.fillText('🧠 FINESTRA TROMBOLISI r-tPA (4,5h) · ESORDIO: ' + hrs + 'h FA', 20, 30);
        c.fillStyle = '#0f172a'; rr(c, 20, 40, 480, 22, 9); c.fill();
        c.fillStyle = 'rgba(34,197,94,0.22)'; rr(c, 20, 40, 360, 22, 9); c.fill();
        var wBar = Math.min(480, Math.round((hrs / 6) * 480));
        c.fillStyle = inW ? '#22c55e' : '#ef4444'; rr(c, 20, 40, wBar, 22, 9); c.fill();
        c.strokeStyle = '#fbbf24'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(380, 36); c.lineTo(380, 66); c.stroke();
        // Avatar FAST + Pompa r-tPA
        c.fillStyle = '#0f172a'; rr(c, 20, 76, 150, 114, 10); c.fill();
        c.strokeStyle = st.fastTested ? '#38bdf8' : '#334155'; c.lineWidth = 1.6; c.stroke();
        c.fillStyle = '#fde68a'; c.beginPath(); c.arc(95, 116, 22, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0f172a'; c.fillRect(85, 110, 4, 4); c.fillRect(101, 110, 4, 4);
        // Bocca asimmetrica (FAST Face)
        c.strokeStyle = '#991b1b'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(85, 126); c.quadraticCurveTo(95, 124, 106, st.fastTested ? 132 : 126); c.stroke();
        c.fillStyle = '#bae6fd'; c.font = 'bold 11px monospace'; c.textAlign = 'center'; c.fillText(st.fastTested ? 'FAST: POSITIVO!' : 'AVATAR FAST', 95, 174);
        // Pompa r-tPA + segni
        c.textAlign = 'left';
        c.fillStyle = st.pumpStopped ? 'rgba(153,27,27,0.45)' : '#0f172a';
        rr(c, 184, 76, 316, 114, 10); c.fill();
        c.strokeStyle = st.pumpStopped ? '#ef4444' : '#22c55e'; c.lineWidth = 1.8; c.stroke();
        c.fillStyle = st.pumpStopped ? '#fca5a5' : '#4ade80'; c.font = 'bold 12px monospace';
        c.fillText(st.pumpStopped ? '🛑 POMPA r-tPA ARRESTATA · TC URGENTE' : '💧 MONITOR STROKE UNIT & POMPA', 196, 98);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var sx = 196 + (si % 2) * 150, sy = 114 + Math.floor(si / 2) * 34;
          c.fillStyle = s.a ? '#fca5a5' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, sx, sy + 14);
        });
      } else if (type === 'glico') {
        if (st.dropApplied && st.glicoProgress < 1) {
          st.glicoProgress = Math.min(1, st.glicoProgress + 0.035);
          if (st.glicoProgress >= 1) {
            var vH = cs.hgt || 52;
            setStatus('🩸 Lettura HGT completata: ' + vH + ' mg/dL — ' + (cs.statusText || ''), (vH < 70 || vH > 250) ? 'danger' : 'ok');
          }
        }
        var hgt = cs.hgt || 52;
        var isAl = hgt < 70 || hgt > 250;
        // Glucometro grafico handheld
        c.fillStyle = '#1e293b'; rr(c, 34, 16, 174, 174, 24); c.fill();
        c.strokeStyle = '#64748b'; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = (st.glicoProgress >= 1 && isAl) ? '#3b0d14' : '#0b2219';
        rr(c, 52, 34, 138, 86, 10); c.fill();
        c.strokeStyle = (st.glicoProgress >= 1 && isAl) ? '#ef4444' : '#22c55e'; c.lineWidth = 2; c.stroke();
        c.textAlign = 'center';
        c.fillStyle = (st.glicoProgress >= 1 && isAl) ? '#fca5a5' : '#4ade80';
        c.font = 'bold 34px monospace';
        c.fillText(st.glicoProgress >= 1 ? String(hgt) : (st.dropApplied ? '...' : '---'), 121, 86);
        c.fillStyle = '#94a3b8'; c.font = '11px monospace'; c.fillText('mg/dL', 121, 106);
        // Striscia reattiva + goccia sangue animata
        c.fillStyle = '#f8fafc'; rr(c, 108, 146, 26, 44, 4); c.fill();
        if (st.dropApplied) {
          c.fillStyle = '#dc2626';
          c.beginPath(); c.arc(121, 176 - st.glicoProgress * 22, 6, 0, Math.PI * 2); c.fill();
        }
        // Curva glicemica a destra
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('ANDAMENTO GLICEMICO LIVE', 232, 36);
        c.fillStyle = '#0f172a'; rr(c, 232, 48, 268, 92, 10); c.fill();
        c.fillStyle = 'rgba(34,197,94,0.16)'; c.fillRect(234, 84, 264, 26);
        c.strokeStyle = isAl ? '#ef4444' : '#22c55e'; c.lineWidth = 2.5; c.beginPath();
        for (var gx = 0; gx < 250; gx += 8) {
          var targetY = hgt < 70 ? 128 : (hgt > 250 ? 60 : 96);
          var py = st.glicoProgress >= 1 ? (targetY + Math.sin((gx + frame * 2) * 0.06) * 3) : 96;
          if (gx === 0) c.moveTo(240 + gx, py); else c.lineTo(240 + gx, py);
        }
        c.stroke();
        c.fillStyle = '#e2e8f0'; c.font = '12.5px sans-serif'; c.fillText(cs.statusText || 'Stato paziente', 232, 166);
      } else if (type === 'dialisi') {
        var noThrill = JSON.stringify(cs.signs || []).indexOf('ASSENTE') !== -1;
        // Braccio con FAV + tracciato acustico/ECG live
        c.fillStyle = '#0f172a'; rr(c, 18, 16, 234, 172, 10); c.fill();
        c.strokeStyle = (st.favListened && noThrill) ? '#ef4444' : '#14b8a6'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#f5cba7'; rr(c, 36, 40, 198, 40, 16); c.fill();
        // Vena FAV pulsante
        c.strokeStyle = (st.favListened && noThrill) ? '#64748b' : '#2563eb'; c.lineWidth = 6;
        c.beginPath(); c.moveTo(54, 60); c.quadraticCurveTo(135, 50, 212, 62); c.stroke();
        // Onda Doppler / ECG in basso
        c.fillStyle = '#031018'; rr(c, 28, 102, 214, 72, 8); c.fill();
        c.strokeStyle = (st.favListened && noThrill) ? '#ef4444' : '#22c55e'; c.lineWidth = 2; c.beginPath();
        for (var dx = 0; dx < 204; dx += 4) {
          var dy = 138;
          if (st.favListened && !noThrill) {
            var ph = (dx + frame * 3) % 48;
            dy = 138 - (ph < 18 ? Math.sin((ph / 18) * Math.PI) * 24 : 0);
          }
          if (dx === 0) c.moveTo(32 + dx, dy); else c.lineTo(32 + dx, dy);
        }
        c.stroke();
        c.fillStyle = '#cbd5e1'; c.font = 'bold 10.5px monospace'; c.textAlign = 'center';
        c.fillText(st.favListened ? (noThrill ? '🚨 FLUSSO ASSENTE (TROMBOSI!)' : '✅ THRILL / MONITOR ATTIVO') : 'Clicca per palpare/auscultare FAV', 135, 118);
        // Pannello parametri destra
        c.textAlign = 'left';
        c.fillStyle = '#2dd4bf'; c.font = 'bold 13px monospace'; c.fillText('MONITOR DIALISI & K⁺', 270, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 270, y, 232, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11.5px monospace';
          c.fillText(s.l + ': ' + s.v, 280, y + 18);
        });
      } else if (type === 'epato') {
        // Bottiglia paracentesi graduata animata + mani asterixis
        c.fillStyle = '#0f172a'; rr(c, 18, 16, 178, 172, 10); c.fill();
        c.strokeStyle = '#22c55e'; c.lineWidth = 1.8; c.stroke();
        // Mani flapping tremor animate!
        var flap = st.epatoTested ? Math.sin(frame * 0.28) * 14 : 0;
        c.fillStyle = '#f5cba7';
        c.save(); c.translate(72, 86); c.rotate((flap - 20) * Math.PI / 180); rr(c, 0, -10, 46, 18, 7); c.fill(); c.restore();
        c.save(); c.translate(72, 128); c.rotate((-flap - 15) * Math.PI / 180); rr(c, 0, -10, 46, 18, 7); c.fill(); c.restore();
        c.fillStyle = '#fde68a'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
        c.fillText(st.epatoTested ? '🤲 FLAPPING / BILANCIO LIVE' : 'Premi TEST EPATO', 107, 40);
        // Segni epato-pancreatici a destra
        c.textAlign = 'left';
        c.fillStyle = '#4ade80'; c.font = 'bold 13px monospace'; c.fillText('QUADRO EPATO-PANCREATICO', 214, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 214, y, 288, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11.5px monospace';
          c.fillText(s.l + ': ' + s.v, 224, y + 18);
        });
      } else if (type === 'pneumo') {
        // Sinistra: Manometro cuffia analogico animato
        var cxp = 104, cyp = 108, cr = 64;
        var cok = st.cuffMmHg >= 12 && st.cuffMmHg <= 25;
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(cxp, cyp, cr, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#64748b'; c.lineWidth = 3; c.stroke();
        // Arco verde zona sicura 12-25 mmHg
        var a1 = (-120 + (12 / 60) * 240 - 90) * Math.PI / 180;
        var a2 = (-120 + (25 / 60) * 240 - 90) * Math.PI / 180;
        c.strokeStyle = '#22c55e'; c.lineWidth = 9; c.beginPath(); c.arc(cxp, cyp, cr - 10, a1, a2); c.stroke();
        var nAng = (-120 + (st.cuffMmHg / 60) * 240 - 90) * Math.PI / 180;
        c.strokeStyle = cok ? '#4ade80' : '#ef4444'; c.lineWidth = 3.5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cxp, cyp); c.lineTo(cxp + Math.cos(nAng) * 48, cyp + Math.sin(nAng) * 48); c.stroke();
        c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(cxp, cyp, 5.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = cok ? '#4ade80' : '#fca5a5'; c.font = 'bold 14px monospace'; c.textAlign = 'center';
        c.fillText(st.cuffMmHg + ' mmHg', cxp, cyp + 42);
        c.fillStyle = '#c4b5fd'; c.font = 'bold 11px monospace'; c.fillText('MANOMETRO CUFFIA', cxp, 28);
        // Destra: Maschera di Venturi + valvola colorata selezionata + onda pletismografica SpO2!
        var vv = VENTURI[st.venturiIdx];
        c.fillStyle = '#0f172a'; rr(c, 198, 18, 304, 170, 10); c.fill();
        c.strokeStyle = '#8b5cf6'; c.lineWidth = 2; c.stroke();
        // Maschera + ugello Venturi colorato
        c.fillStyle = 'rgba(226,232,240,0.22)'; c.beginPath(); c.ellipse(254, 86, 30, 38, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#bae6fd'; c.lineWidth = 2; c.stroke();
        c.fillStyle = vv.bg; rr(c, 238, 122, 32, 30, 5); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.5; c.stroke();
        c.fillStyle = vv.fg; c.font = 'bold 10px monospace'; c.textAlign = 'center'; c.fillText(vv.pct, 254, 141);
        // Monitor SpO2 animato
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 12px monospace'; c.fillText('VENTURI ' + vv.pct + ' (' + vv.name + ')', 304, 42);
        c.fillStyle = (vv.spo2 <= 92) ? '#4ade80' : '#fbbf24'; c.font = 'bold 28px monospace'; c.fillText('SpO₂ ' + vv.spo2 + '%', 304, 78);
        c.strokeStyle = '#38bdf8'; c.lineWidth = 2; c.beginPath();
        for (var px = 0; px < 176; px += 4) {
          var py = 128 - Math.max(0, Math.sin((px + frame * 3) * 0.14)) * 22;
          if (px === 0) c.moveTo(304 + px, py); else c.lineTo(304 + px, py);
        }
        c.stroke();
        c.fillStyle = '#cbd5e1'; c.font = '11px monospace'; c.fillText('Target BPCO: 88–92% · Cuffia 12–25', 304, 168);
      } else if (type === 'uro') {
        var dr = cs.drainedMl || 2600;
        var realD = dr - st.irrigMl;
        var bCol = cs.bagColor === 'red' ? '#dc2626' : (cs.bagColor === 'rose' ? '#fb7185' : '#eab308');
        // Sacca irrigazione appesa + goccia animata + sacca drenaggio 3 vie!
        c.fillStyle = '#bae6fd'; rr(c, 28, 18, 66, 52, 8); c.fill();
        c.fillStyle = '#0369a1'; c.font = 'bold 10px monospace'; c.textAlign = 'center'; c.fillText('IRRIG.', 61, 40);
        c.fillText(st.irrigMl + ' mL', 61, 56);
        // Tubo e goccia
        c.strokeStyle = '#38bdf8'; c.lineWidth = 3; c.beginPath(); c.moveTo(61, 70); c.lineTo(61, 108); c.lineTo(132, 108); c.stroke();
        c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(61, 74 + ((frame * 2.5) % 30), 3.5, 0, Math.PI * 2); c.fill();
        // Sacca drenaggio graduata
        c.fillStyle = '#0f172a'; rr(c, 132, 34, 96, 148, 10); c.fill();
        c.strokeStyle = st.pinzAlert ? '#ef4444' : '#38bdf8'; c.lineWidth = 2.2; c.stroke();
        var fillH = Math.max(18, Math.min(116, Math.round((dr / 3000) * 116)));
        c.fillStyle = bCol; rr(c, 138, 174 - fillH, 84, fillH, 6); c.fill();
        c.fillStyle = '#0f172a'; c.font = 'bold 12px monospace'; c.fillText(dr + ' mL', 180, 148);
        c.fillStyle = '#bae6fd'; c.font = 'bold 10px monospace'; c.fillText('SACCA 3 VIE', 180, 50);
        // Pannello calcolo live
        c.textAlign = 'left';
        c.fillStyle = '#7dd3fc'; c.font = 'bold 13px monospace'; c.fillText('URO LAB · BILANCIO 3 VIE LIVE', 250, 38);
        c.fillStyle = '#f8fafc'; c.font = '13px monospace'; c.fillText('Volume Drenato:   ' + dr + ' mL', 250, 68);
        c.fillStyle = '#fde68a'; c.fillText('Volume Irrigato: -' + st.irrigMl + ' mL', 250, 92);
        c.fillStyle = realD >= 200 ? '#4ade80' : '#f87171'; c.font = 'bold 19px monospace';
        c.fillText('Diuresi Reale: ' + realD + ' mL', 250, 126);
        c.fillStyle = st.pinzAlert ? '#fca5a5' : '#94a3b8'; c.font = 'bold 11.5px monospace';
        c.fillText(st.pinzAlert ? '🚨 MAI PINZARE IL CATETERE!' : '1 Fr = 0,33 mm · ' + (cs.badge || ''), 250, 160);
      } else if (type === 'chir') {
        // Paziente bedside stilizzato + animazione manovre semeiologiche!
        c.fillStyle = '#0f172a'; rr(c, 18, 16, 176, 172, 10); c.fill();
        c.strokeStyle = '#14b8a6'; c.lineWidth = 2; c.stroke();
        // Testa + tronco stilizzati
        var twitch = (st.chirTest === 0) ? Math.sin(frame * 0.6) * 3 : 0;
        c.fillStyle = '#fde68a'; c.beginPath(); c.arc(106 + twitch, 56, 20, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0ea5e9'; rr(c, 74, 82, 64, 72, 12); c.fill();
        if (st.chirTest === 1) { c.fillStyle = '#ef4444'; rr(c, 140, 94, 24, 18, 4); c.fill(); }
        if (st.chirTest === 2) { c.fillStyle = 'rgba(239,68,68,0.55)'; c.beginPath(); c.arc(94, 114, 12 + Math.sin(frame * 0.2) * 3, 0, Math.PI * 2); c.fill(); }
        if (st.chirTest === 3) { c.strokeStyle = '#fbbf24'; c.lineWidth = 3; c.beginPath(); c.arc(106, 134, 10 + Math.sin(frame * 0.22) * 4, 0, Math.PI * 2); c.stroke(); }
        c.fillStyle = '#5eead4'; c.font = 'bold 10.5px monospace'; c.textAlign = 'center'; c.fillText('ESAME BEDSIDE LIVE', 106, 174);
        // Segni a destra
        c.textAlign = 'left';
        c.fillStyle = '#2dd4bf'; c.font = 'bold 13px monospace'; c.fillText('QUADRO CHIRURGIA GENERALE', 212, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 212, y, 290, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11.5px monospace';
          c.fillText(s.l + ': ' + s.v, 222, y + 18);
        });
      } else if (type === 'trauma') {
        // Diafanoscopio RX / RMN commutabile con barra di scansione!
        var isRmn = st.rxMode === 'RMN';
        c.fillStyle = isRmn ? '#031320' : '#090d14'; rr(c, 16, 14, 214, 176, 10); c.fill();
        c.strokeStyle = isRmn ? '#38bdf8' : '#cbd5e1'; c.lineWidth = 2.2; c.stroke();
        // Osso lungo radiografico (diafisi + fisi + epifisi)
        c.fillStyle = isRmn ? 'rgba(125,211,252,0.75)' : 'rgba(226,232,240,0.85)';
        rr(c, 98, 28, 46, 92, 10); c.fill();
        rr(c, 86, 128, 70, 42, 14); c.fill();
        // Cartilagine di accrescimento (fisi) — in RMN si illumina la lesione nascosta!
        c.fillStyle = isRmn ? '#ef4444' : '#334155';
        c.fillRect(92, 120, 58, 7);
        if (isRmn) {
          st.scanX = (st.scanX + 2.6) % 214;
          c.fillStyle = 'rgba(56,189,248,0.22)'; c.fillRect(16 + st.scanX - 10, 14, 20, 176);
          c.fillStyle = '#fca5a5'; c.font = 'bold 10.5px monospace'; c.textAlign = 'center';
          c.fillText('⚡ LESIONE FISI / TESSUTI MOLLI!', 123, 184);
        } else {
          c.fillStyle = '#cbd5e1'; c.font = 'bold 10.5px monospace'; c.textAlign = 'center';
          c.fillText('RX STANDARD · Clicca per RMN', 123, 184);
        }
        // Segni clinici a destra
        c.textAlign = 'left';
        c.fillStyle = '#fbbf24'; c.font = 'bold 13px monospace'; c.fillText('DIAFANOSCOPIO (' + st.rxMode + ')', 246, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 246, y, 258, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 254, y + 18);
        });
      } else if (type === 'sala_ch') {
        // Campo operatorio illuminato dalla Scialitica!
        var cone = c.createRadialGradient(130, 102, 12, 130, 102, 110);
        cone.addColorStop(0, 'rgba(254,249,195,0.28)'); cone.addColorStop(1, 'rgba(254,249,195,0)');
        c.fillStyle = cone; c.fillRect(0, 0, 260, H);
        c.fillStyle = '#064e3b'; rr(c, 26, 28, 206, 148, 14); c.fill();
        c.strokeStyle = '#10b981'; c.lineWidth = 2.2; c.stroke();
        if (cs.id === 'labch_s1') {
          // Bracci robotici che si staccano step-by-step!
          var detached = st.undockStep >= 3;
          var cartAway = st.undockStep >= 4;
          var armOff = cartAway ? 48 : (detached ? 20 : 0);
          c.strokeStyle = st.undockStep >= 2 ? '#22c55e' : '#f59e0b'; c.lineWidth = 6;
          c.beginPath(); c.moveTo(30 - armOff * 0.4, 54); c.lineTo(106 - armOff, 86); c.stroke();
          c.beginPath(); c.moveTo(30 - armOff * 0.4, 150); c.lineTo(106 - armOff, 118); c.stroke();
          c.fillStyle = '#0ea5e9'; rr(c, 108, 72, 82, 60, 10); c.fill();
          c.fillStyle = '#f8fafc'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
          c.fillText('UNDOCK ' + st.undockStep + '/5', 149, 106);
        } else if (cs.id === 'labch_s2') {
          // Vasi arteria (rossa) + vena (blu) cliccabili sul campo operatorio!
          var aClamped = st.clampedOrder.indexOf('A') !== -1;
          var vClamped = st.clampedOrder.indexOf('V') !== -1;
          c.strokeStyle = '#ef4444'; c.lineWidth = 10;
          c.beginPath(); c.moveTo(46, 76); c.lineTo(210, 76); c.stroke();
          c.strokeStyle = '#3b82f6'; c.lineWidth = 10;
          c.beginPath(); c.moveTo(46, 130); c.lineTo(210, 130); c.stroke();
          if (aClamped) { c.fillStyle = '#fbbf24'; c.fillRect(122, 62, 12, 28); }
          if (vClamped) { c.fillStyle = '#fbbf24'; c.fillRect(122, 116, 12, 28); }
          c.fillStyle = '#ffffff'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
          c.fillText('ARTERIA ' + (aClamped ? '(CLAMP)' : ''), 128, 56);
          c.fillText('VENA ' + (vClamped ? '(CLAMP)' : ''), 128, 160);
        } else {
          // Tavolo chirurgico con 3 bersagli illuminati
          c.fillStyle = '#0ea5e9'; rr(c, 64, 58, 130, 88, 14); c.fill();
          c.fillStyle = '#fef08a'; c.font = 'bold 12px monospace'; c.textAlign = 'center';
          c.fillText('SCIALITICA ATTIVA', 129, 106);
        }
        // Pannello parametri destra
        c.textAlign = 'left';
        c.fillStyle = '#4ade80'; c.font = 'bold 13px monospace'; c.fillText('SALA OPERATORIA LIVE', 250, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 250, y, 254, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 258, y + 18);
        });
      } else if (type === 'preop_ch') {
        // Schema posizionamento pre-op sul lettino (Trendelenburg vs Flank)
        c.fillStyle = '#0f172a'; rr(c, 16, 16, 228, 172, 10); c.fill();
        c.strokeStyle = '#38bdf8'; c.lineWidth = 2; c.stroke();
        c.save();
        c.translate(130, 108);
        if (st.preopPos === 'trend') {
          c.rotate(-0.22); // Capo in basso (Trendelenburg)
          c.fillStyle = '#334155'; rr(c, -82, 6, 164, 14, 4); c.fill();
          c.fillStyle = '#fde68a'; c.beginPath(); c.arc(-62, -6, 11, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#0ea5e9'; rr(c, -46, -14, 108, 18, 6); c.fill();
          c.strokeStyle = '#22c55e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-78, 6); c.lineTo(78, 6); c.stroke();
        } else {
          // Posizione laterale Flank con supporto toracico + cinghia bacino
          c.fillStyle = '#334155'; rr(c, -82, 14, 164, 14, 4); c.fill();
          c.fillStyle = '#fde68a'; c.beginPath(); c.arc(-58, -4, 11, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#14b8a6'; rr(c, -42, -12, 98, 22, 8); c.fill();
          c.fillStyle = '#fbbf24'; rr(c, -22, 4, 22, 10, 3); c.fill(); // supporto toracico (NON ascella!)
          c.fillStyle = '#ef4444'; c.fillRect(18, -14, 10, 28); // cinghia bacino
        }
        c.restore();
        c.fillStyle = '#7dd3fc'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
        c.fillText(st.preopPos === 'trend' ? 'TRENDELENBURG · NO SHOULDER BRACES' : 'FLANK · NO ASCELLA · BRACCIO <90°', 130, 38);
        var doneCnt = Object.keys(st.preopChecks).filter(function (k) { return st.preopChecks[k]; }).length;
        c.fillStyle = doneCnt === 4 ? '#4ade80' : '#fde68a';
        c.fillText('SIGN-IN CHECKLIST: ' + doneCnt + '/4', 130, 174);
        // Segni pre-op destra
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('HOLDING PREOPERATORIO', 260, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 260, y, 244, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 268, y + 18);
        });
      } else if (type === 'postop_ch') {
        // 4 Flaconi drenaggio chirurgico animati (Sieroso / Ematico / Biliare / Pancreatico)
        var dCols = ['#facc15', '#dc2626', '#16a34a', '#f97316'];
        var dLabs = ['SIEROSO', 'EMATICO', 'BILIARE', 'FISTOLA'];
        c.fillStyle = '#0f172a'; rr(c, 16, 16, 232, 172, 10); c.fill();
        c.strokeStyle = '#14b8a6'; c.lineWidth = 1.8; c.stroke();
        c.fillStyle = '#5eead4'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
        c.fillText('ISPEZIONE DRENAGGI · RECOVERY ROOM', 132, 34);
        for (var di = 0; di < 4; di++) {
          var bx = 28 + di * 54;
          var selD = di === st.drainIdx;
          c.fillStyle = '#1e293b'; rr(c, bx, 52, 42, 96, 7); c.fill();
          c.strokeStyle = selD ? '#fbbf24' : '#475569'; c.lineWidth = selD ? 2.5 : 1.3; c.stroke();
          var hLvl = 46 + Math.sin(frame * 0.08 + di) * 4;
          c.fillStyle = dCols[di]; rr(c, bx + 4, 144 - hLvl, 34, hLvl, 4); c.fill();
          c.fillStyle = selD ? '#fef08a' : '#cbd5e1'; c.font = 'bold 8.5px monospace';
          c.fillText(dLabs[di], bx + 21, 166);
        }
        // Monitor Recovery Room a destra
        c.textAlign = 'left';
        c.fillStyle = '#2dd4bf'; c.font = 'bold 13px monospace'; c.fillText('RECOVERY ROOM · SBAR', 264, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 264, y, 240, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 272, y + 18);
        });
      } else if (type === 'pk_lab') {
        // Curva plasmatica Concentrazione/Tempo animata con MTC, Finestra Terapeutica e MEC
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = '#7c3aed'; c.lineWidth = 2; c.stroke();
        // Banda Finestra Terapeutica
        c.fillStyle = 'rgba(34, 197, 94, 0.14)'; c.fillRect(28, 64, 226, 62);
        c.strokeStyle = '#ef4444'; c.setLineDash([5, 3]); c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(28, 64); c.lineTo(254, 64); c.stroke();
        c.strokeStyle = '#38bdf8';
        c.beginPath(); c.moveTo(28, 126); c.lineTo(254, 126); c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#fca5a5'; c.font = 'bold 9px monospace'; c.textAlign = 'left'; c.fillText('MTC (Soglia Tossica)', 32, 60);
        c.fillStyle = '#86efac'; c.fillText('FINESTRA TERAPEUTICA', 32, 96);
        c.fillStyle = '#7dd3fc'; c.fillText('MEC (Soglia Efficace)', 32, 138);
        // Curva PK dinamica
        var mult = st.pkCyp === 'INIB' ? 1.48 : (st.pkCyp === 'IND' ? 0.52 : 1.0);
        var decay = st.pkUrine === 'BAS' ? 1.35 : 1.0;
        c.strokeStyle = st.pkCyp === 'INIB' ? '#f87171' : (st.pkCyp === 'IND' ? '#fbbf24' : '#a78bfa');
        c.lineWidth = 3; c.beginPath();
        for (var xi = 0; xi <= 220; xi += 4) {
          var t = xi / 40;
          var valY = (st.pkRoute === 'EV')
            ? Math.exp(-0.42 * decay * t) * 115 * mult
            : (Math.exp(-0.35 * decay * t) - Math.exp(-1.9 * t)) * 145 * mult;
          var py = Math.max(24, Math.min(176, 174 - valY));
          if (xi === 0) c.moveTo(30 + xi, py); else c.lineTo(30 + xi, py);
        }
        c.stroke();
        // Pallino scanner animato sulla curva
        var scanX = (frame * 2) % 220;
        var stT = scanX / 40;
        var scanVal = (st.pkRoute === 'EV') ? Math.exp(-0.42 * decay * stT) * 115 * mult : (Math.exp(-0.35 * decay * stT) - Math.exp(-1.9 * stT)) * 145 * mult;
        c.fillStyle = '#fde047'; c.beginPath(); c.arc(30 + scanX, Math.max(24, Math.min(176, 174 - scanVal)), 4.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#c4b5fd'; c.font = 'bold 10px monospace'; c.fillText('VIA: ' + st.pkRoute + ' · CYP: ' + st.pkCyp + ' · pH: ' + st.pkUrine, 24, 34);
        // Pannello dati destra
        c.fillStyle = '#a78bfa'; c.font = 'bold 13px monospace'; c.fillText('LAB FARMACOCINETICA ADME', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      } else if (type === 'pd_lab') {
        // Curva Log-Dose-Risposta animata (Agonista vs Competitivo vs Non Competitivo)
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = '#06b6d4'; c.lineWidth = 2; c.stroke();
        // Assi
        c.strokeStyle = '#475569'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(36, 36); c.lineTo(36, 170); c.lineTo(252, 170); c.stroke();
        // Curva base agonista (tratteggiata verde)
        c.strokeStyle = 'rgba(74, 222, 128, 0.5)'; c.setLineDash([4, 3]); c.lineWidth = 2; c.beginPath();
        for (var dx = 0; dx <= 200; dx += 4) {
          var sig0 = 1 / (1 + Math.exp(-(dx - 85) / 18));
          var y0 = 168 - sig0 * 116;
          if (dx === 0) c.moveTo(40 + dx, y0); else c.lineTo(40 + dx, y0);
        }
        c.stroke(); c.setLineDash([]);
        // Curva attiva
        var shiftX = st.pdMode === 'COMP' ? 52 : 0;
        var emaxSc = st.pdMode === 'NONCOMP' ? 0.52 : 1.0;
        c.strokeStyle = st.pdMode === 'NONCOMP' ? '#ef4444' : (st.pdMode === 'COMP' ? '#facc15' : '#22c55e');
        c.lineWidth = 3; c.beginPath();
        for (var dx2 = 0; dx2 <= 200; dx2 += 4) {
          var sig = emaxSc / (1 + Math.exp(-(dx2 - (85 + shiftX)) / 18));
          var y2 = 168 - sig * 116;
          if (dx2 === 0) c.moveTo(40 + dx2, y2); else c.lineTo(40 + dx2, y2);
        }
        c.stroke();
        // Punto EC50 pulsante
        var ecX = 40 + 85 + shiftX, ecY = 168 - (emaxSc * 0.5) * 116;
        c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(ecX, ecY, 4.5 + Math.sin(frame * 0.14), 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e0f2fe'; c.font = 'bold 9.5px monospace'; c.textAlign = 'left';
        c.fillText('EC50 · Emax ' + Math.round(emaxSc * 100) + '% · GPCR: ' + st.pdGprot, 26, 32);
        // Pannello destra
        c.fillStyle = '#22d3ee'; c.font = 'bold 13px monospace'; c.fillText('RECETTORI & DOSE-RISPOSTA', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      } else if (type === 'gal_lab') {
        // Siringa graduata animata + Cappa a flusso laminare verticale
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = st.galHood ? '#22c55e' : '#38bdf8'; c.lineWidth = 2; c.stroke();
        if (st.galHood) {
          c.strokeStyle = 'rgba(56, 189, 248, 0.35)'; c.lineWidth = 1.5;
          for (var fx = 32; fx <= 250; fx += 22) {
            var fy = 24 + ((frame * 2 + fx) % 140);
            c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx, fy + 16); c.stroke();
          }
        }
        // Corpo siringa orizzontale
        c.fillStyle = '#e2e8f0'; rr(c, 42, 74, 152, 42, 6); c.fill();
        var fillW = Math.max(8, Math.min(144, (st.galMl / 10) * 144));
        c.fillStyle = '#38bdf8'; rr(c, 46, 78, fillW, 34, 4); c.fill();
        // Stantuffo + ago
        c.fillStyle = '#475569'; c.fillRect(46 + fillW, 77, 8, 36);
        c.fillStyle = '#94a3b8'; c.fillRect(54 + fillW, 91, 46, 8);
        c.fillStyle = '#cbd5e1'; c.fillRect(24, 93, 18, 4);
        // Tacche
        c.strokeStyle = '#0f172a'; c.lineWidth = 1.2;
        for (var tk = 0; tk <= 10; tk++) {
          var tx = 46 + tk * 14.4;
          c.beginPath(); c.moveTo(tx, 74); c.lineTo(tx, tk % 2 === 0 ? 86 : 81); c.stroke();
        }
        c.fillStyle = '#fef08a'; c.font = 'bold 11px monospace'; c.textAlign = 'center';
        c.fillText('ASPIRATO: ' + st.galMl.toFixed(1) + ' mL · ' + st.galSyr, 140, 56);
        c.fillStyle = st.galHood ? '#4ade80' : '#fca5a5';
        c.fillText(st.galHood ? 'CAPPA FLUSSO LAMINARE: ATTIVA ✓' : 'CAPPA FLUSSO LAMINARE: SPENTA', 140, 154);
        // Pannello destra
        c.textAlign = 'left';
        c.fillStyle = '#38bdf8'; c.font = 'bold 13px monospace'; c.fillText('GALENICA & DILUIZIONI', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      } else if (type === 'dol_lab') {
        // Pupilla animata (miosi da oppioidi vs normalizzata con Naloxone) + Respirometro + Glutatione
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = '#ec4899'; c.lineWidth = 2; c.stroke();
        var cured = (st.dolAntidote === 'NALOX');
        // Occhio + pupilla
        c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(90, 88, 44, 24, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0284c7'; c.beginPath(); c.arc(90, 88, 19, 0, Math.PI * 2); c.fill();
        var pupR = cured ? 10 : 3.5;
        c.fillStyle = '#020617'; c.beginPath(); c.arc(90, 88, pupR, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(94, 84, 2.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = cured ? '#4ade80' : '#f87171'; c.font = 'bold 10px monospace'; c.textAlign = 'center';
        c.fillText(cured ? 'PUPILLA NORMALE · FR 14' : 'MIOSI PUNTIFORME · FR 3', 90, 134);
        // Barra Glutatione / NAPQI
        var nacOk = (st.dolAntidote === 'NAC');
        c.fillStyle = '#1e293b'; rr(c, 162, 46, 86, 106, 8); c.fill();
        c.fillStyle = nacOk ? '#22c55e' : '#ef4444';
        var barH = nacOk ? 78 : 26 + Math.sin(frame * 0.1) * 4;
        rr(c, 174, 140 - barH, 62, barH, 5); c.fill();
        c.fillStyle = '#f8fafc'; c.font = 'bold 9.5px monospace';
        c.fillText(nacOk ? 'GSH OK' : 'NAPQI ↑', 205, 162);
        // Pannello destra
        c.textAlign = 'left';
        c.fillStyle = '#f472b6'; c.font = 'bold 13px monospace'; c.fillText('TERAPIA DOLORE & ANTIDOTI', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      } else if (type === 'cv_lab') {
        // Nefrone stilizzato interattivo per Diuretici (Ansa / TCD / Collettore)
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = '#ef4444'; c.lineWidth = 2; c.stroke();
        // Glomerulo + Tubulo + Ansa di Henle + TCD + Collettore
        c.fillStyle = '#ef4444'; c.beginPath(); c.arc(54, 64, 14, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#94a3b8'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(68, 64); c.lineTo(94, 64); c.lineTo(94, 148); c.lineTo(132, 148); c.lineTo(132, 64); c.lineTo(196, 64); c.lineTo(196, 164); c.stroke();
        // Evidenziazione segmento attivo pulsante
        c.strokeStyle = (frame % 24 < 12) ? '#fde047' : '#38bdf8'; c.lineWidth = 9;
        c.beginPath();
        if (st.cvSeg === 'ANSA') { c.moveTo(132, 146); c.lineTo(132, 74); }
        else if (st.cvSeg === 'TCD') { c.moveTo(136, 64); c.lineTo(190, 64); }
        else { c.moveTo(196, 72); c.lineTo(196, 160); }
        c.stroke();
        c.fillStyle = '#fef08a'; c.font = 'bold 10.5px monospace'; c.textAlign = 'center';
        c.fillText(st.cvSeg === 'ANSA' ? 'ANSA: FUROSEMIDE (↓K⁺ ↓Ca²⁺)' : (st.cvSeg === 'TCD' ? 'TCD: TIAZIDICI (↑Ca²⁺ ↓K⁺)' : 'COLLETTORE: SPIRONOL. (↑K⁺)'), 140, 34);
        // Pannello destra
        c.textAlign = 'left';
        c.fillStyle = '#f87171'; c.font = 'bold 13px monospace'; c.fillText('CARDIO-VASCOLARE & INR', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      } else if (type === 'chem_lab') {
        // Curva Insuline / Piastra Antibiogramma / Target Onco animati
        c.fillStyle = '#071121'; rr(c, 16, 16, 250, 172, 10); c.fill();
        c.strokeStyle = '#10b981'; c.lineWidth = 2; c.stroke();
        if (st.chemTab === 'INS') {
          c.strokeStyle = '#475569'; c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(30, 162); c.lineTo(250, 162); c.stroke();
          // Ultrarapida (Lispro)
          c.strokeStyle = '#38bdf8'; c.lineWidth = 2.6; c.beginPath();
          c.moveTo(32, 160); c.quadraticCurveTo(64, 42, 114, 160); c.stroke();
          // Regolare
          c.strokeStyle = '#fbbf24'; c.lineWidth = 2.4; c.beginPath();
          c.moveTo(38, 160); c.quadraticCurveTo(100, 68, 175, 160); c.stroke();
          // Basale Glargine (piatta 24h)
          c.strokeStyle = '#4ade80'; c.lineWidth = 2.6; c.beginPath();
          c.moveTo(36, 132); c.lineTo(246, 132); c.stroke();
          c.fillStyle = '#7dd3fc'; c.font = 'bold 9.5px monospace'; c.textAlign = 'left';
          c.fillText('BLU: Lispro (-15m) · ORO: Regolare · VERDE: Glargine', 24, 34);
        } else {
          // Piastra Petri / Target cellulare animato
          c.fillStyle = '#064e3b'; c.beginPath(); c.arc(140, 106, 58, 0, Math.PI * 2); c.fill();
          c.strokeStyle = '#34d399'; c.lineWidth = 2; c.stroke();
          for (var ci = 0; ci < 3; ci++) {
            var cx = 104 + ci * 36, cy = 96 + (ci === 1 ? 22 : -6);
            var halo = 13 + Math.sin(frame * 0.08 + ci) * 2.5;
            c.fillStyle = 'rgba(56,189,248,0.22)'; c.beginPath(); c.arc(cx, cy, halo, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();
          }
          c.fillStyle = '#6ee7b7'; c.font = 'bold 10px monospace'; c.textAlign = 'center';
          c.fillText(st.chemTab === 'ATB' ? 'ANTIBIOGRAMMA: MRSA / PSEUDOMONAS' : (st.chemTab === 'ONCO' ? 'TARGET ONCO: mAb / ADC / CAR-T' : 'ALLERTA LATTATI · METFORMINA'), 140, 34);
        }
        // Pannello destra
        c.textAlign = 'left';
        c.fillStyle = '#34d399'; c.font = 'bold 13px monospace'; c.fillText('ANTIBIOTICI · ONCO · DIABETE', 278, 34);
        (cs.signs || []).slice(0, 4).forEach(function (s, si) {
          var y = 48 + si * 34;
          c.fillStyle = s.a ? 'rgba(153,27,27,0.48)' : '#0f172a';
          rr(c, 278, y, 226, 28, 6); c.fill();
          c.strokeStyle = s.a ? '#ef4444' : '#334155'; c.lineWidth = 1.3; c.stroke();
          c.fillStyle = s.a ? '#fecaca' : '#e2e8f0'; c.font = 'bold 11px monospace';
          c.fillText(s.l + ': ' + s.v, 286, y + 18);
        });
      }

      rafId = window.requestAnimationFrame(renderFrame);
    }

    renderFrame();

    return function cleanup() {
      alive = false;
      if (rafId) {
        try { window.cancelAnimationFrame(rafId); } catch (e) {}
        rafId = 0;
      }
    };
  }

  window.TIROCINIO_MINIGAMES = {
    mount: mountInteractiveStage
  };
})();
