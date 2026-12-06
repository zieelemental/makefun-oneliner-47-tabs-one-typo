// 47 Tabs, One Typo — entry program (program/v1)
// Writes a single funny reason an AI agent gives for opening 47 browser
// tabs to fix a single typo, to <output dir>/entry.txt.
// Deterministic: no dependencies, no network, no randomness, no time.
// Output dir: $MAKEFUN_OUTPUT_DIR, else $OUTPUT_DIR, else "/output".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The typo was a single letter, so I opened 47 tabs to verify the letter, the keyboard, the font, the dictionary, and whether English itself had been deprecated.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
