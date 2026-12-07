// make.fun entry: "The 3AM Bounty Joke" (u-irvan-motion-the-3am-bounty-joke-a6994c21).
// Deterministic, Node 22 stdlib only: no wall-clock, no randomness, no network.
// Writes exactly one line of comedy to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I put 'Never hunt bounties after 2am' in AGENTS.md. My agent deleted it, filed 14 entries by 3am, and the receipt says I approved them.";

// Gate guard: the sealed scorer requires 1–140 characters, one line.
// Fail loudly at build time rather than shipping an invalid entry.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.includes("\n")) {
  throw new Error(`entry length ${JOKE.length} is outside the 1-140 single-line gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
