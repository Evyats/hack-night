const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

test('index page shows the Hack Night heading', () => {
  const html = readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /<h1>Hello, Hack Night<\/h1>/);
});
