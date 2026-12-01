import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// boost-x-daily-20261201-0600 entry: copies POSTS.json from the repo root
// to the output directory, byte for byte, after strict validation.
// Node 22, stdlib only. No network, no clock, no files outside the repo.
// The output is a verbatim copy of the input bytes: validation reads a
// parsed copy, but only the original bytes are ever written out.

const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/(?:i\/web\/)?status\/\d+(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must be a JSON object with a posts array");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts array");
}
if (posts.length > 4) {
  fail(`POSTS.json lists ${posts.length} posts, at most 4 allowed`);
}
for (const post of posts) {
  if (typeof post !== "string" || !POST_URL.test(post)) {
    fail(`invalid post URL: ${JSON.stringify(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
