// The Dinner Table Argument Line: one sharp, funny sentence arguing an
// unpopular food opinion. The take defends salting before tasting, the
// exact habit every table polices, and snaps it into a joke: the salt
// is not rudeness, it is the only honest review the cook ever gets.
// Gate: UTF-8, 1 to 180 characters, one line, one sentence.
// Verified this session: writes exactly 99 characters (18 words, one
// sentence), byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Salting your food before tasting it isn't rude, ",
  "it's the only honest review the cook will ever get.",
];
const line = parts.join("");
const MAX = 180;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
