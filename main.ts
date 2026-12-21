import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One-armed shirt-button negotiation: the excuse, spoken to the alarm. */
const line =
  "Five more minutes, please — my left arm is still asleep under the pillow, and I won't start the day one-armed, negotiating with a shirt button.";

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`invalid entry line: ${line.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
