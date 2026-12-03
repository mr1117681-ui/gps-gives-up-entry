// Where the GPS Finally Gives Up — writes the one-liner to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You have arrived at your destination, Dave. It is a cornfield, and I am done pretending this was ever the plan.";

// The gate allows 1–200 UTF-8 characters; fail loudly instead of shipping an invalid entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
