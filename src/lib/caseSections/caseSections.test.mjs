import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { splitCaseSections, visibleCaseSections } from './caseSections.mjs';

const body = `
## About

Corporate system for managing rotational workers.

## Problem

The client had an idea.

### Detail

Nested heading stays inside its section.

## Scope of Work

- one
`;

describe('splitCaseSections', () => {
  it('returns every ## section and keeps ### inside it', () => {
    const sections = splitCaseSections(body);
    assert.deepEqual(
      sections.map((s) => s.heading),
      ['About', 'Problem', 'Scope of Work'],
    );
    assert.match(sections[1].markdown, /### Detail/);
  });
});

describe('visibleCaseSections', () => {
  it('drops a leading About that repeats the description', () => {
    const visible = visibleCaseSections(
      body,
      'Corporate system for managing rotational workers and catering.',
    );
    assert.deepEqual(
      visible.map((s) => s.heading),
      ['Problem', 'Scope of Work'],
    );
  });

  it('keeps an About that adds new information', () => {
    const visible = visibleCaseSections(body, 'A fintech payment gateway.');
    assert.equal(visible.length, 3);
  });

  it('keeps a leading section that is not About', () => {
    const visible = visibleCaseSections(
      '## Problem\n\nSame words as the description.',
      'Same words as the description.',
    );
    assert.equal(visible.length, 1);
  });
});
