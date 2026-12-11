// One Line: The Moon's Review of Earth (make.fun).
//
// This program writes one line to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the line would fail the gate (empty, or over 140 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: the Moon has pulled Earth's tides for four billion years, and
// its reward is a species that floods the night with its own lights until
// it can no longer see the Moon at all — then blames the full moon for its
// bad sleep. Concrete, a little bitter, and true: light pollution really
// does hide the Moon, and people really do blame it for sleepless nights.
const SENTENCE =
    'Four billion years pulling your tides, and the tenants light the night so bright they cannot see me, then blame me for their bad sleep.';

const MAX_CHARS = 140;

// The bounty judges one line: a newline inside the sentence would split
// the review in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'moons-review: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'moons-review: the line is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'moons-review: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'moons-review: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
