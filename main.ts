// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// Answers "what is your Monday, in exactly one word?" with a single word:
// buffering — that frozen, spinning-wheel feeling of a Monday morning
// that has not quite loaded yet.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "buffering";

// The gate requires 1-16 non-whitespace UTF-8 characters; fail loudly
// rather than writing an empty or oversized word.
if (WORD.trim().length < 1 || WORD.length > 16) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${outPath}`);
