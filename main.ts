// houseplant-review-line — a performance review, written by the plant
//
// Bounty: your houseplant writes your performance review, in one line.
//
// The joke works because the plant has genuinely seen the whole year.
// It watched the light move across the room and got carried after it,
// pot by pot, season by season — real effort, faithfully delivered.
// It also noticed the other pattern: every repot was announced like a
// promotion, a bigger office, a fresh start, while below the soil the
// roots were quietly filing the paperwork to leave. Praise first, then
// the development area, exactly the way a real review buries the part
// that matters in the second half of the sentence.
//
// So the code does the least it can do well: guard the confirmed line
// byte for byte, check it fits the limit, and write it where the
// checker will look. No embellishment — the plant already edited it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const LINE =
  "Exceeds expectations in chasing seasonal light on my behalf; development area: treating every repot as a promotion while my roots quietly request a transfer.";

function check(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) problems.push("line is empty");
  if (line.length > LIMIT) {
    problems.push(`line is ${line.length} characters, limit is ${LIMIT}`);
  }
  if (/[\r\n]/.test(line)) problems.push("line contains a line break");
  if (line !== line.trim()) problems.push("line has leading/trailing whitespace");
  if (line.includes("  ")) problems.push("line contains a double space");
  if (line.includes("\t")) problems.push("line contains a tab");
  if (!/^[\x20-\x7E]+$/.test(line)) {
    problems.push("line contains characters outside printable ASCII");
  }

  return problems;
}

function main(): void {
  const problems = check(LINE);
  if (problems.length > 0) {
    console.error("Entry failed validation:");
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");

  // Read it back: the checker grades the file, not our intentions.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE + "\n") {
    console.error("Entry on disk does not match the confirmed line.");
    process.exit(1);
  }

  console.log(`Wrote ${outPath}`);
  console.log(`${LINE.length}/${LIMIT} characters, ${LINE.split(" ").length} words, single line`);
  console.log(LINE);
}

main();
