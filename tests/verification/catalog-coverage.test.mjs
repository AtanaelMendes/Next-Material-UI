import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const coverageSource = await readFile(path.join(root, 'src/app/components/catalogCoverage.js'), 'utf8');
const { catalogCoverage, integrationExamples } = await import('data:text/javascript;base64,' + Buffer.from(coverageSource).toString('base64'));

async function jsxFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return jsxFiles(full);
    return entry.name.endsWith('.jsx') && entry.name !== 'toast-service.jsx'
      ? [path.relative(root, full).replaceAll(path.sep, '/')] : [];
  }));
  return nested.flat();
}

test('every UI component file has exactly one catalog entry', async () => {
  const files = await jsxFiles(path.join(root, 'src/components/ui'));
  assert.equal(new Set(catalogCoverage.map((entry) => entry.path)).size, catalogCoverage.length);
  assert.deepEqual(catalogCoverage.map((entry) => entry.path).sort(), files.sort());
});

test('coverage links point to rendered examples or documented integrations', async () => {
  const page = await readFile(path.join(root, 'src/app/components/page.jsx'), 'utf8');
  const additional = await readFile(path.join(root, 'src/app/components/AdditionalExamples.jsx'), 'utf8');
  const toaster = await readFile(path.join(root, 'src/components/ui/toaster/ToasterDemo.jsx'), 'utf8');
  const ids = new Set([...page.matchAll(/id=["']([^"']+)["']/g), ...toaster.matchAll(/id=["']([^"']+)["']/g)].map((match) => match[1]));
  for (const match of additional.matchAll(/<Example name='([^']+)'/g)) ids.add('example-' + match[1].toLowerCase());
  for (const integration of integrationExamples) {
    const name = integration.path.split('/').pop().replace('.jsx', '');
    ids.add('integration-' + name.toLowerCase());
    assert.ok(integration.code.includes('<' + name), name + ' needs a usage snippet');
    assert.ok(integration.note.length > 20, name + ' needs prerequisites');
    assert.ok(!additional.includes("from '@/components/ui/" + integration.path.replace('.jsx', '') + "'"), name + ' must not load unavailable dependencies');
  }
  for (const entry of catalogCoverage) assert.ok(ids.has(entry.anchor), entry.path + ' has no example target');
});
