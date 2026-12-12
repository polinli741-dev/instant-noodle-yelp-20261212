// Your Instant Noodles' One-Line Yelp Review of Your Life Choices — make.fun entry.
// Writes the one-line review to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "★★☆☆☆ Third packet this week, boiled at 2am and eaten from yesterday's mug over a blank 9am assignment — he calls me his lifesaver, yet I'm the one with the expiry date.";

// The gate counts characters, so measure code points (the stars and the
// em dash are single code points) rather than UTF-16 code units.
const charCount = [...ENTRY].length;

if (ENTRY.includes("\n") || ENTRY.trim() === "" || charCount > 199) {
  console.error(`entry must be one non-blank line of 1-199 characters, got ${charCount}`);
  process.exit(1);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${charCount} chars to ${outPath}`);
