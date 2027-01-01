import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlank } from '../src/isBlank.mjs';

test('is true for an empty text', () => {
  assert.equal(isBlank(''), true);
});

test('is true for white space only, with tabs and line ends', () => {
  assert.equal(isBlank('  \n'), true);
  assert.equal(isBlank('\t\r\n \t'), true);
});

test('is false for a text with a letter', () => {
  assert.equal(isBlank(' a '), false);
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 0, [], {}]) {
    assert.throws(() => isBlank(value), TypeError);
  }
});
