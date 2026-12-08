// "Logged in as Dave" — office one-liner entry.
// The badge reader fails eleven times at 8:59, Security signs the narrator
// in under Dave's badge, and the day's obligations swap owners: the
// narrator inherits Dave's 9:00 meeting, Dave inherits lunch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REJECTIONS = 11;
const GATE = { min: 1, max: 280 };

const entryLine =
  "The badge reader rejected me 11 times at 8:59, so Security logged me in as Dave; I now attend Dave's 9:00, and Dave attends lunch.";

function assertGate(line: string): void {
  if (line.length < GATE.min || line.length > GATE.max) {
    throw new Error(`entry.txt must be ${GATE.min}-${GATE.max} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) throw new Error("entry.txt must not be only white space");
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be a single line");
}

function assertMechanism(line: string): void {
  const beats = [`${REJECTIONS} times`, "8:59", "Security logged me in as Dave", "9:00"];
  for (const beat of beats) {
    if (!line.includes(beat)) {
      throw new Error(`entry lost its quantified badge mechanism: missing ${beat}`);
    }
  }
  // The joke is a two-person consequence, not a solo complaint: the
  // narrator takes Dave's 9:00 and Dave takes lunch. Guard both halves.
  if (!line.includes("I now attend Dave's 9:00")) {
    throw new Error("entry lost the narrator's half of the swap");
  }
  if (!line.endsWith("Dave attends lunch.")) {
    throw new Error("entry must end on its quoted punch: 'Dave attends lunch.'");
  }
}

assertGate(entryLine);
assertMechanism(entryLine);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
