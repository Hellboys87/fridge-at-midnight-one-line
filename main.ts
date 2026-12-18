import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened the fridge at midnight for water, but the leftovers had waited up — leaving empty-handed felt like ghosting them after a third date.";

function countSentences(text: string): number {
  const endings = text.match(/[.!?]+(?=\s|$)/g);
  return endings ? endings.length : 0;
}

function validateLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry line must not be only whitespace.");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Entry line must be 1-280 characters, got ${text.length}.`);
  }
  if (countSentences(text) !== 1) {
    throw new Error("Entry line must be exactly one sentence.");
  }
}

function main(): void {
  validateLine(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE, "utf8");
}

main();
