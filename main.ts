// Boost X entry for make.fun: validate POSTS.json and copy it to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");
const parsed: unknown = JSON.parse(readFileSync(postsPath, "utf8"));
const posts = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post addresses");
}

const addressPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (const post of posts) {
  if (typeof post !== "string" || !addressPattern.test(post)) {
    throw new Error(`Not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`POSTS.json OK: ${posts.length} post(s) copied to ${outputDir}`);
