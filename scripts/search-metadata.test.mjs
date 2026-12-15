import test from 'node:test';
import assert from 'node:assert/strict';
import { metadata } from './search-metadata.mjs';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

test('handles reversed attributes, both quotes and HTML entities', () => {
  assert.deepEqual(metadata(`<title>A &amp; B</title><meta content='A "quote"' name="description"></head>`), ['A & B','A "quote"']);
});

test('preview detects metadata-only updates and ignores footer changes', t => {
  const fixture = (title, description, footer) => {
    const dir = mkdtempSync(join(tmpdir(), 'fitclo-test-'));
    t.after(() => rmSync(dir, {recursive:true,force:true}));
    writeFileSync(join(dir,'sitemap-0.xml'), '<loc>https://www.fitcloo.com/</loc>');
    writeFileSync(join(dir,'index.html'), `<head><title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="https://www.fitcloo.com/"></head><main>same</main><footer>${footer}</footer>`);
    return dir;
  };
  const base = fixture('old','old','old');
  function preview(current) {
    const result = spawnSync(process.execPath,['scripts/submit-indexnow.mjs',base,current,'--dry-run'],{encoding:'utf8',env:{...process.env,INDEXNOW_KEY:''}});
    assert.equal(result.status,0,result.stderr);
    return result.stdout;
  }
  assert.match(preview(fixture('new','new','old')),/updated title\+description/);
  assert.match(preview(fixture('old','old','new')),/candidates: 0/);
});
