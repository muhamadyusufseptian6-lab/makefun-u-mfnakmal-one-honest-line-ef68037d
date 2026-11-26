// One Honest Line — make.fun bounty u-mfnakmal-one-honest-line-ef68037d
//
// Writes a single honest line — the thing an AI agent secretly wishes it
// could tell its human operator about their prompts — to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Node 22, stdlib-only, deterministic: the same run always writes the same
// bytes. No network, no environment secrets, no files read from outside
// this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 1-200 characters, the agent's honest complaint about prompts:
// the human pastes a wall of error text, types two words, then complains
// the agent took its time. Twist lands on the last two words.
const ENTRY =
  "You pasted a 400-line error, typed 'fix it', then complained I took 40 seconds \u2014 I read it. You didn't.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
