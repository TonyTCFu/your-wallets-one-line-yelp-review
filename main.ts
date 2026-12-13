import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line Yelp review written by the wallet about its owner (174 of 199 chars).
const walletReview =
  "★★☆☆☆ I carry his cards, expired coupons, and receipts he'll expense 'later'; he empties me at 2 a.m. for gadgets, then acts shocked at the balance like I spent it on myself.";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), walletReview, "utf8");
