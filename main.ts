import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I hit snooze to attend a tiny funeral for the version of me who had no responsibilities yet.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;
const line = excuse.trim();

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
