// Trial of GravionLabs/skills#1835: the CI of the trial pull request runs long, so the loop waits several rounds.
import { test } from 'node:test';

test('waits on a trial branch of GravionLabs/skills#1835 only', async () => {
  if (/-batched-trial$/.test(process.env.GITHUB_HEAD_REF ?? '')) await new Promise((done) => setTimeout(done, 150_000));
});
