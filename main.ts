// ETH Tomorrow: Sharpest Price Call Wins
// Writes the forecast entry to <OUTPUT_DIR>/entry.txt (default /output).
// Node 22 standard library only; no network access.
//
// The entry is a single sharp view, argued at full strength:
//   Call:        ETH bounces to $1,380-$1,420 tomorrow.
//   Mechanism:   the Dec 4-5 flush to $1,243 was a liquidation cascade
//                ($3.76B of positions wiped), not spot distribution, so
//                forced sellers are exhausted, open interest is reset, and
//                Sunday's thin liquidity amplifies short covering into the
//                weekend close, with $1,300 the first magnet.
//   Invalidation: a close below $1,243 means real spot selling, not a flush.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH bounces to $1,380–$1,420 tomorrow. Today's −17% flush to $1,243 was a liquidation cascade — $3.76B of positions wiped on Dec 4–5 — not spot distribution: forced sellers are exhausted, open interest is reset, and ETF outflows were only ~$155M. Sunday's thin liquidity amplifies the covering: with longs flushed, the marginal flow is shorts buying back into the weekend close, and $1,300 is the first magnet. Wrong if ETH closes below $1,243: a new low means real spot selling, not a flush.";

// Gate: the entry must be UTF-8 text of 1 to 600 characters, not only
// whitespace. Fail loudly instead of writing an entry the gate refuses.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${ENTRY.length} characters; the gate requires 1-600`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
