import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { parseSwVers } from '../src/swVers.mjs';

test('reads the three fields of a sample and ignores unknown keys', () => {
  const sample = 'ProductName:\t\tmacOS\nProductVersion:\t\t15.1\nProductVersionExtra:\t(a)\nBuildVersion:\t\t24B83\n';
  assert.deepEqual(parseSwVers(sample), {
    productName: 'macOS',
    productVersion: '15.1',
    buildVersion: '24B83',
  });
});

test('gives an empty object for an empty string', () => {
  assert.deepEqual(parseSwVers(''), {});
});

test('parses the output of the real sw_vers', { skip: process.platform !== 'darwin' && 'needs macOS' }, () => {
  const { productVersion } = parseSwVers(execFileSync('sw_vers', { encoding: 'utf8' }));
  assert.match(productVersion, /^\d+(\.\d+)*$/);
});
