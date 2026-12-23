import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from '../src/isPalindrome.mjs';

test('ignores case and everything but letters and digits', () => {
  assert.equal(isPalindrome('Never odd or even'), true);
  assert.equal(isPalindrome('A man, a plan, a canal: Panama!'), true);
});

test('tells a text that is not a palindrome', () => {
  assert.equal(isPalindrome('partition'), false);
});

test('counts digits', () => {
  assert.equal(isPalindrome('12-21'), true);
  assert.equal(isPalindrome('1a2'), false);
});

test('is true when there is nothing to compare', () => {
  assert.equal(isPalindrome(''), true);
  assert.equal(isPalindrome(' ?! '), true);
});

test('compares whole characters beyond ASCII', () => {
  assert.equal(isPalindrome('𝒜b𝒜'), true);
  assert.equal(isPalindrome('\u00e9te\u0301'), true);
  assert.equal(isPalindrome('Σοσ'), true);
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 121, ['a'], {}]) {
    assert.throws(() => isPalindrome(value), TypeError);
  }
});
