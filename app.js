(() => {
  'use strict';

  const STORAGE_KEY = 'pertolongan_cemas_platform_v1';
  const PARTICIPANTS_DB_KEY = 'pertolongan_cemas_participants_v1';
  const SETTINGS_KEY = 'pertolongan_cemas_settings_v1';
  const ADMIN_EMAIL = 'admin@pmtg.edu.my';
  const ADMIN_PASS = 'pmtg@2026';
  const DATA = window.COURSE_DATA;

  const defaultSettings = () => ({
    platformTitle: 'ASAS PERTOLONGAN CEMAS',
    orgName: 'PLATFORM PEMBELAJARAN BERMODUL',
    platformSubtitle:
      'Kuasai kemahiran menyelamat nyawa melalui 5 modul interaktif lengkap dengan nota bergambar, video tutorial CPR & AED, kuiz setiap modul, serta ujian kelayakan sijil.',
    verifierName: 'UNIT KESELAMATAN & KESIHATAN',
    certTemplateDataUrl: 'sijil-rasmi.jpg',
    certTextY: 33,
    certTextColor: '#1e2024'
  });

  const defaultState = () => ({
    user: null, // { name, ic }
    modules: {
      1: { notesDone: false, videoDone: true, quizPassed: false, quizScore: null },
      2: { notesDone: false, videoDone: true, quizPassed: false, quizScore: null },
      3: { notesDone: false, videoDone: true, quizPassed: false, quizScore: null },
      4: { notesDone: false, videoDone: false, quizPassed: false, quizScore: null },
      5: { notesDone: false, videoDone: false, quizPassed: false, quizScore: null }
    },
    finalExam: {
      passed: false,
      score: null,
      total: DATA.finalExam.length,
      percent: null,
      completedAt: null,
      certId: null
    }
  });

  let state = loadState();
  let settings = loadSettings();
  let activeModuleId = null;
  let videoWatchTimer = null;
  let videoElapsedSeconds = 0;

  // DOM Elements
  const views = {
    register: document.getElementById('view-register'),
    dashboard: document.getElementById('view-dashboard'),
    module: document.getElementById('view-module'),
    exam: document.getElementById('view-exam'),
    certificate: document.getElementById('view-certificate'),
    admin: document.getElementById('view-admin')
  };

  const topNav = document.getElementById('top-nav');
  const navUserName = document.getElementById('nav-user-name');
  const navUserIc = document.getElementById('nav-user-ic');

  // ==================== STATE & DB PERSISTENCE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return defaultSettings();
      return { ...defaultSettings(), ...JSON.parse(raw) };
    } catch {
      return defaultSettings();
    }
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    applyPlatformSettings();
  }

  function loadParticipantsDB() {
    try {
      const raw = localStorage.getItem(PARTICIPANTS_DB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveParticipantsDB(list) {
    localStorage.setItem(PARTICIPANTS_DB_KEY, JSON.stringify(list));
  }

  function getFirebaseBase() {
    return (DATA.firebaseDbUrl || '').trim().replace(/\/+$/, '');
  }

  async function cloudPutParticipant(record) {
    const base = getFirebaseBase();
    if (!base || !record || !record.ic) return;
    const key = record.ic.replace(/\D/g, '');
    try {
      await fetch(`${base}/participants/${key}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      });
    } catch {}
  }

  async function cloudFetchParticipants() {
    const base = getFirebaseBase();
    if (!base) return null;
    try {
      const res = await fetch(`${base}/participants.json`);
      if (!res.ok) return null;
      const obj = await res.json();
      if (!obj || typeof obj !== 'object') return [];
      return Object.values(obj);
    } catch {
      return null;
    }
  }

  async function cloudDeleteParticipant(ic) {
    const base = getFirebaseBase();
    if (!base || !ic) return;
    const key = ic.replace(/\D/g, '');
    try {
      await fetch(`${base}/participants/${key}.json`, { method: 'DELETE' });
    } catch {}
  }

  function syncCurrentParticipantToDB() {
    if (!state.user || !state.user.ic) return;
    const db = loadParticipantsDB();
    const completedModulesCount = DATA.modules.filter((m) => isModuleComplete(m.id)).length;
    const record = {
      ic: state.user.ic,
      name: state.user.name,
      modules: JSON.parse(JSON.stringify(state.modules)),
      completedModulesCount,
      finalExam: { ...state.finalExam },
      updatedAt: new Date().toLocaleString('ms-MY', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    const idx = db.findIndex((p) => p.ic === state.user.ic);
    if (idx >= 0) {
      db[idx] = record;
    } else {
      db.push(record);
    }
    saveParticipantsDB(db);
    cloudPutParticipant(record);
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    syncCurrentParticipantToDB();
  }

  function applyPlatformSettings() {
    const orgBadge = document.getElementById('hero-org-badge');
    const heroTitle = document.getElementById('hero-main-title');
    const heroSub = document.getElementById('hero-main-subtitle');
    const brandText = document.querySelector('.brand-text');

    if (orgBadge) orgBadge.textContent = settings.orgName;
    if (heroTitle) heroTitle.textContent = settings.platformTitle;
    if (heroSub) heroSub.textContent = settings.platformSubtitle;
    if (brandText) brandText.textContent = settings.platformTitle;
  }

  // ==================== VIEW ROUTING ====================
  function showView(viewName) {
    stopVideoTimer();
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.classList.toggle('active', key === viewName);
    });

    if (viewName === 'register' || viewName === 'admin') {
      topNav.classList.add('hidden');
    } else {
      topNav.classList.remove('hidden');
      if (state.user) {
        navUserName.textContent = state.user.name;
        navUserIc.textContent = state.user.ic;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== IC VALIDATION & FORMATTING ====================
  function formatIC(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 12);
    if (digits.length <= 6) return digits;
    if (digits.length <= 8) return `${digits.slice(0, 6)}-${digits.slice(6)}`;
    return `${digits.slice(0, 6)}-${digits.slice(6, 8)}-${digits.slice(8)}`;
  }

  function isValidIC(ic) {
    const digits = ic.replace(/\D/g, '');
    return digits.length === 12;
  }

  // ==================== REGISTRATION HANDLERS ====================
  const inputName = document.getElementById('input-name');
  const inputIc = document.getElementById('input-ic');
  const errorName = document.getElementById('error-name');
  const errorIc = document.getElementById('error-ic');

  inputIc.addEventListener('input', (e) => {
    e.target.value = formatIC(e.target.value);
  });

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = inputName.value.trim().toUpperCase();
    const ic = formatIC(inputIc.value.trim());

    let valid = true;
    errorName.textContent = '';
    errorIc.textContent = '';

    if (name.length < 3) {
      errorName.textContent = 'Sila masukkan nama penuh yang sah (minimum 3 aksara).';
      valid = false;
    }

    if (!isValidIC(ic)) {
      errorIc.textContent = 'No. Kad Pengenalan mesti mengandungi tepat 12 digit.';
      valid = false;
    }

    if (!valid) return;

    const existing = loadParticipantsDB().find((p) => p.ic === ic);
    if (existing) {
      state = {
        ...defaultState(),
        user: { name, ic },
        modules: { ...defaultState().modules, ...(existing.modules || {}) },
        finalExam: { ...defaultState().finalExam, ...(existing.finalExam || {}) }
      };
    } else {
      state = defaultState();
      state.user = { name, ic };
    }

    saveState();
    renderDashboard();
    showView('dashboard');
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    const confirmed = window.confirm(
      'Adakah anda pasti mahu menukar peserta? Rekod kemajuan peserta semasa akan disimpan dan anda boleh log masuk semula menggunakan No. Kad Pengenalan yang sama.'
    );
    if (!confirmed) return;
    syncCurrentParticipantToDB();
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    inputName.value = '';
    inputIc.value = '';
    showView('register');
  });

  document.getElementById('nav-home-btn').addEventListener('click', () => {
    if (!state.user) return;
    renderDashboard();
    showView('dashboard');
  });

  // ==================== MODULE HELPERS ====================
  function isModuleComplete(modId) {
    const modMeta = DATA.modules.find((m) => m.id === modId);
    const modState = state.modules[modId];
    if (!modMeta || !modState) return false;
    const videoOk = modMeta.hasVideo ? modState.videoDone : true;
    return modState.notesDone && videoOk && modState.quizPassed;
  }

  function isModuleUnlocked(modId) {
    if (modId === 1) return true;
    return isModuleComplete(modId - 1);
  }

  function areAllModulesComplete() {
    return DATA.modules.every((m) => isModuleComplete(m.id));
  }

  // ==================== DASHBOARD RENDERING ====================
  function renderDashboard() {
    const container = document.getElementById('module-cards-container');
    container.innerHTML = '';

    let completedCount = 0;

    DATA.modules.forEach((mod) => {
      const unlocked = isModuleUnlocked(mod.id);
      const completed = isModuleComplete(mod.id);
      const modState = state.modules[mod.id];

      if (completed) completedCount += 1;

      const card = document.createElement('div');
      card.className = `module-row-card ${completed ? 'completed' : unlocked ? 'unlocked' : 'locked'}`;

      const videoPill = mod.hasVideo
        ? `<span class="mini-tag ${modState.videoDone ? 'done' : 'video-tag-pill'}">${
            modState.videoDone ? '✓ Video Ditonton' : '▶ Video Tutorial'
          }</span>`
        : '';

      const btnLabel = completed ? 'Ulang Kaji' : unlocked ? 'Mula Modul' : 'Terkunci';

      card.innerHTML = `
        <div class="mod-left">
          <div class="num-circle">${completed ? '✓' : mod.code}</div>
          <div class="mod-info">
            <h4>${mod.title}</h4>
            <p>${mod.summary}</p>
            <div class="mod-tags">
              <span class="mini-tag ${modState.notesDone ? 'done' : ''}">${
                modState.notesDone ? '✓ Nota Selesai' : 'Nota Lengkap'
              }</span>
              ${videoPill}
              <span class="mini-tag ${modState.quizPassed ? 'done' : ''}">${
                modState.quizPassed ? `✓ Kuiz (${modState.quizScore}%)` : 'Kuiz Modul'
              }</span>
            </div>
          </div>
        </div>
        <div>
          <button class="btn-primary" type="button" ${unlocked ? '' : 'disabled'}>
            ${btnLabel}
          </button>
        </div>
      `;

      if (unlocked) {
        card.querySelector('button').addEventListener('click', () => openModule(mod.id));
      }

      container.appendChild(card);
    });

    // Final Exam & Progress
    const allDone = areAllModulesComplete();
    const totalSteps = DATA.modules.length + 1;
    const doneSteps = completedCount + (state.finalExam.passed ? 1 : 0);
    const pct = Math.round((doneSteps / totalSteps) * 100);

    document.getElementById('overall-progress-pct').textContent = `${pct}%`;
    document.getElementById('overall-progress-bar').style.width = `${pct}%`;
    document.getElementById('overall-progress-text').textContent = `${doneSteps} daripada ${totalSteps} langkah selesai`;

    const statusPill = document.getElementById('cert-status-pill');
    const examBanner = document.getElementById('final-exam-banner');
    const btnStartExam = document.getElementById('btn-start-exam');
    const btnViewCert = document.getElementById('btn-view-cert');
    const examDesc = document.getElementById('final-exam-desc');

    if (state.finalExam.passed) {
      statusPill.textContent = 'Layak Sijil (Lulus)';
      statusPill.classList.add('passed');
      examBanner.classList.remove('locked');
      btnStartExam.disabled = false;
      btnStartExam.textContent = 'Ulang Ujian';
      btnViewCert.classList.remove('hidden');
      examDesc.textContent = `Anda telah lulus Ujian Akhir dengan markah ${state.finalExam.percent}% (${state.finalExam.score}/${state.finalExam.total}).`;
    } else if (allDone) {
      statusPill.textContent = 'Sedia Untuk Ujian Akhir';
      statusPill.classList.remove('passed');
      examBanner.classList.remove('locked');
      btnStartExam.disabled = false;
      btnStartExam.textContent = 'Mula Ujian Akhir';
      btnViewCert.classList.add('hidden');
      examDesc.textContent = 'Semua 5 modul selesai! Jawab 15 soalan dan capai sekurang-kurangnya 80% untuk sijil.';
    } else {
      statusPill.textContent = 'Dalam Proses';
      statusPill.classList.remove('passed');
      examBanner.classList.add('locked');
      btnStartExam.disabled = true;
      btnStartExam.textContent = 'Terkunci';
      btnViewCert.classList.add('hidden');
      examDesc.textContent = 'Selesaikan semua 5 modul di atas untuk membuka Ujian Akhir (15 soalan).';
    }
  }

  // ==================== MODULE WORKSPACE ====================
  function openModule(modId) {
    activeModuleId = modId;
    const mod = DATA.modules.find((m) => m.id === modId);
    const modState = state.modules[modId];

    document.getElementById('mod-ribbon-title').textContent = `${mod.code} / ${mod.shortTitle}`;

    // Configure tabs
    const tabVideo = document.getElementById('tab-btn-video');
    const quizTabNum = document.getElementById('quiz-tab-num');
    if (mod.hasVideo) {
      tabVideo.classList.remove('hidden');
      quizTabNum.textContent = '3';
    } else {
      tabVideo.classList.add('hidden');
      quizTabNum.textContent = '2';
    }

    renderModuleNotes(mod);
    if (mod.hasVideo) renderModuleVideo(mod);
    renderModuleQuiz(mod);
    updateModuleTabsAndPills(mod, modState);

    switchModuleTab('notes');
    showView('module');
  }

  function updateModuleTabsAndPills(mod, modState) {
    const tabVideo = document.getElementById('tab-btn-video');
    const tabQuiz = document.getElementById('tab-btn-quiz');

    if (mod.hasVideo) {
      tabVideo.disabled = !modState.notesDone;
      tabQuiz.disabled = !(modState.notesDone && modState.videoDone);
    } else {
      tabQuiz.disabled = !modState.notesDone;
    }

    const pills = document.getElementById('mod-step-pills');
    pills.innerHTML = `
      <span class="step-pill ${modState.notesDone ? 'done' : ''}">Nota ${modState.notesDone ? '✓' : ''}</span>
      ${mod.hasVideo ? `<span class="step-pill ${modState.videoDone ? 'done' : ''}">Video ${modState.videoDone ? '✓' : ''}</span>` : ''}
      <span class="step-pill ${modState.quizPassed ? 'done' : ''}">Kuiz ${modState.quizPassed ? '✓' : ''}</span>
    `;
  }

  function switchModuleTab(tabName) {
    document.querySelectorAll('.mod-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.mod-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });

    const mod = DATA.modules.find((m) => m.id === activeModuleId);
    if (tabName === 'video' && mod && mod.hasVideo && !state.modules[mod.id].videoDone) {
      startVideoWatchTimer();
    } else {
      stopVideoTimer();
    }
  }

  document.querySelectorAll('.mod-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      switchModuleTab(btn.dataset.tab);
    });
  });

  document.getElementById('btn-back-dashboard').addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });

  // ==================== NOTES RENDERING ====================
  function renderModuleNotes(mod) {
    const container = document.getElementById('notes-content');
    container.innerHTML = '';

    mod.notes.forEach((section) => {
      const card = document.createElement('div');
      card.className = 'note-slide-card';

      const renderBullets = (bullets) =>
        bullets && bullets.length
          ? `<ul class="info-bullets">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
          : '';

      let bodyHtml = '';
      if (section.layout === 'timeline') {
        bodyHtml = `<div class="timeline-list">
          ${section.items
            .map(
              (item) => `
              <div class="timeline-step">
                <strong>${item.title}</strong>
                <span>${item.text}</span>
                ${renderBullets(item.bullets)}
              </div>`
            )
            .join('')}
        </div>`;
      } else {
        const gridClass = section.layout === 'grid-3' ? 'info-grid-3' : 'info-grid-2';
        bodyHtml = `<div class="${gridClass}">
          ${section.items
            .map(
              (item) => `
              <div class="info-box">
                <h4>${item.title}</h4>
                <p>${item.text}</p>
                ${renderBullets(item.bullets)}
              </div>`
            )
            .join('')}
        </div>`;
      }

      const calloutHtml = section.callout
        ? `<div class="callout-warning"><strong>Penting:</strong> ${section.callout}</div>`
        : '';

      card.innerHTML = `
        <div class="note-slide-header">
          <span class="slide-badge">${section.badge}</span>
          <h3>${section.title}</h3>
        </div>
        <p class="note-lead">${section.lead}</p>
        ${bodyHtml}
        ${calloutHtml}
      `;

      container.appendChild(card);
    });

    const btnCompleteNotes = document.getElementById('btn-complete-notes');
    const modState = state.modules[mod.id];
    btnCompleteNotes.textContent = modState.notesDone
      ? mod.hasVideo
        ? 'Nota Selesai — Teruskan ke Video Tutorial →'
        : 'Nota Selesai — Teruskan ke Kuiz Modul →'
      : 'Saya Telah Selesai Membaca Nota';
  }

  document.getElementById('btn-complete-notes').addEventListener('click', () => {
    const mod = DATA.modules.find((m) => m.id === activeModuleId);
    state.modules[mod.id].notesDone = true;
    saveState();
    updateModuleTabsAndPills(mod, state.modules[mod.id]);
    switchModuleTab(mod.hasVideo ? 'video' : 'quiz');
  });

  // ==================== VIDEO TUTORIAL & WATCH TRACKER ====================
  function renderModuleVideo(mod) {
    document.getElementById('video-title').textContent = mod.video.title;
    document.getElementById('video-desc').textContent = mod.video.description;
    document.getElementById('video-external-link').href = mod.video.externalUrl;

    const videoPlayer = document.getElementById('video-player');
    if (videoPlayer) {
      const targetSrc = mod.video.videoUrl || '';
      if (videoPlayer.dataset.loadedSrc !== targetSrc) {
        videoPlayer.pause();
        videoPlayer.src = targetSrc;
        videoPlayer.dataset.loadedSrc = targetSrc;
        videoPlayer.load();
      }
    }

    const modState = state.modules[mod.id];
    const badge = document.getElementById('video-status-badge');
    const timerText = document.getElementById('video-timer-text');
    const bar = document.getElementById('video-progress-bar');
    const btnConfirm = document.getElementById('btn-confirm-video');

    if (modState.videoDone) {
      badge.textContent = 'Video Selesai Ditonton';
      badge.className = 'status-badge ready';
      timerText.textContent = 'Pengesahan tontonan telah direkodkan.';
      bar.style.width = '100%';
      btnConfirm.disabled = false;
      btnConfirm.textContent = 'Teruskan ke Kuiz Modul →';
    } else {
      videoElapsedSeconds = 0;
      badge.textContent = 'Menunggu Pengesahan Tontonan';
      badge.className = 'status-badge pending';
      timerText.textContent = `Sila tonton video sekurang-kurangnya ${DATA.videoMinWatchSeconds} saat...`;
      bar.style.width = '0%';
      btnConfirm.disabled = true;
      btnConfirm.textContent = 'Sahkan Video Selesai Ditonton';
    }
  }

  function unlockVideoConfirmReady() {
    stopVideoTimer(false);
    const badge = document.getElementById('video-status-badge');
    const timerText = document.getElementById('video-timer-text');
    const bar = document.getElementById('video-progress-bar');
    const btnConfirm = document.getElementById('btn-confirm-video');
    if (bar) bar.style.width = '100%';
    if (badge) {
      badge.textContent = 'Sedia Untuk Pengesahan';
      badge.className = 'status-badge ready';
    }
    if (timerText) timerText.textContent = 'Sila klik butang pengesahan setelah anda habis menonton video.';
    if (btnConfirm) btnConfirm.disabled = false;
  }

  const videoPlayerEl = document.getElementById('video-player');
  if (videoPlayerEl) {
    videoPlayerEl.addEventListener('ended', () => {
      if (activeModuleId && state.modules[activeModuleId] && !state.modules[activeModuleId].videoDone) {
        unlockVideoConfirmReady();
      }
    });
  }

  function startVideoWatchTimer() {
    stopVideoTimer(false);
    const minSec = DATA.videoMinWatchSeconds;
    const timerText = document.getElementById('video-timer-text');
    const bar = document.getElementById('video-progress-bar');

    videoWatchTimer = setInterval(() => {
      if (document.hidden) return;
      videoElapsedSeconds += 1;
      const pct = Math.min(100, Math.round((videoElapsedSeconds / minSec) * 100));
      bar.style.width = `${pct}%`;

      if (videoElapsedSeconds >= minSec) {
        unlockVideoConfirmReady();
      } else {
        const rem = minSec - videoElapsedSeconds;
        timerText.textContent = `Sedang menjejak tontonan aktif... (${rem} saat lagi)`;
      }
    }, 1000);
  }

  function stopVideoTimer(pausePlayback = true) {
    if (videoWatchTimer) {
      clearInterval(videoWatchTimer);
      videoWatchTimer = null;
    }
    if (pausePlayback) {
      const vp = document.getElementById('video-player');
      if (vp && !vp.paused) vp.pause();
    }
  }

  document.getElementById('btn-confirm-video').addEventListener('click', () => {
    const mod = DATA.modules.find((m) => m.id === activeModuleId);
    state.modules[mod.id].videoDone = true;
    saveState();
    renderModuleVideo(mod);
    updateModuleTabsAndPills(mod, state.modules[mod.id]);
    switchModuleTab('quiz');
  });

  // ==================== MODULE QUIZ ====================
  function renderModuleQuiz(mod) {
    document.getElementById('quiz-title').textContent = `Kuiz Modul ${mod.code}: ${mod.title}`;
    const qContainer = document.getElementById('module-quiz-questions');
    const resultBox = document.getElementById('module-quiz-result');
    resultBox.classList.add('hidden');
    resultBox.innerHTML = '';

    qContainer.innerHTML = mod.quiz
      .map(
        (q, idx) => `
        <div class="question-card" data-qidx="${idx}">
          <p class="q-title">${idx + 1}. ${q.question}</p>
          <div class="q-options">
            ${q.options
              .map(
                (opt, oIdx) => `
                <label class="q-option">
                  <input type="radio" name="mod-q-${idx}" value="${oIdx}" required />
                  <span>${opt}</span>
                </label>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');
  }

  document.getElementById('module-quiz-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const mod = DATA.modules.find((m) => m.id === activeModuleId);
    let correct = 0;

    mod.quiz.forEach((q, idx) => {
      const card = document.querySelector(`#module-quiz-questions .question-card[data-qidx="${idx}"]`);
      const selected = document.querySelector(`input[name="mod-q-${idx}"]:checked`);
      const val = selected ? Number(selected.value) : -1;
      card.classList.remove('correct', 'incorrect');
      if (val === q.correctIndex) {
        correct += 1;
        card.classList.add('correct');
      } else {
        card.classList.add('incorrect');
      }
    });

    const total = mod.quiz.length;
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 75; // Sekurang-kurangnya 3/4 betul untuk kuiz modul

    const resultBox = document.getElementById('module-quiz-result');
    resultBox.classList.remove('hidden', 'pass', 'fail');

    if (passed) {
      state.modules[mod.id].quizPassed = true;
      state.modules[mod.id].quizScore = pct;
      saveState();
      updateModuleTabsAndPills(mod, state.modules[mod.id]);

      const nextMod = DATA.modules.find((m) => m.id === mod.id + 1);
      resultBox.classList.add('pass');
      resultBox.innerHTML = `
        <h4>Tahniah! Kuiz Modul ${mod.code} Lulus (${pct}%)</h4>
        <p>Anda menjawab ${correct} daripada ${total} soalan dengan betul. ${
          nextMod
            ? `Modul ${nextMod.code} (${nextMod.title}) kini telah dibuka!`
            : 'Semua 5 modul telah selesai! Anda kini layak menduduki Ujian Akhir.'
        }</p>
        <div class="result-actions">
          <button type="button" class="btn-outline" id="btn-mod-back-dash">Kembali ke Kandungan</button>
          ${
            nextMod
              ? `<button type="button" class="btn-primary" id="btn-mod-next">Terus ke Modul ${nextMod.code} →</button>`
              : `<button type="button" class="btn-primary" id="btn-mod-to-exam">Mula Ujian Akhir →</button>`
          }
        </div>
      `;

      document.getElementById('btn-mod-back-dash').addEventListener('click', () => {
        renderDashboard();
        showView('dashboard');
      });

      if (nextMod) {
        document.getElementById('btn-mod-next').addEventListener('click', () => openModule(nextMod.id));
      } else {
        document.getElementById('btn-mod-to-exam').addEventListener('click', openFinalExam);
      }
    } else {
      resultBox.classList.add('fail');
      resultBox.innerHTML = `
        <h4>Belum Mencapai Tahap Lulus (${pct}%)</h4>
        <p>Anda menjawab ${correct} daripada ${total} soalan dengan betul. Sila capai sekurang-kurangnya 75% (3/4) untuk membuka modul seterusnya.</p>
        <div class="result-actions">
          <button type="button" class="btn-outline" id="btn-mod-retry">Cuba Semula Kuiz</button>
        </div>
      `;
      document.getElementById('btn-mod-retry').addEventListener('click', () => renderModuleQuiz(mod));
    }
  });

  // ==================== FINAL EXAM (SYARAT >= 80%) ====================
  function openFinalExam() {
    if (!areAllModulesComplete()) return;
    const container = document.getElementById('final-exam-questions');
    const resultBox = document.getElementById('final-exam-result');
    resultBox.classList.add('hidden');
    resultBox.innerHTML = '';

    container.innerHTML = DATA.finalExam
      .map(
        (q, idx) => `
        <div class="question-card" data-exam-qidx="${idx}">
          <p class="q-title">${q.question}</p>
          <div class="q-options">
            ${q.options
              .map(
                (opt, oIdx) => `
                <label class="q-option">
                  <input type="radio" name="exam-q-${idx}" value="${oIdx}" required />
                  <span>${opt}</span>
                </label>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');

    showView('exam');
  }

  document.getElementById('btn-start-exam').addEventListener('click', openFinalExam);
  document.getElementById('btn-exam-back').addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });

  document.getElementById('final-exam-form').addEventListener('submit', (e) => {
    e.preventDefault();
    let correct = 0;

    DATA.finalExam.forEach((q, idx) => {
      const card = document.querySelector(`#final-exam-questions .question-card[data-exam-qidx="${idx}"]`);
      const selected = document.querySelector(`input[name="exam-q-${idx}"]:checked`);
      const val = selected ? Number(selected.value) : -1;
      card.classList.remove('correct', 'incorrect');
      if (val === q.correctIndex) {
        correct += 1;
        card.classList.add('correct');
      } else {
        card.classList.add('incorrect');
      }
    });

    const total = DATA.finalExam.length;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= DATA.passingScorePercent;

    const resultBox = document.getElementById('final-exam-result');
    resultBox.classList.remove('hidden', 'pass', 'fail');

    if (passed) {
      const now = new Date();
      const certId = `PC-${now.getFullYear()}-${String(Math.floor(100000 + Math.random() * 900000))}`;
      state.finalExam = {
        passed: true,
        score: correct,
        total,
        percent,
        completedAt: now.toLocaleString('ms-MY', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        completedDate: now.toLocaleDateString('ms-MY', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        }),
        certId: state.finalExam.certId || certId
      };
      saveState();

      resultBox.classList.add('pass');
      resultBox.innerHTML = `
        <h4>TAHNIAH! ANDA LULUS UJIAN AKHIR (${percent}%)</h4>
        <p>Anda berjaya menjawab <strong>${correct} daripada ${total}</strong> soalan dengan betul (melepasi syarat minimum 80%). Borang Pengesahan Kelayakan Sijil anda telah dijana.</p>
        <div class="result-actions">
          <button type="button" class="btn-primary btn-lg" id="btn-go-cert">Buka Borang Pengesahan &amp; Sijil →</button>
        </div>
      `;
      document.getElementById('btn-go-cert').addEventListener('click', openCertificate);
    } else {
      resultBox.classList.add('fail');
      resultBox.innerHTML = `
        <h4>TIDAK MENCAPAI SYARAT KELAYAKAN (${percent}%)</h4>
        <p>Markah anda ialah <strong>${correct}/${total} (${percent}%)</strong>. Syarat kelayakan sijil memerlukan sekurang-kurangnya <strong>80% (12/15)</strong> jawapan betul. Sila ulang kaji nota dan cuba semula.</p>
        <div class="result-actions">
          <button type="button" class="btn-outline" id="btn-exam-dash">Ulang Kaji Modul</button>
          <button type="button" class="btn-primary" id="btn-exam-retry">Ulang Ujian Akhir</button>
        </div>
      `;
      document.getElementById('btn-exam-dash').addEventListener('click', () => {
        renderDashboard();
        showView('dashboard');
      });
      document.getElementById('btn-exam-retry').addEventListener('click', openFinalExam);
    }
  });

  // ==================== CERTIFICATE / COMPLETION FORM ====================
  function openCertificate() {
    if (!state.finalExam.passed || !areAllModulesComplete()) return;

    document.getElementById('cert-name').textContent = state.user.name;
    document.getElementById('cert-ic').textContent = state.user.ic;
    document.getElementById('cert-score').textContent = `${state.finalExam.percent}% (${state.finalExam.score}/${state.finalExam.total} Betul)`;
    document.getElementById('cert-date').textContent = state.finalExam.completedAt;
    document.getElementById('cert-id').textContent = state.finalExam.certId;

    const tbody = document.getElementById('cert-checklist-body');
    const rows = DATA.modules.map((mod) => {
      const mState = state.modules[mod.id];
      const activities = mod.hasVideo
        ? `Nota Lengkap, Video Tutorial, Kuiz (${mState.quizScore}%)`
        : `Nota Lengkap, Kuiz (${mState.quizScore}%)`;
      return `
        <tr>
          <td>${mod.code}</td>
          <td>${mod.title}</td>
          <td>${activities}</td>
          <td><span class="cert-status-ok">✓ Selesai</span></td>
        </tr>
      `;
    });

    rows.push(`
      <tr>
        <td>06</td>
        <td>Ujian Akhir Kelayakan Sijil</td>
        <td>15 Soalan Penilaian (${state.finalExam.percent}%)</td>
        <td><span class="cert-status-ok">✓ Lulus (&ge; 80%)</span></td>
      </tr>
    `);

    tbody.innerHTML = rows.join('');
    renderParticipantOfficialCert();
    showView('certificate');
  }

  function renderUploadedCertificateToCanvas(canvas, participantData) {
    if (!canvas || !settings.certTemplateDataUrl) return;
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const centerX = canvas.width / 2;
      const baseY = (settings.certTextY / 100) * canvas.height;
      const color = settings.certTextColor || '#1e2024';

      ctx.textAlign = 'center';
      ctx.fillStyle = color;

      // Auto-fit Nama Penuh supaya sentiasa muat dalam bingkai sijil
      const maxTextWidth = canvas.width * 0.78;
      let nameFontSize = Math.max(22, Math.round(canvas.width * 0.036));
      ctx.font = `700 ${nameFontSize}px "Plus Jakarta Sans", "Oswald", sans-serif`;
      while (ctx.measureText(participantData.name).width > maxTextWidth && nameFontSize > 16) {
        nameFontSize -= 2;
        ctx.font = `700 ${nameFontSize}px "Plus Jakarta Sans", "Oswald", sans-serif`;
      }
      ctx.fillText(participantData.name, centerX, baseY);

      // No. Kad Pengenalan tepat di bawah Nama Penuh
      const icFontSize = Math.max(15, Math.round(canvas.width * 0.021));
      ctx.font = `600 ${icFontSize}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(`(${participantData.ic})`, centerX, baseY + nameFontSize * 1.15);

      // Tarikh peserta selesaikan modul di bawah perkataan "pada"
      if (participantData.dateOnly || participantData.date) {
        const dateText = (participantData.dateOnly || participantData.date).toUpperCase();
        const dateFontSize = Math.max(16, Math.round(canvas.width * 0.023));
        ctx.font = `700 ${dateFontSize}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(dateText, centerX, canvas.height * 0.632);
      }
    };
    img.src = settings.certTemplateDataUrl;
  }

  function renderParticipantOfficialCert() {
    const statusMsg = document.getElementById('official-cert-status-msg');
    const btnDownload = document.getElementById('btn-download-official-cert');
    const previewWrap = document.getElementById('official-cert-preview-wrap');
    const canvas = document.getElementById('cert-render-canvas');

    if (settings.certTemplateDataUrl) {
      statusMsg.textContent = 'Sijil rasmi anda sedia untuk dimuat turun menggunakan templat yang disediakan oleh pihak pentadbir.';
      btnDownload.classList.remove('hidden');
      previewWrap.classList.remove('hidden');
      renderUploadedCertificateToCanvas(canvas, {
        name: state.user.name,
        ic: state.user.ic,
        percent: state.finalExam.percent,
        date: state.finalExam.completedAt,
        dateOnly:
          state.finalExam.completedDate ||
          (state.finalExam.completedAt ? state.finalExam.completedAt.split(',')[0].trim() : ''),
        certId: state.finalExam.certId
      });
    } else {
      statusMsg.textContent = 'Templat design sijil rasmi belum dimuat naik oleh admin. Anda boleh mencetak Borang Pengesahan di atas sebagai bukti kelayakan.';
      btnDownload.classList.add('hidden');
      previewWrap.classList.add('hidden');
    }
  }

  document.getElementById('btn-download-official-cert').addEventListener('click', () => {
    const canvas = document.getElementById('cert-render-canvas');
    if (!canvas || !settings.certTemplateDataUrl) return;
    const link = document.createElement('a');
    const safeName = state.user.name.replace(/[^A-Z0-9]+/gi, '_');
    link.download = `Sijil_Pertolongan_Cemas_${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  document.getElementById('btn-view-cert').addEventListener('click', openCertificate);
  document.getElementById('btn-cert-back').addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });
  document.getElementById('btn-print-cert').addEventListener('click', () => {
    window.print();
  });

  // ==================== ADMIN LOGIN & DASHBOARD ====================
  const adminModal = document.getElementById('modal-admin-login');
  const adminEmailInput = document.getElementById('admin-email');
  const adminPassInput = document.getElementById('admin-password');
  const adminLoginError = document.getElementById('error-admin-login');

  document.getElementById('btn-open-admin-login').addEventListener('click', () => {
    adminLoginError.textContent = '';
    adminEmailInput.value = '';
    adminPassInput.value = '';
    adminModal.classList.remove('hidden');
    adminEmailInput.focus();
  });

  document.getElementById('btn-close-admin-modal').addEventListener('click', () => {
    adminModal.classList.add('hidden');
  });

  adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.classList.add('hidden');
  });

  document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = adminEmailInput.value.trim().toLowerCase();
    const pass = adminPassInput.value;

    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      adminLoginError.textContent = '';
      adminModal.classList.add('hidden');
      openAdminDashboard();
    } else {
      adminLoginError.textContent = 'ID Pentadbir atau kata laluan tidak sah.';
    }
  });

  document.getElementById('btn-admin-logout').addEventListener('click', () => {
    stopSurveyRealTimeSync();
    showView('register');
  });

  // Admin Tab Switching
  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.adminTab;
      document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#view-admin .mod-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `admin-panel-${target}`);
      });
      if (target === 'survey') {
        initSurveyShareUrl();
        refreshSurveyDashboard();
        startSurveyRealTimeSync();
      } else {
        stopSurveyRealTimeSync();
      }
      if (target === 'slides') {
        renderAdminSlide(currentSlideIdx);
      }
    });
  });

  async function openAdminDashboard() {
    syncCurrentParticipantToDB();
    renderAdminParticipants();
    loadAdminPlatformForm();
    loadAdminCertForm();
    initSurveyShareUrl();
    showView('admin');

    const cloudList = await cloudFetchParticipants();
    if (cloudList !== null) {
      saveParticipantsDB(cloudList);
      renderAdminParticipants(document.getElementById('admin-search-input').value);
    }

    const activeAdminTab = document.querySelector('[data-admin-tab].active');
    if (activeAdminTab && activeAdminTab.dataset.adminTab === 'survey') {
      refreshSurveyDashboard();
      startSurveyRealTimeSync();
    }
  }

  function renderAdminParticipants(filterText = '') {
    const db = loadParticipantsDB();
    const query = filterText.trim().toLowerCase();
    const filtered = query
      ? db.filter((p) => p.name.toLowerCase().includes(query) || p.ic.toLowerCase().includes(query))
      : db;

    const total = db.length;
    const passed = db.filter((p) => p.finalExam && p.finalExam.passed).length;
    document.getElementById('stat-total-users').textContent = total;
    document.getElementById('stat-passed-users').textContent = passed;
    document.getElementById('stat-progress-users').textContent = total - passed;

    document.querySelectorAll('.inno-live-total').forEach((el) => {
      el.textContent = total;
    });
    document.querySelectorAll('.inno-live-passed').forEach((el) => {
      el.textContent = passed;
    });

    const tbody = document.getElementById('admin-participants-tbody');
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#6b7280;padding:24px;">Tiada rekod peserta ditemui.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((p, idx) => {
        const modCount = p.completedModulesCount || 0;
        const examText =
          p.finalExam && p.finalExam.percent !== null
            ? `${p.finalExam.percent}% (${p.finalExam.score}/${p.finalExam.total})`
            : 'Belum Diambil';
        const statusBadge =
          p.finalExam && p.finalExam.passed
            ? `<span class="cert-status-ok">✓ Layak Sijil</span>`
            : `<span class="mini-tag">Dalam Proses</span>`;

        return `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${p.name}</strong><br><small style="color:#6b7280;">Kemaskini: ${p.updatedAt || '-'}</small></td>
            <td>${p.ic}</td>
            <td>${modCount} / ${DATA.modules.length} Modul</td>
            <td>${examText}</td>
            <td>${statusBadge}</td>
            <td><button type="button" class="btn-ghost-sm btn-del-participant" data-ic="${p.ic}">Padam</button></td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('.btn-del-participant').forEach((btn) => {
      btn.addEventListener('click', () => {
        const icToDel = btn.dataset.ic;
        if (!window.confirm(`Padam rekod peserta ${icToDel}?`)) return;
        const updated = loadParticipantsDB().filter((p) => p.ic !== icToDel);
        saveParticipantsDB(updated);
        cloudDeleteParticipant(icToDel);
        if (state.user && state.user.ic === icToDel) {
          localStorage.removeItem(STORAGE_KEY);
          state = defaultState();
        }
        renderAdminParticipants(document.getElementById('admin-search-input').value);
      });
    });
  }

  document.getElementById('admin-search-input').addEventListener('input', (e) => {
    renderAdminParticipants(e.target.value);
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const db = loadParticipantsDB();
    if (db.length === 0) {
      window.alert('Tiada data peserta untuk dieksport.');
      return;
    }
    const header = ['Bil', 'Nama Penuh', 'No Kad Pengenalan', 'Modul Selesai', 'Markah Ujian (%)', 'Status Sijil', 'ID Sijil', 'Tarikh Tamat'];
    const rows = db.map((p, i) => [
      i + 1,
      `"${p.name}"`,
      `"${p.ic}"`,
      `${p.completedModulesCount || 0}/${DATA.modules.length}`,
      p.finalExam && p.finalExam.percent !== null ? p.finalExam.percent : '-',
      p.finalExam && p.finalExam.passed ? 'LAYAK SIJIL' : 'BELUM LULUS',
      p.finalExam && p.finalExam.certId ? p.finalExam.certId : '-',
      p.finalExam && p.finalExam.completedAt ? `"${p.finalExam.completedAt}"` : '-'
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Rekod_Peserta_Pertolongan_Cemas.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Admin Platform Settings
  function loadAdminPlatformForm() {
    document.getElementById('cfg-platform-title').value = settings.platformTitle;
    document.getElementById('cfg-org-name').value = settings.orgName;
    document.getElementById('cfg-platform-subtitle').value = settings.platformSubtitle;
    document.getElementById('cfg-verifier-name').value = settings.verifierName;
    document.getElementById('platform-save-msg').textContent = '';
  }

  document.getElementById('admin-platform-form').addEventListener('submit', (e) => {
    e.preventDefault();
    settings.platformTitle = document.getElementById('cfg-platform-title').value.trim();
    settings.orgName = document.getElementById('cfg-org-name').value.trim();
    settings.platformSubtitle = document.getElementById('cfg-platform-subtitle').value.trim();
    settings.verifierName = document.getElementById('cfg-verifier-name').value.trim();
    saveSettings();
    document.getElementById('platform-save-msg').textContent = '✓ Maklumat platform berjaya disimpan!';
  });

  // Admin Certificate Design Upload & Preview
  function loadAdminCertForm() {
    const ySlider = document.getElementById('cfg-cert-y');
    const yVal = document.getElementById('cfg-cert-y-val');
    const colorInput = document.getElementById('cfg-cert-color');
    ySlider.value = settings.certTextY;
    yVal.textContent = settings.certTextY;
    colorInput.value = settings.certTextColor;
    document.getElementById('cert-save-msg').textContent = '';
    refreshAdminCertPreview();
  }

  function refreshAdminCertPreview() {
    const emptyBox = document.getElementById('admin-cert-empty');
    const previewCanvas = document.getElementById('admin-cert-preview-canvas');
    if (settings.certTemplateDataUrl) {
      emptyBox.classList.add('hidden');
      previewCanvas.classList.remove('hidden');
      renderUploadedCertificateToCanvas(previewCanvas, {
        name: 'AHMAD BIN ALI (CONTOH)',
        ic: '950412-10-5432',
        percent: 93,
        date: '24 Disember 2026',
        certId: 'PC-2026-884210'
      });
    } else {
      emptyBox.classList.remove('hidden');
      previewCanvas.classList.add('hidden');
    }
  }

  document.getElementById('input-cert-template').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        // Compress/resize to max 1600px width so it fits safely in localStorage
        const maxW = 1600;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const tmpCanvas = document.createElement('canvas');
        tmpCanvas.width = Math.round(img.width * scale);
        tmpCanvas.height = Math.round(img.height * scale);
        tmpCanvas.getContext('2d').drawImage(img, 0, 0, tmpCanvas.width, tmpCanvas.height);
        settings.certTemplateDataUrl = tmpCanvas.toDataURL('image/jpeg', 0.88);
        refreshAdminCertPreview();
        document.getElementById('cert-save-msg').textContent = 'Pratonton dimuatkan. Klik "Simpan Tetapan Sijil" untuk mengesahkan.';
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('cfg-cert-y').addEventListener('input', (e) => {
    settings.certTextY = Number(e.target.value);
    document.getElementById('cfg-cert-y-val').textContent = settings.certTextY;
    refreshAdminCertPreview();
  });

  document.getElementById('cfg-cert-color').addEventListener('input', (e) => {
    settings.certTextColor = e.target.value;
    refreshAdminCertPreview();
  });

  document.getElementById('btn-save-cert-config').addEventListener('click', () => {
    try {
      saveSettings();
      document.getElementById('cert-save-msg').textContent = '✓ Design & tetapan sijil berjaya disimpan!';
    } catch {
      document.getElementById('cert-save-msg').textContent = 'Ralat: Saiz gambar terlalu besar untuk storan pelayar.';
    }
  });

  document.getElementById('btn-remove-cert-template').addEventListener('click', () => {
    settings.certTemplateDataUrl = 'sijil-rasmi.jpg';
    settings.certTextY = 33;
    document.getElementById('input-cert-template').value = '';
    document.getElementById('cfg-cert-y').value = 33;
    document.getElementById('cfg-cert-y-val').textContent = 33;
    saveSettings();
    refreshAdminCertPreview();
    document.getElementById('cert-save-msg').textContent = 'Templat sijil ditetapkan semula kepada sijil rasmi asal.';
  });

  // ==================== ADMIN TAB 4: KERTAS KERJA INOVASI ACTIONS ====================
  let currentInnoLang = 'ms';

  const innoToolbarCopy = {
    ms: {
      tag: 'DOKUMEN RASMI PENTADBIR',
      title: 'Kertas Kerja Inovasi Pembangunan Portal',
      desc: 'Dokumen kertas kerja inovasi lengkap bagi Platform Pembelajaran Asas Pertolongan Cemas (hanya boleh diakses melalui Log Masuk Admin). Tukar bahasa antara Bahasa Melayu atau English, cetak/simpan PDF A4, atau muat turun fail Microsoft Word (.doc).',
      docBtn: 'Muat Turun Word (.doc)',
      printBtn: 'Cetak / Simpan PDF',
      docTitle: 'Kertas Kerja Inovasi - Platform Pembelajaran Asas Pertolongan Cemas',
      fileName: 'Kertas_Kerja_Inovasi_Portal_Pertolongan_Cemas_BM.doc'
    },
    en: {
      tag: 'OFFICIAL ADMIN DOCUMENT',
      title: 'Portal Development Innovation Paper',
      desc: 'Complete innovation paper for the Basic First Aid Learning Platform (accessible via Admin Login only). Switch between Bahasa Melayu and English, print/save as A4 PDF, or download as a Microsoft Word (.doc) file.',
      docBtn: 'Download Word (.doc)',
      printBtn: 'Print / Save PDF',
      docTitle: 'Innovation Paper - Basic First Aid Learning Platform',
      fileName: 'Innovation_Paper_First_Aid_Portal_EN.doc'
    }
  };

  function setInnovationLanguage(lang) {
    currentInnoLang = lang === 'en' ? 'en' : 'ms';
    const docMs = document.getElementById('inno-doc-ms');
    const docEn = document.getElementById('inno-doc-en');
    if (docMs) docMs.classList.toggle('hidden', currentInnoLang !== 'ms');
    if (docEn) docEn.classList.toggle('hidden', currentInnoLang !== 'en');

    document.querySelectorAll('[data-inno-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.innoLang === currentInnoLang);
    });

    const copy = innoToolbarCopy[currentInnoLang];
    const tagEl = document.getElementById('inno-toolbar-tag');
    const titleEl = document.getElementById('inno-toolbar-title');
    const descEl = document.getElementById('inno-toolbar-desc');
    const docBtnEl = document.getElementById('btn-download-innovation-doc');
    const printBtnEl = document.getElementById('btn-print-innovation');
    if (tagEl) tagEl.textContent = copy.tag;
    if (titleEl) titleEl.textContent = copy.title;
    if (descEl) descEl.textContent = copy.desc;
    if (docBtnEl) docBtnEl.textContent = copy.docBtn;
    if (printBtnEl) printBtnEl.textContent = copy.printBtn;
  }

  document.querySelectorAll('[data-inno-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setInnovationLanguage(btn.dataset.innoLang);
    });
  });

  const btnPrintInnovation = document.getElementById('btn-print-innovation');
  if (btnPrintInnovation) {
    btnPrintInnovation.addEventListener('click', () => {
      window.print();
    });
  }

  const btnDownloadInnovationDoc = document.getElementById('btn-download-innovation-doc');
  if (btnDownloadInnovationDoc) {
    btnDownloadInnovationDoc.addEventListener('click', () => {
      const activeDoc = document.getElementById(currentInnoLang === 'en' ? 'inno-doc-en' : 'inno-doc-ms');
      if (!activeDoc) return;
      const clone = activeDoc.cloneNode(true);
      clone.querySelectorAll('.inno-diagram-wrap svg').forEach((el) => el.remove());
      clone.querySelectorAll('img').forEach((img) => {
        if (img.getAttribute('src') === 'logo-pmtg.png') {
          img.setAttribute('src', 'https://niagixecommerce-dotcom.github.io/portal-pertolongan-cemas/logo-pmtg.png');
          img.setAttribute('width', '140');
        }
      });

      const copy = innoToolbarCopy[currentInnoLang];
      const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="${currentInnoLang}">
<head>
  <meta charset="UTF-8" />
  <title>${copy.docTitle}</title>
  <style>
    body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; color: #1e2024; line-height: 1.5; }
    h1 { font-size: 15pt; color: #8c0d17; text-align: center; text-transform: uppercase; }
    h2 { font-size: 12.5pt; color: #8c0d17; border-bottom: 1.5pt solid #b81422; padding-bottom: 3pt; margin-top: 16pt; }
    h3, h4 { font-size: 11pt; color: #1e2024; margin-top: 10pt; margin-bottom: 4pt; }
    p { text-align: justify; margin: 0 0 8pt; }
    table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; font-size: 10pt; }
    th, td { border: 1px solid #cbd5e1; padding: 6pt 8pt; text-align: left; vertical-align: top; }
    thead th { background: #1e2024; color: #ffffff; }
    th { background: #f2f3f5; }
    .inno-header { text-align: center; margin-bottom: 14pt; }
    .inno-subtitle { text-align: center; color: #8c0d17; font-weight: bold; }
    .inno-abstract-box { background: #fdf6f7; border-left: 3pt solid #b81422; padding: 10pt 12pt; }
    .inno-callout { background: #f0fdf4; border-left: 3pt solid #157347; padding: 10pt 12pt; margin-top: 8pt; }
    .inno-kpi-strip, .inno-footer { font-size: 9.5pt; color: #525760; margin: 8pt 0; }
  </style>
</head>
<body>${clone.innerHTML}</body>
</html>`;

      const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = copy.fileName;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ==================== ADMIN TAB 5: SOAL SELIDIK & ANALISIS MASA NYATA ====================
  const SURVEY_LOCAL_KEY = 'pertolongan_cemas_survey_v1';
  const FALLBACK_SURVEY_CONFIG = {
    title: 'Soal Selidik Kepuasan Penggunaan Platform Pembelajaran Asas Pertolongan Cemas',
    likertScale: [
      { value: 1, short: 'STS', label: 'Sangat Tidak Setuju' },
      { value: 2, short: 'TS', label: 'Tidak Setuju' },
      { value: 3, short: 'KS', label: 'Kurang Setuju' },
      { value: 4, short: 'S', label: 'Setuju' },
      { value: 5, short: 'SS', label: 'Sangat Setuju' }
    ],
    dimensions: [
      { id: 'A', name: 'Kemudahan Penggunaan & Antaramuka' },
      { id: 'B', name: 'Kualiti Kandungan & Pembelajaran' },
      { id: 'C', name: 'Keberkesanan, Pensijilan & Kepuasan' }
    ],
    likertQuestions: [
      { code: 'S1', dimension: 'A', shortLabel: 'Akses & Navigasi', text: 'Platform ini mudah diakses dan dinavigasi melalui komputer atau telefon pintar.' },
      { code: 'S2', dimension: 'A', shortLabel: 'Paparan & Antaramuka', text: 'Susun atur paparan, warna, dan tipografi portal adalah jelas, kemas, serta mesra pengguna.' },
      { code: 'S3', dimension: 'A', shortLabel: 'Pendaftaran & Aliran Modul', text: 'Proses pendaftaran peserta dan aliran pembelajaran bermodul (Modul 01–05) mudah difahami.' },
      { code: 'S4', dimension: 'B', shortLabel: 'Kualiti Nota & Slaid', text: 'Nota bergambar, slaid ringkas, dan panduan langkah demi langkah mudah difahami serta relevan.' },
      { code: 'S5', dimension: 'B', shortLabel: 'Video Tutorial CPR & AED', text: 'Video tutorial CPR dan AED membantu meningkatkan kefahaman praktikal pertolongan cemas.' },
      { code: 'S6', dimension: 'B', shortLabel: 'Keberkesanan Kuiz & Ujian', text: 'Kuiz setiap modul dan Ujian Akhir (syarat lulus 80%) berkesan untuk menguji tahap penguasaan saya.' },
      { code: 'S7', dimension: 'C', shortLabel: 'Penjanaan Sijil Automatik', text: 'Penjanaan Borang Pengesahan dan Sijil Digital secara automatik sangat membantu dan menjimatkan masa.' },
      { code: 'S8', dimension: 'C', shortLabel: 'Keyakinan Bertindak Cemas', text: 'Platform ini meningkatkan keyakinan dan kesediaan saya untuk bertindak semasa situasi kecemasan.' },
      { code: 'S9', dimension: 'C', shortLabel: 'Kepuasan & Syor Keseluruhan', text: 'Secara keseluruhannya, saya berpuas hati dengan penggunaan platform ini dan akan mengesyorkannya kepada orang lain.' }
    ],
    openQuestion: {
      code: 'S10',
      text: 'Nyatakan pandangan, ulasan, atau cadangan penambahbaikan anda terhadap Platform Pembelajaran Asas Pertolongan Cemas ini.'
    }
  };
  function getSurveyConfig() {
    return (DATA && DATA.surveyConfig) ? DATA.surveyConfig : FALLBACK_SURVEY_CONFIG;
  }

  let currentSurveyLang = 'ms';

  const SURVEY_EN_META = {
    dimensions: {
      A: 'Usability & User Interface',
      B: 'Content & Learning Quality',
      C: 'Effectiveness, Certification & Satisfaction'
    },
    items: {
      S1: { shortLabel: 'Access & Navigation', text: 'The platform is easy to access and navigate on a computer or smartphone.' },
      S2: { shortLabel: 'Layout & Interface', text: 'The portal layout, colors, and typography are clear, neat, and user-friendly.' },
      S3: { shortLabel: 'Registration & Flow', text: 'The participant registration process and modular learning flow (Modules 01–05) are easy to understand.' },
      S4: { shortLabel: 'Notes & Slides Quality', text: 'The illustrated notes, concise slides, and step-by-step guides are easy to understand and relevant.' },
      S5: { shortLabel: 'CPR & AED Videos', text: 'The CPR and AED video tutorials help improve practical understanding of first aid.' },
      S6: { shortLabel: 'Quizzes & Final Exam', text: 'The module quizzes and Final Exam (80% passing requirement) effectively assess my mastery.' },
      S7: { shortLabel: 'Automated Certification', text: 'Automated generation of the Verification Form and Digital Certificate is very helpful and time-saving.' },
      S8: { shortLabel: 'Emergency Confidence', text: 'This platform increases my confidence and readiness to respond during an emergency.' },
      S9: { shortLabel: 'Overall Satisfaction', text: 'Overall, I am satisfied with using this platform and would recommend it to others.' }
    },
    categories: {
      'Pelajar': 'Student',
      'Pensyarah / Staf': 'Lecturer / Staff',
      'Masyarakat Awam / Luar': 'General Public',
      'Lain-lain': 'Others'
    },
    genders: {
      'Lelaki': 'Male',
      'Perempuan': 'Female',
      'Tidak Dinyatakan': 'Not Specified'
    }
  };

  const SURVEY_UI_COPY = {
    ms: {
      ribbon: 'ANALISIS DAPATAN SOAL SELIDIK',
      title: 'LAPORAN KEPUASAN PENGGUNAAN PLATFORM ASAS PERTOLONGAN CEMAS',
      printBtn: 'Cetak / Simpan Laporan PDF',
      wordBtn: 'Muat Turun Laporan Word (.doc)',
      wordBtnShort: 'Muat Turun Word (.doc)',
      kpiN: 'Jumlah Responden (N)',
      kpiMean: 'Skor Min Keseluruhan',
      kpiPos: 'Kepuasan Positif (Skor 4 & 5)',
      kpiSd: 'Sisihan Piawai Purata (SD)',
      g1Title: 'Graf 1: Skor Min Mengikut Item (S1 – S9)',
      g1Desc: 'Klik atau halakan kursor pada bar untuk melihat perincian penuh item. Garis putus menunjukkan penanda aras 4.00 (Tahap Tinggi).',
      g2Title: 'Graf 2: Taburan Peratusan Skala Likert (1 – 5)',
      g2Desc: 'Peratusan agihan jawapan daripada Sangat Tidak Setuju (1) hingga Sangat Setuju (5) bagi setiap soalan.',
      g3Title: 'Graf 3: Purata Skor Min Mengikut 3 Dimensi Utama',
      g3Desc: 'Perbandingan prestasi mengikut konstruk Kemudahan Penggunaan, Kualiti Kandungan, dan Keberkesanan & Kepuasan.',
      g4Title: 'Graf 4: Profil Responden & Agihan Keseluruhan Skala',
      g4Desc: 'Pecahan kategori responden dan taburan keseluruhan semua jawapan skala Likert (S1–S9).',
      tblTitle: 'Jadual Analisis Statistik Deskriptif Lengkap (S1 – S9)',
      tblDesc: 'Kekerapan (<em>f</em>), skor min, sisihan piawai (SD), peratus persetujuan positif, dan tahap interpretasi bagi setiap item.',
      footnote: '<strong>Panduan Interpretasi Skor Min:</strong> 4.21 &ndash; 5.00 = Sangat Tinggi &nbsp;|&nbsp; 3.41 &ndash; 4.20 = Tinggi &nbsp;|&nbsp; 2.61 &ndash; 3.40 = Sederhana &nbsp;|&nbsp; 1.81 &ndash; 2.60 = Rendah &nbsp;|&nbsp; 1.00 &ndash; 1.80 = Sangat Rendah.',
      narrTitle: 'Huraian Lengkap Analisis Hasil Dapatan (Dijana Automatik)',
      narrDesc: 'Rumusan analitik terperinci berdasarkan data terkini yang dikumpulkan secara masa nyata &mdash; sedia digunakan untuk laporan penilaian dan kertas kerja inovasi.',
      fbTitle: 'Dapatan Pandangan & Cadangan Responden (Soalan 10)',
      fbDesc: 'Senarai penuh ulasan terbuka dan cadangan penambahbaikan daripada responden.',
      fbSearchPlaceholder: 'Cari komen atau nama...',
      fbAllCat: 'Semua Kategori',
      footerLeft: 'Laporan Analisis Kepuasan Penggunaan Platform • Politeknik METrO Tasek Gelugor',
      footerRight: 'Dijana secara automatik melalui Panel Pentadbir (Login Admin)',
      scaleShort: ['STS', 'TS', 'KS', 'S', 'SS'],
      scaleFull: ['Sangat Tidak Setuju (1)', 'Tidak Setuju (2)', 'Kurang Setuju (3)', 'Setuju (4)', 'Sangat Setuju (5)'],
      theadCols: ['Kod', 'Pernyataan Item Soal Selidik', 'STS (1)', 'TS (2)', 'KS (3)', 'S (4)', 'SS (5)', 'Min', 'SD', '% Positif', 'Tahap'],
      totalRowLabel: 'PURATA / JUMLAH KESELURUHAN (9 ITEM SKALA LIKERT)',
      donutCatTitle: 'Kategori Responden',
      donutCatCenter: 'Responden',
      donutScaleTitle: 'Agihan Keseluruhan Skala',
      donutScaleCenter: 'Positif (4-5)',
      dimPrefix: 'Dimensi',
      levelPrefix: 'Tahap',
      posLabel: 'Kepuasan Positif',
      meanLabel: 'Min',
      posShort: 'Positif',
      distLabel: 'Agihan',
      anonLabel: 'Responden Tanpa Nama',
      delLabel: 'Padam',
      noFeedback: 'Tiada dapatan pandangan sepadan dengan tapisan carian.',
      wordTitle: 'Laporan Analisis Soal Selidik - Platform Pembelajaran Asas Pertolongan Cemas',
      wordFileName: 'Laporan_Analisis_Soal_Selidik_Pertolongan_Cemas_BM.doc',
      wordH1: 'LAPORAN ANALISIS DAPATAN SOAL SELIDIK KEPUASAN PENGGUNAAN PLATFORM',
      wordSec1: '1. Ringkasan Petunjuk Prestasi Utama (KPI)',
      wordSec2: '2. Analisis Mengikut 3 Dimensi Konstruk',
      wordSec3: '3. Jadual Analisis Statistik Deskriptif Lengkap (S1 – S9)',
      wordSec4: '4. Huraian Lengkap Analisis Dapatan',
      wordSec5: '5. Senarai Dapatan Pandangan & Cadangan Responden (Soalan 10)',
      wordDimCol: 'Dimensi Konstruk',
      wordFbCols: ['Bil', 'Responden', 'Min', 'Pandangan / Cadangan (S10)', 'Tarikh'],
      noDataPrint: 'Belum ada data maklum balas soal selidik untuk dicetak.',
      noDataWord: 'Belum ada data maklum balas soal selidik untuk dimuat turun.'
    },
    en: {
      ribbon: 'SURVEY FINDINGS & ANALYTICS',
      title: 'USER SATISFACTION REPORT: BASIC FIRST AID LEARNING PLATFORM',
      printBtn: 'Print / Save PDF Report',
      wordBtn: 'Download Word Report (.doc)',
      wordBtnShort: 'Download Word (.doc)',
      kpiN: 'Total Respondents (N)',
      kpiMean: 'Overall Mean Score',
      kpiPos: 'Positive Satisfaction (Scores 4 & 5)',
      kpiSd: 'Average Standard Deviation (SD)',
      g1Title: 'Chart 1: Mean Score by Item (S1 – S9)',
      g1Desc: 'Click or hover over any bar to view full item details. The dashed line indicates the 4.00 (High) benchmark.',
      g2Title: 'Chart 2: Likert Scale Percentage Distribution (1 – 5)',
      g2Desc: 'Percentage distribution of responses from Strongly Disagree (1) to Strongly Agree (5) for each item.',
      g3Title: 'Chart 3: Average Mean Score by 3 Core Dimensions',
      g3Desc: 'Performance comparison across Usability & UI, Content & Learning Quality, and Effectiveness & Satisfaction.',
      g4Title: 'Chart 4: Respondent Profile & Overall Scale Distribution',
      g4Desc: 'Breakdown of respondent categories and overall distribution across all Likert scale ratings (S1–S9).',
      tblTitle: 'Complete Descriptive Statistics Table (S1 – S9)',
      tblDesc: 'Frequency (<em>f</em>), mean score, standard deviation (SD), positive agreement percentage, and interpretation level per item.',
      footnote: '<strong>Mean Score Interpretation Scale:</strong> 4.21 &ndash; 5.00 = Very High &nbsp;|&nbsp; 3.41 &ndash; 4.20 = High &nbsp;|&nbsp; 2.61 &ndash; 3.40 = Moderate &nbsp;|&nbsp; 1.81 &ndash; 2.60 = Low &nbsp;|&nbsp; 1.00 &ndash; 1.80 = Very Low.',
      narrTitle: 'Comprehensive Automated Findings Analysis',
      narrDesc: 'Detailed analytical summary generated dynamically from real-time survey responses &mdash; ready for evaluation reports and innovation papers.',
      fbTitle: 'Respondent Feedback & Suggestions (Question 10)',
      fbDesc: 'Complete list of open-ended comments and improvement suggestions submitted by respondents.',
      fbSearchPlaceholder: 'Search comments or names...',
      fbAllCat: 'All Categories',
      footerLeft: 'Platform User Satisfaction Analytics Report • Politeknik METrO Tasek Gelugor',
      footerRight: 'Automatically generated via Admin Dashboard (Admin Login)',
      scaleShort: ['SD', 'D', 'N', 'A', 'SA'],
      scaleFull: ['Strongly Disagree (1)', 'Disagree (2)', 'Neutral (3)', 'Agree (4)', 'Strongly Agree (5)'],
      theadCols: ['Code', 'Survey Item Statement', 'SD (1)', 'D (2)', 'N (3)', 'A (4)', 'SA (5)', 'Mean', 'SD', '% Positive', 'Level'],
      totalRowLabel: 'OVERALL AVERAGE / TOTAL (9 LIKERT SCALE ITEMS)',
      donutCatTitle: 'Respondent Category',
      donutCatCenter: 'Learners',
      donutScaleTitle: 'Overall Rating Distribution',
      donutScaleCenter: 'Positive (4-5)',
      dimPrefix: 'Dimension',
      levelPrefix: 'Level:',
      posLabel: 'Positive Satisfaction',
      meanLabel: 'Mean',
      posShort: 'Positive',
      distLabel: 'Counts',
      anonLabel: 'Anonymous Respondent',
      delLabel: 'Delete',
      noFeedback: 'No open-ended feedback matches your current filter.',
      wordTitle: 'User Satisfaction Analytics Report - Basic First Aid Learning Platform',
      wordFileName: 'Survey_Analytics_Report_First_Aid_Portal_EN.doc',
      wordH1: 'USER SATISFACTION SURVEY ANALYTICS REPORT',
      wordSec1: '1. Key Performance Indicators (KPI) Summary',
      wordSec2: '2. Analysis by 3 Core Dimensions',
      wordSec3: '3. Complete Descriptive Statistics Table (S1 – S9)',
      wordSec4: '4. Comprehensive Automated Findings Analysis',
      wordSec5: '5. Respondent Open-Ended Feedback & Suggestions (Question 10)',
      wordDimCol: 'Construct Dimension',
      wordFbCols: ['No.', 'Respondent', 'Mean', 'Feedback / Suggestion (S10)', 'Date'],
      noDataPrint: 'No survey response data is available to print yet.',
      noDataWord: 'No survey response data is available to download yet.'
    }
  };

  function tCat(cat) {
    if (currentSurveyLang === 'en') return SURVEY_EN_META.categories[cat] || cat || '-';
    return cat || '-';
  }

  function tGender(g) {
    if (currentSurveyLang === 'en') return SURVEY_EN_META.genders[g] || g || '-';
    return g || '-';
  }

  function tDimName(dim) {
    if (currentSurveyLang === 'en') return SURVEY_EN_META.dimensions[dim.id] || dim.name;
    return dim.name;
  }

  function tItem(item) {
    if (currentSurveyLang === 'en' && SURVEY_EN_META.items[item.code]) {
      return {
        ...item,
        shortLabel: SURVEY_EN_META.items[item.code].shortLabel,
        text: SURVEY_EN_META.items[item.code].text
      };
    }
    return item;
  }

  let surveyPollTimer = null;
  let surveyResponsesCache = [];
  let selectedSurveyQCode = null;

  function getSurveyShareUrl() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return new URL('soal-selidik.html', window.location.href).href;
    }
    return 'https://niagixecommerce-dotcom.github.io/portal-pertolongan-cemas/soal-selidik.html';
  }

  function initSurveyShareUrl() {
    const input = document.getElementById('survey-share-url');
    const openLink = document.getElementById('btn-open-survey-link');
    const url = getSurveyShareUrl();
    if (input) input.value = url;
    if (openLink) openLink.href = url;
  }

  function loadSurveyLocal() {
    try {
      const raw = localStorage.getItem(SURVEY_LOCAL_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveSurveyLocal(list) {
    try {
      localStorage.setItem(SURVEY_LOCAL_KEY, JSON.stringify(list));
    } catch {}
  }

  async function cloudFetchSurveyResponses() {
    const base = getFirebaseBase();
    if (!base) return null;
    try {
      const res = await fetch(`${base}/survey_responses.json`, { cache: 'no-store' });
      if (!res.ok) return null;
      const obj = await res.json();
      if (!obj || typeof obj !== 'object') return [];
      return Object.entries(obj).map(([key, val]) => ({
        ...val,
        firebaseKey: key
      }));
    } catch {
      return null;
    }
  }

  async function cloudDeleteSurveyResponse(firebaseKey) {
    const base = getFirebaseBase();
    if (!base || !firebaseKey) return;
    try {
      await fetch(`${base}/survey_responses/${encodeURIComponent(firebaseKey)}.json`, {
        method: 'DELETE'
      });
    } catch {}
  }

  function startSurveyRealTimeSync() {
    stopSurveyRealTimeSync();
    surveyPollTimer = setInterval(() => {
      if (document.hidden) return;
      const adminActive = views.admin && views.admin.classList.contains('active');
      const surveyPanel = document.getElementById('admin-panel-survey');
      if (!adminActive || !surveyPanel || !surveyPanel.classList.contains('active')) {
        stopSurveyRealTimeSync();
        return;
      }
      refreshSurveyDashboard();
    }, 5000);
  }

  function stopSurveyRealTimeSync() {
    if (surveyPollTimer) {
      clearInterval(surveyPollTimer);
      surveyPollTimer = null;
    }
  }

  function interpretMeanScore(mean) {
    const isEn = currentSurveyLang === 'en';
    if (mean >= 4.21) return { label: isEn ? 'Very High' : 'Sangat Tinggi', cls: 'lv-high' };
    if (mean >= 3.41) return { label: isEn ? 'High' : 'Tinggi', cls: 'lv-high' };
    if (mean >= 2.61) return { label: isEn ? 'Moderate' : 'Sederhana', cls: 'lv-mid' };
    if (mean >= 1.81) return { label: isEn ? 'Low' : 'Rendah', cls: 'lv-low' };
    return { label: isEn ? 'Very Low' : 'Sangat Rendah', cls: 'lv-low' };
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function computeSurveyStats(responses) {
    const cfg = getSurveyConfig();
    const n = responses.length;
    const items = cfg.likertQuestions.map((rawQ) => {
      const q = tItem(rawQ);
      const counts = [0, 0, 0, 0, 0];
      const vals = [];
      responses.forEach((r) => {
        const v = Number(r.ratings && r.ratings[q.code]);
        if (v >= 1 && v <= 5) {
          counts[v - 1] += 1;
          vals.push(v);
        }
      });
      const countN = vals.length;
      const mean = countN ? vals.reduce((a, b) => a + b, 0) / countN : 0;
      const variance = countN
        ? vals.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / countN
        : 0;
      const sd = Math.sqrt(variance);
      const posCount = counts[3] + counts[4];
      const posPct = countN ? (posCount / countN) * 100 : 0;
      return {
        ...q,
        counts,
        countN,
        mean,
        sd,
        posPct,
        interp: interpretMeanScore(mean)
      };
    });

    const overallLikertCounts = [0, 0, 0, 0, 0];
    items.forEach((it) => {
      for (let i = 0; i < 5; i += 1) overallLikertCounts[i] += it.counts[i];
    });
    const totalRatings = overallLikertCounts.reduce((a, b) => a + b, 0);
    const overallMean = items.length ? items.reduce((a, it) => a + it.mean, 0) / items.length : 0;
    const overallSd = items.length ? items.reduce((a, it) => a + it.sd, 0) / items.length : 0;
    const overallPosPct = totalRatings
      ? ((overallLikertCounts[3] + overallLikertCounts[4]) / totalRatings) * 100
      : 0;

    const dimensions = cfg.dimensions.map((d) => {
      const dimItems = items.filter((it) => it.dimension === d.id);
      const dMean = dimItems.length ? dimItems.reduce((a, it) => a + it.mean, 0) / dimItems.length : 0;
      const dSd = dimItems.length ? dimItems.reduce((a, it) => a + it.sd, 0) / dimItems.length : 0;
      const dPos = dimItems.length ? dimItems.reduce((a, it) => a + it.posPct, 0) / dimItems.length : 0;
      return {
        ...d,
        name: tDimName(d),
        mean: dMean,
        sd: dSd,
        posPct: dPos,
        interp: interpretMeanScore(dMean),
        codes: dimItems.map((it) => it.code).join('–')
      };
    });

    const categories = {};
    const genders = {};
    responses.forEach((r) => {
      const c = r.category || 'Lain-lain';
      const g = r.gender || 'Tidak Dinyatakan';
      categories[c] = (categories[c] || 0) + 1;
      genders[g] = (genders[g] || 0) + 1;
    });

    const sortedByMean = [...items].sort((a, b) => b.mean - a.mean);
    return {
      n,
      items,
      dimensions,
      overallMean,
      overallSd,
      overallPosPct,
      overallInterp: interpretMeanScore(overallMean),
      overallLikertCounts,
      totalRatings,
      categories,
      genders,
      highestItem: sortedByMean[0] || null,
      lowestItem: sortedByMean[sortedByMean.length - 1] || null
    };
  }

  function buildDonutSvg(segments, centerTop, centerBottom) {
    const total = segments.reduce((a, s) => a + s.value, 0) || 1;
    const r = 46;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const circles = segments
      .filter((s) => s.value > 0)
      .map((s) => {
        const len = (s.value / total) * c;
        const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`;
        const segEl = `<circle cx="63" cy="63" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 63 63)" />`;
        offset += len;
        return segEl;
      })
      .join('');

    return `
      <svg viewBox="0 0 126 126" class="srv-donut-svg" aria-hidden="true">
        <circle cx="63" cy="63" r="${r}" fill="none" stroke="#e5e7eb" stroke-width="18" />
        ${circles}
        <text x="63" y="59" text-anchor="middle" font-family="Oswald, sans-serif" font-size="18" font-weight="700" fill="#1e2024">${escapeHtml(centerTop)}</text>
        <text x="63" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#525760">${escapeHtml(centerBottom)}</text>
      </svg>`;
  }

  function renderSurveyDetailStrip(stats, code) {
    const el = document.getElementById('srv-mean-detail');
    if (!el) return;
    const item = stats.items.find((it) => it.code === code) || stats.highestItem;
    if (!item) return;
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    selectedSurveyQCode = item.code;
    document.querySelectorAll('.srv-bar-row').forEach((row) => {
      row.classList.toggle('selected', row.dataset.qcode === item.code);
    });
    const distStr = ui.scaleShort.map((s, idx) => `${s}:${item.counts[idx]}`).join(', ');
    el.innerHTML = `
      <strong>${item.code} (${escapeHtml(item.shortLabel)}):</strong> ${escapeHtml(item.text)}<br />
      <span>${ui.meanLabel}: <strong>${item.mean.toFixed(2)}/5.00</strong> (${item.interp.label}) &bull; SD: <strong>${item.sd.toFixed(2)}</strong> &bull; ${ui.posShort}: <strong>${item.posPct.toFixed(1)}%</strong> &bull; ${ui.distLabel} [${distStr}]</span>
    `;
  }

  function applySurveyReportLanguageUI() {
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setHtml = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = val;
    };

    setText('srv-rep-ribbon', ui.ribbon);
    setText('srv-rep-title', ui.title);
    setText('srv-kpi-n-label', ui.kpiN);
    setText('srv-kpi-mean-label', ui.kpiMean);
    setText('srv-kpi-pos-label', ui.kpiPos);
    setText('srv-kpi-sd-label', ui.kpiSd);
    setText('srv-g1-title', ui.g1Title);
    setText('srv-g1-desc', ui.g1Desc);
    setText('srv-g2-title', ui.g2Title);
    setText('srv-g2-desc', ui.g2Desc);
    setText('srv-g3-title', ui.g3Title);
    setText('srv-g3-desc', ui.g3Desc);
    setText('srv-g4-title', ui.g4Title);
    setText('srv-g4-desc', ui.g4Desc);
    setText('srv-tbl-title', ui.tblTitle);
    setHtml('srv-tbl-desc', ui.tblDesc);
    setHtml('srv-scale-footnote', ui.footnote);
    setText('srv-narr-title', ui.narrTitle);
    setHtml('srv-narr-desc', ui.narrDesc);
    setText('srv-fb-title', ui.fbTitle);
    setText('srv-fb-desc', ui.fbDesc);
    setText('srv-footer-left', ui.footerLeft);
    setText('srv-footer-right', ui.footerRight);

    const legendEl = document.getElementById('srv-stacked-legend');
    if (legendEl) {
      const colors = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#15803d'];
      legendEl.innerHTML = ui.scaleShort
        .map((s, idx) => `<span><i style="background:${colors[idx]};"></i> ${idx + 1}: ${s}</span>`)
        .join('');
    }

    const theadEl = document.getElementById('srv-stats-thead');
    if (theadEl) {
      const cols = ui.theadCols;
      theadEl.innerHTML = `
        <tr>
          <th style="width:6%;">${cols[0]}</th>
          <th>${cols[1]}</th>
          <th class="num-col">${cols[2]}</th>
          <th class="num-col">${cols[3]}</th>
          <th class="num-col">${cols[4]}</th>
          <th class="num-col">${cols[5]}</th>
          <th class="num-col">${cols[6]}</th>
          <th class="num-col">${cols[7]}</th>
          <th class="num-col">${cols[8]}</th>
          <th class="num-col">${cols[9]}</th>
          <th>${cols[10]}</th>
        </tr>`;
    }

    const searchEl = document.getElementById('srv-feedback-search');
    if (searchEl) searchEl.placeholder = ui.fbSearchPlaceholder;

    const catSel = document.getElementById('srv-feedback-cat');
    if (catSel && catSel.options.length >= 4) {
      catSel.options[0].textContent = ui.fbAllCat;
      catSel.options[1].textContent = tCat('Pelajar');
      catSel.options[2].textContent = tCat('Pensyarah / Staf');
      catSel.options[3].textContent = tCat('Masyarakat Awam / Luar');
    }

    document.querySelectorAll('.btn-print-survey-action').forEach((btn) => {
      btn.textContent = ui.printBtn;
    });
    document.querySelectorAll('.btn-download-survey-doc').forEach((btn) => {
      btn.textContent = btn.closest('.srv-share-card') ? ui.wordBtnShort : ui.wordBtn;
    });
    document.querySelectorAll('[data-survey-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.surveyLang === currentSurveyLang);
    });
  }

  function setSurveyLanguage(lang) {
    currentSurveyLang = lang === 'en' ? 'en' : 'ms';
    applySurveyReportLanguageUI();
    renderSurveyAnalytics(surveyResponsesCache);
  }

  document.querySelectorAll('[data-survey-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSurveyLanguage(btn.dataset.surveyLang);
    });
  });

  function renderSurveyFeedbackList() {
    const listEl = document.getElementById('srv-feedback-list');
    if (!listEl) return;
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    const catFilter = (document.getElementById('srv-feedback-cat')?.value || '').trim();
    const q = (document.getElementById('srv-feedback-search')?.value || '').trim().toLowerCase();

    const filtered = surveyResponsesCache.filter((r) => {
      if (catFilter && r.category !== catFilter) return false;
      if (!q) return true;
      return (
        (r.feedback || '').toLowerCase().includes(q) ||
        (r.name || '').toLowerCase().includes(q) ||
        (r.category || '').toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<p style="text-align:center;color:#6b7280;padding:18px;margin:0;">${ui.noFeedback}</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((r, idx) => {
        const displayName =
          !r.name || r.name === 'Responden Tanpa Nama' ? ui.anonLabel : r.name;
        return `
        <div class="srv-feedback-item">
          <div class="srv-fb-top">
            <div class="srv-fb-meta">
              <span class="q-code" style="background:#b81422;color:#fff;padding:2px 8px;border-radius:5px;font-family:Oswald,sans-serif;font-size:0.76rem;">#${idx + 1}</span>
              <strong>${escapeHtml(displayName)}</strong>
              <span class="mini-tag">${escapeHtml(tCat(r.category))}</span>
              <span class="mini-tag">${escapeHtml(tGender(r.gender))}</span>
              <span class="cert-status-ok">${ui.meanLabel}: ${Number(r.meanScore || 0).toFixed(2)} / 5.00</span>
            </div>
            <div class="srv-fb-meta">
              <span style="color:#6b7280;font-size:0.76rem;">${escapeHtml(r.submittedAt || '-')}</span>
              <button type="button" class="btn-ghost-sm no-print btn-del-survey" data-fkey="${escapeHtml(r.firebaseKey || '')}" data-sid="${escapeHtml(r.id || '')}">${ui.delLabel}</button>
            </div>
          </div>
          <p class="srv-fb-text">"${escapeHtml(r.feedback || '-')}"</p>
        </div>`;
      })
      .join('');

    listEl.querySelectorAll('.btn-del-survey').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const confirmMsg =
          currentSurveyLang === 'en'
            ? 'Delete this survey response record?'
            : 'Padam rekod maklum balas soal selidik ini?';
        if (!window.confirm(confirmMsg)) return;
        const fkey = btn.dataset.fkey;
        const sid = btn.dataset.sid;
        if (fkey) await cloudDeleteSurveyResponse(fkey);
        const remaining = surveyResponsesCache.filter((r) =>
          fkey ? r.firebaseKey !== fkey : r.id !== sid
        );
        surveyResponsesCache = remaining;
        saveSurveyLocal(remaining);
        renderSurveyAnalytics(remaining);
      });
    });
  }

  function renderSurveyAnalytics(responses) {
    const emptyEl = document.getElementById('survey-empty-state');
    const bodyEl = document.getElementById('survey-analytics-body');
    const metaEl = document.getElementById('survey-report-meta');
    if (!emptyEl || !bodyEl) return;

    applySurveyReportLanguageUI();
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    const isEn = currentSurveyLang === 'en';

    const nowStr = new Date().toLocaleString(isEn ? 'en-GB' : 'ms-MY', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    if (metaEl) {
      metaEl.textContent = isEn
        ? `Politeknik METrO Tasek Gelugor • Total Respondents: ${responses.length} • Generated on ${nowStr}`
        : `Politeknik METrO Tasek Gelugor • Jumlah Responden: ${responses.length} • Dijana pada ${nowStr}`;
    }

    if (responses.length === 0) {
      emptyEl.classList.remove('hidden');
      bodyEl.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    bodyEl.classList.remove('hidden');

    const stats = computeSurveyStats(responses);

    // 1. KPI Cards
    document.getElementById('srv-kpi-n').textContent = stats.n;
    const catSummary = Object.entries(stats.categories)
      .map(([k, v]) => `${tCat(k)}: ${v}`)
      .join(' • ');
    document.getElementById('srv-kpi-n-sub').textContent = catSummary || '-';

    document.getElementById('srv-kpi-mean').textContent = `${stats.overallMean.toFixed(2)} / 5.00`;
    const lvlEl = document.getElementById('srv-kpi-level');
    lvlEl.textContent = isEn ? `${stats.overallInterp.label} Level` : `Tahap ${stats.overallInterp.label}`;
    lvlEl.className = `srv-level-pill ${stats.overallInterp.cls}`;

    document.getElementById('srv-kpi-pos').textContent = `${stats.overallPosPct.toFixed(1)}%`;
    const posTotal = stats.overallLikertCounts[3] + stats.overallLikertCounts[4];
    document.getElementById('srv-kpi-pos-sub').textContent = isEn
      ? `${posTotal} of ${stats.totalRatings} ratings (Scores 4 & 5)`
      : `${posTotal} daripada ${stats.totalRatings} penilaian (Skor 4 & 5)`;

    document.getElementById('srv-kpi-sd').textContent = stats.overallSd.toFixed(2);
    document.getElementById('srv-kpi-sd-sub').textContent = isEn
      ? stats.overallSd <= 0.7
        ? 'High consensus & strong consistency'
        : stats.overallSd <= 1.0
        ? 'Moderately consistent agreement'
        : 'Diverse respondent viewpoints'
      : stats.overallSd <= 0.7
      ? 'Konsensus tinggi & sangat konsisten'
      : stats.overallSd <= 1.0
      ? 'Konsensus sederhana baik'
      : 'Taburan pandangan pelbagai';

    // 2. Graf 1: Horizontal Mean Bars
    const meansContainer = document.getElementById('srv-chart-means');
    meansContainer.innerHTML = stats.items
      .map((it) => {
        const pctWidth = Math.min(100, (it.mean / 5) * 100);
        const fillClass = it.mean >= 4.0 ? 'fill-high' : it.mean >= 3.0 ? 'fill-mid' : '';
        return `
          <div class="srv-bar-row" data-qcode="${it.code}" title="${escapeHtml(it.text)}">
            <span class="srv-bar-label"><strong>${it.code}</strong> ${escapeHtml(it.shortLabel)}</span>
            <div class="srv-bar-track">
              <div class="srv-bar-benchmark" title="${isEn ? 'Benchmark 4.00' : 'Penanda aras 4.00'}"></div>
              <div class="srv-bar-fill ${fillClass}" style="width:${pctWidth.toFixed(1)}%"></div>
            </div>
            <span class="srv-bar-val">${it.mean.toFixed(2)} (${it.posPct.toFixed(0)}%)</span>
          </div>`;
      })
      .join('');

    meansContainer.querySelectorAll('.srv-bar-row').forEach((row) => {
      row.addEventListener('click', () => renderSurveyDetailStrip(stats, row.dataset.qcode));
      row.addEventListener('mouseenter', () => renderSurveyDetailStrip(stats, row.dataset.qcode));
    });
    renderSurveyDetailStrip(stats, selectedSurveyQCode || (stats.highestItem && stats.highestItem.code));

    // 3. Graf 2: Stacked 100% Likert Distribution
    const segColors = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#15803d'];
    const segNames = ui.scaleFull;
    document.getElementById('srv-chart-stacked').innerHTML = stats.items
      .map((it) => {
        const segs = it.counts
          .map((cnt, idx) => {
            const p = it.countN ? (cnt / it.countN) * 100 : 0;
            if (p <= 0) return '';
            const label = p >= 11 ? `${Math.round(p)}%` : '';
            return `<div class="srv-stack-seg" style="width:${p.toFixed(2)}%;background:${segColors[idx]};" title="${it.code} - ${segNames[idx]}: ${cnt} (${p.toFixed(1)}%)">${label}</div>`;
          })
          .join('');
        return `
          <div class="srv-stack-row">
            <span class="srv-stack-code">${it.code}</span>
            <div class="srv-stack-track">${segs}</div>
            <span class="srv-stack-pos">${it.posPct.toFixed(0)}%</span>
          </div>`;
      })
      .join('');

    // 4. Graf 3: Dimensions Comparison
    document.getElementById('srv-chart-dimensions').innerHTML = stats.dimensions
      .map((d) => {
        const pctW = Math.min(100, (d.mean / 5) * 100);
        return `
          <div class="srv-dim-card">
            <div class="srv-dim-top">
              <strong>${ui.dimPrefix} ${d.id}: ${escapeHtml(d.name)} (${d.codes})</strong>
              <span class="srv-dim-score">${d.mean.toFixed(2)} / 5.00</span>
            </div>
            <div class="srv-dim-bar-track">
              <div class="srv-dim-bar-fill" style="width:${pctW.toFixed(1)}%"></div>
            </div>
            <div class="srv-dim-meta">
              <span>${ui.levelPrefix} <strong>${d.interp.label}</strong> &bull; SD: ${d.sd.toFixed(2)}</span>
              <span>${ui.posLabel}: <strong>${d.posPct.toFixed(1)}%</strong></span>
            </div>
          </div>`;
      })
      .join('');

    // 5. Graf 4: Dual Donuts (Categories + Overall Likert)
    const catPalette = ['#b81422', '#1e2024', '#0284c7', '#157347'];
    const catSegments = Object.entries(stats.categories).map(([label, value], i) => ({
      label: tCat(label),
      value,
      color: catPalette[i % catPalette.length]
    }));
    const likertSegments = ui.scaleShort.map((shortLbl, i) => ({
      label: `${i + 1} - ${shortLbl}`,
      value: stats.overallLikertCounts[i],
      color: segColors[i]
    }));

    document.getElementById('srv-chart-donuts').innerHTML = `
      <div class="srv-donut-box">
        <span class="srv-donut-title">${ui.donutCatTitle}</span>
        ${buildDonutSvg(catSegments, String(stats.n), ui.donutCatCenter)}
        <div class="srv-donut-legend">
          ${catSegments
            .map(
              (s) => `
              <div class="srv-donut-legend-row">
                <span><i class="srv-donut-dot" style="background:${s.color};"></i>${escapeHtml(s.label)}</span>
                <strong>${s.value} (${((s.value / stats.n) * 100).toFixed(0)}%)</strong>
              </div>`
            )
            .join('')}
        </div>
      </div>
      <div class="srv-donut-box">
        <span class="srv-donut-title">${ui.donutScaleTitle}</span>
        ${buildDonutSvg(likertSegments, `${stats.overallPosPct.toFixed(0)}%`, ui.donutScaleCenter)}
        <div class="srv-donut-legend">
          ${likertSegments
            .map(
              (s) => `
              <div class="srv-donut-legend-row">
                <span><i class="srv-donut-dot" style="background:${s.color};"></i>${escapeHtml(s.label)}</span>
                <strong>${s.value} (${stats.totalRatings ? ((s.value / stats.totalRatings) * 100).toFixed(0) : 0}%)</strong>
              </div>`
            )
            .join('')}
        </div>
      </div>`;

    // 6. Descriptive Stats Table
    const tbody = document.getElementById('srv-stats-tbody');
    const rowsHtml = stats.items
      .map(
        (it) => `
        <tr>
          <td><strong>${it.code}</strong></td>
          <td>${escapeHtml(it.text)}</td>
          <td class="num-col">${it.counts[0]}</td>
          <td class="num-col">${it.counts[1]}</td>
          <td class="num-col">${it.counts[2]}</td>
          <td class="num-col">${it.counts[3]}</td>
          <td class="num-col">${it.counts[4]}</td>
          <td class="num-col"><strong>${it.mean.toFixed(2)}</strong></td>
          <td class="num-col">${it.sd.toFixed(2)}</td>
          <td class="num-col"><strong>${it.posPct.toFixed(1)}%</strong></td>
          <td><span class="srv-level-pill ${it.interp.cls}">${it.interp.label}</span></td>
        </tr>`
      )
      .join('');

    const totalRowHtml = `
      <tr class="inno-total-row">
        <td colspan="2"><strong>${ui.totalRowLabel}</strong></td>
        <td class="num-col"><strong>${stats.overallLikertCounts[0]}</strong></td>
        <td class="num-col"><strong>${stats.overallLikertCounts[1]}</strong></td>
        <td class="num-col"><strong>${stats.overallLikertCounts[2]}</strong></td>
        <td class="num-col"><strong>${stats.overallLikertCounts[3]}</strong></td>
        <td class="num-col"><strong>${stats.overallLikertCounts[4]}</strong></td>
        <td class="num-col"><strong>${stats.overallMean.toFixed(2)}</strong></td>
        <td class="num-col"><strong>${stats.overallSd.toFixed(2)}</strong></td>
        <td class="num-col"><strong>${stats.overallPosPct.toFixed(1)}%</strong></td>
        <td><strong>${stats.overallInterp.label}</strong></td>
      </tr>`;
    tbody.innerHTML = rowsHtml + totalRowHtml;

    // 7. Automated Comprehensive Narrative Analysis (Bilingual BM / EN)
    const sortedDims = [...stats.dimensions].sort((a, b) => b.mean - a.mean);
    const bestDim = sortedDims[0];
    const hi = stats.highestItem;
    const lo = stats.lowestItem;
    const feedbackCount = responses.filter((r) => (r.feedback || '').trim().length > 0).length;

    if (isEn) {
      const genderTextEn = Object.entries(stats.genders)
        .map(([g, c]) => `${tGender(g)} (${c} respondents, ${((c / stats.n) * 100).toFixed(1)}%)`)
        .join(' and ');
      const catTextEn = Object.entries(stats.categories)
        .map(([k, c]) => `${tCat(k)} (${c} respondents, ${((c / stats.n) * 100).toFixed(1)}%)`)
        .join(', ');
      const consistencyEn =
        stats.overallSd <= 0.7
          ? 'indicating a high level of consensus and strong consistency among respondents'
          : stats.overallSd <= 1.0
          ? 'indicating a balanced and reasonably consistent response distribution'
          : 'indicating varied respondent perspectives that warrant further review';

      document.getElementById('srv-narrative-container').innerHTML = `
        <div class="srv-narr-block">
          <h4>1. Respondent Profile Summary</h4>
          <p>As of this real-time report, a total of <strong>${stats.n} respondent(s)</strong> have completed the Basic First Aid Learning Platform user satisfaction survey. By user category, participation comprises ${catTextEn}. By gender, respondents include ${genderTextEn}.</p>
        </div>
        <div class="srv-narr-block">
          <h4>2. Overall Satisfaction Level Analysis</h4>
          <p>Overall, the platform achieved an aggregate mean score of <strong>${stats.overallMean.toFixed(2)} out of 5.00</strong>, classified at the <strong>${stats.overallInterp.label}</strong> level, with positive agreement (Agree and Strongly Agree) reaching <strong>${stats.overallPosPct.toFixed(1)}%</strong>. The average standard deviation (SD) of <strong>${stats.overallSd.toFixed(2)}</strong> reflects ${consistencyEn}.</p>
        </div>
        <div class="srv-narr-block">
          <h4>3. Analysis Across the 3 Core Dimensions</h4>
          <p>${stats.dimensions
            .map(
              (d) =>
                `<strong>Dimension ${d.id} (${d.name})</strong> recorded a mean score of <strong>${d.mean.toFixed(2)}</strong> (SD = ${d.sd.toFixed(2)}, ${d.posPct.toFixed(1)}% positive, ${d.interp.label} level)`
            )
            .join('; ')}. The highest-rated construct is <strong>Dimension ${bestDim.id}: ${bestDim.name}</strong> with a mean of <strong>${bestDim.mean.toFixed(2)}</strong>, demonstrating the core strength of this portal innovation.</p>
        </div>
        <div class="srv-narr-block">
          <h4>4. Key Strengths &amp; Areas for Improvement</h4>
          <p>The highest-performing item is <strong>${hi.code} (${hi.shortLabel})</strong> — <em>"${escapeHtml(hi.text)}"</em> — with a mean score of <strong>${hi.mean.toFixed(2)}</strong> (SD = ${hi.sd.toFixed(2)}, ${hi.posPct.toFixed(1)}% positive). Meanwhile, the relatively lowest-scoring item is <strong>${lo.code} (${lo.shortLabel})</strong> with a mean score of <strong>${lo.mean.toFixed(2)}</strong> (${lo.posPct.toFixed(1)}% positive, ${lo.interp.label} level). ${
            lo.mean >= 4.0
              ? 'Even as the lowest relative item, scoring above 4.00 confirms that every dimension of the portal maintains an excellent standard of user satisfaction.'
              : 'This aspect is recommended as a priority focus in the next portal enhancement cycle.'
          }</p>
        </div>
        <div class="srv-narr-block">
          <h4>5. Qualitative Open-Ended Feedback Summary (Question 10)</h4>
          <p>A total of <strong>${feedbackCount} open-ended comments and suggestions</strong> were submitted via Question 10. These qualitative insights are listed in full below to guide continuous improvements to learning modules, interface usability, and automated certification workflows.</p>
        </div>
      `;
    } else {
      const genderText = Object.entries(stats.genders)
        .map(([g, c]) => `${g} seramai ${c} orang (${((c / stats.n) * 100).toFixed(1)}%)`)
        .join(' dan ');
      const catText = Object.entries(stats.categories)
        .map(([k, c]) => `${k} seramai ${c} orang (${((c / stats.n) * 100).toFixed(1)}%)`)
        .join(', ');
      const consistencyDesc =
        stats.overallSd <= 0.7
          ? 'menunjukkan tahap konsensus yang tinggi serta persepsi yang sangat seragam dalam kalangan responden'
          : stats.overallSd <= 1.0
          ? 'menunjukkan taburan maklum balas yang konsisten dan seimbang'
          : 'menunjukkan kepelbagaian pandangan responden yang wajar diberi perhatian lanjut';

      document.getElementById('srv-narrative-container').innerHTML = `
        <div class="srv-narr-block">
          <h4>1. Ringkasan Profil Responden</h4>
          <p>Sehingga laporan ini dijana secara masa nyata, seramai <strong>${stats.n} orang responden</strong> telah melengkapkan soal selidik kepuasan penggunaan Platform Pembelajaran Asas Pertolongan Cemas. Dari segi kategori pengguna, pecahan terdiri daripada ${catText}. Berdasarkan jantina pula, penyertaan merangkumi ${genderText}.</p>
        </div>
        <div class="srv-narr-block">
          <h4>2. Analisis Tahap Kepuasan Keseluruhan</h4>
          <p>Secara keseluruhannya, platform ini mencatat skor min keseluruhan sebanyak <strong>${stats.overallMean.toFixed(2)} daripada 5.00</strong> yang berada pada tahap <strong>${stats.overallInterp.label}</strong>, dengan kadar persetujuan positif (skala Setuju dan Sangat Setuju) mencecah <strong>${stats.overallPosPct.toFixed(1)}%</strong>. Nilai sisihan piawai purata (SD) sebanyak <strong>${stats.overallSd.toFixed(2)}</strong> ${consistencyDesc}.</p>
        </div>
        <div class="srv-narr-block">
          <h4>3. Analisis Mengikut 3 Dimensi Konstruk Utama</h4>
          <p>${stats.dimensions
            .map(
              (d) =>
                `<strong>Dimensi ${d.id} (${d.name})</strong> merekodkan skor min <strong>${d.mean.toFixed(2)}</strong> (SD = ${d.sd.toFixed(2)}, ${d.posPct.toFixed(1)}% positif, tahap ${d.interp.label})`
            )
            .join('; ')}. Dimensi yang memperoleh penilaian tertinggi ialah <strong>Dimensi ${bestDim.id}: ${bestDim.name}</strong> dengan min <strong>${bestDim.mean.toFixed(2)}</strong>, sekali gus membuktikan kekuatan utama inovasi portal ini.</p>
        </div>
        <div class="srv-narr-block">
          <h4>4. Kekuatan Utama &amp; Ruang Penambahbaikan</h4>
          <p>Item dengan pencapaian tertinggi ialah <strong>${hi.code} (${hi.shortLabel})</strong> — <em>"${escapeHtml(hi.text)}"</em> — dengan skor min <strong>${hi.mean.toFixed(2)}</strong> (SD = ${hi.sd.toFixed(2)}, ${hi.posPct.toFixed(1)}% positif). Sementara itu, item dengan skor paling rendah secara relatif ialah <strong>${lo.code} (${lo.shortLabel})</strong> dengan skor min <strong>${lo.mean.toFixed(2)}</strong> (${lo.posPct.toFixed(1)}% positif, tahap ${lo.interp.label}). ${
            lo.mean >= 4.0
              ? 'Walaupun berada pada kedudukan relatif terendah, skor melebihi 4.00 membuktikan semua aspek portal masih berada pada tahap kepuasan yang tinggi dan cemerlang.'
              : 'Aspek ini dicadangkan untuk diberi keutamaan dalam kitaran penambahbaikan versi portal yang seterusnya.'
          }</p>
        </div>
        <div class="srv-narr-block">
          <h4>5. Rumusan Dapatan Pandangan Terbuka (Soalan 10)</h4>
          <p>Sebanyak <strong>${feedbackCount} ulasan dan cadangan terbuka</strong> telah direkodkan oleh responden melalui Soalan 10. Maklum balas kualitatif ini boleh disemak secara terperinci pada senarai dapatan di bawah untuk menyokong penambahbaikan berterusan kandungan modul, antaramuka, dan proses pensijilan portal.</p>
        </div>
      `;
    }

    // 8. Open-ended feedback list
    renderSurveyFeedbackList();
  }

  async function refreshSurveyDashboard() {
    const syncEl = document.getElementById('survey-live-sync-time');
    const localList = loadSurveyLocal();
    const cloudList = await cloudFetchSurveyResponses();

    let merged = [];
    if (cloudList !== null) {
      merged = cloudList;
      saveSurveyLocal(cloudList);
    } else {
      merged = localList;
    }

    merged.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    surveyResponsesCache = merged;
    renderSurveyAnalytics(merged);

    if (syncEl) {
      const t = new Date().toLocaleTimeString('ms-MY', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      syncEl.textContent =
        cloudList !== null
          ? `Segerak awan berjaya: ${t} (${merged.length} rekod)`
          : `Mod setempat: ${t} (${merged.length} rekod)`;
    }
  }

  const btnCopySurvey = document.getElementById('btn-copy-survey-link');
  if (btnCopySurvey) {
    btnCopySurvey.addEventListener('click', async () => {
      const input = document.getElementById('survey-share-url');
      const msg = document.getElementById('survey-copy-msg');
      if (!input) return;
      const url = input.value;
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        input.select();
        document.execCommand('copy');
      }
      if (msg) {
        msg.textContent = '✓ Pautan soal selidik berjaya disalin! Sedia untuk diedarkan.';
        setTimeout(() => {
          msg.textContent = '';
        }, 4000);
      }
    });
  }

  const btnRefreshSurvey = document.getElementById('btn-refresh-survey');
  if (btnRefreshSurvey) {
    btnRefreshSurvey.addEventListener('click', () => {
      refreshSurveyDashboard();
    });
  }

  function printSurveyReport() {
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    if (surveyResponsesCache.length === 0) {
      window.alert(ui.noDataPrint);
      return;
    }
    stopSurveyRealTimeSync();
    const resumeSync = () => {
      window.removeEventListener('afterprint', resumeSync);
      const surveyPanel = document.getElementById('admin-panel-survey');
      if (views.admin && views.admin.classList.contains('active') && surveyPanel && surveyPanel.classList.contains('active')) {
        startSurveyRealTimeSync();
      }
    };
    window.addEventListener('afterprint', resumeSync);
    window.print();
  }

  function downloadSurveyWordReport() {
    const ui = SURVEY_UI_COPY[currentSurveyLang];
    if (surveyResponsesCache.length === 0) {
      window.alert(ui.noDataWord);
      return;
    }
    const stats = computeSurveyStats(surveyResponsesCache);
    const metaText = document.getElementById('survey-report-meta')?.textContent || '';
    const statsTableRows = document.getElementById('srv-stats-tbody')?.innerHTML || '';
    const narrativeHtml = document.getElementById('srv-narrative-container')?.innerHTML || '';
    const cols = ui.theadCols;
    const fbCols = ui.wordFbCols;

    const dimRows = stats.dimensions
      .map(
        (d) => `
        <tr>
          <td><strong>${ui.dimPrefix} ${d.id}: ${escapeHtml(d.name)} (${d.codes})</strong></td>
          <td style="text-align:center;"><strong>${d.mean.toFixed(2)} / 5.00</strong></td>
          <td style="text-align:center;">${d.sd.toFixed(2)}</td>
          <td style="text-align:center;">${d.posPct.toFixed(1)}%</td>
          <td style="text-align:center;">${d.interp.label}</td>
        </tr>`
      )
      .join('');

    const fbRows = surveyResponsesCache
      .map((r, i) => {
        const displayName = !r.name || r.name === 'Responden Tanpa Nama' ? ui.anonLabel : r.name;
        return `
        <tr>
          <td style="text-align:center;">${i + 1}</td>
          <td><strong>${escapeHtml(displayName)}</strong><br /><small>${escapeHtml(tCat(r.category))} (${escapeHtml(tGender(r.gender))})</small></td>
          <td style="text-align:center;">${Number(r.meanScore || 0).toFixed(2)}</td>
          <td>${escapeHtml(r.feedback || '-')}</td>
          <td>${escapeHtml(r.submittedAt || '-')}</td>
        </tr>`;
      })
      .join('');

    const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="${currentSurveyLang}">
<head>
  <meta charset="UTF-8" />
  <title>${ui.wordTitle}</title>
  <style>
    body { font-family: Calibri, Arial, sans-serif; font-size: 10.5pt; color: #1e2024; line-height: 1.5; }
    .head { text-align: center; border-bottom: 2pt solid #b81422; padding-bottom: 10pt; margin-bottom: 14pt; }
    h1 { font-size: 14.5pt; color: #8c0d17; margin: 6pt 0 4pt; text-transform: uppercase; }
    h2 { font-size: 12pt; color: #8c0d17; border-bottom: 1pt solid #b81422; padding-bottom: 3pt; margin-top: 16pt; }
    h4 { font-size: 10.5pt; color: #8c0d17; margin: 8pt 0 3pt; }
    p { margin: 0 0 8pt; text-align: justify; }
    table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; font-size: 9.5pt; }
    th, td { border: 1px solid #cbd5e1; padding: 5pt 7pt; text-align: left; vertical-align: top; }
    thead th { background: #1e2024; color: #ffffff; }
    .kpi td { text-align: center; background: #f8fafc; }
    .kpi strong { font-size: 13pt; color: #8c0d17; display: block; }
    .inno-total-row td { background: #fdf2f3; color: #8c0d17; font-weight: bold; }
    .srv-narr-block { margin-bottom: 8pt; }
  </style>
</head>
<body>
  <div class="head">
    <img src="https://niagixecommerce-dotcom.github.io/portal-pertolongan-cemas/logo-pmtg.png" width="130" alt="Logo PMTG" />
    <h1>${ui.wordH1}</h1>
    <p style="text-align:center;color:#525760;">${escapeHtml(metaText)}</p>
  </div>

  <h2>${ui.wordSec1}</h2>
  <table class="kpi">
    <tr>
      <td><span>${ui.kpiN}</span><strong>${stats.n}</strong></td>
      <td><span>${ui.kpiMean}</span><strong>${stats.overallMean.toFixed(2)} / 5.00 (${stats.overallInterp.label})</strong></td>
      <td><span>${ui.kpiPos}</span><strong>${stats.overallPosPct.toFixed(1)}%</strong></td>
      <td><span>${ui.kpiSd}</span><strong>${stats.overallSd.toFixed(2)}</strong></td>
    </tr>
  </table>

  <h2>${ui.wordSec2}</h2>
  <table>
    <thead>
      <tr>
        <th>${ui.wordDimCol}</th>
        <th style="text-align:center;">${cols[7]}</th>
        <th style="text-align:center;">${cols[8]}</th>
        <th style="text-align:center;">${cols[9]}</th>
        <th style="text-align:center;">${cols[10]}</th>
      </tr>
    </thead>
    <tbody>${dimRows}</tbody>
  </table>

  <h2>${ui.wordSec3}</h2>
  <table>
    <thead>
      <tr>
        <th>${cols[0]}</th>
        <th>${cols[1]}</th>
        <th style="text-align:center;">${cols[2]}</th>
        <th style="text-align:center;">${cols[3]}</th>
        <th style="text-align:center;">${cols[4]}</th>
        <th style="text-align:center;">${cols[5]}</th>
        <th style="text-align:center;">${cols[6]}</th>
        <th style="text-align:center;">${cols[7]}</th>
        <th style="text-align:center;">${cols[8]}</th>
        <th style="text-align:center;">${cols[9]}</th>
        <th>${cols[10]}</th>
      </tr>
    </thead>
    <tbody>${statsTableRows}</tbody>
  </table>

  <h2>${ui.wordSec4}</h2>
  ${narrativeHtml}

  <h2>${ui.wordSec5}</h2>
  <table>
    <thead>
      <tr>
        <th style="width:6%;text-align:center;">${fbCols[0]}</th>
        <th style="width:24%;">${fbCols[1]}</th>
        <th style="width:10%;text-align:center;">${fbCols[2]}</th>
        <th>${fbCols[3]}</th>
        <th style="width:16%;">${fbCols[4]}</th>
      </tr>
    </thead>
    <tbody>${fbRows}</tbody>
  </table>
</body>
</html>`;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ui.wordFileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.querySelectorAll('.btn-print-survey-action').forEach((btn) => {
    btn.addEventListener('click', printSurveyReport);
  });

  document.querySelectorAll('.btn-download-survey-doc').forEach((btn) => {
    btn.addEventListener('click', downloadSurveyWordReport);
  });

  const btnExportSurveyCsv = document.getElementById('btn-export-survey-csv');
  if (btnExportSurveyCsv) {
    btnExportSurveyCsv.addEventListener('click', () => {
      if (surveyResponsesCache.length === 0) {
        window.alert('Tiada data soal selidik untuk dieksport.');
        return;
      }
      const qCodes = getSurveyConfig().likertQuestions.map((q) => q.code);
      const header = ['Bil', 'Tarikh & Masa', 'Nama Responden', 'Kategori', 'Jantina', ...qCodes, 'Min Individu', 'S10 Dapatan Pandangan'];
      const rows = surveyResponsesCache.map((r, i) => [
        i + 1,
        `"${(r.submittedAt || '').replace(/"/g, '""')}"`,
        `"${(r.name || '').replace(/"/g, '""')}"`,
        `"${(r.category || '').replace(/"/g, '""')}"`,
        `"${(r.gender || '').replace(/"/g, '""')}"`,
        ...qCodes.map((c) => (r.ratings && r.ratings[c] ? r.ratings[c] : '')),
        Number(r.meanScore || 0).toFixed(2),
        `"${(r.feedback || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`
      ]);
      const csv = '\ufeff' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Analisis_Soal_Selidik_Pertolongan_Cemas.csv';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const srvSearchInput = document.getElementById('srv-feedback-search');
  if (srvSearchInput) srvSearchInput.addEventListener('input', renderSurveyFeedbackList);
  const srvCatSelect = document.getElementById('srv-feedback-cat');
  if (srvCatSelect) srvCatSelect.addEventListener('change', renderSurveyFeedbackList);

  // ==================== ADMIN COMPETITION SLIDES VIEWER ====================
  let currentSlideIdx = 0;

  function renderAdminSlide(idx) {
    const slides = window.COMPETITION_SLIDES || [];
    const stage = document.getElementById('admin-slide-stage');
    const counter = document.getElementById('slide-counter-label');
    const dotsWrap = document.getElementById('admin-slide-dots');
    const btnPrev = document.getElementById('btn-slide-prev');
    const btnNext = document.getElementById('btn-slide-next');
    if (!slides.length || !stage) return;

    currentSlideIdx = Math.max(0, Math.min(idx, slides.length - 1));
    stage.innerHTML = window.renderCompetitionSlideHtml(slides[currentSlideIdx], slides.length);
    if (counter) counter.textContent = `Slaid ${slides[currentSlideIdx].num} / ${String(slides.length).padStart(2, '0')}`;
    if (btnPrev) btnPrev.disabled = currentSlideIdx === 0;
    if (btnNext) btnNext.disabled = currentSlideIdx === slides.length - 1;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (s, i) =>
            `<button type="button" class="slide-dot-btn ${i === currentSlideIdx ? 'active' : ''}" data-sidx="${i}">${s.num}</button>`
        )
        .join('');
      dotsWrap.querySelectorAll('.slide-dot-btn').forEach((btn) => {
        btn.addEventListener('click', () => renderAdminSlide(Number(btn.dataset.sidx)));
      });
    }
  }

  const btnSlidePrev = document.getElementById('btn-slide-prev');
  if (btnSlidePrev) btnSlidePrev.addEventListener('click', () => renderAdminSlide(currentSlideIdx - 1));
  const btnSlideNext = document.getElementById('btn-slide-next');
  if (btnSlideNext) btnSlideNext.addEventListener('click', () => renderAdminSlide(currentSlideIdx + 1));
  renderAdminSlide(0);

  // ==================== INITIALIZE ====================
  applyPlatformSettings();
  if (state.user) {
    syncCurrentParticipantToDB();
    renderDashboard();
    showView('dashboard');
  } else {
    showView('register');
  }
})();
