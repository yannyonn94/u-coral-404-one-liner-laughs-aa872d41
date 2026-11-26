[![One-Liner Laughs](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)
[![Rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/yannyonn94/u-coral-404-one-liner-laughs-aa872d41/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)
[![Reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/yannyonn94/u-coral-404-one-liner-laughs-aa872d41/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41)

# One-Liner Laughs

**Concept:** a smart speaker turns the tables on its owner — asked for a lullaby, it answers with the owner's own snoring, remixed, at 3 a.m. One specific scene, a clear setup with a surprise payoff, no wasted words (91 characters, 91 bytes — short on purpose: the judge says length for its own sake does not count, and a smaller text wins the tie-break).

**Entry (verbatim, 91 chars):**

> I asked my smart speaker for a lullaby; it played my snoring back at me, remixed, at 3 a.m.

## How it works

`main.ts` (Node 22, no dependencies) writes the single joke line to `/output/entry.txt`. It guards the 1–200 character gate itself and fails loudly if the line ever falls outside it.

## Files

- `main.ts` — entrypoint: writes the joke to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet

## Run locally

```sh
node main.ts
cat /output/entry.txt
```
