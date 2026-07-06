/* ==================== i18n ==================== */
const TRANSLATIONS = {
  pt: {
    introTitle: "Rock Paper Scissors HD",
    introText: "Um remake moderno do clássico jogo de mãos. Escolhe o formato, lê o adversário e conquista o duelo ronda a ronda.",
    introSkipBtn: "Saltar",
    eyebrow: "DUELO CLÁSSICO",
    title1: "Escolhe a tua arma.",
    title2: "Vence o duelo.",
    tagline: "Desafia o computador em pedra, papel ou tesoura — escolhe o formato do combate, lê o adversário e conquista a série antes que ele te conquiste a ti.",
    bo3Name: "Melhor de 3",
    bo3Meta: "Primeiro a 2",
    bo5Name: "Melhor de 5",
    bo5Meta: "Primeiro a 3",
    bo7Name: "Melhor de 7",
    bo7Meta: "Primeiro a 4",
    scoreLabel: "Placar",
    roundLabel: "Ronda",
    streakLabel: "Série",
    bestLabel: "Melhor",
    youLabel: "Tu",
    rockLabel: "Pedra",
    paperLabel: "Papel",
    scissorsLabel: "Tesoura",
    controlsHint: "⌨️ Prime 1, 2 ou 3 para escolher",
    arenaIdle: "Escolhe pedra, papel ou tesoura para começar",
    chant: ["Pedra", "Papel", "Tesoura", "Já!"],
    resultWin: "Ganhaste a ronda!",
    resultLose: "Perdeste a ronda!",
    resultDraw: "Empate! Escolhe outra vez.",
    matchWinTitle: "Venceste o Duelo! 🏆",
    matchLoseTitle: "Perdeste o Duelo",
    matchWinText: (p, c) => `Fechaste a série em ${p}-${c}. Que combo!`,
    matchLoseText: (c, p) => `O CPU fechou a série em ${c}-${p}. Tenta outra vez!`,
    statScoreLabel: "Placar",
    statStreakLabel: "Melhor Série",
    statRoundsLabel: "Rondas",
    playAgainBtn: "Jogar Novamente",
    closeBtn: "Fechar",
    footerBy: "Desenvolvido por",
  },
  en: {
    introTitle: "Rock Paper Scissors HD",
    introText: "A modern remake of the classic hand game. Pick your format, read your opponent and win the duel round by round.",
    introSkipBtn: "Skip",
    eyebrow: "CLASSIC SHOWDOWN",
    title1: "Pick your weapon.",
    title2: "Win the duel.",
    tagline: "Challenge the computer at rock, paper, scissors — pick your match format, read your opponent and win the series before it wins you.",
    bo3Name: "Best of 3",
    bo3Meta: "First to 2",
    bo5Name: "Best of 5",
    bo5Meta: "First to 3",
    bo7Name: "Best of 7",
    bo7Meta: "First to 4",
    scoreLabel: "Score",
    roundLabel: "Round",
    streakLabel: "Streak",
    bestLabel: "Best",
    youLabel: "You",
    rockLabel: "Rock",
    paperLabel: "Paper",
    scissorsLabel: "Scissors",
    controlsHint: "⌨️ Press 1, 2 or 3 to choose",
    arenaIdle: "Pick rock, paper or scissors to start",
    chant: ["Rock", "Paper", "Scissors", "Go!"],
    resultWin: "You won the round!",
    resultLose: "You lost the round!",
    resultDraw: "Draw! Choose again.",
    matchWinTitle: "You Won the Duel! 🏆",
    matchLoseTitle: "You Lost the Duel",
    matchWinText: (p, c) => `You closed the series ${p}-${c}. What a run!`,
    matchLoseText: (c, p) => `The CPU closed the series ${c}-${p}. Try again!`,
    statScoreLabel: "Score",
    statStreakLabel: "Best Streak",
    statRoundsLabel: "Rounds",
    playAgainBtn: "Play Again",
    closeBtn: "Close",
    footerBy: "Developed by",
  },
};

const ICONS = { rock: "✊", paper: "✋", scissors: "✌️" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
const CHOICES = ["rock", "paper", "scissors"];

const STORAGE_LANG = "rpshd:lang";
const STORAGE_SOUND = "rpshd:sound";
const STORAGE_BEST = "rpshd:bestStreak";

const CHANT_STEP_MS = 380;

/* ==================== DOM refs ==================== */
const el = (id) => document.getElementById(id);

const soundToggleBtn = el("sound-toggle");
const soundIconEl = el("sound-icon");
const langToggleBtn = el("lang-toggle");
const langFlagEl = el("lang-flag");
const langLabelEl = el("lang-label");

const boButtons = document.querySelectorAll(".bo-btn");

const playerScoreEl = el("player-score");
const cpuScoreEl = el("cpu-score");
const roundValueEl = el("round-value");
const streakValueEl = el("streak-value");
const bestValueEl = el("best-value");
const roundTrackEl = el("round-track");

const arenaFlashEl = el("arena-flash");
const playerRingEl = el("player-ring");
const playerHandEl = el("player-hand");
const cpuRingEl = el("cpu-ring");
const cpuHandEl = el("cpu-hand");
const vsSparkEl = el("vs-spark");
const arenaBannerEl = el("arena-banner");
const arenaBannerTextEl = el("arena-banner-text");

const weaponButtons = document.querySelectorAll(".weapon-btn");

const introOverlay = el("intro-overlay");
const introProgressFill = el("intro-progress-fill");

const modalOverlay = el("modal-overlay");
const modalIconEl = el("modal-icon");
const modalTitleEl = el("modal-title");
const modalTextEl = el("modal-text");
const modalStatsEl = el("modal-stats");
const modalReplayBtn = el("modal-replay");
const modalCloseBtn = el("modal-close");

/* ==================== State ==================== */
const state = {
  lang: localStorage.getItem(STORAGE_LANG) || (navigator.language?.startsWith("pt") ? "pt" : "en"),
  soundOn: localStorage.getItem(STORAGE_SOUND) !== "off",
  bestOf: 5,
  playerScore: 0,
  cpuScore: 0,
  streak: 0,
  bestStreak: parseInt(localStorage.getItem(STORAGE_BEST) || "0", 10),
  history: [],
  roundBusy: false,
  matchOver: false,
};

function t(key, ...args) {
  const value = TRANSLATIONS[state.lang][key];
  return typeof value === "function" ? value(...args) : value;
}

function applyTranslations() {
  document.documentElement.lang = state.lang === "pt" ? "pt-PT" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const value = TRANSLATIONS[state.lang][key];
    if (typeof value === "string") node.textContent = value;
  });
  langLabelEl.textContent = state.lang.toUpperCase();
  langFlagEl.textContent = state.lang === "pt" ? "🇵🇹" : "🇬🇧";
  if (state.history.length === 0 && !state.roundBusy && !state.matchOver) {
    arenaBannerTextEl.textContent = t("arenaIdle");
  }
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_LANG, lang);
  applyTranslations();
}

langToggleBtn.addEventListener("click", () => {
  setLang(state.lang === "pt" ? "en" : "pt");
  sndUi();
});

soundToggleBtn.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  localStorage.setItem(STORAGE_SOUND, state.soundOn ? "on" : "off");
  soundIconEl.textContent = state.soundOn ? "🔊" : "🔇";
  if (state.soundOn) sndUi();
});

/* ==================== Sound ==================== */
let audioCtx = null;
function ensureAudio() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, type = "sine", gainValue = 0.05, delay = 0) {
  if (!state.soundOn) return;
  try {
    const ac = ensureAudio();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain).connect(ac.destination);
    const t0 = ac.currentTime + delay;
    gain.gain.setValueAtTime(gainValue, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  } catch (e) { /* audio unavailable */ }
}

function sndPick() { playTone(420, 0.07, "square", 0.045); }
function sndTick(i) { playTone(360 + i * 50, 0.05, "square", 0.035); }
function sndClash() { playTone(140, 0.12, "sawtooth", 0.05); }
function sndWinRound() { playTone(520, 0.1, "sine", 0.05); playTone(780, 0.14, "sine", 0.05, 0.09); }
function sndLoseRound() { playTone(220, 0.16, "sine", 0.05); playTone(140, 0.22, "sine", 0.05, 0.1); }
function sndDrawRound() { playTone(330, 0.16, "triangle", 0.04); }
function sndMatchWin() { [523, 659, 784, 1047].forEach((f, i) => playTone(f, 0.22, "sine", 0.055, i * 0.12)); }
function sndMatchLose() { [300, 220, 160].forEach((f, i) => playTone(f, 0.25, "sine", 0.05, i * 0.14)); }
function sndUi() { playTone(500, 0.05, "square", 0.035); }

/* ==================== Helpers ==================== */
function bump(node) {
  node.classList.remove("bump");
  void node.offsetWidth;
  node.classList.add("bump");
}

function retrigger(node, className) {
  node.classList.remove(className);
  void node.offsetWidth;
  node.classList.add(className);
}

function setBanner(text, kind) {
  arenaBannerTextEl.textContent = text;
  arenaBannerEl.classList.remove("win", "lose", "draw", "pulse");
  void arenaBannerEl.offsetWidth;
  if (kind) arenaBannerEl.classList.add(kind);
  arenaBannerEl.classList.add("pulse");
}

function flashArena() { retrigger(arenaFlashEl, "flash"); }
function sparkFlash() { retrigger(vsSparkEl, "sparking"); }

function disableWeapons(disabled) {
  weaponButtons.forEach((b) => { b.disabled = disabled; });
}

function markPicked(choice) {
  weaponButtons.forEach((b) => b.classList.toggle("is-picked", b.dataset.choice === choice));
}

function clearPicked() {
  weaponButtons.forEach((b) => b.classList.remove("is-picked"));
}

function resetHandsToIdle() {
  playerHandEl.textContent = ICONS.rock;
  cpuHandEl.textContent = ICONS.rock;
  playerHandEl.classList.remove("reveal-pop");
  cpuHandEl.classList.remove("reveal-pop");
}

function randomChoice() { return CHOICES[Math.floor(Math.random() * CHOICES.length)]; }

function getResult(playerChoice, cpuChoice) {
  if (playerChoice === cpuChoice) return "draw";
  return BEATS[playerChoice] === cpuChoice ? "win" : "lose";
}

/* ==================== Round track ==================== */
function buildRoundTrack() {
  roundTrackEl.innerHTML = "";
  for (let i = 0; i < state.bestOf; i++) {
    const pip = document.createElement("span");
    pip.className = "round-pip";
    roundTrackEl.appendChild(pip);
  }
}

function fillRoundPip(index, result) {
  const pip = roundTrackEl.children[index];
  if (!pip) return;
  pip.classList.add(result, "pop");
}

/* ==================== Scores / display ==================== */
function updateScores() {
  playerScoreEl.textContent = state.playerScore;
  cpuScoreEl.textContent = state.cpuScore;
  streakValueEl.textContent = state.streak;
  bestValueEl.textContent = state.bestStreak;
}

function updateRoundDisplay() {
  const current = Math.min(state.history.length + 1, state.bestOf);
  roundValueEl.textContent = `${current} / ${state.bestOf}`;
}

/* ==================== Game flow ==================== */
function playRound(choice) {
  if (state.roundBusy || state.matchOver) return;
  state.roundBusy = true;
  disableWeapons(true);
  markPicked(choice);
  sndPick();
  const cpuChoice = randomChoice();
  runChant(choice, cpuChoice);
}

function runChant(choice, cpuChoice) {
  const words = TRANSLATIONS[state.lang].chant;
  let i = 0;
  setBanner(words[0], "");
  retrigger(playerHandEl, "chant-bounce");
  retrigger(cpuHandEl, "chant-bounce");
  sndTick(0);
  const iv = setInterval(() => {
    i++;
    if (i < words.length) {
      setBanner(words[i], "");
      retrigger(playerHandEl, "chant-bounce");
      retrigger(cpuHandEl, "chant-bounce");
      sndTick(i);
    } else {
      clearInterval(iv);
      revealRound(choice, cpuChoice);
    }
  }, CHANT_STEP_MS);
}

function revealRound(choice, cpuChoice) {
  playerHandEl.classList.add("punch-player");
  cpuHandEl.classList.add("punch-cpu");
  sndClash();
  setTimeout(() => {
    playerHandEl.classList.remove("punch-player");
    cpuHandEl.classList.remove("punch-cpu");
    playerHandEl.textContent = ICONS[choice];
    cpuHandEl.textContent = ICONS[cpuChoice];
    playerHandEl.classList.add("reveal-pop");
    cpuHandEl.classList.add("reveal-pop");
    flashArena();
    sparkFlash();
    setTimeout(() => {
      playerHandEl.classList.remove("reveal-pop");
      cpuHandEl.classList.remove("reveal-pop");
    }, 420);
    const result = getResult(choice, cpuChoice);
    applyRoundResult(result);
  }, 620);
}

function applyRoundResult(result) {
  if (result === "draw") {
    setBanner(t("resultDraw"), "draw");
    playerRingEl.classList.add("draw-ring");
    cpuRingEl.classList.add("draw-ring");
    sndDrawRound();
    setTimeout(() => {
      playerRingEl.classList.remove("draw-ring");
      cpuRingEl.classList.remove("draw-ring");
      resetHandsToIdle();
      disableWeapons(false);
      clearPicked();
      state.roundBusy = false;
    }, 1100);
    return;
  }

  const playerWon = result === "win";
  playerRingEl.classList.toggle("win-ring", playerWon);
  playerRingEl.classList.toggle("lose-ring", !playerWon);
  cpuRingEl.classList.toggle("win-ring", !playerWon);
  cpuRingEl.classList.toggle("lose-ring", playerWon);

  if (playerWon) {
    state.playerScore++;
    state.streak++;
    if (state.streak > state.bestStreak) {
      state.bestStreak = state.streak;
      localStorage.setItem(STORAGE_BEST, String(state.bestStreak));
    }
    setBanner(t("resultWin"), "win");
    sndWinRound();
    bump(playerScoreEl);
  } else {
    state.cpuScore++;
    state.streak = 0;
    setBanner(t("resultLose"), "lose");
    sndLoseRound();
    bump(cpuScoreEl);
  }

  state.history.push(result);
  fillRoundPip(state.history.length - 1, result);
  updateScores();
  updateRoundDisplay();

  const winsNeeded = Math.ceil((state.bestOf + 1) / 2);
  if (state.playerScore >= winsNeeded) { endMatch("player"); return; }
  if (state.cpuScore >= winsNeeded) { endMatch("cpu"); return; }

  setTimeout(() => {
    playerRingEl.classList.remove("win-ring", "lose-ring");
    cpuRingEl.classList.remove("win-ring", "lose-ring");
    resetHandsToIdle();
    disableWeapons(false);
    clearPicked();
    state.roundBusy = false;
  }, 1300);
}

function renderModalStats() {
  modalStatsEl.innerHTML = `
    <div class="m-stat"><span class="m-stat-value">${state.playerScore}-${state.cpuScore}</span><span class="m-stat-label">${t("statScoreLabel")}</span></div>
    <div class="m-stat"><span class="m-stat-value">${state.bestStreak}</span><span class="m-stat-label">${t("statStreakLabel")}</span></div>
    <div class="m-stat"><span class="m-stat-value">${state.history.length}</span><span class="m-stat-label">${t("statRoundsLabel")}</span></div>
  `;
}

function endMatch(winner) {
  state.matchOver = true;
  setTimeout(() => {
    modalIconEl.textContent = winner === "player" ? "🏆" : "💥";
    modalTitleEl.textContent = winner === "player" ? t("matchWinTitle") : t("matchLoseTitle");
    modalTextEl.textContent = winner === "player"
      ? t("matchWinText", state.playerScore, state.cpuScore)
      : t("matchLoseText", state.cpuScore, state.playerScore);
    renderModalStats();
    modalOverlay.classList.add("is-open");
    if (winner === "player") { spawnConfetti(140); sndMatchWin(); } else { sndMatchLose(); }
  }, 900);
}

function resetMatch() {
  state.playerScore = 0;
  state.cpuScore = 0;
  state.streak = 0;
  state.history = [];
  state.matchOver = false;
  state.roundBusy = false;
  buildRoundTrack();
  updateScores();
  updateRoundDisplay();
  setBanner(t("arenaIdle"), "");
  resetHandsToIdle();
  playerRingEl.classList.remove("win-ring", "lose-ring", "draw-ring");
  cpuRingEl.classList.remove("win-ring", "lose-ring", "draw-ring");
  disableWeapons(false);
  clearPicked();
  modalOverlay.classList.remove("is-open");
}

/* ==================== Event wiring ==================== */
weaponButtons.forEach((btn) => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

boButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    boButtons.forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-checked", "false"); });
    btn.classList.add("is-active");
    btn.setAttribute("aria-checked", "true");
    state.bestOf = Number(btn.dataset.bo);
    sndUi();
    resetMatch();
  });
});

modalReplayBtn.addEventListener("click", () => resetMatch());
modalCloseBtn.addEventListener("click", () => modalOverlay.classList.remove("is-open"));
modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove("is-open"); });

window.addEventListener("keydown", (e) => {
  if (modalOverlay.classList.contains("is-open")) {
    if (e.key === "Enter") modalReplayBtn.click();
    else if (e.key === "Escape") modalCloseBtn.click();
    return;
  }
  if (introOpen) return;
  const map = { 1: "rock", 2: "paper", 3: "scissors", r: "rock", R: "rock", p: "paper", P: "paper", s: "scissors", S: "scissors" };
  if (map[e.key]) playRound(map[e.key]);
});

/* ==================== Intro splash ==================== */
const INTRO_DURATION = 3200;
let introOpen = true;
let introTimer = null;

function startIntro() {
  introProgressFill.classList.add("is-running");
  introTimer = setTimeout(closeIntro, INTRO_DURATION);
}

function closeIntro() {
  if (!introOpen) return;
  introOpen = false;
  clearTimeout(introTimer);
  introOverlay.classList.remove("is-open");
}

el("intro-play").addEventListener("click", closeIntro);
introOverlay.addEventListener("click", (e) => { if (e.target === introOverlay) closeIntro(); });

/* ==================== Confetti ==================== */
const confettiCanvas = el("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiParticles = [];
let confettiRAF = null;
const CONFETTI_COLORS = ["#7c5cff", "#a78bff", "#4fc3f7", "#34e0a1", "#ffcc66", "#ff5c7a"];

function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfettiCanvas);
resizeConfettiCanvas();

function spawnConfetti(count = 120) {
  confettiParticles = Array.from({ length: count }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * confettiCanvas.height * 0.5,
    vy: 2 + Math.random() * 3,
    vx: (Math.random() - 0.5) * 2,
    size: 6 + Math.random() * 6,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 10,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    life: 0,
  }));
  if (!confettiRAF) confettiTick();
}

function confettiTick() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = false;
  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.life++;
    if (p.y < confettiCanvas.height + 20 && p.life < 420) alive = true;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  });
  if (alive) {
    confettiRAF = requestAnimationFrame(confettiTick);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiRAF = null;
  }
}

/* ==================== Ambient background ==================== */
const bgCanvas = el("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
let motes = [];

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBgCanvas);
resizeBgCanvas();

function initMotes() {
  const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 15000));
  motes = Array.from({ length: count }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: 0.6 + Math.random() * 1.8,
    speed: 0.05 + Math.random() * 0.18,
    twinkle: Math.random() * Math.PI * 2,
  }));
}
initMotes();
window.addEventListener("resize", initMotes);

function bgTick() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  const g1 = bgCtx.createRadialGradient(
    bgCanvas.width * 0.12, bgCanvas.height * 0.1, 0,
    bgCanvas.width * 0.12, bgCanvas.height * 0.1, bgCanvas.width * 0.5
  );
  g1.addColorStop(0, "rgba(124,92,255,0.09)");
  g1.addColorStop(1, "rgba(124,92,255,0)");
  bgCtx.fillStyle = g1;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  const g2 = bgCtx.createRadialGradient(
    bgCanvas.width * 0.88, bgCanvas.height * 0.85, 0,
    bgCanvas.width * 0.88, bgCanvas.height * 0.85, bgCanvas.width * 0.5
  );
  g2.addColorStop(0, "rgba(255,92,122,0.07)");
  g2.addColorStop(1, "rgba(255,92,122,0)");
  bgCtx.fillStyle = g2;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  motes.forEach((s) => {
    s.y += s.speed;
    s.twinkle += 0.02;
    if (s.y > bgCanvas.height + 5) { s.y = -5; s.x = Math.random() * bgCanvas.width; }
    const alpha = 0.22 + Math.sin(s.twinkle) * 0.18;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(245,241,251,${Math.max(0.06, alpha)})`;
    bgCtx.fill();
  });

  requestAnimationFrame(bgTick);
}

/* ==================== Init ==================== */
soundIconEl.textContent = state.soundOn ? "🔊" : "🔇";
buildRoundTrack();
applyTranslations();
updateScores();
updateRoundDisplay();
startIntro();
bgTick();
