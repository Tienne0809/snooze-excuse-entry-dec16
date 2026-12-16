import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I hit snooze to attend a tiny funeral for the version of me who had no responsibilities yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
