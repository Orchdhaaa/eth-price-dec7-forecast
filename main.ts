import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one short ETH forecast for the close of Dec 7, 2026.
// Call: $1,385. Grounded in live prices checked Dec 5, 2026 ~17:16 UTC:
// ETH at $1,310 (CoinGecko, -15.6% in 24h; Coinbase spot $1,302), after a
// 24% three-day flush from $1,676 to a $1,281 low. A 38% retracement of the
// $1,551-$1,281 drop lands at $1,385; broken $1,400-$1,550 support caps it.
const ENTRY =
  "ETH closes Dec 7 at $1,385. After a 24% three-day flush to $1,281, forced sellers are exhausted and shorts are covering into thin weekend liquidity — the same flush-then-bounce that lifted BTC 3% off its Dec 3 low. A 38% retracement of the $1,551–$1,281 drop lands at $1,385, capped by broken $1,400–$1,550 support. Wrong on a daily close under $1,280.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer only accepts 1 to 600 characters: refuse to emit an
// invalid entry rather than silently shipping one the judge never sees.
if (ENTRY.length < 1 || ENTRY.length > 600) {
  console.error(`Entry is ${ENTRY.length} characters; the limit is 1 to 600.`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
