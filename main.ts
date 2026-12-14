// A tiny holiday, printed exactly the same way on every run.
// The output is a single short line: a name, then how to mark it today.
// Keeping it to one deterministic string makes the result easy to check:
// non-blank, comfortably inside the length limit, and nothing else written.
// The joke is the amnesty: everybody has a pen that is not really theirs,
// and the celebration costs nothing -- one quiet return, one small gift
// left behind for whoever reaches for a pen next and finds none.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Borrowed Pen Amnesty Day: quietly return one pen you swiped, no confession needed, and leave another for the next stranger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
