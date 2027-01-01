import { test } from 'node:test';
import assert from 'node:assert/strict';
import { joinList } from '../src/joinList.mjs';

test('returns an empty string for no item', () => {
  assert.equal(joinList([]), '');
});

test('returns a single item as it is', () => {
  assert.equal(joinList(['a']), 'a');
});

test('joins two items with "and"', () => {
  assert.equal(joinList(['a', 'b']), 'a and b');
});

test('joins three and more items with commas and one "and", without a comma before it', () => {
  assert.equal(joinList(['a', 'b', 'c']), 'a, b and c');
  assert.equal(joinList(['a', 'b', 'c', 'd']), 'a, b, c and d');
});

test('does not change the array given', () => {
  for (const items of [[], ['a'], ['a', 'b'], ['a', 'b', 'c']]) {
    const before = [...items];
    joinList(items);
    assert.deepEqual(items, before);
  }
});
