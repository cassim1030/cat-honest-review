// One Line Only: Your Cat's Honest Review of You
// The honest review a cat would give its human, as one line of text.
// Gate: entry.txt must be 1-120 UTF-8 characters, not only whitespace.
// This entry is 28 characters, 1 sentence, 1 line.
import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "你出門的時候我一點都不想你，我只是剛好在門口等了五小時。";

// Runtime gate check: the entry must be 1-120 characters and a single line.
if (ANSWER.length < 1 || ANSWER.length > 120 || ANSWER.includes("\n")) {
  throw new Error(
    `entry must be 1-120 characters on a single line, got ${ANSWER.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ANSWER, "utf8");
