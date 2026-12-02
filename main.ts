import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI =
  "Sorry I missed standup — my dog ate my laptop charger, then my laptop, then, out of professional courtesy, my calendar invite.";

// The gate only accepts 1-180 characters of real text, so refuse to emit
// anything outside it rather than submit an invalid line.
if (ALIBI.length < 1 || ALIBI.length > 180 || ALIBI.trim().length === 0) {
  throw new Error(`alibi is ${ALIBI.length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
