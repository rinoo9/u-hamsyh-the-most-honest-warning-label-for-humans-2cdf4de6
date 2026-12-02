// The Most Honest Warning Label for Humans — make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Deterministic: writes one fixed line to /output/entry.txt (1-180 chars, at most 25 words).
import { mkdirSync, writeFileSync } from "node:fs";

// Named parts of the label, composed into one plain-text line.
const HEADER = "WARNING:";
const SUBJECT = "This human";
const SPEC_CLAUSES = [
  "not waterproof",
  "not rechargeable",
];
const PUNCH = "will say 'I'm fine' while actively falling apart.";

function composeLabel(): string {
  const specs = SPEC_CLAUSES.join(", ");
  return `${HEADER} ${SUBJECT} is ${specs}, and ${PUNCH}`;
}

const ENTRY = composeLabel();

const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
if (wordCount > 25) {
  throw new Error(`Entry has ${wordCount} words, over the 25-word limit.`);
}
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-180 char gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars (${wordCount} words) to /output/entry.txt`);
