# ✊ Rock Paper Scissors HD — Pick. Clash. Win.

> A polished, animated remake of the classic hand game — pick your match format, read the computer, and win the duel round by round.

**🎮 [Live Demo](https://vidipt89.github.io/RockPaperScissorsHD/)**

"Rock Paper Scissors" is a browser-based duel game built with vanilla HTML, CSS and JavaScript — no frameworks, no build step. Pick a match format — Best of 3, 5 or 7 — and face the computer in a series of rounds. Every pick plays out as a real showdown: a "Rock, Paper, Scissors... Go!" chant animates both fighters, hands punch and reveal in sync, and the arena flashes and sparks at the moment of impact. Win rounds to fill your streak, chase a new best streak, and close out the series before the computer closes it on you.

## 📦 What's Inside

- ⚔️ Three match formats — Best of 3, 5 or 7, first to the majority of rounds wins the duel
- 🥊 Animated showdown sequence — chant countdown, punching fists, reveal pop and a spark flash on every clash
- 🟣 Reactive fighter rings that glow green, red or amber depending on the round outcome
- 📜 Round tracker with colour-coded pips showing the story of the match at a glance
- 🔥 Live win-streak counter plus an all-time best streak saved locally, with a dedicated stat on the scoreboard
- 🏆 Match-end modal with full stats recap and a canvas confetti burst on victory
- 🔊 Optional sound effects generated live with the Web Audio API — no audio files
- 🇵🇹 🇬🇧 One-click language toggle between European Portuguese and English, remembered between visits
- 🌌 Animated ambient background — drifting particles and soft gradient glows, fully canvas-based
- ⌨️ Keyboard shortcuts (1 / 2 / 3 or R / P / S) alongside big touch-friendly buttons
- 📱 Fully responsive, from mobile to desktop

## 🛠️ Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🏗️ Project Structure

```
RockPaperScissorsHD/
├── index.html      # Page structure, format picker, arena, weapon buttons, modals
├── style.css       # Theme, layout, animations (punch, reveal, flash, confetti)
├── script.js       # Game logic, i18n, sound, confetti and ambient background
├── LICENSE         # MIT License
└── README.md
```

## ⚙️ Game Mechanics

```
New Match (best-of N):
  winsNeeded = ceil((N + 1) / 2)
  playerScore = cpuScore = 0

Each Round:
  1. Player picks rock, paper or scissors (click, tap or 1/2/3 key)
  2. Chant sequence plays — "Rock… Paper… Scissors… Go!" — both fists bounce in time
  3. Fists punch, then reveal the real picks with a spark flash
  4. rock beats scissors · paper beats rock · scissors beats paper
  5. draw            → no round is consumed, pick again
     player wins     → score++, streak++, round tracker fills green
     computer wins   → score++, streak resets, round tracker fills red
  6. playerScore >= winsNeeded → match won, confetti + stats modal
     cpuScore >= winsNeeded    → match lost, stats modal
```

## 🚀 How to Run

```bash
# 1. Clone the repository
git clone https://github.com/VidiPT89/RockPaperScissorsHD.git

# 2. Open index.html in your browser
cd RockPaperScissorsHD
open index.html    # macOS
# or: start index.html (Windows) / xdg-open index.html (Linux)

# 3. Pick a match format and choose rock, paper or scissors to start the duel
```

No build step, no dependencies — it's static HTML/CSS/JS and can also be served with any static file server (e.g. `python3 -m http.server`).

## 📝 Notes

- This is the "HD" remake of [pedrapapeloutesoura](https://github.com/VidiPT89/pedrapapeloutesoura), the original minimal version of the game — same core idea, rebuilt from scratch with a real arena, animations and extra features
- Language and sound preferences, along with the all-time best streak, are stored in `localStorage`, so they persist between visits
- Draws don't consume a round — the tracker only reflects decisive rounds, so a "Best of 5" always resolves in at most 5 decisive rounds

---

Developed by **David Arsénio Martins** — *"Vidi"*
