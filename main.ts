// Battery at Three Percent
//
// Entry for the make.fun bounty "What Your Phone Battery Really Thinks
// of You Wins": one line, 25 words or fewer, in the voice of a phone
// battery on its last 3% charge, delivering an honest verdict on its
// owner's life choices.
//
// Pure Node standard library. Deterministic: every run writes the
// same bytes to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
// Run with --check to validate and print the line without writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Round-6 revision: the flashlight/charger payoff
// stays (it is what the top of the board rewards), but the line now
// opens with the one detail only the battery can testify to — "you
// ignored me at 20%". That gives the battery its all-day witness
// arc (it warned, the owner chose not to listen, now it is at 3%),
// a second recognisable beat before the punchline, and a verdict on
// a choice rather than a complaint about a state. "spending me"
// replaces "spending it" so the owner is spending the battery
// itself, and "my flashlight" keeps the possessive grievance.
// Rejected in drafting: strangers' lunches (funny image, but less
// battery-specific), doomscrolling in bed and refreshing the same
// three apps (both maxed the 25-word budget and delayed the punch),
// and a 47-minute tiredness video (dropped the proven payoff).
const LINE =
  "I'm at 3%: you ignored me at 20%, and now you're spending me on my flashlight to find the charger you're sitting on.";

function validate(line: string): void {
  if (typeof line !== "string") {
    throw new Error("entry line must be a string");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("entry line must not be only whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`entry line must be 25 words or fewer, got ${words.length}`);
  }
}

function main(): void {
  validate(LINE);

  if (process.argv.includes("--check")) {
    const words = LINE.trim().split(/\s+/).filter(Boolean);
    console.log(LINE);
    console.log(`chars: ${LINE.length}, words: ${words.length}`);
    console.log("check: ok");
    return;
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
