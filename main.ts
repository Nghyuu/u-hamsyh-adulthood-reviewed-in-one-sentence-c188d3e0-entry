// Adulthood, Reviewed in One Sentence — entry program.
//
// Writes a single one-sentence product review of being an adult to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node stdlib only.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The review itself: one sentence, single line, no trailing newline.
const REVIEW =
  "Would not recommend: the free trial ends at eighteen, the subscription renews monthly, and sleep is now a paid add-on.";

// Self-check against the entry gate before writing anything.
if (REVIEW.length < 1 || REVIEW.length > 160) {
  throw new Error(`review is ${REVIEW.length} chars, gate wants 1-160`);
}
if (REVIEW.includes("\n") || REVIEW.trim() !== REVIEW) {
  throw new Error("review must be a single line with no surrounding whitespace");
}
if (REVIEW.split(/\s+/).length > 25) {
  throw new Error("review exceeds 25 words");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve our own location for reference only; output goes to the env dir.
const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, REVIEW, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the content is what matters.
}
