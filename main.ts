import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "The vampire survived six plagues, three wars and one very angry mob, but one July noon in Benidorm nearly finished him — until SPF 50. Daylight, delivered.";

// Gate: the entry must be 1–199 characters, not only whitespace.
if (line.length < 1 || line.length > 199 || !line.trim()) {
  throw new Error(`entry length ${line.length} is outside the 1–199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
