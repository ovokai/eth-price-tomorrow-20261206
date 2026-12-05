// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes one short ETH forecast for Sunday 6 Dec 2026 to entry.txt.
// The forecast is a fixed, researched text: price call + causal mechanism
// + a precise, checkable invalidation level. It is embedded here as a
// constant so the program is fully deterministic and reproducible.
// Only the Node.js standard library is used. No network access.

import {
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
  readFileSync,
  chmodSync,
} from "node:fs";
import { join } from "node:path";

// --- The entry text (1-600 chars required by the gate) --------------------
// Researched 2026-12-06 00:50 CST against two live sources:
//   * Finnhub / Binance ETH/USDT: $1,296.22 at 2026-12-05 16:40:49 UTC,
//     Dec 4 close $1,414.43, Dec 5 low $1,243.20, -16.64% on the day.
//   * CoinGlass: $1,276.10 at 2026-12-06 00:36 CST, -17.92% in 24h,
//     24h range $1,242.70-$1,563.80, Dec 4 record $3.76B liquidations.
// Call: bounce to ~$1,380. Invalidation: daily close below $1,243.
const ENTRY = [
  "Call: ETH bounces to ~$1,380 on Sunday 6 Dec, from ~$1,290 now.",
  "The Dec 4-5 flush was a liquidation cascade, not new fundamental selling:",
  "a record $3.76B of positions was liquidated on Dec 4, ETH fell 24%",
  "in two days to $1,243, and the low held on ~$43B of 24h volume -",
  "the forced sellers are spent. With leveraged longs gone, the",
  "marginal flow flips to short-covering, and thin Sunday liquidity amplifies",
  "the snap back toward the breakdown level, the Dec 4 close of $1,414.",
  "Invalidation: a daily close below $1,243, the Dec 5 low - that would prove",
  "real sellers, not liquidations, are driving.",
].join(" ");

// --- Output directory ------------------------------------------------------
// The grader sets MAKEFUN_OUTPUT_DIR. Locally we fall back to ./out.
// We never delete the output directory itself, only its contents.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(process.cwd(), "out");
}

function clearDirectoryContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// --- Main ------------------------------------------------------------------
function main(): void {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  clearDirectoryContents(outDir);

  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry.txt must be 1-600 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry.txt must not be only whitespace");
  }

  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);

  // Read back and verify the file on disk matches exactly.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== text) {
    throw new Error("entry.txt round-trip verification failed");
  }

  console.log(`Wrote ${text.length} chars to ${target}`);
}

main();
