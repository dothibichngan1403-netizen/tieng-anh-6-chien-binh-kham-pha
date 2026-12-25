/* Tiếng Anh 6 — Chiến Binh Khám Phá | Bộ máy ứng dụng Offline-First (Zero fetch(), Zero inline onclick) */
(function () {
  "use strict";

  const STORAGE_KEY = "ta6_chienBinhKhamPha_v1";
  const UNITS = (window.TA6_UNITS || []).slice().sort((a, b) => a.id - b.id);
  const FOUNDATION = window.TA6_FOUNDATION || {};
  const REVIEWS = window.TA6_REVIEWS || [];
  const EXAMS = window.TA6_EXAMS || [];
  const SVG_MAP = window.TA6_SVG || {};

  const RANKS = [
    { min: 0, title: "Tân Binh", svg: "mascot_explorer" },
    { min: 200, title: "Nhà Thám Hiểm", svg: "mascot_footballer" },
    { min: 600, title: "Đội Trưởng", svg: "mascot_astronaut" },
    { min: 1200, title: "Chiến Binh Tiếng Anh 6", svg: "mascot_robot" }
  ];

  const PRAISE_LINES = [
    "Quá đỉnh! +10 XP",
    "Chuẩn không cần chỉnh! +10 XP",
    "Chiến binh xuất sắc! +10 XP",
    "Tuyệt vời ông mặt trời! +10 XP",
    "Đúng phóc luôn! +10 XP"
  ];

  const RETRY_LINES = [
    "Suýt trúng rồi! Đọc gợi ý và thử lại nhé!",
    "Đừng lo, sai một câu nhớ lâu gấp đôi!",
    "Bình tĩnh xem giải thích bên dưới rồi phục thù nha!"
  ];

  /* ===== STATE ===== */
  function defaultState() {
    return {
      xp: 0,
      combo: 0,
      bestCombo: 0,
      accent: "US",
      fxEnabled: true,
      theme: "light",
      fontSize: 17,
      fontBold: false,
      vocabStatus: {},       // "u1_school bag": "mastered" | "review"
      solved: {},            // uniqueKey: true (tránh cộng XP lặp)
      answers: {},           // uniqueKey: { value, correct }
      wrongLog: {},          // uniqueKey: { key, label, q, opts, ans, explain, source }
      examResults: {},       // examId: { score10, correct, total, date, skills }
      writingDrafts: {},     // unitId: text
      childName: "Chiến binh lớp 6"
    };
  }

  let state = loadState();
  let view = { page: "home", unitId: 1, tab: 1, fcIndex: 0, fcFlipped: false, fcMode: "cards", reviewId: "review1", examId: "gk1" };
  let dlgShowVi = true;
  let readingShowVi = true;
  let listeningShowTranscript = false;
  let verbSearch = "";
  let quickGame = null;      // { unitId, items, index, score, answered }
  let reorderDrafts = {};    // key: [wordIdx...]
  let activeExam = null;     // { examId, answers: {}, remainingSec, submitted: false, timerId: null }
  let currentPopoverWord = "";
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* quota fallback */ }
  }

  /* ===== ESCAPE & SAFE MARKUP ===== */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeMarkup(str) {
    return esc(str)
      .replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, '<span class="phonics-u">$1</span>')
      .replace(/&lt;strong&gt;(.*?)&lt;\/strong&gt;/g, "<strong>$1</strong>")
      .replace(/&lt;em&gt;(.*?)&lt;\/em&gt;/g, "<em>$1</em>");
  }

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/’/g, "'")
      .replace(/[.,!?]+$/g, "");
  }

  function svgOf(key, fallback) {
    return SVG_MAP[key] || SVG_MAP[fallback || "mascot_robot"] || "";
  }

  function getRank(xp) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) idx = i;
    }
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { index: idx, title: cur.title, svg: cur.svg, nextMin: next ? next.min : null, pct };
  }

  /* ===== FIREWORKS CANVAS (RAM-Safe: stops rAF when idle) ===== */
  const fwCanvas = document.getElementById("fwCanvas");
  const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
  let fwRockets = [];
  let fwParticles = [];
  let fwRafId = null;

  function resizeFw() {
    if (!fwCanvas) return;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeFw);
  resizeFw();

  const FW_COLORS = ["#F6D365", "#D4A13E", "#38BDF8", "#2563EB", "#10B981", "#F97316", "#FB7185", "#A78BFA"];

  function spawnRocket(startX, targetY) {
    fwRockets.push({
      x: startX,
      y: window.innerHeight + 10,
      vx: (Math.random() - 0.5) * 2.2,
      vy: -(11 + Math.random() * 4.5),
      targetY,
      color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]
    });
  }

  function burstAt(x, y, baseColor) {
    const count = 42 + Math.floor(Math.random() * 18);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const spd = 2.2 + Math.random() * 5.2;
      fwParticles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012,
        size: 2.2 + Math.random() * 2.6,
        twinkle: Math.random() < 0.35,
        color: Math.random() < 0.35 ? "#FFFFFF" : (Math.random() < 0.6 ? baseColor : FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)])
      });
    }
  }

  function fwTick() {
    if (!fwCtx) return;
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

    for (let i = fwRockets.length - 1; i >= 0; i--) {
      const r = fwRockets[i];
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.14;
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
      fwCtx.fillStyle = r.color;
      fwCtx.fill();
      if (r.y <= r.targetY || r.vy >= 0) {
        burstAt(r.x, r.y, r.color);
        fwRockets.splice(i, 1);
      }
    }

    for (let i = fwParticles.length - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.085;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        fwParticles.splice(i, 1);
        continue;
      }
      fwCtx.save();
      fwCtx.globalAlpha = p.twinkle ? Math.max(0, p.alpha * (0.6 + Math.random() * 0.5)) : p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
      fwCtx.restore();
    }

    if (fwRockets.length > 0 || fwParticles.length > 0) {
      fwRafId = requestAnimationFrame(fwTick);
    } else {
      fwRafId = null;
      fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    }
  }

  window.launchFireworks = function (mode) {
    if (!state.fxEnabled || !fwCtx) return;
    resizeFw();
    const isGrand = mode === "grand";
    const total = isGrand ? 9 : 3;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        if (!state.fxEnabled) return;
        spawnRocket(w * (0.16 + Math.random() * 0.68), h * (0.18 + Math.random() * 0.34));
        if (!fwRafId) fwRafId = requestAnimationFrame(fwTick);
      }, i * (isGrand ? 220 : 180));
    }
  };

  /* ===== WEB AUDIO API: OFFLINE APPLAUSE, FIREWORK POP & FANFARE ===== */
  let audioCtx = null;
  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  ["pointerdown", "touchstart", "keydown"].forEach((ev) => {
    window.addEventListener(ev, () => {
      if (state.fxEnabled && !audioCtx) ensureAudio();
    }, { once: true, passive: true });
  });

  window.playApplauseAndFireworkSound = function (mode) {
    if (!state.fxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const isGrand = mode === "grand";

    // Noise buffer for natural layered applause bursts (~1.8s)
    const bufLen = Math.floor(ctx.sampleRate * 0.08);
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    const claps = isGrand ? 38 : 26;
    for (let i = 0; i < claps; i++) {
      const t = now + 0.08 + (i / claps) * (isGrand ? 1.9 : 1.5) + Math.random() * 0.09;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1100 + Math.random() * 1400;
      bp.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.11 + Math.random() * 0.07, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(t);
      src.stop(t + 0.08);
    }

    // Firework pop (low thump + crackle)
    const pops = isGrand ? 3 : 2;
    for (let p = 0; p < pops; p++) {
      const t = now + p * 0.35;
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.16);
      og.gain.setValueAtTime(0.16, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(og).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.19);
    }

    // Bright C5-E5-G5-C6 Victory Fanfare
    const notes = isGrand ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  };

  function playGentleRetrySound() {
    if (!state.fxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.22);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  /* ===== SPEECH SYNTHESIS (US / UK, Multi-speed, Sequence highlight) ===== */
  let speechSeqToken = 0;

  function pickVoice(accent) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const target = accent === "UK" ? "en-GB" : "en-US";
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === target.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(target.slice(0, 2).toLowerCase()) && v.lang.toLowerCase().includes(accent === "UK" ? "gb" : "us")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function stopSpeech() {
    speechSeqToken++;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.querySelectorAll(".speaking-now").forEach((el) => el.classList.remove("speaking-now"));
    document.querySelectorAll(".audio-wave.is-playing").forEach((el) => el.classList.remove("is-playing"));
  }

  function speakText(text, rate, onEnd) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này chưa bật giọng đọc Web Speech API.");
      return;
    }
    const clean = String(text || "").replace(/<[^>]+>/g, "").replace(/↘/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    const v = pickVoice(state.accent);
    if (v) u.voice = v;
    u.lang = state.accent === "UK" ? "en-GB" : "en-US";
    u.rate = rate || 0.95;
    if (onEnd) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
  }

  function speakSingle(text, rate) {
    stopSpeech();
    speakText(text, rate);
  }

  function speakSequence(texts, rate, selectorPrefix, waveId) {
    stopSpeech();
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt chưa hỗ trợ giọng đọc tự động.");
      return;
    }
    const token = ++speechSeqToken;
    const wave = waveId ? document.getElementById(waveId) : null;
    if (wave) wave.classList.add("is-playing");

    let idx = 0;
    function next() {
      if (token !== speechSeqToken || idx >= texts.length) {
        document.querySelectorAll(".speaking-now").forEach((el) => el.classList.remove("speaking-now"));
        if (wave) wave.classList.remove("is-playing");
        return;
      }
      document.querySelectorAll(".speaking-now").forEach((el) => el.classList.remove("speaking-now"));
      if (selectorPrefix) {
        const el = document.getElementById(selectorPrefix + idx);
        if (el) el.classList.add("speaking-now");
      }
      const line = texts[idx++];
      speakText(line, rate, next);
    }
    next();
  }

  /* ===== TOAST & REWARDS ===== */
  function showToast(msg) {
    const el = document.getElementById("praiseToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function rewardCorrect(uniqueKey, customMsg) {
    const prevRank = getRank(state.xp).index;
    const isNew = !state.solved[uniqueKey];
    if (isNew) {
      state.solved[uniqueKey] = true;
      state.xp += 10;
    }
    state.combo += 1;
    if (state.combo > state.bestCombo) state.bestCombo = state.combo;
    delete state.wrongLog[uniqueKey];
    saveState();

    const newRank = getRank(state.xp).index;
    const rankUp = newRank > prevRank;
    const praise = customMsg || (isNew ? PRAISE_LINES[Math.floor(Math.random() * PRAISE_LINES.length)] : "Đúng chuẩn rồi! Giữ vững phong độ!");
    const comboStr = state.combo >= 3 ? ` 🔥 Combo x${state.combo}!` : "";

    if (rankUp) {
      showToast(`🏆 THĂNG HẠNG: ${getRank(state.xp).title}! (+10 XP)`);
      window.launchFireworks("grand");
      window.playApplauseAndFireworkSound("grand");
    } else {
      showToast(praise + comboStr);
      window.launchFireworks("normal");
      window.playApplauseAndFireworkSound("normal");
    }
    updateChromeUI();
  }

  function recordWrong(uniqueKey, payload) {
    state.combo = 0;
    if (payload) {
      state.wrongLog[uniqueKey] = Object.assign({ key: uniqueKey }, payload);
    }
    saveState();
    playGentleRetrySound();
    showToast(RETRY_LINES[Math.floor(Math.random() * RETRY_LINES.length)]);
    updateChromeUI();
  }

  /* ===== CHROME / SIDEBAR / THEME ===== */
  function applyPreferences() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.setProperty("--base-size", state.fontSize + "px");
    document.body.classList.toggle("font-bold-mode", !!state.fontBold);
    const btnAccent = document.getElementById("btnAccent");
    if (btnAccent) btnAccent.textContent = state.accent;
    const btnFx = document.getElementById("btnFx");
    if (btnFx) {
      btnFx.classList.toggle("active", state.fxEnabled);
      btnFx.textContent = state.fxEnabled ? "🎆 Âm & Pháo" : "🔇 Đang tắt";
    }
    const btnFont = document.getElementById("btnFontStyle");
    if (btnFont) btnFont.textContent = state.fontBold ? "Mạnh mẽ" : "Cổ điển";
    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) btnTheme.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#0E1726" : "#182F46");
  }

  function updateChromeUI() {
    const r = getRank(state.xp);
    const xpVal = document.getElementById("topXpVal");
    if (xpVal) xpVal.textContent = `${state.xp} XP`;
    const comboBadge = document.getElementById("topComboBadge");
    if (comboBadge) {
      if (state.combo >= 2) {
        comboBadge.textContent = `x${state.combo}`;
        comboBadge.classList.remove("hidden");
      } else {
        comboBadge.classList.add("hidden");
      }
    }
    const rankCard = document.getElementById("sidebarRankCard");
    if (rankCard) {
      rankCard.innerHTML = `
        <div class="rank-avatar">${svgOf(r.svg)}</div>
        <div class="rank-info">
          <div class="rank-label">Danh hiệu hiện tại</div>
          <div class="rank-title">${esc(r.title)}</div>
          <div class="rank-bar-track"><div class="rank-bar-fill" style="width:${r.pct}%"></div></div>
          <div class="rank-xp-meta">${state.xp}${r.nextMin ? " / " + r.nextMin : ""} XP</div>
        </div>
      `;
    }
    renderSidebar();
  }

  function unitMasteredCount(unitId) {
    const u = UNITS.find((x) => x.id === unitId);
    if (!u) return 0;
    return u.vocab.filter((v) => state.vocabStatus[`u${unitId}_${v.word}`] === "mastered").length;
  }

  function renderSidebar() {
    const nav = document.getElementById("sideNav");
    if (!nav) return;
    const wrongCount = Object.keys(state.wrongLog).length;
    const reviewWords = Object.values(state.vocabStatus).filter((x) => x === "review").length;
    const notebookCount = wrongCount + reviewWords;

    const btn = (label, action, active, extraClass, badgeText, badgeCls, dataAttrs) => `
      <button class="nav-item ${active ? "active" : ""} ${extraClass || ""}" data-action="${action}" ${dataAttrs || ""}>
        <span class="nav-left"><span class="nav-text">${label}</span></span>
        ${badgeText !== undefined && badgeText !== "" ? `<span class="nav-badge ${badgeCls || ""}">${badgeText}</span>` : ""}
      </button>`;

    let html = "";
    html += btn("🏠 Trang chủ & Phụ huynh", "nav-home", view.page === "home");
    html += btn("🛡️ Phần 0: Lấy lại gốc", "nav-foundation", view.page === "foundation");

    html += `<div class="nav-group-label">Học kỳ 1 (Tập 1)</div>`;
    for (let id = 1; id <= 3; id++) {
      const u = UNITS.find((x) => x.id === id);
      if (u) html += btn(`U${id}: ${esc(u.title)}`, "nav-unit", view.page === "unit" && view.unitId === id, "", `${unitMasteredCount(id)}/${u.vocab.length}`, unitMasteredCount(id) === u.vocab.length ? "done" : "", `data-unit="${id}"`);
    }
    html += btn("⭐ Review 1 (Unit 1–3)", "nav-review", view.page === "review" && view.reviewId === "review1", "is-review", "", "", `data-review="review1"`);
    for (let id = 4; id <= 6; id++) {
      const u = UNITS.find((x) => x.id === id);
      if (u) html += btn(`U${id}: ${esc(u.title)}`, "nav-unit", view.page === "unit" && view.unitId === id, "", `${unitMasteredCount(id)}/${u.vocab.length}`, unitMasteredCount(id) === u.vocab.length ? "done" : "", `data-unit="${id}"`);
    }
    html += btn("⭐ Review 2 (Unit 4–6)", "nav-review", view.page === "review" && view.reviewId === "review2", "is-review", "", "", `data-review="review2"`);

    html += `<div class="nav-group-label">Học kỳ 2 (Tập 2)</div>`;
    for (let id = 7; id <= 9; id++) {
      const u = UNITS.find((x) => x.id === id);
      if (u) html += btn(`U${id}: ${esc(u.title)}`, "nav-unit", view.page === "unit" && view.unitId === id, "", `${unitMasteredCount(id)}/${u.vocab.length}`, unitMasteredCount(id) === u.vocab.length ? "done" : "", `data-unit="${id}"`);
    }
    html += btn("⭐ Review 3 (Unit 7–9)", "nav-review", view.page === "review" && view.reviewId === "review3", "is-review", "", "", `data-review="review3"`);
    for (let id = 10; id <= 12; id++) {
      const u = UNITS.find((x) => x.id === id);
      if (u) html += btn(`U${id}: ${esc(u.title)}`, "nav-unit", view.page === "unit" && view.unitId === id, "", `${unitMasteredCount(id)}/${u.vocab.length}`, unitMasteredCount(id) === u.vocab.length ? "done" : "", `data-unit="${id}"`);
    }
    html += btn("⭐ Review 4 (Unit 10–12)", "nav-review", view.page === "review" && view.reviewId === "review4", "is-review", "", "", `data-review="review4"`);

    html += `<div class="nav-group-label">Luyện thi & Ôn tập</div>`;
    html += btn("🏆 Phòng Luyện Thi (4 Đề)", "nav-exams", view.page === "exams" || view.page === "exam-run", "", `${Object.keys(state.examResults).length}/4`);
    html += btn("📓 Sổ tay ôn lại", "nav-notebook", view.page === "notebook", "", notebookCount > 0 ? String(notebookCount) : "0", notebookCount > 0 ? "warn" : "");

    nav.innerHTML = html;
  }

  /* ===== HELPER: RENDER MCQ & INPUT BLOCKS ===== */
  function renderMcqBlock(opts) {
    const { key, tag, isWb, q, options, ans, explain, hint, passage } = opts;
    const rec = state.answers[key];
    const letters = ["A", "B", "C", "D"];
    return `
      <div class="q-block" id="qb_${esc(key)}">
        ${tag ? `<span class="q-tag ${isWb ? "wb" : ""}">${esc(tag)}</span>` : ""}
        ${passage ? `<div class="reading-para" style="font-size:0.92rem;">${esc(passage)}</div>` : ""}
        <div class="q-text">${safeMarkup(q)}</div>
        <div class="opts-grid">
          ${options.map((op, i) => {
            let cls = "";
            if (rec) {
              if (i === ans && rec.correct) cls = "is-correct";
              else if (rec.value === i && !rec.correct) cls = "is-wrong";
            }
            return `<button class="opt-btn ${cls}" data-action="answer-mcq" data-key="${esc(key)}" data-idx="${i}" data-ans="${ans}">
              <span class="opt-letter">${letters[i] || i + 1}</span>
              <span>${safeMarkup(op)}</span>
            </button>`;
          }).join("")}
        </div>
        ${hint ? `<div style="margin-top:8px;"><button class="btn btn-outline btn-sm" data-action="toggle-hint" data-target="hint_${esc(key)}">💡 Gợi ý</button><div id="hint_${esc(key)}" class="feedback-box hint hidden">${esc(hint)}</div></div>` : ""}
        ${rec ? `<div class="feedback-box ${rec.correct ? "ok" : "err"}"><strong>${rec.correct ? "✅ Chính xác!" : "❌ Chưa đúng rồi!"}</strong> ${esc(explain)}</div>` : ""}
      </div>
    `;
  }

  function renderInputBlock(opts) {
    const { key, tag, isWb, q, answers, hint, explain, words } = opts;
    const rec = state.answers[key];
    const currentDraft = rec ? rec.value : (reorderDrafts[key] ? reorderDrafts[key].map((i) => words[i]).join(" ") : "");
    return `
      <div class="q-block" id="qb_${esc(key)}">
        ${tag ? `<span class="q-tag ${isWb ? "wb" : ""}">${esc(tag)}</span>` : ""}
        <div class="q-text">${safeMarkup(q)}</div>
        ${words ? `
          <div class="muted" style="font-size:0.82rem;margin-bottom:4px;">Chạm từng mảnh từ để ghép thành câu đúng:</div>
          <div class="reorder-chips">
            ${words.map((w, i) => {
              const used = (reorderDrafts[key] || []).includes(i);
              return `<button class="word-chip" style="${used ? "opacity:0.4;" : ""}" data-action="pick-word" data-key="${esc(key)}" data-widx="${i}">${esc(w)}</button>`;
            }).join("")}
            <button class="btn btn-outline btn-sm" data-action="clear-words" data-key="${esc(key)}">↺ Xếp lại</button>
          </div>` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px;">
          <input type="text" class="input-inline" style="flex:1;" id="inp_${esc(key)}" value="${esc(currentDraft)}" placeholder="Nhập đáp án của con..." />
          <button class="btn btn-primary btn-sm" data-action="check-input" data-key="${esc(key)}">Kiểm tra</button>
          ${hint ? `<button class="btn btn-outline btn-sm" data-action="toggle-hint" data-target="hint_${esc(key)}">💡 Gợi ý</button>` : ""}
        </div>
        ${hint ? `<div id="hint_${esc(key)}" class="feedback-box hint hidden">${esc(hint)}</div>` : ""}
        ${rec ? `<div class="feedback-box ${rec.correct ? "ok" : "err"}"><strong>${rec.correct ? "✅ Tuyệt vời!" : `❌ Đáp án chuẩn: "${esc(answers[0])}"`}</strong> — ${esc(explain)}</div>` : ""}
      </div>
    `;
  }

  /* Register answer lookup map for safe event delegation */
  let questionRegistry = {};

  /* ===== VIEWS ===== */
  function renderCurrentView() {
    stopSpeech();
    if (activeExam && view.page !== "exam-run") {
      clearInterval(activeExam.timerId);
    }
    questionRegistry = {};
    const main = document.getElementById("mainContent");
    if (!main) return;

    if (view.page === "home") main.innerHTML = renderHomeView();
    else if (view.page === "foundation") main.innerHTML = renderFoundationView();
    else if (view.page === "unit") main.innerHTML = renderUnitView(view.unitId);
    else if (view.page === "review") main.innerHTML = renderReviewView(view.reviewId);
    else if (view.page === "exams") main.innerHTML = renderExamsHubView();
    else if (view.page === "exam-run") main.innerHTML = renderExamRunView(view.examId);
    else if (view.page === "notebook") main.innerHTML = renderNotebookView();
    else main.innerHTML = renderHomeView();

    updateChromeUI();
  }

  /* --- 1. HOME & PARENT CORNER --- */
  function renderHomeView() {
    const totalVocab = UNITS.reduce((s, u) => s + u.vocab.length, 0);
    const masteredVocab = UNITS.reduce((s, u) => s + unitMasteredCount(u.id), 0);
    const solvedCount = Object.keys(state.solved).length;
    const examDone = Object.keys(state.examResults).length;
    const r = getRank(state.xp);

    const cardUnit = (u) => {
      const m = unitMasteredCount(u.id);
      const pct = Math.round((m / u.vocab.length) * 100);
      return `
        <button class="unit-card" data-action="nav-unit" data-unit="${u.id}">
          <div class="unit-card-art">${svgOf(u.svgHero)}</div>
          <div class="unit-card-body">
            <div class="unit-card-code">${esc(u.code)} • Tập ${u.term}</div>
            <div class="unit-card-title">${esc(u.title)}</div>
            <div class="unit-card-vi">${esc(u.titleVi)}</div>
            <div class="mini-progress"><span style="width:${pct}%"></span></div>
            <div class="muted num-tab" style="font-size:0.74rem;font-weight:700;">Từ vựng đã thuộc: ${m}/${u.vocab.length} (${pct}%)</div>
          </div>
        </button>`;
    };

    return `
      <section class="hero-banner">
        <div>
          <span class="hero-pill">Global Success Tập 1 &amp; Tập 2 • Offline 100%</span>
          <h1>Tiếng Anh 6 — Chiến Binh Khám Phá</h1>
          <p>Hành trình chinh phục đủ <strong>4 kỹ năng Nghe – Nói – Đọc – Viết</strong>, trọn bộ <strong>12 Unit + 4 Review + 4 Đề thi</strong>, kèm <strong>60 hình minh họa SVG</strong>, pháo hoa và tiếng vỗ tay rộn ràng mỗi khi bé làm đúng!</p>
          <div class="hero-actions">
            <button class="btn btn-gold" data-action="nav-unit" data-unit="1">🚀 Bắt đầu Unit 1</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.14);color:#FFF;border-color:rgba(255,255,255,0.4);" data-action="nav-foundation">🛡️ Lấy lại gốc cấp tốc</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.14);color:#FFF;border-color:rgba(255,255,255,0.4);" data-action="test-fireworks">🎆 Bắn thử pháo hoa!</button>
          </div>
        </div>
        <div class="hero-svg-box">${svgOf("mascot_robot")}</div>
      </section>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Tổng điểm XP</div>
          <div class="stat-value">${state.xp}</div>
          <div class="stat-sub">Danh hiệu: ${esc(r.title)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Từ vựng đã thuộc</div>
          <div class="stat-value">${masteredVocab}/${totalVocab}</div>
          <div class="stat-sub">${Math.round((masteredVocab / Math.max(1, totalVocab)) * 100)}% kho từ lớp 6</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Câu đúng đã chinh phục</div>
          <div class="stat-value">${solvedCount}</div>
          <div class="stat-sub">Combo cao nhất: x${state.bestCombo}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Đề thi đã hoàn thành</div>
          <div class="stat-value">${examDone}/4</div>
          <div class="stat-sub">GK1 • CK1 • GK2 • CK2</div>
        </div>
      </div>

      <h2>📘 Học Kỳ 1 (Tập 1 — Unit 1 đến Unit 6)</h2>
      <div class="units-grid">${UNITS.filter((u) => u.term === 1).map(cardUnit).join("")}</div>

      <h2>📗 Học Kỳ 2 (Tập 2 — Unit 7 đến Unit 12)</h2>
      <div class="units-grid">${UNITS.filter((u) => u.term === 2).map(cardUnit).join("")}</div>

      <div class="card">
        <h2>👨‍👩‍👦 Góc Phụ Huynh &amp; Đồng Hành</h2>
        <p class="muted">Tiến độ học được lưu tự động ngay trên máy này (<code>localStorage</code>) kể cả khi tắt mạng. Gợi ý mỗi ngày cho bé trai: học 20–25 phút (10 thẻ từ + 1 mục Ngữ pháp + 5 câu Looking Back) để luôn giữ chuỗi Combo hứng thú!</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px;">
          <button class="btn btn-teal btn-sm" data-action="nav-exams">🏆 Vào Phòng Luyện Thi</button>
          <button class="btn btn-outline btn-sm" data-action="nav-notebook">📓 Mở Sổ tay ôn lại (${Object.keys(state.wrongLog).length} câu sai)</button>
          <button class="btn btn-outline btn-sm" style="color:var(--err);border-color:var(--err);" data-action="reset-progress">🔄 Đặt lại tiến độ học</button>
        </div>
      </div>
    `;
  }

  /* --- 2. FOUNDATION (PHẦN 0) --- */
  function renderFoundationView() {
    const f = FOUNDATION;
    const filteredVerbs = (f.irregularVerbs || []).filter((v) => {
      if (!verbSearch.trim()) return true;
      const q = verbSearch.toLowerCase();
      return v.v1.includes(q) || v.v2.includes(q) || v.v3.includes(q) || v.vi.toLowerCase().includes(q);
    });

    return `
      <div class="unit-hero">
        <div>
          <span class="badge-pill">Phần 0 • Nền tảng vàng</span>
          <h1>${esc(f.title)}</h1>
          <p class="muted">${esc(f.subtitle)}</p>
        </div>
        <div>${svgOf(f.svg)}</div>
      </div>

      <div class="card">
        <h2>${esc(f.toBe.title)}</h2>
        <p>${esc(f.toBe.quick)}</p>
        <div class="table-wrap">
          <table class="ta6-table">
            <thead><tr><th>Chủ ngữ</th><th>Hiện tại</th><th>Quá khứ</th><th>Phủ định</th><th>Ví dụ &amp; Nghe</th></tr></thead>
            <tbody>
              ${f.toBe.table.map((r) => `
                <tr>
                  <td><strong>${esc(r.subject)}</strong></td>
                  <td><code>${esc(r.present)}</code></td>
                  <td><code>${esc(r.past)}</code></td>
                  <td><code>${esc(r.neg)}</code></td>
                  <td>${esc(r.exampleEn)} <button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(r.exampleEn)}">🔊</button><br><span class="muted" style="font-size:0.82rem;">${esc(r.exampleVi)}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="grammar-4box" style="margin-top:12px;">
          <div class="gbox gbox-2"><div class="gbox-title">Công thức</div><pre class="formula-pre">(+) ${esc(f.toBe.formulas.pos)}\n(-) ${esc(f.toBe.formulas.neg)}\n(?) ${esc(f.toBe.formulas.q)}</pre></div>
          <div class="gbox gbox-4"><div class="gbox-title">Bẫy hay mất điểm</div>${f.toBe.traps.map((t) => `<div style="font-size:0.88rem;margin-bottom:4px;">⚠️ ${esc(t)}</div>`).join("")}</div>
        </div>
      </div>

      <div class="card">
        <h2>2. 4 Thì Trọng Tâm Lớp 6</h2>
        ${f.tenses.map((t) => `
          <div style="border:1px solid var(--border);border-radius:14px;padding:14px 16px;margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <h3>${esc(t.name)} <span class="muted" style="font-weight:600;">(${esc(t.nameEn)})</span></h3>
              <span class="badge-pill">${esc(t.badge)}</span>
            </div>
            <div class="grammar-4box">
              <div class="gbox gbox-1"><div class="gbox-title">Cách dùng &amp; Dấu hiệu</div><div>${esc(t.usage)}</div><div class="muted" style="font-size:0.84rem;margin-top:6px;"><strong>Dấu hiệu:</strong> ${esc(t.signals)}</div></div>
              <div class="gbox gbox-2"><div class="gbox-title">Công thức đóng khung</div><pre class="formula-pre">(+) ${esc(t.formulaPos)}\n(-) ${esc(t.formulaNeg)}\n(?) ${esc(t.formulaQ)}</pre></div>
              <div class="gbox gbox-3"><div class="gbox-title">Ví dụ nghe mẫu</div>${t.examples.map((ex) => `<div style="margin-bottom:5px;font-size:0.88rem;"><strong>${esc(ex.en)}</strong> <button class="btn btn-outline btn-sm" style="padding:2px 6px;" data-action="speak" data-text="${esc(ex.en)}">🔊</button><div class="muted" style="font-size:0.8rem;">${esc(ex.vi)}</div></div>`).join("")}</div>
              <div class="gbox gbox-4"><div class="gbox-title">Mẹo tránh bẫy</div><div style="font-size:0.88rem;">⚠️ ${esc(t.trap)}</div></div>
            </div>
          </div>`).join("")}
      </div>

      <div class="card">
        <h2>${esc(f.pronouns.title)}</h2>
        <div class="feedback-box hint" style="margin-bottom:12px;">💡 ${esc(f.pronouns.note)}</div>
        <div class="table-wrap">
          <table class="ta6-table">
            <thead><tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Tính từ SH (+N)</th><th>Đại từ SH</th><th>Nghĩa</th><th>Ví dụ song ngữ</th></tr></thead>
            <tbody>
              ${f.pronouns.rows.map((r) => `
                <tr>
                  <td><strong>${esc(r.subject)}</strong></td>
                  <td>${esc(r.object)}</td>
                  <td><strong style="color:var(--blue);">${esc(r.possAdj)}</strong></td>
                  <td><strong style="color:var(--teal);">${esc(r.possPro)}</strong></td>
                  <td>${esc(r.vi)}</td>
                  <td>${esc(r.exampleEn)} <button class="btn btn-outline btn-sm" style="padding:2px 6px;" data-action="speak" data-text="${esc(r.exampleEn)}">🔊</button><br><span class="muted" style="font-size:0.8rem;">${esc(r.exampleVi)}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>${esc(f.nouns.title)}</h2>
        <div class="grammar-4box">
          <div class="gbox gbox-1">
            <div class="gbox-title">Số ít → Số nhiều</div>
            ${f.nouns.pluralRules.map((p) => `<div style="font-size:0.88rem;margin-bottom:6px;"><strong>${esc(p.rule)}:</strong> ${esc(p.examples)}</div>`).join("")}
          </div>
          <div class="gbox gbox-3">
            <div class="gbox-title">Đếm được vs Không đếm được</div>
            ${f.nouns.countableVsUncountable.map((c) => `<div style="font-size:0.88rem;margin-bottom:8px;"><strong>${esc(c.type)}</strong><br>${esc(c.desc)}<br><span class="muted">Từ đi kèm:</span> <code>${esc(c.markers)}</code><br><span class="muted">Ví dụ:</span> ${esc(c.examples)}</div>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <h2>5. Bảng 40 Động Từ Bất Quy Tắc Lớp 6</h2>
          <input type="search" id="verbFilterInput" class="input-inline" value="${esc(verbSearch)}" placeholder="Lọc động từ (vd: go, thắng...)" />
        </div>
        <div class="table-wrap">
          <table class="ta6-table">
            <thead><tr><th>#</th><th>V1</th><th>V2 (Quá khứ)</th><th>V3 (Phân từ)</th><th>Nghĩa tiếng Việt</th><th>Nghe 3 cột</th></tr></thead>
            <tbody>
              ${filteredVerbs.map((v, i) => `
                <tr>
                  <td class="num-tab muted">${i + 1}</td>
                  <td><strong>${esc(v.v1)}</strong></td>
                  <td style="color:var(--blue);font-weight:700;">${esc(v.v2)}</td>
                  <td style="color:var(--teal);font-weight:700;">${esc(v.v3)}</td>
                  <td>${esc(v.vi)}</td>
                  <td><button class="btn btn-teal btn-sm" data-action="speak" data-text="${esc(v.v1 + ', ' + v.v2.replace(' / ', ' or ') + ', ' + v.v3)}" data-rate="0.85">🔊 Nghe</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>6. Mẹo Phát Âm Đuôi -s/-es và -ed</h2>
        <div class="grammar-4box">
          ${f.pronunciationRules.map((pr, pi) => `
            <div class="gbox ${pi === 0 ? "gbox-1" : "gbox-2"}">
              <div class="gbox-title">${esc(pr.title)}</div>
              ${pr.groups.map((g) => `
                <div style="margin-bottom:8px;font-size:0.88rem;">
                  <span class="sound-pill">${esc(g.sound)}</span> ${esc(g.rule)}<br>
                  <div style="margin-top:4px;display:flex;gap:5px;flex-wrap:wrap;">
                    ${g.words.map((w) => `<button class="btn btn-outline btn-sm" style="padding:2px 8px;" data-action="speak" data-text="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}
                  </div>
                </div>`).join("")}
            </div>`).join("")}
        </div>
      </div>

      <div class="card">
        <h2>⚡ Kiểm Tra Nhanh Lấy Lại Gốc (10 câu)</h2>
        ${f.quickDrill.map((q, i) => {
          const key = `found_${q.id}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: "Lấy lại gốc", q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: "foundation" } };
          return renderMcqBlock({ key, tag: `Câu ${i + 1} • ${q.tag}`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
        }).join("")}
      </div>
    `;
  }

  /* --- 3. UNIT VIEW (7 TABS) --- */
  function renderUnitView(unitId) {
    const u = UNITS.find((x) => x.id === unitId) || UNITS[0];
    const tabs = [
      { id: 1, label: "1. Từ vựng & Hình ảnh" },
      { id: 2, label: "2. Phát âm & Ngữ pháp" },
      { id: 3, label: "3. Hội thoại" },
      { id: 4, label: "4. Đọc hiểu" },
      { id: 5, label: "5. Nghe & Viết" },
      { id: 6, label: "6. Looking Back" },
      { id: 7, label: "7. Sách Bài Tập (A–E)", wb: true }
    ];
    let body = "";
    if (view.tab === 1) body = renderTabVocab(u);
    else if (view.tab === 2) body = renderTabGrammar(u);
    else if (view.tab === 3) body = renderTabDialogue(u);
    else if (view.tab === 4) body = renderTabReading(u);
    else if (view.tab === 5) body = renderTabListenWrite(u);
    else if (view.tab === 6) body = renderTabLookingBack(u);
    else if (view.tab === 7) body = renderTabWorkbook(u);

    const prevUnit = unitId > 1 ? `<button class="btn btn-outline btn-sm" data-action="nav-unit" data-unit="${unitId - 1}">← Unit ${unitId - 1}</button>` : "";
    const nextUnit = unitId < 12 ? `<button class="btn btn-teal btn-sm" data-action="nav-unit" data-unit="${unitId + 1}">Unit ${unitId + 1} →</button>` : `<button class="btn btn-gold btn-sm" data-action="nav-exams">🏆 Luyện đề cuối năm</button>`;

    return `
      <div class="unit-hero">
        <div>
          <span class="badge-pill">${esc(u.code)} • Học kỳ ${u.term}</span>
          <h1>${esc(u.title)}</h1>
          <div style="font-weight:700;color:var(--blue);margin-bottom:4px;">${esc(u.titleVi)}</div>
          <p class="muted" style="font-size:0.9rem;">${esc(u.summary)}</p>
        </div>
        <div style="max-width:165px;margin:0 auto;">${svgOf(u.svgHero)}</div>
      </div>

      <div class="unit-tabs" role="tablist">
        ${tabs.map((t) => `<button class="tab-btn ${view.tab === t.id ? "active" : ""} ${t.wb ? "is-wb" : ""}" role="tab" data-action="switch-tab" data-tab="${t.id}">${t.label}</button>`).join("")}
      </div>

      ${body}

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:24px;flex-wrap:wrap;">
        ${prevUnit || "<span></span>"}
        ${nextUnit}
      </div>
    `;
  }

  /* Tab 1: Vocab Flashcard + Table + Mini-game 5 words */
  function renderTabVocab(u) {
    if (view.fcIndex >= u.vocab.length) view.fcIndex = 0;
    const item = u.vocab[view.fcIndex];
    const vKey = `u${u.id}_${item.word}`;
    const st = state.vocabStatus[vKey] || "";

    let gameHtml = "";
    if (quickGame && quickGame.unitId === u.id) {
      if (quickGame.index >= quickGame.items.length) {
        gameHtml = `
          <div class="card" style="background:var(--ok-bg);border-color:var(--ok);text-align:center;">
            <h2>🎉 Hoàn thành Mini-Game! Điểm: ${quickGame.score}/${quickGame.items.length}</h2>
            <button class="btn btn-primary" data-action="start-vocab-game" data-unit="${u.id}">Chơi lại 5 từ khác</button>
            <button class="btn btn-outline" data-action="close-vocab-game">Đóng</button>
          </div>`;
      } else {
        const cur = quickGame.items[quickGame.index];
        gameHtml = `
          <div class="card" style="border:2px solid var(--gold);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h3>🎮 Kiểm tra nhanh 5 từ (${quickGame.index + 1}/5)</h3>
              <button class="btn btn-outline btn-sm" data-action="close-vocab-game">Đóng</button>
            </div>
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px;">
              <div style="width:110px;flex-shrink:0;">${svgOf(cur.svg)}</div>
              <div>
                <div style="font-size:1.3rem;font-weight:800;color:var(--navy);">"${esc(cur.word)}" <button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(cur.word)}">🔊</button></div>
                <div class="muted">${esc(cur.ipa)} • Chọn nghĩa tiếng Việt đúng nhất:</div>
              </div>
            </div>
            <div class="opts-grid">
              ${cur.choices.map((ch, idx) => {
                let cls = "";
                if (quickGame.answered !== null) {
                  if (idx === cur.ans) cls = "is-correct";
                  else if (idx === quickGame.answered) cls = "is-wrong";
                }
                return `<button class="opt-btn ${cls}" data-action="answer-vocab-game" data-idx="${idx}"><span class="opt-letter">${["A","B","C","D"][idx]}</span><span>${esc(ch)}</span></button>`;
              }).join("")}
            </div>
            ${quickGame.answered !== null ? `<div style="margin-top:10px;text-align:right;"><button class="btn btn-teal btn-sm" data-action="next-vocab-game">Câu tiếp →</button></div>` : ""}
          </div>`;
      }
    }

    return `
      <div class="fc-toolbar">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn ${view.fcMode === "cards" ? "btn-navy" : "btn-outline"} btn-sm" data-action="set-fc-mode" data-mode="cards">🃏 Thẻ Flashcard 3D</button>
          <button class="btn ${view.fcMode === "table" ? "btn-navy" : "btn-outline"} btn-sm" data-action="set-fc-mode" data-mode="table">📋 Bảng từ (${u.vocab.length})</button>
        </div>
        <button class="btn btn-gold btn-sm" data-action="start-vocab-game" data-unit="${u.id}">🎮 Kiểm tra nhanh 5 từ</button>
      </div>

      ${gameHtml}

      ${view.fcMode === "cards" ? `
        <div class="fc-scene">
          <div class="fc-card ${view.fcFlipped ? "is-flipped" : ""}" id="fcCard" data-action="flip-fc" role="button" tabindex="0" aria-label="Nhấn hoặc Space để lật thẻ">
            <div class="fc-face fc-front">
              <div class="muted num-tab" style="font-size:0.78rem;font-weight:700;margin-bottom:4px;">Thẻ ${view.fcIndex + 1} / ${u.vocab.length} ${st === "mastered" ? "• ✅ Đã thuộc" : st === "review" ? "• 🔖 Cần ôn" : ""}</div>
              <div class="fc-svg">${svgOf(item.svg)}</div>
              <div class="fc-word">${esc(item.word)}</div>
              <div class="fc-pos-ipa">(${esc(item.pos)}) ${esc(item.ipa)}</div>
              <div class="muted" style="font-size:0.8rem;">Chạm thẻ hoặc nhấn phím <strong>Space</strong> để lật xem nghĩa</div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-meaning">${esc(item.vi)}</div>
              <div class="fc-example"><strong>${esc(item.exampleEn)}</strong><br><span class="muted">${esc(item.exampleVi)}</span></div>
              <div class="fc-tip">💡 Mẹo nhớ: ${esc(item.tip)}</div>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button class="btn btn-outline btn-sm" data-action="fc-prev">← Trước</button>
          <button class="btn btn-teal btn-sm" data-action="speak" data-text="${esc(item.word)}" data-rate="0.75">🐢 Chậm 0.75x</button>
          <button class="btn btn-primary btn-sm" data-action="speak" data-text="${esc(item.word)}" data-rate="1.0">🔊 Chuẩn 1.0x</button>
          <button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(item.exampleEn)}" data-rate="0.92">🎧 Ví dụ</button>
          <button class="btn ${st === "mastered" ? "btn-ok" : "btn-outline"} btn-sm" data-action="mark-vocab" data-vkey="${esc(vKey)}" data-status="mastered">✅ Đã thuộc</button>
          <button class="btn ${st === "review" ? "btn-danger" : "btn-outline"} btn-sm" data-action="mark-vocab" data-vkey="${esc(vKey)}" data-status="review">🔖 Cần ôn</button>
          <button class="btn btn-outline btn-sm" data-action="fc-next">Tiếp →</button>
        </div>
      ` : `
        <div class="card">
          <div class="table-wrap">
            <table class="ta6-table">
              <thead><tr><th>Hình</th><th>Từ vựng &amp; IPA</th><th>Nghĩa</th><th>Ví dụ &amp; Mẹo</th><th>Nghe</th><th>Trạng thái</th></tr></thead>
              <tbody>
                ${u.vocab.map((v) => {
                  const vk = `u${u.id}_${v.word}`;
                  const s = state.vocabStatus[vk] || "";
                  return `<tr>
                    <td style="width:68px;">${svgOf(v.svg)}</td>
                    <td><strong>${esc(v.word)}</strong> <span class="muted">(${esc(v.pos)})</span><br><span style="color:var(--teal);font-size:0.82rem;">${esc(v.ipa)}</span></td>
                    <td><strong>${esc(v.vi)}</strong></td>
                    <td style="font-size:0.84rem;">${esc(v.exampleEn)}<br><span class="muted">💡 ${esc(v.tip)}</span></td>
                    <td><button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(v.word)}">🔊</button></td>
                    <td><button class="btn ${s === "mastered" ? "btn-ok" : "btn-outline"} btn-sm" data-action="mark-vocab" data-vkey="${esc(vk)}" data-status="${s === "mastered" ? "review" : "mastered"}">${s === "mastered" ? "✅ Đã thuộc" : "Đánh dấu"}</button></td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `}
    `;
  }

  /* Tab 2: Pronunciation & Grammar */
  function renderTabGrammar(u) {
    const p = u.pronunciation;
    return `
      <div class="card">
        <h2>🔊 Trọng tâm Phát âm: ${esc(p.title)}</h2>
        <p>${esc(p.guide)}</p>
        <div class="pair-grid">
          ${p.pairs.map((pr) => `
            <div class="pair-card">
              <div class="pair-side">
                <span class="sound-pill">${esc(pr.soundA)}</span>
                <div><strong>${esc(pr.wordA)}</strong> <button class="btn btn-outline btn-sm" style="padding:1px 6px;" data-action="speak" data-text="${esc(pr.wordA)}" data-rate="0.85">🔊</button></div>
                <div class="muted" style="font-size:0.78rem;">${esc(pr.ipaA)} • ${esc(pr.viA)}</div>
              </div>
              <div class="muted" style="font-weight:800;">vs</div>
              <div class="pair-side">
                <span class="sound-pill" style="background:var(--teal);">${esc(pr.soundB)}</span>
                <div><strong>${esc(pr.wordB)}</strong> <button class="btn btn-outline btn-sm" style="padding:1px 6px;" data-action="speak" data-text="${esc(pr.wordB)}" data-rate="0.85">🔊</button></div>
                <div class="muted" style="font-size:0.78rem;">${esc(pr.ipaB)} • ${esc(pr.viB)}</div>
              </div>
            </div>`).join("")}
        </div>
        <div class="feedback-box hint">💡 <strong>Mẹo nhanh:</strong> ${esc(p.tip)}</div>
      </div>

      ${u.grammar.map((g, gi) => `
        <div class="card">
          <h2>📘 Ngữ pháp ${gi + 1}: ${esc(g.title)}</h2>
          <div class="grammar-4box">
            <div class="gbox gbox-1"><div class="gbox-title">1. Hiểu nhanh 10 giây</div><div>${esc(g.quick10s)}</div></div>
            <div class="gbox gbox-2"><div class="gbox-title">2. Công thức đóng khung</div><pre class="formula-pre">${esc(g.formula)}</pre></div>
            <div class="gbox gbox-3">
              <div class="gbox-title">3. Ví dụ song ngữ có audio</div>
              ${g.examples.map((ex) => `<div style="margin-bottom:6px;font-size:0.9rem;"><strong>${esc(ex.en)}</strong> <button class="btn btn-outline btn-sm" style="padding:1px 6px;" data-action="speak" data-text="${esc(ex.en)}">🔊</button><br><span class="muted" style="font-size:0.82rem;">${esc(ex.vi)}</span></div>`).join("")}
            </div>
            <div class="gbox gbox-4">
              <div class="gbox-title">4. Bẫy hay mất điểm lớp 6</div>
              ${g.traps.map((t) => `<div style="margin-bottom:5px;font-size:0.88rem;">⚠️ ${esc(t)}</div>`).join("")}
            </div>
          </div>
        </div>`).join("")}

      ${u.compareTable ? `
        <div class="card">
          <h3>📊 ${esc(u.compareTable.title)}</h3>
          <div class="table-wrap">
            <table class="ta6-table">
              <thead><tr>${u.compareTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>${u.compareTable.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        </div>` : ""}

      <div class="card">
        <h2>🧑‍🏫 Gia sư chữa mẫu từng bước</h2>
        ${u.workedExamples.map((w, i) => `
          <div style="border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:10px;background:var(--bg-main);">
            <div style="font-weight:800;margin-bottom:6px;">Bài mẫu ${i + 1}: ${esc(w.question)}</div>
            ${w.steps.map((s) => `<div style="font-size:0.88rem;margin-bottom:3px;">➜ ${esc(s)}</div>`).join("")}
            <div style="margin-top:6px;"><span class="badge-pill">✅ Đáp án chuẩn: ${esc(w.answer)}</span></div>
          </div>`).join("")}
      </div>
    `;
  }

  /* Tab 3: Dialogue */
  function renderTabDialogue(u) {
    const d = u.dialogue;
    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h2>💬 Hội thoại tình huống</h2>
            <p class="muted" style="margin:0;">${esc(d.context)}</p>
          </div>
          <div style="width:120px;">${svgOf(d.svg)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;">
          <button class="btn btn-primary btn-sm" data-action="play-dialogue" data-unit="${u.id}">▶️ Nghe cả đoạn</button>
          <button class="btn btn-outline btn-sm" data-action="stop-speech">⏹ Dừng</button>
          <button class="btn btn-outline btn-sm" data-action="toggle-dlg-vi">${dlgShowVi ? "🙈 Ẩn dịch TV" : "👁 Hiện dịch TV"}</button>
          <span class="audio-wave" id="dlgWave"><span></span><span></span><span></span><span></span></span>
        </div>
        ${d.lines.map((ln, i) => `
          <div class="dialogue-line" id="dlg_line_${i}">
            <div class="dlg-avatar">${svgOf(ln.avatar)}</div>
            <div class="dlg-body">
              <div class="dlg-speaker">${esc(ln.speaker)}</div>
              <div class="dlg-en">${esc(ln.en)}</div>
              ${dlgShowVi ? `<div class="dlg-vi">${esc(ln.vi)}</div>` : ""}
            </div>
            <button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(ln.en)}" data-rate="0.9">🔊</button>
          </div>`).join("")}
      </div>

      <div class="card">
        <h2>✨ ${esc(d.everydayEnglish.title)}</h2>
        <div class="pair-grid">
          ${d.everydayEnglish.phrases.map((ph) => `
            <div style="border:1px solid var(--border);border-radius:12px;padding:12px;background:var(--info-bg);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong>${esc(ph.en)}</strong>
                <button class="btn btn-outline btn-sm" style="padding:2px 7px;" data-action="speak" data-text="${esc(ph.en)}">🔊</button>
              </div>
              <div>${esc(ph.vi)}</div>
              <div class="muted" style="font-size:0.78rem;">📌 ${esc(ph.note)}</div>
            </div>`).join("")}
        </div>
      </div>
    `;
  }

  /* Tab 4: Reading */
  function highlightKeywords(text, keywords) {
    if (!keywords || !keywords.length) return esc(text);
    const map = {};
    const escapedTerms = keywords
      .slice()
      .sort((a, b) => b.word.length - a.word.length)
      .map((kw) => {
        map[kw.word.toLowerCase()] = kw;
        return kw.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      });
    const re = new RegExp(`\\b(${escapedTerms.join("|")})\\b`, "gi");
    const safeText = esc(text);
    return safeText.replace(re, (m) => {
      const kw = map[m.toLowerCase()];
      if (!kw) return m;
      return `<button class="keyword-chip" data-action="open-kw" data-word="${esc(kw.word)}" data-ipa="${esc(kw.ipa)}" data-vi="${esc(kw.vi)}">${m}</button>`;
    });
  }

  function renderTabReading(u) {
    const r = u.reading;
    return `
      <div class="card">
        <div class="reading-hero-svg">${svgOf(r.svg)}</div>
        <h2 style="text-align:center;">${esc(r.title)}</h2>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
          <button class="btn btn-primary btn-sm" data-action="play-reading" data-unit="${u.id}">▶️ Nghe cả bài</button>
          <button class="btn btn-outline btn-sm" data-action="stop-speech">⏹ Dừng</button>
          <button class="btn btn-outline btn-sm" data-action="toggle-reading-vi">${readingShowVi ? "🙈 Ẩn bản dịch" : "👁 Hiện bản dịch"}</button>
          <span class="audio-wave" id="readWave"><span></span><span></span><span></span><span></span></span>
        </div>
        <p class="muted" style="text-align:center;font-size:0.84rem;">Chạm vào các <span class="keyword-chip" style="cursor:default;">từ khóa tô vàng</span> để xem nghĩa &amp; nghe phát âm ngay!</p>
        ${r.paragraphs.map((p, i) => `
          <div class="reading-para" id="read_para_${i}">
            <div>${highlightKeywords(p.en, r.keywords)}</div>
            ${readingShowVi ? `<div class="dlg-vi" style="margin-top:6px;">${esc(p.vi)}</div>` : ""}
          </div>`).join("")}
      </div>

      <div class="card">
        <h2>❓ Câu hỏi Đọc hiểu (5 câu có trích câu chứng minh)</h2>
        ${r.questions.map((q, i) => {
          const key = `u${u.id}_read_${i}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: `${q.explain} — Chứng minh: "${q.evidence}"`, meta: { label: `${u.code} Đọc hiểu`, q: q.q, opts: q.opts, ans: q.ans, explain: `${q.explain} (Trích: "${q.evidence}")`, source: `u${u.id}` } };
          return renderMcqBlock({ key, tag: `Đọc hiểu ${i + 1}/5`, q: q.q, options: q.opts, ans: q.ans, explain: `${q.explain} — Chứng minh: "${q.evidence}"` });
        }).join("")}
      </div>
    `;
  }

  /* Tab 5: Listening & Writing */
  function renderTabListenWrite(u) {
    const l = u.listening;
    const w = u.writing;
    const draft = state.writingDrafts[u.id] || "";
    const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;

    return `
      <div class="card">
        <h2>🎧 ${esc(l.title)}</h2>
        <p class="muted">${esc(l.intro)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;">
          <button class="btn btn-teal btn-sm" data-action="play-listening" data-unit="${u.id}" data-rate="0.7">🐢 0.7x</button>
          <button class="btn btn-primary btn-sm" data-action="play-listening" data-unit="${u.id}" data-rate="0.85">▶️ 0.85x</button>
          <button class="btn btn-navy btn-sm" data-action="play-listening" data-unit="${u.id}" data-rate="1.0">⚡ 1.0x</button>
          <button class="btn btn-outline btn-sm" data-action="stop-speech">⏹ Dừng</button>
          <button class="btn btn-outline btn-sm" data-action="toggle-transcript">${listeningShowTranscript ? "🙈 Ẩn Transcript" : "📄 Hiện Transcript"}</button>
          <span class="audio-wave" id="listenWave"><span></span><span></span><span></span><span></span></span>
        </div>

        ${listeningShowTranscript ? `
          <div style="background:var(--info-bg);border-radius:12px;padding:12px 14px;margin-bottom:14px;">
            ${l.transcript.map((t, i) => `<div id="lis_line_${i}" style="margin-bottom:5px;padding:4px 6px;border-radius:6px;"><strong>${esc(t.en)}</strong><br><span class="muted" style="font-size:0.84rem;">${esc(t.vi)}</span></div>`).join("")}
          </div>` : ""}

        <h3>A. Nghe &amp; Điền từ (4 câu)</h3>
        ${l.fillBlanks.map((fb, i) => {
          const key = `u${u.id}_lfb_${i}`;
          questionRegistry[key] = { type: "input", answers: fb.answers, explain: fb.explain, meta: { label: `${u.code} Nghe điền từ`, q: `${fb.before} ___ ${fb.after}`, opts: fb.answers, ans: 0, explain: fb.explain, source: `u${u.id}` } };
          return renderInputBlock({ key, tag: `Điền từ ${i + 1}/4`, q: `${fb.before} ______ ${fb.after}`, answers: fb.answers, hint: fb.hint, explain: fb.explain });
        }).join("")}

        <h3>B. Nghe &amp; Chọn đáp án đúng (3 câu)</h3>
        ${l.mcq.map((q, i) => {
          const key = `u${u.id}_lmcq_${i}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: `${u.code} Nghe hiểu`, q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: `u${u.id}` } };
          return renderMcqBlock({ key, tag: `Trắc nghiệm ${i + 1}/3`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
        }).join("")}
      </div>

      <div class="card">
        <h2>✍️ Luyện Viết: ${esc(w.taskTitle)}</h2>
        <div class="grammar-4box" style="margin-bottom:14px;">
          ${w.steps.map((s) => `<div class="gbox gbox-1"><div class="gbox-title">Bước ${s.step}: ${esc(s.title)}</div><div style="font-size:0.88rem;">${esc(s.prompt)}</div></div>`).join("")}
        </div>
        <div style="margin-bottom:8px;">
          <strong>Khung câu lắp ghép nhanh (chạm để chèn vào bài viết):</strong><br>
          ${w.sentenceFrames.map((fr) => `<button class="frame-chip" data-action="append-frame" data-unit="${u.id}" data-frame="${esc(fr)}">+ ${esc(fr)}</button>`).join("")}
        </div>
        <textarea class="writing-pad" id="writingPad_${u.id}" data-unit="${u.id}" placeholder="Bắt đầu viết đoạn văn Tiếng Anh của con tại đây...">${esc(draft)}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;flex-wrap:wrap;gap:8px;">
          <span class="muted num-tab" id="writingCount_${u.id}" style="font-size:0.82rem;font-weight:700;">Số từ: ${wc} từ (tự động lưu offline)</span>
          <button class="btn btn-outline btn-sm" data-action="speak-draft" data-unit="${u.id}">🔊 Đọc thử bài của con</button>
        </div>
        <div class="gbox gbox-3" style="margin-top:14px;">
          <div class="gbox-title">Bài mẫu tham khảo (Song ngữ) <button class="btn btn-outline btn-sm" style="margin-left:8px;padding:2px 8px;" data-action="speak" data-text="${esc(w.sampleEn)}" data-rate="0.9">🔊 Nghe bài mẫu</button></div>
          <p style="margin-bottom:6px;"><strong>${esc(w.sampleEn)}</strong></p>
          <p class="muted" style="margin:0;font-size:0.88rem;">${esc(w.sampleVi)}</p>
        </div>
      </div>
    `;
  }

  /* Tab 6: Looking Back */
  function renderTabLookingBack(u) {
    const lb = u.lookingBack;
    const mp = lb.miniProject;
    return `
      <div class="card">
        <h2>🎯 Looking Back — Tổng hợp ${esc(u.code)} (${lb.questions.length} câu)</h2>
        <p class="muted">Làm đúng mỗi câu nhận ngay <strong>+10 XP</strong>, bắn pháo hoa rực rỡ và tiếng vỗ tay cổ vũ!</p>
        ${lb.questions.map((q, i) => {
          const key = `u${u.id}_lb_${i}`;
          if (q.type === "mcq") {
            questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: `${u.code} Looking Back`, q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: `u${u.id}` } };
            return renderMcqBlock({ key, tag: `Câu ${i + 1} • ${q.tag}`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
          } else {
            questionRegistry[key] = { type: "input", answers: q.answers, explain: q.explain, meta: { label: `${u.code} Looking Back`, q: q.q, opts: q.answers, ans: 0, explain: q.explain, source: `u${u.id}` } };
            return renderInputBlock({ key, tag: `Câu ${i + 1} • ${q.tag}`, q: q.q, answers: q.answers, hint: q.hint, explain: q.explain });
          }
        }).join("")}
      </div>

      <div class="project-card">
        <h2>🚀 ${esc(mp.title)}</h2>
        <p><strong>Nhiệm vụ:</strong> ${esc(mp.mission)}</p>
        <ol style="margin:8px 0;padding-left:20px;">${mp.steps.map((s) => `<li style="margin-bottom:4px;">${esc(s)}</li>`).join("")}</ol>
        <div class="muted" style="font-size:0.86rem;">💡 <strong>Mẹo thưởng điểm:</strong> ${esc(mp.bonusTip)}</div>
      </div>
    `;
  }

  /* Tab 7: Workbook 5 Parts A–E */
  function renderTabWorkbook(u) {
    const wb = u.workbook;
    return `
      <div class="card card-wb">
        <span class="q-tag wb">Sách Bài Tập Chuyên Sâu • Chuẩn 5 Phần A–E</span>
        <h2>💜 Workbook ${esc(u.code)}: ${esc(u.title)}</h2>

        <h3>Phần A. Phát âm &amp; Trọng âm (3 câu)</h3>
        ${wb.partA.map((q, i) => {
          const key = `u${u.id}_wba_${i}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: `${u.code} WB-A`, q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: `u${u.id}` } };
          return renderMcqBlock({ key, isWb: true, tag: `A${i + 1}`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
        }).join("")}

        <h3>Phần B. Từ vựng, Chia động từ &amp; Tìm lỗi sai (4 câu)</h3>
        ${wb.partB.map((q, i) => {
          const key = `u${u.id}_wbb_${i}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: `${u.code} WB-B`, q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: `u${u.id}` } };
          return renderMcqBlock({ key, isWb: true, tag: `B${i + 1}`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
        }).join("")}

        <h3>Phần C. Giao tiếp (Speaking — 2 câu)</h3>
        ${wb.partC.map((q, i) => {
          const key = `u${u.id}_wbc_${i}`;
          questionRegistry[key] = { type: "mcq", ans: q.ans, explain: q.explain, meta: { label: `${u.code} WB-C`, q: q.q, opts: q.opts, ans: q.ans, explain: q.explain, source: `u${u.id}` } };
          return renderMcqBlock({ key, isWb: true, tag: `C${i + 1}`, q: q.q, options: q.opts, ans: q.ans, explain: q.explain });
        }).join("")}

        <h3>Phần D. Đọc điền từ Cloze (5 chỗ trống)</h3>
        <div class="reading-para"><strong>${esc(wb.partD.title)}</strong><p style="margin-top:6px;margin-bottom:0;">${esc(wb.partD.passage)}</p></div>
        ${wb.partD.blanks.map((b) => {
          const key = `u${u.id}_wbd_${b.num}`;
          questionRegistry[key] = { type: "mcq", ans: b.ans, explain: b.explain, meta: { label: `${u.code} WB-D`, q: `Chỗ trống (${b.num}) trong bài Cloze`, opts: b.opts, ans: b.ans, explain: b.explain, source: `u${u.id}` } };
          return renderMcqBlock({ key, isWb: true, tag: `Chỗ trống (${b.num})`, q: `Chọn từ điền vào vị trí __(${b.num})__:`, options: b.opts, ans: b.ans, explain: b.explain });
        }).join("")}

        <h3>Phần E. Sắp xếp &amp; Viết lại câu (3 câu)</h3>
        ${wb.partE.map((e, i) => {
          const key = `u${u.id}_wbe_${i}`;
          questionRegistry[key] = { type: "input", answers: e.answers, explain: e.explain, words: e.words, meta: { label: `${u.code} WB-E`, q: e.prompt, opts: e.answers, ans: 0, explain: e.explain, source: `u${u.id}` } };
          return renderInputBlock({ key, isWb: true, tag: `E${i + 1} • ${e.mode === "reorder" ? "Sắp xếp" : "Viết lại"}`, q: e.prompt, words: e.words, answers: e.answers, hint: e.hint, explain: e.explain });
        }).join("")}
      </div>
    `;
  }

  /* --- 4. REVIEW SUMMARY VIEW --- */
  function renderReviewView(reviewId) {
    const rev = REVIEWS.find((x) => x.id === reviewId) || REVIEWS[0];
    const ex = EXAMS.find((x) => x.id === rev.examId);
    return `
      <div class="unit-hero">
        <div>
          <span class="badge-pill">Tổng ôn Học kỳ ${rev.term}</span>
          <h1>${esc(rev.title)}</h1>
          <p class="muted">Bấm nút bên dưới để ôn nhanh toàn bộ kiến thức trọng tâm trước khi bước vào phòng thi!</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            ${rev.units.map((uid) => `<button class="btn btn-outline btn-sm" data-action="nav-unit" data-unit="${uid}">Mở Unit ${uid}</button>`).join("")}
            ${ex ? `<button class="btn btn-gold btn-sm" data-action="start-exam" data-exam="${ex.id}">🚀 Làm ${esc(ex.title)}</button>` : ""}
          </div>
        </div>
        <div style="max-width:165px;margin:0 auto;">${svgOf(rev.svg)}</div>
      </div>

      <div class="grammar-4box">
        <div class="gbox gbox-1"><div class="gbox-title">🔊 Tổng hợp Phát âm</div><div>${esc(rev.phonicsSummary)}</div></div>
        <div class="gbox gbox-2"><div class="gbox-title">📘 Tổng hợp Ngữ pháp</div><div>${esc(rev.grammarSummary)}</div></div>
      </div>

      <div class="card" style="margin-top:16px;">
        <h3>🔑 Từ khóa vàng cần nhớ</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${rev.vocabHighlights.map((w) => `<button class="word-chip" data-action="speak" data-text="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}
        </div>
      </div>

      <div class="card">
        <h3>💡 4 Bí kíp tránh mất điểm khi thi</h3>
        <ul style="margin:6px 0;padding-left:20px;">
          ${rev.tips.map((t) => `<li style="margin-bottom:6px;">${esc(t)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  /* --- 5. EXAMS HUB & EXAM RUNNER --- */
  function renderExamsHubView() {
    return `
      <div class="unit-hero">
        <div>
          <span class="badge-pill">Kiểm tra định kỳ • Chấm điểm 10</span>
          <h1>🏆 Phòng Luyện Thi Tổng Hợp (4 Đề)</h1>
          <p class="muted">Đầy đủ đồng hồ đếm ngược, bảng nhảy nhanh câu hỏi, biểu đồ kỹ năng, giải thích chi tiết từng câu và pháo hoa đại tiệc khi đạt từ 8.0 điểm trở lên!</p>
        </div>
        <div style="max-width:160px;margin:0 auto;">${svgOf("u8_gold_medal")}</div>
      </div>
      <div class="units-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));">
        ${EXAMS.map((ex) => {
          const res = state.examResults[ex.id];
          return `
            <div class="card" style="display:flex;flex-direction:column;gap:8px;margin-bottom:0;">
              <div style="width:120px;">${svgOf(ex.svg)}</div>
              <span class="badge-pill">Học kỳ ${ex.term} • ${ex.durationMin} phút</span>
              <h3>${esc(ex.title)}</h3>
              <p class="muted" style="font-size:0.86rem;flex:1;">${esc(ex.subtitle)}</p>
              ${res ? `<div class="feedback-box ok" style="margin:0;">Điểm gần nhất: <strong>${res.score10}/10</strong> (${res.correct}/${res.total} câu) • ${esc(res.date)}</div>` : ""}
              <button class="btn btn-primary" data-action="start-exam" data-exam="${ex.id}">${res ? "🔄 Làm lại đề này" : "🚀 Bắt đầu làm bài"}</button>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startExam(examId) {
    const ex = EXAMS.find((x) => x.id === examId);
    if (!ex) return;
    if (activeExam && activeExam.timerId) clearInterval(activeExam.timerId);
    activeExam = {
      examId,
      answers: {},
      remainingSec: ex.durationMin * 60,
      submitted: false,
      timerId: null
    };
    view.page = "exam-run";
    view.examId = examId;
    activeExam.timerId = setInterval(() => {
      if (!activeExam || activeExam.submitted) return;
      activeExam.remainingSec -= 1;
      const el = document.getElementById("examTimerEl");
      if (el) el.textContent = formatSec(Math.max(0, activeExam.remainingSec));
      if (activeExam.remainingSec <= 0) submitExam();
    }, 1000);
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitExam() {
    if (!activeExam || activeExam.submitted) return;
    const ex = EXAMS.find((x) => x.id === activeExam.examId);
    if (!ex) return;
    clearInterval(activeExam.timerId);
    activeExam.submitted = true;

    let correct = 0;
    const skills = {};
    ex.questions.forEach((q, idx) => {
      if (!skills[q.skill]) skills[q.skill] = { ok: 0, total: 0 };
      skills[q.skill].total += 1;
      const picked = activeExam.answers[idx];
      if (picked === q.ans) {
        correct += 1;
        skills[q.skill].ok += 1;
        state.solved[`exam_${ex.id}_${q.id}`] = true;
      } else {
        state.wrongLog[`exam_${ex.id}_${q.id}`] = {
          key: `exam_${ex.id}_${q.id}`,
          label: `${ex.code} • ${q.skill}`,
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          explain: q.explain,
          source: `exam_${ex.id}`
        };
      }
    });

    const score10 = Number(((correct / ex.questions.length) * 10).toFixed(1));
    state.examResults[ex.id] = { score10, correct, total: ex.questions.length, date: new Date().toLocaleDateString("vi-VN"), skills };
    if (score10 >= 8) {
      state.xp += 50;
      window.launchFireworks("grand");
      window.playApplauseAndFireworkSound("grand");
      showToast(`🎆 XUẤT SẮC! Đạt ${score10}/10 điểm! (+50 XP)`);
    } else if (score10 >= 5) {
      state.xp += 25;
      window.launchFireworks("normal");
      window.playApplauseAndFireworkSound("normal");
      showToast(`👏 Tốt lắm! Đạt ${score10}/10 điểm! (+25 XP)`);
    } else {
      playGentleRetrySound();
      showToast(`Đạt ${score10}/10. Xem giải thích bên dưới và ôn lại nhé!`);
    }
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamRunView(examId) {
    const ex = EXAMS.find((x) => x.id === examId) || EXAMS[0];
    if (!activeExam || activeExam.examId !== ex.id) {
      return `<div class="card"><h2>${esc(ex.title)}</h2><button class="btn btn-primary" data-action="start-exam" data-exam="${ex.id}">Bắt đầu làm bài</button></div>`;
    }
    const letters = ["A", "B", "C", "D"];
    let resultCard = "";
    if (activeExam.submitted) {
      const res = state.examResults[ex.id];
      resultCard = `
        <div class="card" style="border:2px solid ${res.score10 >= 8 ? "var(--ok)" : "var(--gold)"};">
          <h2>🏆 Kết quả: <span class="num-tab" style="color:${res.score10 >= 8 ? "var(--ok)" : "var(--blue)"};">${res.score10} / 10 điểm</span> (${res.correct}/${res.total} câu đúng)</h2>
          <p class="muted">${res.score10 >= 8 ? "Quá đỉnh chiến binh ơi! Con đã làm chủ kiến thức rất vững!" : "Cố lên nhé! Mọi câu sai đã tự động lưu vào Sổ tay ôn lại để con phục thù."}</p>
          <h3>📊 Biểu đồ theo kỹ năng</h3>
          ${Object.entries(res.skills).map(([sk, v]) => {
            const pct = Math.round((v.ok / v.total) * 100);
            return `<div class="skill-bar-row"><span>${esc(sk)}</span><div class="skill-bar-track"><div class="skill-bar-fill" style="width:${pct}%"></div></div><span class="num-tab">${v.ok}/${v.total} (${pct}%)</span></div>`;
          }).join("")}
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button class="btn btn-primary btn-sm" data-action="start-exam" data-exam="${ex.id}">🔄 Làm lại</button>
            <button class="btn btn-outline btn-sm" data-action="nav-notebook">📓 Xem câu sai trong Sổ tay</button>
            <button class="btn btn-outline btn-sm" data-action="nav-exams">← Danh sách đề</button>
          </div>
        </div>`;
    }

    return `
      <div class="exam-bar">
        <div>
          <strong>${esc(ex.title)}</strong>
          <div style="font-size:0.78rem;opacity:0.88;">Đã chọn: ${Object.keys(activeExam.answers).length}/${ex.questions.length} câu</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="exam-timer" id="examTimerEl">${formatSec(Math.max(0, activeExam.remainingSec))}</span>
          ${!activeExam.submitted ? `<button class="btn btn-gold btn-sm" data-action="submit-exam">✅ Nộp bài &amp; Chấm điểm</button>` : `<button class="btn btn-outline btn-sm" style="color:#FFF;border-color:rgba(255,255,255,0.4);" data-action="nav-exams">Thoát</button>`}
        </div>
      </div>

      ${resultCard}

      <div class="jump-grid">
        ${ex.questions.map((q, i) => {
          let cls = "";
          if (activeExam.submitted) cls = activeExam.answers[i] === q.ans ? "ok" : "err";
          else if (activeExam.answers[i] !== undefined) cls = "answered";
          return `<button class="jump-btn ${cls}" data-action="jump-q" data-target="eq_${i}">${i + 1}</button>`;
        }).join("")}
      </div>

      ${ex.questions.map((q, i) => {
        const picked = activeExam.answers[i];
        return `
          <div class="q-block" id="eq_${i}">
            <span class="q-tag">Câu ${i + 1} • ${esc(q.skill)}</span>
            ${q.passage ? `<div class="reading-para" style="font-size:0.9rem;">${esc(q.passage)}</div>` : ""}
            <div class="q-text">${safeMarkup(q.q)}</div>
            <div class="opts-grid">
              ${q.opts.map((op, oi) => {
                let cls = "";
                if (activeExam.submitted) {
                  if (oi === q.ans) cls = "is-correct";
                  else if (picked === oi) cls = "is-wrong";
                } else if (picked === oi) {
                  cls = "is-selected";
                }
                return `<button class="opt-btn ${cls}" data-action="pick-exam-opt" data-qidx="${i}" data-oidx="${oi}"><span class="opt-letter">${letters[oi]}</span><span>${safeMarkup(op)}</span></button>`;
              }).join("")}
            </div>
            ${activeExam.submitted ? `<div class="feedback-box ${picked === q.ans ? "ok" : "err"}"><strong>${picked === q.ans ? "✅ Chính xác!" : `❌ Đáp án đúng: ${letters[q.ans]}`}</strong> — ${esc(q.explain)}</div>` : ""}
          </div>`;
      }).join("")}
    `;
  }

  /* --- 6. NOTEBOOK (SỔ TAY ÔN LẠI) --- */
  function renderNotebookView() {
    const wrongItems = Object.values(state.wrongLog);
    const reviewWords = [];
    UNITS.forEach((u) => {
      u.vocab.forEach((v) => {
        const vk = `u${u.id}_${v.word}`;
        if (state.vocabStatus[vk] === "review") reviewWords.push({ unit: u, v, vk });
      });
    });

    return `
      <div class="unit-hero">
        <div>
          <span class="badge-pill">Tự động gom lỗi sai</span>
          <h1>📓 Sổ Tay Ôn Lại Của Chiến Binh</h1>
          <p class="muted">Mọi câu trả lời chưa đúng và từ vựng đánh dấu "Cần ôn" đều tự động nằm gọn ở đây để con chinh phục lại!</p>
        </div>
        <div style="max-width:155px;margin:0 auto;">${svgOf("mascot_robodog")}</div>
      </div>

      <div class="card">
        <h2>🔖 Từ vựng đánh dấu "Cần ôn" (${reviewWords.length})</h2>
        ${reviewWords.length === 0 ? `<p class="muted">Tuyệt vời! Chưa có từ vựng nào đang chờ ôn lại.</p>` : `
          <div class="pair-grid">
            ${reviewWords.map((rw) => `
              <div class="pair-card" style="grid-template-columns:64px 1fr auto;">
                <div>${svgOf(rw.v.svg)}</div>
                <div><strong>${esc(rw.v.word)}</strong> <span class="muted">(${esc(rw.unit.code)})</span><br><span style="font-size:0.86rem;">${esc(rw.v.vi)}</span></div>
                <div style="display:flex;flex-direction:column;gap:4px;">
                  <button class="btn btn-outline btn-sm" data-action="speak" data-text="${esc(rw.v.word)}">🔊</button>
                  <button class="btn btn-ok btn-sm" data-action="mark-vocab" data-vkey="${esc(rw.vk)}" data-status="mastered">Đã thuộc</button>
                </div>
              </div>`).join("")}
          </div>`}
      </div>

      <div class="card">
        <h2>❌ Câu hỏi từng làm sai (${wrongItems.length})</h2>
        ${wrongItems.length === 0 ? `<div class="feedback-box ok">Quá đỉnh! Con chưa có câu sai nào cần sửa lại!</div>` : wrongItems.map((it) => {
          const nbKey = `nb_${it.key}`;
          if (Array.isArray(it.opts) && it.opts.length === 4) {
            questionRegistry[nbKey] = { type: "mcq", ans: it.ans, explain: it.explain, clearWrongKey: it.key };
            return renderMcqBlock({ key: nbKey, tag: it.label || "Ôn lại", q: it.q, options: it.opts, ans: it.ans, explain: it.explain });
          }
          return `<div class="q-block"><span class="q-tag">${esc(it.label || "Ôn lại")}</span><div class="q-text">${safeMarkup(it.q)}</div><div class="feedback-box hint">Đáp án chuẩn: <strong>${esc((it.opts && it.opts[0]) || "")}</strong> — ${esc(it.explain)}</div><button class="btn btn-ok btn-sm" style="margin-top:8px;" data-action="clear-wrong" data-key="${esc(it.key)}">✅ Mình đã hiểu, xóa khỏi sổ</button></div>`;
        }).join("")}
      </div>
    `;
  }

  /* ===== GLOBAL SEARCH ===== */
  function handleSearchInput(val) {
    const dd = document.getElementById("searchDropdown");
    if (!dd) return;
    const q = val.trim().toLowerCase();
    if (q.length < 1) {
      dd.classList.add("hidden");
      return;
    }
    const hits = [];
    UNITS.forEach((u) => {
      if (u.title.toLowerCase().includes(q) || u.titleVi.toLowerCase().includes(q) || u.code.toLowerCase().includes(q)) {
        hits.push({ label: `${u.code}: ${u.title} (${u.titleVi})`, tag: "Unit", action: "nav-unit", unit: u.id });
      }
      u.vocab.forEach((v) => {
        if (v.word.toLowerCase().includes(q) || v.vi.toLowerCase().includes(q)) {
          hits.push({ label: `${v.word} — ${v.vi}`, tag: u.code, action: "jump-vocab", unit: u.id, word: v.word });
        }
      });
    });
    (FOUNDATION.irregularVerbs || []).forEach((v) => {
      if (v.v1.includes(q) || v.v2.includes(q) || v.vi.toLowerCase().includes(q)) {
        hits.push({ label: `${v.v1} – ${v.v2} – ${v.v3} (${v.vi})`, tag: "BQT", action: "nav-foundation" });
      }
    });
    if (hits.length === 0) {
      dd.innerHTML = `<div class="muted" style="padding:10px;font-size:0.84rem;">Không tìm thấy "${esc(val)}"</div>`;
    } else {
      dd.innerHTML = hits.slice(0, 14).map((h) => `
        <button class="search-hit" data-action="search-pick" data-go="${h.action}" data-unit="${h.unit || ""}" data-word="${esc(h.word || "")}">
          <span>${esc(h.label)}</span>
          <span class="search-hit-tag">${esc(h.tag)}</span>
        </button>`).join("");
    }
    dd.classList.remove("hidden");
  }

  /* ===== PWA INSTALL & SERVICE WORKER ===== */
  let deferredInstallPrompt = null;

  function isRunningStandalone() {
    return (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    );
  }

  function syncInstallButton() {
    const btn = document.getElementById("btnInstallApp");
    if (!btn) return;
    if (isRunningStandalone()) btn.classList.add("hidden");
    else btn.classList.remove("hidden");
  }

  window.addEventListener("beforeinstallprompt", (ev) => {
    ev.preventDefault();
    deferredInstallPrompt = ev;
    syncInstallButton();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    const btn = document.getElementById("btnInstallApp");
    if (btn) btn.classList.add("hidden");
    showToast("🎉 Đã cài xong ứng dụng Tiếng Anh 6 lên thiết bị!");
    window.launchFireworks("grand");
    window.playApplauseAndFireworkSound("grand");
  });

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const isSafeOrigin =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!isSafeOrigin) return;
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  /* ===== EVENT DELEGATION ===== */
  document.addEventListener("click", (ev) => {
    // Allow clicks inside install modal body without closing backdrop
    if (ev.target.closest("[data-stop-prop]") && !ev.target.closest("[data-action]")) return;

    // Close search dropdown when clicking outside
    if (!ev.target.closest(".search-wrap")) {
      const dd = document.getElementById("searchDropdown");
      if (dd) dd.classList.add("hidden");
    }

    const btn = ev.target.closest("[data-action]");
    if (!btn) return;
    const act = btn.getAttribute("data-action");

    if (act === "toggle-sidebar") {
      document.getElementById("sidebar").classList.toggle("is-open");
      document.getElementById("sidebarBackdrop").classList.toggle("is-open");
    } else if (act === "close-sidebar") {
      document.getElementById("sidebar").classList.remove("is-open");
      document.getElementById("sidebarBackdrop").classList.remove("is-open");
    } else if (act === "nav-home") {
      view.page = "home"; closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "nav-foundation") {
      view.page = "foundation"; closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "nav-unit") {
      view.page = "unit"; view.unitId = Number(btn.getAttribute("data-unit")) || 1; view.tab = 1; view.fcIndex = 0; view.fcFlipped = false; quickGame = null;
      closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "nav-review") {
      view.page = "review"; view.reviewId = btn.getAttribute("data-review"); closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "nav-exams") {
      view.page = "exams"; closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "nav-notebook") {
      view.page = "notebook"; closeMobileNav(); renderCurrentView(); window.scrollTo({ top: 0 });
    } else if (act === "switch-tab") {
      view.tab = Number(btn.getAttribute("data-tab")) || 1; renderCurrentView();
    } else if (act === "toggle-accent") {
      state.accent = state.accent === "US" ? "UK" : "US"; saveState(); applyPreferences(); showToast(`Đã đổi giọng đọc: ${state.accent}`);
    } else if (act === "toggle-fx") {
      state.fxEnabled = !state.fxEnabled; saveState(); applyPreferences(); if (state.fxEnabled) { window.launchFireworks("normal"); window.playApplauseAndFireworkSound("normal"); }
    } else if (act === "toggle-font-style") {
      state.fontBold = !state.fontBold; saveState(); applyPreferences();
    } else if (act === "font-inc") {
      state.fontSize = Math.min(22, state.fontSize + 1); saveState(); applyPreferences();
    } else if (act === "font-dec") {
      state.fontSize = Math.max(14, state.fontSize - 1); saveState(); applyPreferences();
    } else if (act === "toggle-theme") {
      state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); applyPreferences();
    } else if (act === "print-page") {
      window.print();
    } else if (act === "install-app") {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(() => {
          deferredInstallPrompt = null;
        });
      } else {
        const modal = document.getElementById("installModal");
        if (modal) modal.classList.remove("hidden");
      }
    } else if (act === "close-install-modal") {
      const modal = document.getElementById("installModal");
      if (modal) modal.classList.add("hidden");
    } else if (act === "test-fireworks") {
      window.launchFireworks("grand"); window.playApplauseAndFireworkSound("grand"); showToast("🎆 Pháo hoa & tiếng vỗ tay sẵn sàng!");
    } else if (act === "speak") {
      speakSingle(btn.getAttribute("data-text"), Number(btn.getAttribute("data-rate")) || 0.95);
    } else if (act === "stop-speech") {
      stopSpeech();
    } else if (act === "flip-fc") {
      view.fcFlipped = !view.fcFlipped;
      const card = document.getElementById("fcCard");
      if (card) card.classList.toggle("is-flipped", view.fcFlipped);
    } else if (act === "fc-prev") {
      const u = UNITS.find((x) => x.id === view.unitId);
      if (u) { view.fcIndex = (view.fcIndex - 1 + u.vocab.length) % u.vocab.length; view.fcFlipped = false; renderCurrentView(); }
    } else if (act === "fc-next") {
      const u = UNITS.find((x) => x.id === view.unitId);
      if (u) { view.fcIndex = (view.fcIndex + 1) % u.vocab.length; view.fcFlipped = false; renderCurrentView(); }
    } else if (act === "set-fc-mode") {
      view.fcMode = btn.getAttribute("data-mode"); renderCurrentView();
    } else if (act === "mark-vocab") {
      const vk = btn.getAttribute("data-vkey");
      const st = btn.getAttribute("data-status");
      const wasMastered = state.vocabStatus[vk] === "mastered";
      state.vocabStatus[vk] = st;
      if (st === "mastered" && !wasMastered && !state.solved["vm_" + vk]) {
        state.solved["vm_" + vk] = true;
        state.xp += 5;
        showToast("✅ Đã thuộc từ mới! (+5 XP)");
        window.launchFireworks("normal");
        window.playApplauseAndFireworkSound("normal");
      }
      saveState();
      renderCurrentView();
    } else if (act === "start-vocab-game") {
      const uid = Number(btn.getAttribute("data-unit"));
      const u = UNITS.find((x) => x.id === uid);
      if (u) {
        const pool = u.vocab.slice().sort(() => Math.random() - 0.5).slice(0, 5);
        const items = pool.map((v) => {
          const others = u.vocab.filter((x) => x.word !== v.word).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.vi);
          const choices = [v.vi, ...others].sort(() => Math.random() - 0.5);
          return { word: v.word, ipa: v.ipa, svg: v.svg, choices, ans: choices.indexOf(v.vi) };
        });
        quickGame = { unitId: uid, items, index: 0, score: 0, answered: null };
        renderCurrentView();
      }
    } else if (act === "close-vocab-game") {
      quickGame = null; renderCurrentView();
    } else if (act === "answer-vocab-game") {
      if (!quickGame || quickGame.answered !== null) return;
      const idx = Number(btn.getAttribute("data-idx"));
      const cur = quickGame.items[quickGame.index];
      quickGame.answered = idx;
      if (idx === cur.ans) {
        quickGame.score += 1;
        state.xp += 10; saveState();
        showToast("Chuẩn luôn! +10 XP");
        window.launchFireworks("normal"); window.playApplauseAndFireworkSound("normal");
      } else {
        playGentleRetrySound();
        showToast(`Chưa trúng! Đáp án là "${cur.choices[cur.ans]}"`);
      }
      renderCurrentView();
    } else if (act === "next-vocab-game") {
      if (quickGame) { quickGame.index += 1; quickGame.answered = null; renderCurrentView(); }
    } else if (act === "play-dialogue") {
      const u = UNITS.find((x) => x.id === Number(btn.getAttribute("data-unit")));
      if (u) speakSequence(u.dialogue.lines.map((l) => l.en), 0.92, "dlg_line_", "dlgWave");
    } else if (act === "toggle-dlg-vi") {
      dlgShowVi = !dlgShowVi; renderCurrentView();
    } else if (act === "play-reading") {
      const u = UNITS.find((x) => x.id === Number(btn.getAttribute("data-unit")));
      if (u) speakSequence(u.reading.paragraphs.map((p) => p.en), 0.9, "read_para_", "readWave");
    } else if (act === "toggle-reading-vi") {
      readingShowVi = !readingShowVi; renderCurrentView();
    } else if (act === "open-kw") {
      currentPopoverWord = btn.getAttribute("data-word") || "";
      document.getElementById("kpWord").textContent = currentPopoverWord;
      document.getElementById("kpIpa").textContent = btn.getAttribute("data-ipa") || "";
      document.getElementById("kpVi").textContent = btn.getAttribute("data-vi") || "";
      document.getElementById("keywordPopover").classList.remove("hidden");
      speakSingle(currentPopoverWord, 0.9);
    } else if (act === "close-popover") {
      document.getElementById("keywordPopover").classList.add("hidden");
    } else if (act === "speak-popover") {
      speakSingle(currentPopoverWord, 0.85);
    } else if (act === "play-listening") {
      const u = UNITS.find((x) => x.id === Number(btn.getAttribute("data-unit")));
      const rate = Number(btn.getAttribute("data-rate")) || 0.85;
      if (u) speakSequence(u.listening.transcript.map((t) => t.en), rate, listeningShowTranscript ? "lis_line_" : null, "listenWave");
    } else if (act === "toggle-transcript") {
      listeningShowTranscript = !listeningShowTranscript; renderCurrentView();
    } else if (act === "append-frame") {
      const uid = Number(btn.getAttribute("data-unit"));
      const fr = btn.getAttribute("data-frame");
      const cur = state.writingDrafts[uid] || "";
      state.writingDrafts[uid] = (cur ? cur.trim() + " " : "") + fr;
      saveState();
      const pad = document.getElementById(`writingPad_${uid}`);
      if (pad) { pad.value = state.writingDrafts[uid]; pad.focus(); updateWritingCount(uid); }
    } else if (act === "speak-draft") {
      const uid = Number(btn.getAttribute("data-unit"));
      const txt = state.writingDrafts[uid] || "";
      if (txt.trim()) speakSingle(txt, 0.92);
      else showToast("Hãy viết ít nhất 1 câu Tiếng Anh rồi nghe thử nhé!");
    } else if (act === "toggle-hint") {
      const el = document.getElementById(btn.getAttribute("data-target"));
      if (el) el.classList.toggle("hidden");
    } else if (act === "answer-mcq") {
      const key = btn.getAttribute("data-key");
      const idx = Number(btn.getAttribute("data-idx"));
      const reg = questionRegistry[key];
      if (!reg) return;
      const isOk = idx === reg.ans;
      state.answers[key] = { value: idx, correct: isOk };
      if (isOk) {
        if (reg.clearWrongKey) delete state.wrongLog[reg.clearWrongKey];
        rewardCorrect(key);
      } else {
        recordWrong(key, reg.meta || null);
      }
      renderCurrentView();
    } else if (act === "pick-word") {
      const key = btn.getAttribute("data-key");
      const wi = Number(btn.getAttribute("data-widx"));
      reorderDrafts[key] = reorderDrafts[key] || [];
      if (!reorderDrafts[key].includes(wi)) reorderDrafts[key].push(wi);
      const reg = questionRegistry[key];
      if (reg && reg.words) {
        const inp = document.getElementById(`inp_${key}`);
        if (inp) inp.value = reorderDrafts[key].map((i) => reg.words[i]).join(" ");
        btn.style.opacity = "0.4";
      }
    } else if (act === "clear-words") {
      const key = btn.getAttribute("data-key");
      reorderDrafts[key] = [];
      const inp = document.getElementById(`inp_${key}`);
      if (inp) inp.value = "";
      renderCurrentView();
    } else if (act === "check-input") {
      const key = btn.getAttribute("data-key");
      const inp = document.getElementById(`inp_${key}`);
      const reg = questionRegistry[key];
      if (!inp || !reg) return;
      const userVal = norm(inp.value);
      if (!userVal) { showToast("Con hãy nhập đáp án trước khi bấm Kiểm tra nhé!"); return; }
      const isOk = (reg.answers || []).some((a) => norm(a) === userVal);
      state.answers[key] = { value: inp.value.trim(), correct: isOk };
      if (isOk) rewardCorrect(key);
      else recordWrong(key, reg.meta || null);
      renderCurrentView();
    } else if (act === "start-exam") {
      startExam(btn.getAttribute("data-exam"));
    } else if (act === "pick-exam-opt") {
      if (!activeExam || activeExam.submitted) return;
      const qi = Number(btn.getAttribute("data-qidx"));
      const oi = Number(btn.getAttribute("data-oidx"));
      activeExam.answers[qi] = oi;
      renderCurrentView();
    } else if (act === "submit-exam") {
      submitExam();
    } else if (act === "jump-q") {
      const t = document.getElementById(btn.getAttribute("data-target"));
      if (t) t.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (act === "clear-wrong") {
      delete state.wrongLog[btn.getAttribute("data-key")]; saveState(); renderCurrentView();
    } else if (act === "search-pick") {
      const go = btn.getAttribute("data-go");
      document.getElementById("searchDropdown").classList.add("hidden");
      document.getElementById("globalSearch").value = "";
      if (go === "nav-foundation") { view.page = "foundation"; renderCurrentView(); }
      else if (go === "nav-unit") { view.page = "unit"; view.unitId = Number(btn.getAttribute("data-unit")); view.tab = 1; view.fcIndex = 0; renderCurrentView(); }
      else if (go === "jump-vocab") {
        const uid = Number(btn.getAttribute("data-unit"));
        const wd = btn.getAttribute("data-word");
        const u = UNITS.find((x) => x.id === uid);
        view.page = "unit"; view.unitId = uid; view.tab = 1; view.fcMode = "cards";
        view.fcIndex = u ? Math.max(0, u.vocab.findIndex((v) => v.word === wd)) : 0;
        view.fcFlipped = false; renderCurrentView();
      }
    } else if (act === "reset-progress") {
      if (confirm("Con/phụ huynh có chắc chắn muốn xóa toàn bộ điểm XP và tiến độ để học lại từ đầu không?")) {
        state = defaultState(); saveState(); applyPreferences(); renderCurrentView(); showToast("Đã đặt lại tiến độ học!");
      }
    }
  });

  function closeMobileNav() {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("sidebarBackdrop").classList.remove("is-open");
  }

  function updateWritingCount(uid) {
    const txt = state.writingDrafts[uid] || "";
    const wc = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const el = document.getElementById(`writingCount_${uid}`);
    if (el) el.textContent = `Số từ: ${wc} từ (tự động lưu offline)`;
  }

  document.addEventListener("input", (ev) => {
    if (ev.target.id === "globalSearch") {
      handleSearchInput(ev.target.value);
    } else if (ev.target.id === "verbFilterInput") {
      verbSearch = ev.target.value;
      const pos = ev.target.selectionStart;
      renderCurrentView();
      const inp = document.getElementById("verbFilterInput");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    } else if (ev.target.classList.contains("writing-pad")) {
      const uid = Number(ev.target.getAttribute("data-unit"));
      state.writingDrafts[uid] = ev.target.value;
      saveState();
      updateWritingCount(uid);
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.code === "Space" && view.page === "unit" && view.tab === 1 && view.fcMode === "cards") {
      const tag = (ev.target.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea") {
        ev.preventDefault();
        view.fcFlipped = !view.fcFlipped;
        const card = document.getElementById("fcCard");
        if (card) card.classList.toggle("is-flipped", view.fcFlipped);
      }
    }
  });

  /* ===== BOOT ===== */
  const brandSvg = document.getElementById("brandBadgeSvg");
  if (brandSvg) brandSvg.innerHTML = svgOf("mascot_robot");
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
  applyPreferences();
  renderCurrentView();
  syncInstallButton();
  registerServiceWorker();
})();
