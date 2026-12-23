import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunk } from '../src/chunk.mjs';

test('cuts a list into chunks, the last one shorter', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('returns no chunks for an empty list', () => {
  assert.deepEqual(chunk([], 3), []);
});

test('does not change the input', () => {
  const list = [1, 2, 3];
  chunk(list, 2);
  assert.deepEqual(list, [1, 2, 3]);
});

test('throws a RangeError for a size that is not a positive integer', () => {
  for (const size of [0, -1, 1.5, NaN, Infinity, '2', undefined]) {
    assert.throws(() => chunk([1], size), RangeError);
  }
});
