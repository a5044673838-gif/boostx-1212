// Entry program for the boost-x 12-12 round on make.fun (Node 22, standard
// library only). The real entry is the four X posts listed in POSTS.json;
// this program's only job is to hand that list to the grader unchanged, by
// copying POSTS.json from the repository root into the output directory.
//
// Locally the two directories come from the environment:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

// Sanity-check the list before handing it over: it must parse as JSON and
// hold a "posts" array of addresses. The file itself is copied untouched,
// so what the grader reads is exactly what this repository ships.
try {
  const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
    throw new Error('POSTS.json does not hold a "posts" array of strings');
  }
} catch (err) {
  console.error(`bad POSTS.json at ${source}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy ${source} to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
