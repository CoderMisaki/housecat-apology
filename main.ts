// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the cat's one-sentence apology to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry your keyboard is swimming in coffee, but you left a full cup on the warm spot my tail owns every morning, so I did what any manager would do and fired it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
