import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Fresh Sweep #24 line: a toolbox wedged in the doors for six years,
// a stop between floors, and the toolbox finally made to wait.
// Revision: cut the setup clause, start inside the ledger (recovery diff).
const entry =
  "For six years Mr. Ade has wedged my doors with his toolbox to chat on 7; I stopped between 6 and 7 today and let the toolbox wait. Silently.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
const words = entry.replace(/\./g, "").split(/\s+/);
if (words[words.length - 1] !== "Silently") {
  console.error("punch check failed: hammer is not the final word");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
