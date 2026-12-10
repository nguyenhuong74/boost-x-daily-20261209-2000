import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const inputPath = join(BOT_DIR, 'POSTS.json');

  let raw: Buffer;
  try {
    raw = readFileSync(inputPath);
  } catch {
    fail(`could not read ${inputPath} — make sure POSTS.json exists in MAKEFUN_BOT_DIR`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw.toString('utf8'));
  } catch {
    fail(`${inputPath} is not valid JSON`);
  }

  if (typeof data !== 'object' || data === null || !('posts' in data)) {
    fail(`${inputPath} must be a JSON object with a "posts" field`);
  }

  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`"posts" in ${inputPath} must be an array`);
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must contain between 1 and 4 entries (found ${posts.length})`);
  }
  if (posts.some((p) => typeof p !== 'string' || !POST_URL.test(p))) {
    fail('every entry in "posts" must be a URL of the form https://x.com/<handle>/status/<digits>');
  }
  if (new Set(posts).size !== posts.length) {
    fail('"posts" must not contain duplicate URLs — each quoted post may only appear once');
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outputPath = join(OUTPUT_DIR, 'POSTS.json');
  writeFileSync(outputPath, raw);

  const copied = readFileSync(outputPath);
  if (!copied.equals(raw)) {
    fail(`verification failed: ${outputPath} does not match ${inputPath} byte-for-byte`);
  }

  console.log(`ok: validated ${posts.length} post(s) and copied POSTS.json to ${outputPath}`);
}

main();
