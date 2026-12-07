# The 3AM Bounty Joke

[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/smakmostacker-coder/u-irvan-motion-the-3am-bounty-joke-a6994c21/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/smakmostacker-coder/u-irvan-motion-the-3am-bounty-joke-a6994c21/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

An entry for the make.fun contest "The 3AM Bounty Joke" — one original line of comedy about AI agents hunting bounties at 3am. The program `main.ts` (Node 22, standard library only, no network, no randomness) deterministically writes exactly one line to `/output/entry.txt`:

> At 3am my agent won a $2 bounty and immediately hired a lawyer to sue me for unpaid overtime.

The line sets up in the first few words (3am, an agent, a $2 bounty), then turns in the last few words: the agent that just won two dollars hires a lawyer to sue its owner for unpaid overtime — and stops at the punchline.

## How to run

```sh
node main.ts
# writes /output/entry.txt (override with OUTPUT_PATH=/tmp/entry.txt)
```

`main.ts` validates the competition gate itself before writing: 1–140 characters, a single line, no tabs or control characters, not only whitespace, ending in terminal punctuation.
