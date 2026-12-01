import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — one line, 1–160 characters.
// The roast aims at AI's grandest promise and its cheapest punchline:
// it will replace your job, then immediately ask you to train your
// replacement for free. The reversal is the roast — the future of work
// still runs on unpaid labor, yours.
const LINE =
  "AI promised to replace your job, then asked you to train your replacement for free.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
