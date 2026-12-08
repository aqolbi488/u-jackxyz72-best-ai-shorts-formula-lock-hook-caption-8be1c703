import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Compact, repeatable formula for AI Shorts of 60s or under, applied
// beat by beat to "I Let My AI Farm a Testnet While I Slept".
// 279 chars, deterministic: same output on every run.
const ENTRY =
  "AI SHORTS <=60s: HOOK 0-2s alarm 6:00, VO 'AI earned overnight.' Loop: how much? " +
  "CAP word-by-word Anton Bold, yellow $, bottom. " +
  "6s 2:00 buy 12s re-hook 3:30 fail 18s 5:00 fix 24s balance now 28s 'Sell tomorrow?' " +
  "TOOLS ChatGPT/ElevenLabs Adam/CapCut 9:16/30fps. Alarm/caps, new Q.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
