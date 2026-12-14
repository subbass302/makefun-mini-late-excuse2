// Entry for "The Funniest One-Line Excuse for Being Late" (make.fun).
// Writes one line (at most 140 characters) to /output/entry.txt: three
// small conspirators, each with a speaking part, explain the delay.
import { mkdirSync, writeFileSync } from "node:fs";

const LATE_EXCUSE_LINE = `My calendar said "leave at 8," my keys said "not without a treasure hunt," and my cat sat on the only shoe that matched.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LATE_EXCUSE_LINE, "utf8");
