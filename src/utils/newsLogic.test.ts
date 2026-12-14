import test from 'node:test';
import assert from 'node:assert/strict';
import { SPORTS_ARTICLES } from '../data/sportsContent';
import {
  filterAndSortArticles,
  formatViewsCount,
  getCategoryCounts,
  toggleSavedArticleId,
  validateNewsletterEmail,
} from './newsLogic';

test('getCategoryCounts totals match full catalog', () => {
  const counts = getCategoryCounts(SPORTS_ARTICLES);
  assert.equal(counts.All, SPORTS_ARTICLES.length);
  assert.ok(counts.Football >= 2);
  assert.ok(counts.Cricket >= 2);
  const sumCategories =
    counts.Football +
    counts.Cricket +
    counts.Motorsport +
    counts.Tennis +
    counts.Basketball +
    counts.Athletics;
  assert.equal(sumCategories, counts.All);
});

test('filterAndSortArticles filters by sport category and search query', () => {
  const cricketOnly = filterAndSortArticles(SPORTS_ARTICLES, 'Cricket', '', 'latest');
  assert.ok(cricketOnly.length > 0);
  assert.equal(cricketOnly.every((item) => item.category === 'Cricket'), true);

  const dhakaResults = filterAndSortArticles(SPORTS_ARTICLES, 'Cricket', 'Dhaka', 'latest');
  assert.equal(dhakaResults.length, 1);
  assert.equal(dhakaResults[0]?.id, 'bangladesh-spin-pace-balance');

  const emptyResults = filterAndSortArticles(SPORTS_ARTICLES, 'All', 'xyznonexistentterm', 'latest');
  assert.equal(emptyResults.length, 0);
});

test('filterAndSortArticles sorts by most-read descending', () => {
  const mostRead = filterAndSortArticles(SPORTS_ARTICLES, 'All', '', 'most-read');
  for (let i = 1; i < mostRead.length; i++) {
    assert.ok(mostRead[i - 1].views >= mostRead[i].views);
  }
});

test('toggleSavedArticleId adds and removes cleanly without duplicates', () => {
  const first = toggleSavedArticleId([], 'cl-quarterfinal-volley');
  assert.deepEqual(first, ['cl-quarterfinal-volley']);

  const second = toggleSavedArticleId(first, 'lords-test-cover-drive');
  assert.deepEqual(second, ['lords-test-cover-drive', 'cl-quarterfinal-volley']);

  const removed = toggleSavedArticleId(second, 'cl-quarterfinal-volley');
  assert.deepEqual(removed, ['lords-test-cover-drive']);
});

test('validateNewsletterEmail enforces proper email format', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('invalid-email').valid, false);
  assert.equal(validateNewsletterEmail('reader@chronicle.com').valid, true);
});

test('formatViewsCount formats read count concisely', () => {
  assert.equal(formatViewsCount(48200), '48.2k reads');
  assert.equal(formatViewsCount(650), '650 reads');
});
