// Sets the release version in package.json, plugin.json and every reelly@<version> pin in the repo.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version || '')) {
  console.error(`not a version: "${version}"`);
  process.exit(1);
}

for (const file of ['package.json', 'plugin/.claude-plugin/plugin.json']) {
  const text = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, text.replace(/("version":\s*")[^"]+(")/, `$1${version}$2`));
}

// Files whose reelly@x.y.z are tag examples, not pins.
const EXAMPLES = [':!.github', ':!docs/releasing.md'];
const PIN = /reelly@\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?/g;
const files = execFileSync('git', ['grep', '-lE', 'reelly@[0-9]+\\.[0-9]+\\.[0-9]+', '--', '.', ...EXAMPLES], { encoding: 'utf8' }).split('\n').filter(Boolean);
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, text.replace(PIN, `reelly@${version}`));
}
console.log(`set ${version} in package.json, plugin.json and ${files.length} files with pins`);
