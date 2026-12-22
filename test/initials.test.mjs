import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initials } from '../src/initials.mjs';

test('joins the upper-cased first character of every word', () => {
  assert.equal(initials('Ada Lovelace'), 'AL');
});

test('ignores extra whitespace', () => {
  assert.equal(initials('  grace   hopper '), 'GH');
  assert.equal(initials('ada\tbyron\nlovelace'), 'ABL');
});

test('gives an empty string for no words', () => {
  assert.equal(initials(''), '');
  assert.equal(initials('   '), '');
});

test('keeps a character outside the basic plane whole', () => {
  assert.equal(initials('𝒜da Lovelace'), '𝒜L');
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 42, ['Ada'], {}]) {
    assert.throws(() => initials(value), TypeError);
  }
});
