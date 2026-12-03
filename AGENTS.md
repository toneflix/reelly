# AGENTS.md

Instructions for coding agents (Codex, Claude Code, Cursor and others) working in this repository.

## What this is

reelly turns a product that runs in a browser into a cinematic product reel: a 1080p30 MP4 with an original score, a poster frame and an editable storyboard. You, the agent, make the judgment calls (what the product is, what to show, the words, the pacing, reviewing the result). The engine (`bin/reelly.mjs` and the scripts in `scripts/`, published as the `reelly` npm package) does the machinery deterministically and never call an AI API. There is no API key.

## Making a reel

The full procedure is in [`plugin/skills/product-reel/SKILL.md`](plugin/skills/product-reel/SKILL.md). Read it before you start and follow it from start to finish: doctor, study, storyboard, capture, titles, score, compose, review and fix.

The skill runs the published package as `$R` (`npx -y reelly@<version>`). In this repository, after `pnpm install`, use `R="node bin/reelly.mjs"` so the working copy runs instead:

```
$R doctor
$R study <url-or-path> reels/<name>/study --max 12
# write reels/<name>/storyboard.json (and setup.js if needed)
$R capture reels/<name> [--only id,id]
$R titles reels/<name>
$R score reels/<name>
$R compose reels/<name> [--preview]
$R review reels/<name>
```

Look at every study screenshot and every contact sheet in `reels/<name>/review/` before you call the reel done. Capture takes about 3 minutes for 60 s of reel, and compose 1 to 2 minutes, so give those commands a long timeout.

If you are connected to the reelly MCP server (`reelly mcp`), use its tools instead of the shell: call `reelly_guide` first.

## Rules for changing the code

- Keep the scripts generic. Nothing in `bin/`, `scripts/` or `mcp/` may know about one product; product specifics belong in a reel's `storyboard.json` or `setup.js`.
- Never add a call to an AI API or anything that needs an API key or account.
- `mcp/server.mjs` has no npm dependencies, so it starts before `pnpm install`. Keep it that way.
- The skill (`plugin/skills/product-reel/SKILL.md`) is the single source of the procedure. The MCP server serves it through `reelly_guide`; do not copy it elsewhere.
- `plugin/` is what the plugin directory receives, so it holds only Markdown, JSON and the icon. Code goes in the package.
- Don't bump versions by hand. Publishing a GitHub release sets the version in `package.json`, `plugin/.claude-plugin/plugin.json` and every `reelly@<version>` pin; see [`docs/releasing.md`](docs/releasing.md).
- Check a change by running the demo end to end (`README.md`, "Try it without an agent").
