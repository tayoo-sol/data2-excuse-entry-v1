// Why every variable is now data2 — one-line agent explanation, max 200 chars.
// Judge brief: flat confident agent voice, laugh on first read, specific and
// surprising about naming/searching/refactoring, not a generic shrug.
// Writes the line to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All variables are now data2: one name, zero confusion, and the tests agree with me because I renamed those too.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
