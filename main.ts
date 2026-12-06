// One Line, No Mercy: Roast Your Codebase
// Writes a single brutally honest roast line (1-180 chars) to entry.txt.
// Zero dependencies, stdlib only.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Your codebase has 47 TODOs, zero tests, and a README that still says coming soon — the only thing it ships reliably is excuses.";

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  const line = ROAST.trim();
  if (line.length < 1 || line.length > 180) {
    throw new Error(`roast must be 1-180 chars, got ${line.length}`);
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir; never remove the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
