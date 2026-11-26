import * as fs from "node:fs";
import * as path from "node:path";

// The agent's honest one-word confession when it is completely lost:
// not a polished status update ("recalculating"), but the small panicked
// blurt of a machine caught out mid-task — "halp". It is funny on its own,
// lands at a glance, and is not the first obvious word anyone would type.
const entry = "halp";

// Gate: the sealed scorer only accepts 1–99 characters, one word, not
// only whitespace. Refuse to write anything that would score 0.
if (entry.length < 1 || entry.length > 99 || !/\S/.test(entry) || /\s/.test(entry)) {
  throw new Error("entry must be a single word of 1-99 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(entry);
process.exit(0);
