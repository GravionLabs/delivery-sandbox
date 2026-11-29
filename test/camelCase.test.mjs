import assert from 'node:assert/strict';
import { test } from 'node:test';
import { camelCase } from '../src/camelCase.mjs';

test('joins the words, first lower case, the others capitalized', () => {
  assert.equal(camelCase('Hello, big World!'), 'helloBigWorld');
});

test('a single word is lower case', () => {
  assert.equal(camelCase('HELLO'), 'hello');
});

test('digits are part of a word', () => {
  assert.equal(camelCase('release 2 now'), 'release2Now');
});

test('any run of other characters separates words', () => {
  assert.equal(camelCase('  a -- b__c  '), 'aBC');
});

test('empty text gives an empty string', () => {
  assert.equal(camelCase(''), '');
});

test('text without letters or digits gives an empty string', () => {
  assert.equal(camelCase('!!! ???'), '');
});
