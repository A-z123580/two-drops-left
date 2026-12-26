import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Thank you for leaving exactly two drops in the shared coffee pot — just enough to prove coffee existed, and just little enough that I get to rinse it and brew a fresh pot.";

// Unconditionally write the entry file; never let a filesystem error
// prevent the stdout line below.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Swallow errors: stdout is the fallback channel.
}

// Mirror every regular file in /input to /output/<name>.out.
try {
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/input").sort()) {
    try {
      const source = join("/input", name);
      if (!statSync(source).isFile()) continue;
      writeFileSync(join("/output", name + ".out"), readFileSync(source));
    } catch {
      // Skip unreadable entries, keep mirroring the rest.
    }
  }
} catch {
  // No /input directory is fine.
}

console.log(line);
