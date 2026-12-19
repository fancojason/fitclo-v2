// Runs on built output. Invoke via npm run verify.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const files = (dir, pattern) => readdirSync(dir).filter(name => pattern.test(name)).sort().map(name => dir+'/'+name);
const failures = [];
const run = args => {
  const proc = spawnSync(process.execPath, args, {stdio:'inherit'});
  if (proc.error) throw proc.error;
  if (proc.status !== 0) failures.push(args[0]);
};
run(['--test', ...files('functions',/\.test\.mjs$/), ...files('scripts',/\.test\.mjs$/)]);
for (const file of files('scripts',/^check-.*\.mjs$/)) run([file]);
if (failures.length) {
  console.error('Failed checks:',failures);
  process.exitCode=1;
}
