// The Funniest Gym Excuse — make.fun entry
// Competition: u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// The program writes exactly one line — the funniest excuse for skipping
// the gym today — to /output/entry.txt, where the sealed gate scorer reads
// it. The gate only accepts UTF-8 text of 1 to 200 characters that is not
// only whitespace, so the line is checked against every one of those rules
// here first, and nothing is written when any of them fails.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The gate's limits, straight from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Where the grader looks for the entry. An OUTPUT_PATH override exists so
// the program can be run locally without a sandbox /output directory.
const OUTPUT_PATH = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");

// One line, one breath, payoff on the last few words: the watch thinks the
// steps count, the fridge knows the truth.
function buildExcuse(): string {
  const watchPraise = "my smartwatch congratulated me on 12,000 steps";
  const guiltySecret = "11,000 of them were to the fridge";
  return (
    `Skipped the gym today — ${watchPraise}, ` +
    `and I didn't have the heart to tell it ${guiltySecret}.`
  );
}

function problemsWith(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    problems.push(`length ${chars} chars is outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("line spans more than one line");
  }
  return problems;
}

function main(): void {
  const excuse = buildExcuse();
  const problems = problemsWith(excuse);
  if (problems.length > 0) {
    throw new Error(`refusing to write an invalid entry: ${problems.join("; ")}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse, "utf8");
  console.log(`wrote ${[...excuse].length} characters to ${OUTPUT_PATH}`);
}

main();
