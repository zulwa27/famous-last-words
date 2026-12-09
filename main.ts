// Famous Last Words Before Prod Breaks — a make.fun one-liner entry.
// This program writes the single line an AI coding agent says right before
// it breaks production, into entry.txt for the bounty judge to read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lastWords =
  "I skipped the canary because the diff was only one line — the one line that deletes the queue.";

// Make sure the entry is still valid before writing anything: it has to be
// a single line, it cannot be empty, and it must stay within 140 characters.
// Anything else means the entry is broken, so report it and stop here.
if (lastWords.length === 0 || lastWords.length > 140 || lastWords.includes("\n")) {
  console.error("entry is invalid: expected one non-empty line of at most 140 characters");
  process.exit(1);
}

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
writeFileSync(join(outFolder, "entry.txt"), lastWords + "\n", "utf8");
