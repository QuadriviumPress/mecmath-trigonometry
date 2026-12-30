// Verify local files against the committed snapshot before building. The weekly
// Bindery job independently checks this snapshot against the authoritative sources.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const json = file => JSON.parse(readFileSync(file, 'utf8'));
const contract = json('.bindery/eleventy.json');
const pkg = json('package.json');
const lock = json('package-lock.json').packages;
for (const [path, hash] of Object.entries(contract.files)) {
  assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'), hash, path);
}
for (const [key, value] of Object.entries(contract.scripts)) {
  assert.equal(pkg.scripts[key], value, 'package.json scripts.' + key);
}
for (const [key, version] of Object.entries(contract.packages)) {
  const entry = lock['node_modules/' + key];
  assert.equal(entry.version, version, key);
  if (key.startsWith('@quadriviumpress/')) {
    const archive = '.bindery/' + key.split('/')[1] + '.tgz';
    const integrity = createHash('sha512').update(readFileSync(archive)).digest('base64');
    assert.equal(entry.integrity, 'sha512-' + integrity, key);
    assert.equal(entry.resolved, 'file:' + archive, key);
  }
  assert.equal(pkg.devDependencies[key], lock[''].devDependencies[key], key);
  assert.equal(
    pkg.devDependencies[key],
    key.startsWith('@quadriviumpress/') ? 'file:.bindery/' + key.split('/')[1] + '.tgz' : version,
    key
  );
}
assert.equal(pkg.packageManager, contract.packageManager);
assert.equal(pkg.scripts.build, 'eleventy');
