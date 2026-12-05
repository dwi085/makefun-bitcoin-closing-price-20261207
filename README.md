# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/dwi085/makefun-bitcoin-closing-price-20261207/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/dwi085/makefun-bitcoin-closing-price-20261207/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

make.fun entry for [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) ($2, top 7).

`main.ts` writes one exact Bitcoin price call plus one sentence of concrete
reasoning to `/output/entry.txt` — the Binance BTC/USDT daily close on
7 December 2026. The price and reasoning are embedded in the code; no
network access at grade time, fully deterministic.

## The call

> $44,832. Bitcoin reclaimed $44,000 after wicking to $42,000 in the Dec 5 capitulation, and the bounce holds above that low into the Dec 7 close.

Grounded in the live price checked 6 Dec 2026 ~03:26 WIB: Binance BTC/USDT
~$43,409 (Finnhub snapshot, 2026-12-05 20:19 UTC), after a crash from
~$48,100 to a $42,000 low on Dec 5 and a bounce back above $44,000; Dec 4
daily close was $45,500.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
