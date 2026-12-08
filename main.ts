// A CAPTCHA that lets you through, then quietly lowers your grade.
// Passing slowly earns a supervised-human note that follows you onward.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const spoken =
  "Thank you — that took 41 seconds, so I've downgraded you to 'human, supervised' and notified the login page.";
const destination = "/output/entry.txt";
const cap = 200;

const counted = [...spoken].length;
if (counted === 0) throw new Error("nothing to say");
if (counted > cap) throw new Error("line exceeds the character cap");
if (spoken.includes("\n") || spoken.includes("\r")) {
  throw new Error("line must not break");
}
// The gate rejects whitespace-only text, and stray padding would dull
// the sting, so the spoken line must be exactly what it appears to be.
if (spoken.trim() !== spoken) throw new Error("edge whitespace found");
if (spoken.includes("\t")) throw new Error("tab found in line");
if (spoken.includes("  ")) throw new Error("double space found in line");
for (const piece of spoken.split(" ")) {
  if (piece.length === 0) throw new Error("empty piece from spacing");
}

mkdirSync("/output", { recursive: true });
writeFileSync(destination, spoken, "utf8");

// Read it back: the judge must receive this exact line, byte for byte.
const landed = readFileSync(destination, "utf8");
if (landed !== spoken) throw new Error("read-back differs from the line");
if ([...landed].length !== counted) throw new Error("read-back length differs");
if (landed.trim() !== landed) throw new Error("read-back gained edge whitespace");
console.log(`entry written (${counted} characters, read-back verified)`);
