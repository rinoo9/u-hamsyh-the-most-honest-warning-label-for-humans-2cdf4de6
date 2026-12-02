// The Most Honest Warning Label for Humans — make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Deterministic: writes one fixed line to /output/entry.txt (1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "WARNING: This human is not waterproof, not rechargeable, and will say 'I'm fine' while actively falling apart.";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-180 char gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
