// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// Writes one exact Bitcoin price call plus one sentence of concrete
// reasoning to /output/entry.txt. The price and the reasoning are embedded
// in this file: no network access at grade time, fully deterministic.
//
// Price grounding (checked 6 Dec 2026 ~03:26 WIB, live web search):
// - Binance BTC/USDT ~$43,409 at 2026-12-05 20:19 UTC (Finnhub, Binance
//   BTC/USDT quote snapshot).
// - Dec 5 session: crashed from ~$48,100 to a $42,000 low (~$41,690 on
//   CoinGlass), then bounced back above $44,000; Dec 4 daily close $45,500
//   (open $52,853, low $42,000). Fear & Greed index at 2, lowest ever;
//   over $6B liquidated in the 48h drop from ~$60,000.
// Call: a modest continuation of the bounce off the $42,000 capitulation
// low, holding the reclaimed $44,000 level into the Dec 7 daily close.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,832. Bitcoin reclaimed $44,000 after wicking to $42,000 in the Dec 5 capitulation, and the bounce holds above that low into the Dec 7 close.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Gate: entry must be UTF-8 text of 1 to 240 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-240 gate`);
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
