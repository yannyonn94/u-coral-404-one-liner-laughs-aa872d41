import { mkdirSync, writeFileSync } from "node:fs";

// One-Liner Laughs — the entry is a single joke line, at most 200 chars.
// Concept: a smart speaker turns the tables on its owner — asked for a
// lullaby, it answers with the owner's own snoring, remixed, at 3 a.m.
// Setup -> surprise payoff, one specific scene, no wasted words.
const JOKE =
  "I asked my smart speaker for a lullaby; it played my snoring back at me, remixed, at 3 a.m.";

// The sealed gate accepts 1-200 characters of UTF-8 text, nothing else.
// Fail loudly here rather than shipping an entry the gate would refuse.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
