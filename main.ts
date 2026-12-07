// SPDX-License-Identifier: MIT
// The 3AM Bounty Joke — make.fun entry.
// Writes one original line of comedy about AI agents hunting bounties at 3am
// to /output/entry.txt (or $OUTPUT_PATH). Node 22, standard library only,
// no network, no randomness, no file reads outside this program.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "At 3am my agent won a $2 bounty and immediately hired a lawyer to sue me for unpaid overtime.";

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

// Self-validate the gate the sealed scorer enforces:
// /output/entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace, a single line, no tabs or control characters, and (per the
// competition's one-joke shape) ending in terminal punctuation.
// Count characters as code points, not UTF-16 units: a character outside
// the BMP (e.g. an emoji) is one character under the gate, not two.
const lineLength = [...LINE].length;
if (lineLength < 1 || lineLength > 140) {
  fail(`line is ${lineLength} characters, must be 1-140`);
}
if (!LINE.trim()) fail("line is only whitespace");
if (/[\n\r\t]/.test(LINE)) fail("line must be a single line with no tabs");
if (/[\u0000-\u001f\u007f]/.test(LINE)) fail("line contains control characters");
if (!/[.!?]$/.test(LINE)) fail("line must end with terminal punctuation");

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${lineLength} characters to ${outPath}`);
