import { mkdirSync, writeFileSync } from "node:fs";

const holiday =
  "Second-Chance Sock Day: wear the mismatched pair proudly, forgive one small mess, and eat dessert first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", holiday + "\n", "utf8");
console.log(holiday);
