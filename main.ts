/*
 * Guilt-Tripping the Alarm After 1,093 Snoozes
 *
 * The excuse turns the tables on the alarm clock: after more than a
 * thousand snoozes, the speaker pleads for five more minutes by
 * pointing out that the alarm has never once asked how they slept.
 * The specific count makes the guilt trip feel oddly personal.
 * It is not really about sleep — it is about being cared for.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Five more minutes, please — I've hit snooze on you 1,093 times, and you've never once asked how I slept.";

if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("Entry must stay on a single line.");
}

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`Entry length must be 1-200 characters, got ${excuse.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
