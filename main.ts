// What Your Rice Cooker Has Been Waiting to Say
// A program that writes the single line the rice cooker on the counter
// has been holding in for years, to /output/entry.txt.
//
// The line is assembled from its parts so the voice stays deliberate:
// the years of service first, then the one grievance only this machine
// would have, with the turn saved for the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const SERVICE = "Six years I've clicked, steamed, and kept your rice warm";
const GRIEVANCE =
  "you still lift my lid halfway through to ask if I'm done yet.";

function buildLine(service: string, grievance: string): string {
  // One sentence of patience, one of complaint, joined with an em dash
  // so the turn lands at the very end.
  const line = `${service} — and ${grievance}`;
  const cleaned = line.replace(/\s+/g, " ").trim();
  // The gate requires 1 to 140 characters of UTF-8 text.
  if (cleaned.length < 1 || cleaned.length > 140) {
    throw new Error(`entry is ${cleaned.length} characters, must be 1-140`);
  }
  return cleaned;
}

const LINE = buildLine(SERVICE, GRIEVANCE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
