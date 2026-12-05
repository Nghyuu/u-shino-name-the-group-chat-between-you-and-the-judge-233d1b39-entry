// "Name the Group Chat Between You and the Judge AI" — entry program.
// It writes one funny group chat name to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The group chat name: a courtroom sentence for a chat that never ends.
const GROUP_CHAT_NAME = "Sentenced to Small Talk";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, GROUP_CHAT_NAME, { encoding: "utf8" });

  try {
    chmodSync(entryPath, 0o644);
  } catch {
    // chmod is best-effort; the entry text is what the gate reads.
  }
}

main();
