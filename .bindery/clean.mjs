// Limit Git's ignored-only cleanup to known build outputs. Tracked assets
// (including College Physics's MathJax and PDF README) stay in place.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { existsSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const paths = [
  '_site', 'generated', 'pdf-output',
  'assets/js/mathjax', 'assets/js/vendor', 'search_index.json', '.link-cache.json',
  ...['0', 'log', 'mpx', 'mpt'].map(ext => ':(glob)mecmath-*/*.' + ext),
];
const dryRun = process.argv.includes('--dry-run');
execFileSync('git', ['clean', dryRun ? '-ndX' : '-fdX', '--', ...paths], {
  cwd, stdio: 'inherit',
});

// Git clean can remove an entire ignored directory even with a PDF glob.
// Enumerate individual files so other downloads survive.
const pdfs = existsSync(join(cwd, 'assets/pdf')) ? execFileSync('git', [
  'ls-files', '-z', '--others', '--ignored', '--exclude-standard', '--', ':(glob)assets/pdf/*.pdf',
], { cwd, encoding: 'utf8' }) : '';
for (const file of pdfs.split('\0').filter(Boolean)) {
  console.log(dryRun ? 'Would remove' : 'Removing', file);
  if (!dryRun) unlinkSync(join(cwd, file));
}
