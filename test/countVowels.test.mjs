import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countVowels } from '../src/countVowels.mjs';

test('counts the vowels of a text', () => {
  assert.equal(countVowels('Partition'), 4);
});

test('counts each of a, e, i, o and u in lower case', () => {
  assert.equal(countVowels('aeiou'), 5);
});

test('counts vowels in upper case', () => {
  assert.equal(countVowels('AEIOU'), 5);
});

test('returns 0 for an empty text', () => {
  assert.equal(countVowels(''), 0);
});

test('returns 0 for a text without a vowel', () => {
  assert.equal(countVowels('Rhythm, 123!'), 0);
});
