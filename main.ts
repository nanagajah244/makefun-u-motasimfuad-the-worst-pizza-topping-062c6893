// The Worst Pizza Topping — entry program.
//
// Writes one funny line pitching a terrible pizza topping to
// /output/entry.txt. Deterministic: the entry is a compile-time constant,
// no input, no randomness, no network, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a topping that isn't food at all — the paperwork around the
// pizza. Every topping itemised, nothing actually on it, and somehow the
// total is still $47. The joke lands on the turn: you pay for a list, not
// a pizza, and the bill is the punchline.
const PITCH_LINE =
  "Introducing the Receipt Pizza: every topping itemised, nothing actually on it, and the total still somehow $47.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH_LINE, "utf8");
