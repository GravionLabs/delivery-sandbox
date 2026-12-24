import assert from 'node:assert/strict';
import { test } from 'node:test';
import { capitalize } from '../src/capitalize.mjs';

test('upper-cases only the first character', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
  assert.equal(capitalize('éclair'), 'Éclair');
  assert.equal(capitalize('ABC'), 'ABC');
});

test('returns an empty string unchanged', () => {
  assert.equal(capitalize(''), '');
});

test('treats a surrogate pair as one character', () => {
  assert.equal(capitalize('𐐨a'), '𐐀a');
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 1, {}, ['a'], new String('a')]) {
    assert.throws(() => capitalize(value), TypeError);
  }
});
