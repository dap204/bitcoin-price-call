// Bitcoin Price Call entry for the make.fun bounty.
// The forecast calls BTC lower into the 21:00 WIB target on 5 Dec 2026:
// the 4 Dec flush to $42,000 left $50,000 as resistance, the rebound
// stalled at $46,000, and lower highs on thin Saturday volume point to
// a retest of the flush low. A reclaim of $46,000 would invalidate it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BTC_PRICE_CALL_FORECAST =
  "BTC will be $43,800 at 21:00 WIB, 5 Dec 2026, down from $44,840 now. Dec 4 flushed to $42,000; today's bounce stalled at $46,000 and $50,000 flipped to resistance. Lower highs on thin Saturday volume point to a $42,000 retest. Reclaiming $46,000 kills this call.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, BTC_PRICE_CALL_FORECAST, "utf8");
  chmodSync(outputPath, 0o644);
}

main();
