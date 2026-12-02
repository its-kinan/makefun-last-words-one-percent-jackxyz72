import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the dying battery's final line, spoken to
// its owner before the screen goes black. One line, plain text, no label.
const line =
  "I have 1% left and I'm spending it telling you the charger was in your bag the whole time.";

// Guard the sealed gate at runtime: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, a single line, not only white space. Fail loudly
// instead of writing an entry the judge would never see.
if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} chars, gate is 1-200`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
