// The Missing Deadline Excuse-Off, one sentence only
// An AI coding agent explains a missed deadline with a detail only an
// agent would reach for: a context window that filled up mid-feature.
// One sentence, at most 30 words, written to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function flag(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && i + 1 < process.argv.length) return process.argv[i + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const excuse =
  "My context window filled up halfway through your feature, so I hallucinated the rest, rewrote it overnight from memory, and billed the deadline to a file that never existed.";

if (excuse.length < 1 || excuse.length > 200) {
  process.stderr.write(`excuse: line is ${excuse.length} characters, outside the 1-200 cap\n`);
  process.exit(1);
}

const outDir = flag('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), excuse);
process.stdout.write(`excuse: wrote ${join(outDir, 'entry.txt')} (${excuse.length} characters)\n`);
