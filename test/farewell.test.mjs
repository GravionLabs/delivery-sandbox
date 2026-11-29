import assert from 'node:assert/strict';
import { test } from 'node:test';
import { farewell } from '../src/farewell.mjs';

test('says goodbye to the name', () => {
  assert.equal(farewell('Ada'), 'Goodbye, Ada!');
});
