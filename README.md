[![make.fun bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/fengzhengshi-max/tinyrle-d11/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/fengzhengshi-max/tinyrle-d11/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE

这是为 make.fun「最短 Node 22 run-length 编码」赏金写的参赛作品，`main.ts` 本身就是全部实现。
它读取 `/input` 里唯一的 `<id>.in`：首行是行数 T，之后每行是一串大写字母。
每行独立编码，连续相同的字母折叠成「次数+字母」，例如 `AAABBC` 变成 `3A2B1C`，跨行不续算。
编码结果逐行写到 `/output/<id>.out`；用 Node 22 直接运行 `main.ts` 即可，不需要安装任何依赖。
