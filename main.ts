// Entry program for "Bitcoin Prediction Price Tomorrow"
// (u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe).
//
// The entry is one short forecast: a specific Bitcoin price in
// US dollars for the close of 6 December 2026, the day after
// entries close, plus a sentence or two of reasoning behind it.
// The grader runs this program and reads the text it writes to
// entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: "buyers defended $51,800" names the actor at the
// level instead of the vague "held", and "$55,000 breakdown level"
// says why that target matters — it is the level the flush broke
// down from, so a bounce back toward it is the natural first leg.
// The invalidation stays explicit: a daily close under $50,855
// proves the call wrong, without turning the call into a hedge.
export const ENTRY_LINE =
  "Bitcoin closes 6 December at $54,250. Today's flush to $50,855 cleared leveraged longs and reset funding, while buyers defended $51,800; that washout plus short-covering lifts price back toward the $55,000 breakdown level. Wrong if $50,855 breaks on a daily close.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 280 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 280 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
