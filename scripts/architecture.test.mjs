import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { normalize, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url));
const layers = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'];

test('cross-slice imports use public APIs and point down the FSD layers', () => {
  const violations = [];
  for (const file of readdirSync(sourceRoot, { recursive: true })) {
    if (!/\.tsx?$/.test(file) || file.endsWith('.d.ts')) continue;
    const from = file.split(sep);
    const source = readFileSync(join(sourceRoot, file), 'utf8');
    const imports = source.matchAll(
      /(?:\bfrom\s+|\bimport\s*\(\s*|^\s*import\s+)['"]([^'"]+)['"]/gm,
    );

    for (const [, path] of imports) {
      if (!path.startsWith('.') && !path.startsWith('@/')) continue;
      const target = path.startsWith('@/')
        ? normalize(path.slice(2))
        : relative(sourceRoot, resolve(sourceRoot, ...from.slice(0, -1), path));
      const to = target.split(sep);
      const sameSlice =
        from[0] === to[0] &&
        (['app', 'shared'].includes(from[0]) || from[1] === to[1]);

      if (sameSlice) continue;
      if (
        !layers.includes(from[0]) ||
        !layers.includes(to[0]) ||
        layers.indexOf(to[0]) >= layers.indexOf(from[0]) ||
        !path.startsWith('@/') ||
        to.length !== 2
      ) {
        violations.push(`${file} → ${path}`);
      }
    }
  }
  assert.deepEqual(violations, []);
});
