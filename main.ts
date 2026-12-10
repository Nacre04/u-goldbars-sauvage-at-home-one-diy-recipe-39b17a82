// Sauvage at Home (One DIY Recipe) — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–1000 characters, not only whitespace (newlines are allowed).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Sauvage at Home — inspired-by DIY recipe (original formula, not Dior’s).",
  "Top: 18 drops Calabrian bergamot oil.",
  "Heart: 8 drops Sichuan pepper oil, 12 drops lavender oil, 4 drops star anise oil.",
  "Base: 0.2 g ambroxan, 10 drops vanilla absolute.",
  "Mix in a 30 ml amber glass bottle: base first, then heart, then top.",
  "Add 24 ml perfumer’s alcohol (190 proof); shake 30 seconds.",
  "Macerate 3 weeks in a cool dark place, shaking every few days; chill, then filter.",
  "Final concentration about 20% — eau de parfum strength.",
  "Safety: patch test on the inner arm 24 hours before wearing; alcohol is flammable, so no open flame and mix in a ventilated room; store upright, cool and dark, away from children.",
].join("\n");

// Gate check (mirrors the kit: 1–1000 characters, not only whitespace).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read it back and compare exactly.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip failed: file contents differ from entry");
}
// Extra round-trip gates: the file must not end with a trailing newline,
// and the entry must contain all six required notes (case-insensitive).
if (roundTrip.endsWith("\n")) {
  throw new Error("round-trip failed: entry ends with a trailing newline");
}
const requiredNotes = ["bergamot", "sichuan pepper", "lavender", "star anise", "ambroxan", "vanilla"];
const lowerEntry = roundTrip.toLowerCase();
for (const note of requiredNotes) {
  if (!lowerEntry.includes(note)) {
    throw new Error(`round-trip failed: entry is missing required note "${note}"`);
  }
}
console.log(`wrote ${chars} characters to ${outPath}`);
