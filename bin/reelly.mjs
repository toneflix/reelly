#!/usr/bin/env node
// reelly CLI: one entry point for the scripts, so the plugin can run them with npx.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { initDemo } from '../scripts/lib/demo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const S = path.join(ROOT, 'scripts');
const PY = process.env.REELLY_PYTHON || 'python3';
const NODE = process.execPath;

const COMMANDS = {
  doctor: ['bash', [path.join(S, 'doctor')]],
  study: [NODE, [path.join(S, 'capture.mjs'), 'study']],
  capture: [NODE, [path.join(S, 'capture.mjs')]],
  titles: [NODE, [path.join(S, 'titles.mjs')]],
  score: [PY, [path.join(S, 'music.py')]],
  compose: [PY, [path.join(S, 'compose.py')]],
  review: [PY, [path.join(S, 'review.py')]],
  mcp: [NODE, [path.join(ROOT, 'mcp', 'server.mjs')]],
};

const USAGE = `reelly ${JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version}

  reelly doctor                                 check the machine
  reelly browser                                download Playwright's Chromium
  reelly demo <reel>                            start <reel> from the Lumen demo storyboard
  reelly study <url-or-path> <reel>/study [--max 12] [--device phone]
  reelly capture <reel> [--only id,id]
  reelly titles <reel>
  reelly score <reel>                           or: reelly score analyze <song> <reel>
  reelly compose <reel> [--preview]
  reelly review <reel> [--video <file>]
  reelly mcp [--http <port>] [--root <dir>]     run the MCP server`;

const [cmd, ...args] = process.argv.slice(2);

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  console.log(USAGE);
} else if (cmd === '--version' || cmd === '-v') {
  console.log(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version);
} else if (cmd === 'demo') {
  if (!args[0]) { console.error('usage: reelly demo <reel folder>'); process.exit(2); }
  const dir = path.resolve(args[0]);
  initDemo(dir, path.basename(dir));
  console.log(`wrote ${path.join(dir, 'storyboard.json')}`);
} else if (cmd === 'browser') {
  const cli = createRequire(path.join(S, 'capture.mjs')).resolve('playwright/cli');
  process.exit(spawnSync(NODE, [cli, 'install', 'chromium'], { stdio: 'inherit' }).status ?? 1);
} else if (COMMANDS[cmd]) {
  const [bin, pre] = COMMANDS[cmd];
  const r = spawnSync(bin, [...pre, ...args], { stdio: 'inherit' });
  if (r.error) { console.error(`reelly: could not run ${bin}: ${r.error.message}`); process.exit(1); }
  process.exit(r.status ?? 1);
} else {
  console.error(`reelly: unknown command "${cmd}"\n\n${USAGE}`);
  process.exit(2);
}
