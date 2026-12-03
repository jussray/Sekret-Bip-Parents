import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const project = fileURLToPath(new URL('../', import.meta.url));
const resources = ['privacy', 'support', 'account-deletion'];
const publicFiles = ['index.html', 'styles.css', 'app.js', '404.html', '_headers', ...resources.map(slug => `${slug}/index.html`)];

test('parent build ships only welcome front-door files even if extra source is present', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'bip-parent-build-contract-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'public'));
  mkdirSync(join(root, 'scripts'));
  for (const name of publicFiles) {
    const target = join(root, 'public', name);
    mkdirSync(join(target, '..'), { recursive: true });
    copyFileSync(join(project, 'public', name), target);
  }
  writeFileSync(join(root, 'public', 'privacy', 'private-draft.html'), '<p>never publish</p>');
  copyFileSync(join(project, 'scripts', 'build.mjs'), join(root, 'scripts', 'build.mjs'));
  writeFileSync(join(root, 'public', 'unreviewed-private-feature.js'), 'throw new Error("not deployable");');
  execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], {
    cwd: root, env: { ...process.env, CF_PAGES_COMMIT_SHA: 'synthetic-contract-check' }, stdio: 'pipe'
  });
  const dist = join(root, 'dist');
  const files = readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name).slice(dist.length + 1));
  assert.deepEqual(files.sort(), [...publicFiles, 'build-info.json'].sort());
  const welcome = readFileSync(join(dist, 'index.html'), 'utf8');
  for (const slug of resources) {
    const html = readFileSync(join(dist, slug, 'index.html'), 'utf8');
    assert.ok(welcome.includes(`href="/${slug}/"`));
    assert.doesNotMatch(html, /<(script|form|iframe|input)\b/i);
    assert.match(html, /PARENT SIDE/);
  }
  assert.match(readFileSync(join(dist, 'privacy/index.html'), 'utf8'), /not a formal privacy policy/);
  for (const slug of ['support', 'account-deletion']) {
    assert.match(readFileSync(join(dist, slug, 'index.html'), 'utf8'), /mailto:support@sekretbip\.net/);
  }
  assert.equal(existsSync(join(dist, 'unreviewed-private-feature.js')), false);
  assert.match(readFileSync(join(dist, 'index.html'), 'utf8'), /Parent Front Door/);
  assert.match(readFileSync(join(dist, 'build-info.json'), 'utf8'), /welcome-only/);
});
