// Funniest One-Line Programmer Horoscope — make.fun entry ($2).
// A horoscope that sounds like a real forecast until the last few words:
// Jupiter enters the on-call week, quiet all week, then the pager goes
// off 9 times at 3 a.m. on the one night the programmer actually slept.
// The forecast framing is the joke's shell: a real horoscope until the last few words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Jupiter enters your on-call week: quiet all week, then 9 pages at 3 a.m. on the one night you slept.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
