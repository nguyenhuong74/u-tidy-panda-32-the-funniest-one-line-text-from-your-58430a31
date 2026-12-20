// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
//
// Five original candidate lines, with self-review:
//
// 1. "Fifth snooze. Your meeting is now just a rumor, your feet still fear
//     the cold floor, and the blanket has officially won custody of you."
//     Review: Concrete morning details stacked in one deadpan report —
//     a meeting slipping away, bare feet vs. cold floor, and the blanket
//     as a custody winner. Sounds like a tired clock filing paperwork.
//     Strongest alarm-clock voice of the five.
//
// 2. "Last night you set me for 6:30 like a person with plans. This is
//     snooze five — the floor is cold, but unemployment is colder."
//     Review: The broken promise from last night lands well, and the
//     colder-than-the-floor closer is neat, but "unemployment" escalates
//     past one missed morning and the line feels a touch written.
//
// 3. "I have beeped, buzzed, and believed in you. The blanket is warm,
//     the tile is not, and your 9 a.m. is approaching like a debt."
//     Review: Good concrete contrast (warm blanket / cold tile) and the
//     debt simile is funny, but it reads more like a motivational poster
//     than a text from an exasperated clock after five snoozes.
//
// 4. "Snooze five: gym cancelled, shower optional, dignity pending. The
//     cold floor has been waiting longer than your boss will."
//     Review: Punchy list rhythm and a decent closer, yet it is closer
//     to a generic morning-routine joke; the clock itself has no stake.
//
// 5. "You promised 'just five more minutes' forty minutes ago. Even your
//     pillow is embarrassed, and it has seen everything."
//     Review: The forty-minutes math is the most specific gag here and
//     the pillow line is charming, but it lacks the blanket/floor/meeting
//     physical detail that makes a snooze feel real.
//
// Winner: candidate 1. It is the only one where every clause is a
// concrete, physical morning fact, and the custody metaphor gives the
// clock a deadpan, bureaucratic personality — exactly the voice of a
// device that has watched this happen five times in a row.
//
// Revision after the first test run (135 characters, valid but padded):
// cut the filler "just", "officially", and "of you", and swapped the
// opening period for a colon so it reads like a status report being
// texted. Same three concrete details — meeting, cold floor, blanket
// custody — now landing faster, with headroom under the 139 limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fifth snooze: your meeting is now a rumor, your feet still fear the cold floor, and the blanket has won custody.";

function main(): void {
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  if (LINE.length < 1 || LINE.length > 139) {
    throw new Error(`Entry must be 1-139 characters, got ${LINE.length}.`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
