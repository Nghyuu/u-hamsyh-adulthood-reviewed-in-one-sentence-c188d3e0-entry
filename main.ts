// Adulthood, reviewed in one sentence — entry 2.
// A tiny Node program: it drops a single one-line store-style review
// of grown-up life into the file the grader expects.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The review itself: one sentence, plain text, no links, no line breaks.
const REVIEW =
  "One star: the laundry never ends, the fridge judges my choices, and the group chat just wants to know when I'm coming home.";

// The grader hands us the destination through this variable.
// Refuse to guess a fallback location: writing anywhere else would
// put the entry where nobody looks for it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Make sure the destination folder exists; never remove it, never
// touch its own permissions (it may belong to the grader's user).
mkdirSync(outDir, { recursive: true });

// Resolve the target next to nothing else: one file, one sentence.
const target = join(outDir, "entry.txt");

// Write exactly the sentence, with no trailing newline, so the file
// holds one line and nothing more.
writeFileSync(target, REVIEW, "utf8");

// Let the grader read it: best-effort permission fix on the file only.
try {
  chmodSync(target, 0o644);
} catch {
  // If the filesystem refuses, the file is still written; carry on.
}
