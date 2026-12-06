import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tighter cadence, an em dash for the punchline, and a sharper
// final image — the crisis lands as a grocery bill a family cannot pay.
const line =
  "In 2027, eggs cost $9.40 a dozen, queues spill into the car park, and a dad mutters: 'We came for milk — we're leaving with debt.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "output")
  : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
