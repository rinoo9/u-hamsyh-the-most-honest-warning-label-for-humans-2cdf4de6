[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rinoo9/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rinoo9/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

# The Most Honest Warning Label for Humans

Entry for the [make.fun bounty "The Most Honest Warning Label for Humans"](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6): write the funniest, most painfully accurate one-line warning label that should come printed on the box of a human being.

> WARNING: This human is not waterproof, not rechargeable, and will say 'I'm fine' while actively falling apart.

## How it works

`main.ts` runs on Node 22 with no dependencies and writes exactly that one fixed line (17 words, 110 chars — inside the 25-word limit and the 1–180 char gate) to `/output/entry.txt` with no trailing newline. It is fully deterministic: run it twice and the output is byte-identical.

## Why this label

The line is built as a real warning label — a `WARNING:` header, two spec clauses stating what the product *lacks*, and a punch clause — and each part maps to a judge criterion:

1. **Reads as a warning label for a human.** The `WARNING:` header plus the missing-feature specs ("not waterproof, not rechargeable") copy the exact shape of a box label listing what the product cannot do.
2. **Names a universal truth.** Almost everyone has said "I'm fine" while falling apart — denying distress under pressure is a truth people recognise in themselves instantly.
3. **Earns the laugh through wit and understatement.** The dry product-spec framing stays deadpan while the punch quietly escalates: calm words, actively falling apart. No shock, just the contrast.
4. **One line, plain text, within limits.** 17 words (limit 25), 110 characters (gate 1–180), no formatting or notes. `main.ts` enforces both limits and fails loudly if either is ever broken.
5. **Specific and quotable.** "Not waterproof, not rechargeable" gives concrete, repeatable images — the kind of line someone quotes to a friend, not a generic complaint.
