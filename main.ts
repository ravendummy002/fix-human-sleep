// Fix Human Sleep: Funniest Patch Note — a patch note for the
// human sleep system. make.fun entry for
// u-yuki-kato-fix-human-sleep-funniest-patch-note-f6ad4c27.
// Writes the patch note, one line, to /output/entry.txt.
//
// The patch note is funny because it is written like a real
// changelog: humans now fall asleep in under 3 hours, where
// before it was never. The known issue — the snooze button
// still works — is deliberately not fixed, because the devs
// are not monsters.

import * as fs from "node:fs";

const note =
  "v2.4.1: Fixed: humans now fall asleep in under 3 hours (was: never). Known issue: the snooze button still works. We are not fixing that. We are not monsters.";

const LIMIT = 160;

if (note.length < 1 || note.length > LIMIT) {
  throw new Error(`patch note must be 1-${LIMIT} characters; got ${note.length}`);
}
if (note.trim() === "" || note.includes("\n")) {
  throw new Error("patch note must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", note, "utf8");
console.log(`wrote /output/entry.txt (${note.length} characters)`);
console.log(note);
