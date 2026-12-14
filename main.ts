// Your Fridge Light Saw Everything at 3 A.M. — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — the light
// speaks, leftover + mumbled excuse + breakfast blame, turn in last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I saw it all: the last lasagna, eaten cold over the sink — 'so it doesn't go to waste' — and at breakfast he'll blame the dog, who can't even open me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
