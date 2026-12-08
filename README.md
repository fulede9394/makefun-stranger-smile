# One sentence that makes a stranger smile

[![make.fun](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/fulede9394/makefun-stranger-smile/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/fulede9394/makefun-stranger-smile/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

A one-shot, fully deterministic sentence: a compliment for a stranger,
delivered by their dog.

## The entry

> Your dog told me to tell you that you're doing great, and honestly, the dog has never lied to me.

The warmth is borrowed from the dog, the wit is in the deadpan
testimonial — a stranger hears it and smiles because the messenger
is unimpeachable.

## How to run

```sh
node main.ts
```

It writes the entry (one sentence) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the sentence from two clauses,
  validates it (1–280 chars, exactly one sentence, no links or wallet
  addresses), and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
