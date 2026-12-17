import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('Pages production build explicitly excludes app features', () => {
  const build = read('scripts/build.mjs');
  const html = read('public/index.html');
  assert.match(build, /PUBLIC_FRONT_DOOR_FILES/);
  assert.match(build, /copyFile/);
  assert.doesNotMatch(build, /await cp\(src, out|await cp\(source,output/);
  assert.doesNotMatch(build, /PUBLIC_FRONT_DOOR_FILES\s*=\s*\[[^\]]*features/);
  assert.doesNotMatch(html, /<script\b|data-topic=|data-tab=|reflection-input/);
  assert.match(html, /Create Parent Account/);
  assert.match(html, /I already have an account/);
});

test('public Parent Side names the observed plural domain without rewiring account links', () => {
  const html = read('public/index.html');
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(match => match[1]),
    ['https://parents.sekretbip.net/']);
  for (const action of ['signup', 'login']) {
    const target = new URL('https://app.sekretbip.net/' + action + '?side=parent');
    assert.ok(html.includes('href="' + target.href + '"'), action + ' stays on the existing parent account path');
  }
  assert.match(read('docs/PARENT_DOMAIN.md'), /Canonical public welcome: .*parents\.sekretbip\.net/);
});
