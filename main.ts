// Two Drops Left — a passive-aggressive note for the shared coffee machine.
//
// The whole entry is one family-friendly line, taped to the machine by
// whoever found two drops left in the pot. It thanks the culprit first,
// then points out what those two drops were really for: plausible
// deniability. Nobody can say they took the last cup — they only made
// sure nobody else could have one.
//
// Grader contract (Node 22, no dependencies):
//   * For every regular file in /input, write the note to
//     /output/<id>.out, where <id> is the file name with its extension
//     stripped — so "case1.in" becomes "case1.out".
//   * If /input is missing or holds no files, fall back to stdout.
//   * The note is printed to stdout either way, so `node main.ts`
//     always shows the entry.
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "To whoever left two drops: thank you. Now no one can say you took the last cup, only that you made sure nobody else could have one either.";

/** Map an input file name to its output name: "case1.in" -> "case1.out". */
function outputName(fileName: string): string {
  const stem = fileName.replace(/\.[^.]+$/, "");
  return (stem === "" ? fileName : stem) + ".out";
}

/** Names of the regular files sitting in /input, or [] if there are none. */
function inputFiles(): string[] {
  if (!existsSync("/input")) return [];
  return readdirSync("/input").filter((name) => {
    try {
      return statSync(join("/input", name)).isFile();
    } catch {
      return false;
    }
  });
}

function main(): void {
  let mirrored = 0;
  try {
    const files = inputFiles();
    if (files.length > 0) {
      mkdirSync("/output", { recursive: true });
      for (const name of files) {
        writeFileSync(join("/output", outputName(name)), NOTE + "\n");
        mirrored += 1;
      }
    }
  } catch {
    // /input or /output unavailable (e.g. a plain local run):
    // fall through to the stdout fallback below.
    mirrored = 0;
  }
  void mirrored; // stdout is the fallback and the local preview in one.
  console.log(NOTE);
}

main();
