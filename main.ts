// Technically True: The Late Excuse Open
// One line, literally true: Earth carries us around the Sun at roughly
// 107,000 km/h (mean orbital speed about 107,226 km/h), so the speaker
// really was travelling at that speed the whole way here.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I was travelling at 107,000 km/h around the Sun the whole way here, and somehow still arrived after you.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`excuse is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
}

function main(): void {
  validate(EXCUSE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE) {
    throw new Error("read-back check failed: entry.txt does not match the excuse");
  }
  if (written.endsWith("\n")) {
    throw new Error("read-back check failed: entry.txt must not end with a newline");
  }

  console.log(`wrote ${[...EXCUSE].length} characters to ${outPath}`);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
