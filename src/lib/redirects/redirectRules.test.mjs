import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { findBuildProblems, findRuleProblems } from './redirectRules.mjs';

const rules = JSON.parse(
  fs.readFileSync(
    new URL('../../data/redirects.json', import.meta.url),
    'utf8',
  ),
);

describe('src/data/redirects.json', () => {
  it('has no duplicates, loops or chains', () => {
    assert.deepEqual(findRuleProblems(rules), []);
  });

  it('uses absolute site paths', () => {
    for (const { source, destination } of rules) {
      assert.match(source, /^\/[^?#]*$/);
      assert.match(destination, /^(\/|https:\/\/)/);
    }
  });
});

describe('findRuleProblems', () => {
  it('reports a chain and a duplicate', () => {
    const problems = findRuleProblems([
      { source: '/a', destination: '/b' },
      { source: '/b', destination: '/c' },
      { source: '/b', destination: '/d' },
    ]);
    assert.ok(problems.some((p) => p.startsWith('chain /a -> /b')));
    assert.ok(problems.includes('duplicate source /b'));
  });
});

describe('findBuildProblems', () => {
  it('reports dead targets and real-page sources', () => {
    const built = new Set(['/', '/page', '/old-but-real']);
    const problems = findBuildProblems(
      [
        { source: '/gone', destination: '/missing' },
        { source: '/old-but-real', destination: '/page' },
        { source: '/fine', destination: '/' },
      ],
      (p) => built.has(p),
    );
    assert.deepEqual(problems, [
      'dead target /gone -> /missing',
      'source is a real page /old-but-real',
    ]);
  });
});
