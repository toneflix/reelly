// Writes the Lumen demo storyboard into a reel folder, pointed at the bundled demo product.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function initDemo(dir, name) {
  const sb = JSON.parse(fs.readFileSync(path.join(ROOT, 'examples', 'lumen', 'storyboard.json'), 'utf8'));
  sb.name = name;
  sb.url = path.join(ROOT, 'examples', 'demo');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'storyboard.json'), JSON.stringify(sb, null, 2) + '\n');
}
