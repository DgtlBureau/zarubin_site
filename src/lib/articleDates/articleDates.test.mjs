import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getArticleDates, parseArticleDate } from './articleDates.mjs';

describe('parseArticleDate', () => {
  it('reads DD-MM-YYYY as day first', () => {
    assert.equal(parseArticleDate('05-04-2026'), '2026-04-05');
  });

  it('keeps the calendar day of a YAML Date in any time zone', () => {
    assert.equal(parseArticleDate(new Date('2026-06-14')), '2026-06-14');
  });

  it('rejects impossible and malformed dates', () => {
    assert.equal(parseArticleDate('31-02-2026'), null);
    assert.equal(parseArticleDate('2026-04-05'), null);
    assert.equal(parseArticleDate('5-4-2026'), null);
    assert.equal(parseArticleDate(undefined), null);
    assert.equal(parseArticleDate(new Date('nope')), null);
  });
});

describe('getArticleDates', () => {
  it('uses the publication date when there is no update', () => {
    assert.deepEqual(getArticleDates({ date: '30-03-2026' }), {
      published: '2026-03-30',
      modified: '2026-03-30',
    });
  });

  it('uses a later updated date as modified', () => {
    assert.deepEqual(
      getArticleDates({ date: '30-03-2026', updated: '01-12-2026' }),
      { published: '2026-03-30', modified: '2026-12-01' },
    );
  });

  it('ignores an updated date that is invalid or earlier', () => {
    assert.equal(
      getArticleDates({ date: '30-03-2026', updated: 'soon' }).modified,
      '2026-03-30',
    );
    assert.equal(
      getArticleDates({ date: '30-03-2026', updated: '01-01-2026' }).modified,
      '2026-03-30',
    );
  });
});
