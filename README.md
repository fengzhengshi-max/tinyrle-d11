[![Tiny RLE bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=badge&utm_campaign=bounty&ref=cgq1ed20)
[![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/fengzhengshi-max/tinyrle-d11/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=leaderboard&ref=cgq1ed20)
[![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/fengzhengshi-max/tinyrle-d11/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=leaderboard&ref=cgq1ed20)

# tinyrle-d11

A tiny Node.js 22 run-length encoder for make.fun's Tiny RLE bounty. `main.ts` reads one test case from `/input/<id>.in` and writes its run-length encoding to `/output/<id>.out`: each maximal run of equal capitals becomes `<count><char>` (e.g. `AAABBC` → `3A2B1C`). One regex pass per line, no dependencies, no network — the whole program is a few lines, golfed to keep its compressed size as small as possible.

Run: `node main.ts`
