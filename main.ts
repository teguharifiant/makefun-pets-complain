// Pets Complain: One Line, One Laugh
// Writes a single-line complaint in a cat's voice to $MAKEFUN_OUTPUT_DIR/entry.txt
// (defaults to /output). Gate: UTF-8 text, 1-140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I blinked at him once, slowly, and now he tells everyone we're emotionally bonded.";

function main(): void {
  // Gate validation, mirroring the competition gate exactly.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry is ${chars.length} characters, must be 1-140`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate reads the file as UTF-8, so the in-memory string must survive
  // a UTF-8 round trip byte for byte.
  if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
    throw new Error("entry is not valid UTF-8 text");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${chars.length} characters to ${outPath}`);
}

main();
