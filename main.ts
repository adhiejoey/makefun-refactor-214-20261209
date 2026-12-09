// Small Refactor, 214 Files, One Line
// make.fun bounty u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
// Writes one single-line commit message to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Node stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: rename a variable (214 files, +18,204/-17,911, nothing broke, probably)";

if (line.length === 0 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
