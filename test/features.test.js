import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));

test('feature registry entries are complete and unique', async () => {
  const entries = JSON.parse(await readFile(path.join(root, 'features.json'), 'utf8'));
  assert.ok(Array.isArray(entries));
  const ids = new Set();
  for (const entry of entries) {
    assert.equal(typeof entry.id, 'string');
    assert.ok(entry.id);
    assert.equal(typeof entry.file, 'string');
    assert.ok(entry.file);
    assert.equal(typeof entry.title, 'string');
    assert.ok(entry.title);
    assert.ok(!ids.has(entry.id), 'duplicate ID: ' + entry.id);
    ids.add(entry.id);
  }
});

test('each registered feature file exports a default init function', async () => {
  const entries = JSON.parse(await readFile(path.join(root, 'features.json'), 'utf8'));
  for (const entry of entries) {
    assert.equal(entry.file, 'features/' + entry.id + '.js');
    const file = path.join(root, entry.file);
    assert.ok((await stat(file)).isFile());
    const source = await readFile(file, 'utf8');
    assert.match(source, /export\s+default\s+function\s+init\s*\(/);
  }
});

test('every feature file is registered', async () => {
  const entries = JSON.parse(await readFile(path.join(root, 'features.json'), 'utf8'));
  const registered = new Set(entries.map((entry) => entry.file));
  const files = await readdir(path.join(root, 'features'));
  for (const file of files.filter((name) => name.endsWith('.js'))) {
    assert.ok(registered.has('features/' + file), 'unregistered feature: ' + file);
  }
});
