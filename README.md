# ETH Tomorrow: Sharpest Price Call Wins

[![ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/upinhuy/eth-tomorrow-sharpest-price-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/upinhuy/eth-tomorrow-sharpest-price-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

Entry for the make.fun bounty [ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0), submitted as [@ipinchan](https://make.fun/r/hv9zk8y5) (referral code `hv9zk8y5`).

## The call

**ETH bounces to $1,380–$1,420 tomorrow.**

## The thesis

Today's −17% flush to $1,243 was a liquidation cascade — $3.76B of positions wiped on Dec 4–5 — not spot distribution: forced sellers are exhausted, open interest is reset, and ETF outflows were only ~$155M. Sunday's thin liquidity amplifies the covering: with longs flushed, the marginal flow is shorts buying back into the weekend close, and $1,300 is the first magnet.

## Invalidation

Wrong if ETH closes below $1,243: a new low means real spot selling, not a flush.

## How to run

Requires Node 22 or later. The program writes the forecast to `<OUTPUT_DIR>/entry.txt` (default `/output`):

```sh
node main.ts
# or, to a directory of your choice:
OUTPUT_DIR=/tmp/out node main.ts
```

The entry is 492 characters of UTF-8 text, inside the competition gate of 1–600 characters. It uses only the Node standard library and makes no network access.
