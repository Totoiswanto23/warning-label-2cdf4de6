// warning-label-2cdf4de6
//
// A one-line safety warning label that should come printed on the box of a
// human being: the classic "I'm five minutes away" lie, told from bed,
// with no shoes on, and no intention of leaving.
//
// The program writes the label as a single line of plain text to
// <output-dir>/entry.txt, where the output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable (default: /output).
// The file is written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. It must satisfy the bounty gate:
//   - 1-180 characters, UTF-8 plain text
//   - a single line (no newline characters)
//   - at most 25 words
const ENTRY =
  "WARNING: This human says 'I'm five minutes away' while still in bed, with no shoes on, and no intention of leaving.";

// Resolve the output directory, as the grader sets it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: fail loudly instead of writing a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  console.error(`Entry must be 1-180 characters, got ${ENTRY.length}.`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("Entry must not be only whitespace.");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("Entry must be a single line.");
  process.exit(1);
}
const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
if (wordCount > 25) {
  console.error(`Entry must be at most 25 words, got ${wordCount}.`);
  process.exit(1);
}

// Create the output directory and write the line with no trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote entry.txt (${ENTRY.length} characters, ${wordCount} words).`);
