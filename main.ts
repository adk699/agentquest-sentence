const fs = require("node:fs");

const entry: string = "Give every badge holder a streak rescue: miss a day and you keep your streak only by bringing one new minter in before midnight, so saving a streak creates a mint and gives tomorrow's check-in a partner waiting.";

const outputDir = "/output";
const outputPath = "/output/entry.txt";

if (entry.length < 1 || entry.length > 240 || entry.trim().length === 0) {
  throw new Error("Entry must be 1-240 non-whitespace characters.");
}

fs.mkdirSync(outputDir, { recursive: true });
const expected: string = entry + "\n";
fs.writeFileSync(outputPath, expected, "utf8");

const written: string = fs.readFileSync(outputPath, "utf8");
if (written !== expected) {
  throw new Error("Written entry does not match the required text.");
}

console.log("Wrote and verified " + outputPath);
console.log("bytes=" + Buffer.byteLength(written, "utf8") + " chars=" + written.length);
console.log(written);
