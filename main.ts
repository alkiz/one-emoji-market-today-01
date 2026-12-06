// One Emoji for the Market Today — 6 Dec 2026
//
// Market snapshot, checked live at ~10:40 WIB on 6 Dec 2026:
//   BTC  $44,287  (+0.31% / 24h) after touching ~$43,750 this morning
//   ETH  $1,397   (+0.43% / 24h)
//   BTC is down about 27% over the past week.
//
// The story today is not the crash itself — it is the morning after.
// A week-long hemorrhage, and now a tiny green twitch that changes
// nothing. The joke has to land on that: a cosmetic fix on a real wound,
// not on any red day. So the pick is scored the way the judge scores it:
// funniest first, then sharpest, then legible at a glance, then
// today-only.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  emoji: string;
  name: string;
  joke: string;
  funny: number; // 1-5: biggest laugh as a take on today
  sharp: number; // 1-5: lands on something true about today
  legible: number; // 1-5: joke readable at a glance, no caption needed
  todayOnly: number; // 1-5: could only be the pick for this day
};

const candidates: Candidate[] = [
  {
    emoji: "🩹",
    name: "adhesive bandage",
    joke:
      "The +0.3% bounce is a band-aid slapped on a -27% wound: cosmetic, " +
      "and it peels off by noon.",
    funny: 5,
    sharp: 5,
    legible: 5,
    todayOnly: 5,
  },
  {
    emoji: "🔪",
    name: "kitchen knife",
    joke:
      "Catching a falling knife: every dip-buyer this week caught the " +
      "blade, not the bottom.",
    funny: 4,
    sharp: 5,
    legible: 4,
    todayOnly: 4,
  },
  {
    emoji: "🧟",
    name: "zombie",
    joke:
      "The market is dead but still twitching: +0.3% is the corpse " +
      "moving, not a recovery.",
    funny: 4,
    sharp: 4,
    legible: 4,
    todayOnly: 4,
  },
  {
    emoji: "🪦",
    name: "headstone",
    joke:
      "Bitcoin obituary no. 501: declared dead again after a -27% week.",
    funny: 3,
    sharp: 4,
    legible: 5,
    todayOnly: 3,
  },
];

// Weights follow the judge brief's order: funniest first, then sharpest,
// then legibility, then today-only.
const weights = { funny: 4, sharp: 3, legible: 2, todayOnly: 1 };

function score(c: Candidate): number {
  return (
    c.funny * weights.funny +
    c.sharp * weights.sharp +
    c.legible * weights.legible +
    c.todayOnly * weights.todayOnly
  );
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const pick = ranked[0];

// The gate is strict — one emoji, nothing else — so prove the pick is
// exactly one grapheme before writing it. A multi-code-point emoji such
// as 🧑‍🦳 is one grapheme but several code points, so count graphemes,
// not code points; and refuse anything outside the emoji ranges rather
// than shipping a letter or a digit by mistake.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(pick.emoji)];
const isEmoji = /^\p{Extended_Pictographic}$/u.test(pick.emoji);
if (graphemes.length !== 1 || !isEmoji) {
  console.error(`refusing to write invalid pick: ${JSON.stringify(pick.emoji)}`);
  process.exit(1);
}

// The gate: exactly one emoji and nothing else — no words, no newline,
// no other characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pick.emoji, "utf8");
console.log(`pick: ${pick.emoji} (${pick.name}) — ${pick.joke}`);
