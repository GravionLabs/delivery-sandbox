import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sumDigits } from '../src/sumDigits.mjs';

test('sums the digits', () => {
  assert.equal(sumDigits(0), 0);
  assert.equal(sumDigits(1234), 10);
});

test('sums the digits of a number that prints in exponential notation', () => {
  assert.equal(sumDigits(1e21), 1);
});

test('rejects anything but a non-negative integer', () => {
  for (const n of [-1, 1.5, NaN, Infinity, -Infinity]) {
    assert.throws(() => sumDigits(n), RangeError, `${n}`);
  }
});
