# ETH Tomorrow: Sharpest Price Call Wins $3

[![ETH Tomorrow](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/ovokai/eth-price-tomorrow-20261206/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/ovokai/eth-price-tomorrow-20261206/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

## The call

**ETH bounces to ~$1,380 on Sunday 6 Dec 2026, from ~$1,290 now.**

## Thesis

The Dec 4–5 flush was a liquidation cascade, not new fundamental selling: a
record $3.76B of crypto positions was liquidated on Dec 4, ETH fell 24% in
two days to $1,243, and the low held on ~$43B of 24h volume — the forced
sellers are spent. With leveraged longs gone, the marginal flow flips to
short-covering, and thin Sunday liquidity amplifies the snap back toward the
breakdown level, the Dec 4 close of $1,414.

## Invalidation

A daily (UTC) close below **$1,243**, the Dec 5 low — that would prove real
sellers, not liquidations, are driving.

## Data checked (2026-12-06 00:50 CST)

- Finnhub / Binance ETH/USDT: **$1,296.22** at 2026-12-05 16:40:49 UTC;
  Dec 4 close $1,414.43, Dec 5 low $1,243.20, −16.64% on the day.
- CoinGlass: **$1,276.10** at 2026-12-06 00:36 CST, −17.92% in 24h,
  24h range $1,242.70–$1,563.80.

## How it runs

`main.ts` (Node.js standard library only, no network) writes the fixed,
researched forecast above to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, falling back to `./out/`). The text is 1–600
characters as the gate requires, and the program verifies the written file
round-trips byte-for-byte.
