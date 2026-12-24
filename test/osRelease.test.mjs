import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseOsRelease } from '../src/osRelease.mjs';

const sample = [
  '# comment',
  '# DISABLED=yes',
  '',
  'ID=ubuntu',
  'VERSION_ID="26.04"',
  "PRETTY_NAME='Ubuntu 26.04 LTS'",
  '',
].join('\n');

test('reads the values without quotes and skips comments and blank lines', () => {
  assert.deepEqual(parseOsRelease(sample), {
    ID: 'ubuntu',
    VERSION_ID: '26.04',
    PRETTY_NAME: 'Ubuntu 26.04 LTS',
  });
});

test('reads lines that end in CRLF', () => {
  assert.deepEqual(parseOsRelease('ID="ubuntu"\r\nVERSION_ID=26.04\r\n'), { ID: 'ubuntu', VERSION_ID: '26.04' });
});

test('reads ID from the real /etc/os-release', { skip: process.platform !== 'linux' && 'needs Linux' }, () => {
  assert.ok(parseOsRelease(readFileSync('/etc/os-release', 'utf8')).ID);
});
