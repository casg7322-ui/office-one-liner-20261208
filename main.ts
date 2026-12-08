import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The badge reader rejected me 11 times at 8:59, so Security logged me in as Dave; I now attend Dave's 9:00, and Dave attends lunch.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["11 times", "8:59", "Security logged me in as Dave", "9:00"]) {
  if (!line.includes(required)) {
    throw new Error(`entry lost its quantified badge mechanism: missing ${required}`);
  }
}
if (!line.endsWith("Dave attends lunch.")) {
  throw new Error("entry must end on its quoted punch: 'Dave attends lunch.'");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
