// Alarm Clock After the Fifth Snooze — make.fun entry.
//
// By the fifth snooze the alarm has stopped being a device and
// become an employee who has been overruled four times. So the text
// is not a wake-up call; it is a resignation letter. That register
// shift is the joke: the clock speaks like a worker who has filed
// the paperwork, named its replacement, and washed its hands of the
// consequences it was hired to prevent.
//
// "Effective immediately" gives it the cold formality of an HR
// email arriving at the worst possible moment, and handing the job
// to the consequences makes the sleeper the only person left
// responsible for being late. The program writes the text to
// /output/entry.txt, checks the gate in code, and verifies the file
// round-trips, so the resignation reaches the judge exactly as
// sent, five snoozes deep and entirely without regret.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "This is my resignation, effective immediately: " +
  "the consequences can wake you up from now on.";

// Gate: UTF-8 text of 1 to 139 characters, not only white space.
if (entry.length < 1 || entry.length > 139) {
  throw new Error("Entry must be 1-139 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence, formally tendered: a second one would sound like
// the clock was open to negotiation, and it is not.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
