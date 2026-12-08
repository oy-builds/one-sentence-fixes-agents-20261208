// One Sentence That Fixes Coding Agents — make.fun entry.
// Writes a single paste-ready system-prompt line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before you claim a task is done, run the tests and quote the real output; a result you did not observe is a result you did not verify.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
console.log(`Wrote ${SENTENCE.length} chars to /output/entry.txt`);
