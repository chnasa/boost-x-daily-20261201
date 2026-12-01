import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message) {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "POSTS.json");

let raw;
try {
  raw = readFileSync(inputPath);
} catch {
  fail("cannot read POSTS.json");
}

let data;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts = data.posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail('"posts" must contain between 1 and 4 URLs');
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/([0-9]+)$/;
// Pool floor from the bounty kit: quoted posts must be @makefunai posts
// with an id at or above this floor, so entries only cover the current
// bounty window. X status ids (~2.1e18) exceed Number.MAX_SAFE_INTEGER,
// so the comparison must use BigInt.
const poolFloor = 2127044154693984262n;
const seen = new Set();
for (const post of posts) {
  const match = typeof post === "string" ? pattern.exec(post) : null;
  if (!match) {
    fail(`invalid post URL: ${String(post)}`);
  }
  if (BigInt(match[2]) < poolFloor) {
    fail(`post is below the pool floor: ${post}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
