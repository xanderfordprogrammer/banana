/* ─────────────────────────────────────────────
   data.js — Banana variety info + guide cards
   ───────────────────────────────────────────── */

'use strict';

const BANANA_DATA = {
  saba: {
    display:  'Saba',
    local:    'Cardaba Banana',
    emoji:    '🍌',
    desc:     'Saba is the go-to cooking banana in the Philippines. Starchy and firm, it\'s perfect for banana cue, turon, and nilupak. Its angular ridges and compact shape make it instantly recognizable.',
  },
  lakatan: {
    display:  'Lakatan',
    local:    'Sweet Fragrant Banana',
    emoji:    '⭐',
    desc:     'Lakatan is the gold standard dessert banana in the Philippines — sweet, deeply fragrant, and vibrant orange-yellow inside. Filipinos love it fresh or as a snack.',
  },
  latundan: {
    display:  'Latundan',
    local:    'Apple / Silk Banana',
    emoji:    '🍋',
    desc:     'Latundan (locally called "Tundan") has thin, delicate skin and a soft, creamy, mildly tangy flesh. Often called the "apple banana" for its slight tartness when not fully ripe.',
  },
  red_banana: {
    display:  'Red Banana',
    local:    'Morado / Red Dacca',
    emoji:    '❤️',
    desc:     'Red Banana stands out with its stunning maroon-purple peel. The flesh is denser and sweeter than Cavendish, with subtle hints of raspberry and a rich beta-carotene content.',
  },
  pisang_raja: {
    display:  'Pisang Raja',
    local:    'King Banana / Banana Raja',
    emoji:    '👑',
    desc:     'Pisang Raja — "King Banana" — has thick golden skin and an intensely sweet, rich flesh. Prized across Southeast Asia, it\'s excellent eaten fresh or grilled in traditional desserts.',
  },
};

// Confidence threshold — below this = "No Banana Detected"
const CONFIDENCE_THRESHOLD = 0.55;

// Build guide cards
(function buildGuide() {
  const row = document.getElementById('guideRow');
  if (!row) return;
  Object.entries(BANANA_DATA).forEach(([key, info]) => {
    const card = document.createElement('div');
    card.className = 'guide-card';
    card.dataset.key = key;
    card.innerHTML = `
      <span class="gc-emoji">${info.emoji}</span>
      <span class="gc-name">${info.display}</span>
      <span class="gc-local">${info.local}</span>`;
    row.appendChild(card);
  });
})();
