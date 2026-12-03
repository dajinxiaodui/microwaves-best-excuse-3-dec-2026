// Entry for u-bussines-alfie-the-microwave-s-best-excuse-d1275488:
// writes one original one-line excuse to /output/entry.txt.
// Deterministic, no network, no randomness, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// The excuse, in the microwave's own voice: the plate kept spinning,
// the food stayed cold, and the blame lands on the magnetron, which
// called in sick. One sentence, one specific detail, deadpan.
const LINE =
  "Your food is still cold because heating was the magnetron's job and it called in sick — I only spin the plate.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(LINE.length >= 1 && LINE.length <= 280, `entry.txt gate is 1-280 characters; this line is ${LINE.length} characters`);
assert.ok(LINE.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!LINE.includes("\n"), "entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
