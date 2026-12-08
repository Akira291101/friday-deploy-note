import fs from "node:fs";
import path from "node:path";

const outputDir = "/output";
const outputFile = path.join(outputDir, "entry.txt");
const content =
  "Deploying on Friday at 4:59 PM - because Monday deserves a plot twist.\n";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, content, "utf8");

console.log(`Wrote ${outputFile}`);
