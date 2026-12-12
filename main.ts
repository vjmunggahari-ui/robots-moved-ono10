import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "The vacuum judges my crumbs, the kettle sighs at my third coffee, and my car drives me to the gym unasked — the robots didn't conquer us, they adopted us.";

const count = [...line].length;
if (count < 1 || count > 240 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`entry must be 1-240 chars, single line, non-blank; got ${count} chars`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== line) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry line");
}
