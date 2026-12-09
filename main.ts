// main.ts — Boost X daily entry runner (Dec 9 field).
//
// What it does: reads POSTS.json sitting next to this file and writes an
// identical copy to /output. Nothing else. The copy is byte-for-byte the
// same on every run, so two runs always produce the same output.
//
// It uses only the Node standard library and has no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const postsPath = new URL("./POSTS.json", import.meta.url);
const postsText = readFileSync(postsPath, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", postsText);
