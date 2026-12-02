const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = "Vampire, buy sunscreen for the 9 a.m. DMV line: your license expires today, and “I’ve been 27 since the Renaissance” won’t count as proof of age.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
