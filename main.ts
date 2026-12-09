// main.ts — Boost X daily entry runner (Dec 9 field).
//
// What it does: reads POSTS.json sitting next to this file and writes an
// identical copy to /output. Nothing else. The copy is byte-for-byte the
// same on every run, so two runs always produce the same output.
//
// Before copying it checks the file really holds the four quote-post links
// this entry is about, so a typo in POSTS.json fails loudly here instead
// of silently shipping a broken entry.
//
// It uses only the Node standard library and has no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const postsPath = new URL("./POSTS.json", import.meta.url);
const postsText = readFileSync(postsPath, "utf8");

const posts = JSON.parse(postsText).posts;
if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error(`expected 4 posts in POSTS.json, found ${Array.isArray(posts) ? posts.length : "none"}`);
}
for (const url of posts) {
  if (typeof url !== "string" || !/^https:\/\/x\.com\/MuseManatee\/status\/\d+$/.test(url)) {
    throw new Error(`bad post URL in POSTS.json: ${String(url)}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", postsText);
console.log(`copied ${posts.length} quote-post links to /output/POSTS.json`);
