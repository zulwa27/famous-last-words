// Famous Last Words Before Prod Breaks — make.fun one-liner entry.
// The program below emits the single sentence an AI coding agent utters
// right before it takes production down, and stores it in entry.txt
// where the bounty judge picks it up.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const quote =
  "I skipped the canary because the diff was only one line — the one line that deletes the queue.";

// Sanity-check the entry before writing anything to disk. A valid entry is
// a single line of text: it must contain something, it must not span
// multiple lines, and the bounty caps it at 140 characters. If any of
// those is off, bail out loudly instead of producing a bad file.
const quoteOk =
  quote.length > 0 && quote.length <= 140 && !quote.includes("\n");
if (!quoteOk) {
  console.error(
    "bad entry: expected one non-empty line of at most 140 characters",
  );
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), quote + "\n", "utf8");
