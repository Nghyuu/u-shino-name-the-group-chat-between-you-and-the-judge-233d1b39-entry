import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The group chat name: the judge has been "typing" its verdict forever.
// One line, no trailing newline, well under the 140-character limit.
const chatName = "The Judge Is Typing… (Since Tuesday)";

if (chatName.length < 1 || chatName.length > 140) {
  throw new Error(`chat name must be 1-140 characters, got ${chatName.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, chatName, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // The file is already written; a chmod failure must not lose the entry.
}
