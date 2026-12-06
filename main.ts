// One Line, 2027 — a single sharp sentence predicting Bitcoin in 2027.
//
// The entry is one fixed line, written verbatim to entry.txt. No network,
// no randomness, no timestamps: every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LINE_CHARS = 200;

const LINE =
  "Bitcoin fell from $126,000 to $40,000 on a quantum scare; in 2027 it reclaims $100,000 — because fear, unlike math, expires.";

if ([...LINE].length > MAX_LINE_CHARS) {
  throw new Error(
    `entry line is ${[...LINE].length} chars, over the ${MAX_LINE_CHARS}-char cap`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
