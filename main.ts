import fs from "node:fs";
import path from "node:path";

// One original funny sentence, at most 140 characters, spoken by a phone
// whose battery has just hit 3%: a concrete emergency (the boarding pass
// trapped inside it) with the twist saved for the last words.
const entry =
  "Screenshot the boarding pass now. In four minutes I'll be a $900 coaster, and it's coming down with me.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 140) {
    problems.push(`must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  if (!/\bI\b|I'll|I'm/.test(line)) problems.push("must speak as the phone, in first person");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (/!{2,}|\?{2,}/.test(line)) problems.push("must not repeat terminal punctuation");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 140`);
