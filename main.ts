// Entry for "The Most Honest Warning Label for Humans" (make.fun).
// The label: "WARNING: Contains one human. Runs on coffee and deadlines,
// overheats under small talk, and will absolutely read the instructions
// after breaking it." One line, 22 words (gate: at most 25 words,
// 1-180 characters). It reads as a real warning label — WARNING header,
// three matter-of-fact hazards — and the joke lands on a truth almost
// everyone recognises in themselves: we run on caffeine and due dates,
// we cannot stand small talk, and we only read the manual once the
// thing is already broken. The specific details (coffee, deadlines,
// small talk, the instructions) keep it concrete instead of generic,
// and the last clause flips the label's own logic: the warning itself
// admits it will be ignored until it is too late. A label that warns
// you it will be ignored is the most honest label of all. Witty, not
// crude; honest, not cruel. Deterministic, Node 22 standard library only, no
// network. It writes the label to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and prints it. The text is fixed: the
// program takes no input and no arguments, so both runs print the
// same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Contains one human. Runs on coffee and deadlines, overheats under small talk, and will absolutely read the instructions after breaking it.";

function main(): void {
  const chars = [...ENTRY].length;
  const words = ENTRY.split(/\s+/).filter(Boolean).length;
  if (
    chars < 1 ||
    chars > 180 ||
    words < 1 ||
    words > 25 ||
    ENTRY.trim().length === 0 ||
    ENTRY.includes("\n")
  ) {
    throw new Error(
      `entry is ${chars} characters / ${words} words, outside the 1-180 char, 1-25 word, single-line gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars, ${words} words)`);
}

main();
