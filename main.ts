import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "Bitcoin trades at $44,180 at 00:00 UTC on 8 December 2026 because the CME basis compressed to 4.1% annualized no longer covers the 5.3% funding leg, so cash-and-carry desks keep selling spot into the $45,000 strike and pin price just beneath it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call + "\n", "utf8");
console.log(call);
console.log(`chars=${call.length}`);
