import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../skill-atlas', import.meta.url));

function cli(args: string[]) {
  return spawnSync(CLI, args, { encoding: 'utf8' });
}

for (const alias of ['--help', '-h']) {
  test(`${alias} is an alias for help`, () => {
    const help = cli(['help']);
    const result = cli([alias]);
    assert.equal(help.status, 0);
    assert.match(help.stdout, /^Usage: skill-atlas <command>/);
    assert.equal(help.stderr, '');
    assert.equal(result.status, help.status);
    assert.equal(result.stdout, help.stdout);
    assert.equal(result.stderr, help.stderr);
  });
}