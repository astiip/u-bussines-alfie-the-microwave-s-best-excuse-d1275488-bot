// The Microwave's Best Excuse — make.fun entry.
// Writes one original line to /output/entry.txt: the excuse a microwave
// gives when it has stopped heating food but keeps spinning.
// The joke: the appliance is proud of everything except the one job it
// has. It spun, it beeped, it performed — and the soup is still cold.
// So it rebrands itself, with total confidence, as a plate warmer
// with commitment issues. Flat, self-satisfied, in the microwave's
// own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line, exactly as chosen — 133 characters, one line, inside the
// competition gate of 1–280 UTF-8 characters (counted in Python and
// verified byte-for-byte against /output/entry.txt after a local run).
const LINE =
  "I spun for three minutes, I beeped with pride, and your soup is still cold — at this point I'm a plate warmer with commitment issues.";

const MAX_CHARS = 280;

function checkLine(line: string): void {
  if (line.trim() === "") {
    throw new Error("refusing to write a blank entry");
  }
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(`line is ${[...line].length} chars, limit is 1-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry has to stay on one line");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
  if (!line.endsWith(".")) {
    throw new Error("line must end with a full stop");
  }
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("line must be tightly worded: no edge or double spaces");
  }
  // Brief guard: the line must be the microwave itself making its excuse
  // — it names its own spinning and its plate-warmer rebrand, so the
  // entry can never drift into a caption or a description of one.
  if (!/spun/i.test(line) || !/plate warmer/i.test(line)) {
    throw new Error("line must be the microwave itself excusing its cold soup");
  }
}

checkLine(LINE);
mkdirSync(OUT_DIR, { recursive: true });
const entryFile = join(OUT_DIR, "entry.txt");
writeFileSync(entryFile, LINE, "utf8");

// Read-back check: the file on disk must be byte-for-byte the line
// the gate checks approved, so a partial or altered write fails loudly
// instead of shipping a wrong entry.
const written = readFileSync(entryFile, "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: /output/entry.txt is not the entry line.");
}
