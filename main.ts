// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .map((line) => [...line].reverse().join(''));
  writeFileSync(join('/output', basename(path, 'in') + 'out'), lines.join('\n') + (lines.at(-1) && '\n'));
}
