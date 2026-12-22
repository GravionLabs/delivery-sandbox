import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { plistString } from '../src/plist.mjs';

test('wraps the value in a string element', () => {
  assert.ok(plistString('a & b').includes('<string>a &amp; b</string>'));
});

test('escapes &, < and >', () => {
  assert.ok(plistString('<a> &amp; <b>').includes('<string>&lt;a&gt; &amp;amp; &lt;b&gt;</string>'));
});

test('throws a TypeError for a non-string argument', () => {
  for (const value of [undefined, null, 1, {}, ['a'], new String('a')]) {
    assert.throws(() => plistString(value), TypeError);
  }
});

test('passes plutil -lint', { skip: process.platform !== 'darwin' && 'plutil is only on macOS' }, (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'plist-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const file = join(directory, 'value.plist');
  writeFileSync(file, plistString('a & b < c > d "e" \'f\' é\nsecond line'));
  execFileSync('plutil', ['-lint', file]);
});
