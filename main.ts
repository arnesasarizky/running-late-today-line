import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "I'm late because my neighbor's toddler escaped in a dinosaur costume, and as the nearest adult I was legally required to be chased for two blocks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText);
process.stdout.write(entryText + "\n");
