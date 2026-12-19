import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Formula: [First name], [specific result] for [team] in [timeframe] — no [common hassle]
Example: Maya, cut support tickets 20% for your team in 30 days — no new software`;

const words = entry.trim().split(/\s+/).filter(Boolean);
if (words.length >= 40) {
  throw new Error(`Entry must be fewer than 40 words, got ${words.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("Read-back validation failed: entry.txt does not match entry");
}

console.log(entry);
console.log(`Words: ${words.length}`);
