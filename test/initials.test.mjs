import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials } from '../src/initials.mjs';

test('returns initials of first and last name', () => {
  assert.equal(initials('Ada Lovelace'), 'A.L.');
});

test('ignores surrounding and repeated spaces', () => {
  assert.equal(initials('  Ada    Lovelace  '), 'A.L.');
});

test('returns an empty string for an empty string', () => {
  assert.equal(initials(''), '');
});
