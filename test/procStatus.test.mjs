import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseProcStatus } from '../src/procStatus.mjs';

test('parses the fields of a sample', () => {
  const sample = 'Name:\tnode\nState:\tS (sleeping)\nVmRSS:\t   51234 kB\n';
  assert.deepEqual(parseProcStatus(sample), {
    Name: 'node',
    State: 'S (sleeping)',
    VmRSS: '51234 kB',
  });
});

test('returns an empty object for an empty string', () => {
  assert.deepEqual(parseProcStatus(''), {});
});

test('parses the real /proc/self/status', { skip: process.platform !== 'linux' }, () => {
  const status = parseProcStatus(readFileSync('/proc/self/status', 'utf8'));
  assert.ok(status.Name);
  assert.equal(status.Pid, String(process.pid));
});
