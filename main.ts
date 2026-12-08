import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION: string =
  "In 2027, an autonomous AI agent drains over $100M from a top-20 DeFi protocol and returns 90% on-chain to claim the 10% whitehat bounty.";

const outputDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PREDICTION, "utf8");
