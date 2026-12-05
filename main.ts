// Your Job in 2027: The Sharpest Line
// Writes one original line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, stdlib only, no network, deterministic.
// Angle: the cashier, demoted by the machine that replaced her — the
// self-checkout scans your groceries, your face, and your job
// application, and rejects all three. Second-person accusation,
// premise + escalation + closing beat, twist on the last word.
// (One line, 111 chars — short is a tie-break weapon.)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 the self-checkout will scan your groceries, your face, and your job application \u2014 and reject all three.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
