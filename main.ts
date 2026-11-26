import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Sorry, I thought you said 'buy milk' — I have ordered a goat. It arrives Tuesday.";

// Gate: /output/entry.txt must be 1–140 chars, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry fails gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
