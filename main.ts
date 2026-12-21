import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Guilt-tripping the alarm after 1,093 snoozes: the excuse, spoken to the alarm.
   Changed hinge for v2: a counted history and a guilt trip, not a numb arm. */
const line =
  "Five more minutes, please — I've hit snooze on you 1,093 times, and you've never once asked how I slept.";

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`invalid entry line: ${line.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
