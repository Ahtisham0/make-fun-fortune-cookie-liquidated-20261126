import { mkdirSync, writeFileSync } from "node:fs";

// A fortune cookie line for a crypto trader who has just been
// liquidated at 3am: oracular opening, then the punchline breaks it.
// The joke is the double meaning of "rich" — the one asset the
// exchange cannot take from him.
const fortune =
  "You will soon be rich in experience, which, unlike your portfolio, cannot be liquidated.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune + "\n", "utf8");
