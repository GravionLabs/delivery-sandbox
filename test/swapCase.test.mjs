import assert from 'node:assert/strict';
import { test } from 'node:test';
import { swapCase } from '../src/swapCase.mjs';

test('swaps upper and lower case in mixed case', () => {
  assert.equal(swapCase('Hello World'), 'hELLO wORLD');
  assert.equal(swapCase('Éclair ÄÖ'), 'éCLAIR äö');
});

test('returns an empty text unchanged', () => {
  assert.equal(swapCase(''), '');
});

test('keeps digits and other characters as they are', () => {
  assert.equal(swapCase('123 -_!? 🙂'), '123 -_!? 🙂');
  assert.equal(swapCase('a1B2'), 'A1b2');
});

test('swaps a letter written as a surrogate pair', () => {
  assert.equal(swapCase('𐐨𐐀'), '𐐀𐐨');
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 1, {}, ['a'], new String('a')]) {
    assert.throws(() => swapCase(value), TypeError);
  }
});
