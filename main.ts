import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The funniest excuse for skipping a meeting: one line, 1-140 chars.
// A toddler hijacking the laptop turns a no-show into a relatable tech disaster.
const entry =
  "Sorry, can't make it — my two-year-old just changed all my passwords and now I'm locked out of my own laptop.";

// Gate: the entry must be a single line of 1-140 characters.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`Entry violates the 1-140 char gate (length ${entry.length}).`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
