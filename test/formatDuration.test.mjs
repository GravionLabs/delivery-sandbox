import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from '../src/formatDuration.mjs';

test('formats zero and less than a second as 0s', () => {
  assert.equal(formatDuration(0), '0s');
  assert.equal(formatDuration(999), '0s');
});

test('joins the units that are not zero', () => {
  assert.equal(formatDuration(1000), '1s');
  assert.equal(formatDuration(61000), '1m 1s');
  assert.equal(formatDuration(3600000), '1h');
  assert.equal(formatDuration(3601000), '1h 1s');
  assert.equal(formatDuration(3661000), '1h 1m 1s');
  assert.equal(formatDuration(90000000), '25h');
});

test('drops the part of a second', () => {
  assert.equal(formatDuration(61999), '1m 1s');
});

test('throws a RangeError for a negative or non-finite value', () => {
  for (const value of [-1, NaN, Infinity, -Infinity]) {
    assert.throws(() => formatDuration(value), RangeError);
  }
});
