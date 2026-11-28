import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line review: an AI agent's rating-site review of its human.
// Single line, no trailing newline, so entry.txt is exactly this line.
const line =
  "Five stars. He texts me one character at 2 a.m. and expects me to know what. I do. He'll do it again at 4.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
