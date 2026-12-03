# reelly

A Claude Code plugin, npm package and MCP server that turns any product that runs in a browser into a cinematic product reel: a 1080p30 MP4 with an original score, a poster frame and the editable storyboard that made it.

```
/reel http://localhost:5173 "60s, suspenseful, show the editor and sharing"
/reel ./dist
/reel demo
```

Mobile apps built with Expo or React Native are filmed through their web build (`npx expo export -p web` or `npx expo start --web`) at phone size, inside a generic device frame. Native-only features such as the camera, maps or push notifications do not run in a web build, so the agent rebuilds those screens as HTML mockups from the app's source and its real screens, and the review report labels every mocked shot.

It uses only the Claude Code session it runs in (or the AI host that drives its MCP server). There is no API key, no account and no cloud service: Claude does the judgment (studying the product, writing the storyboard and copy, reviewing the result) and the local `reelly` engine does the machinery (capture, titles, score, compose).

Output lands in `reels/<name>/`:

| File | What it is |
| --- | --- |
| `reel.mp4` | H.264 1920x1080 30 fps, CRF 17, yuv420p, faststart, AAC 256k |
| `poster.jpg` | Poster frame |
| `storyboard.json` | The plan: tempo, sections, shots, actions, camera, montages, titles, music cues. Edit and re-render. |
| `setup.js` | Optional hook for signing in, seeding data or feature flags |
| `review/` | Contact sheets and the automatic review report |
| `frames/`, `titles/`, `manifest.json`, `score.wav`, `score.json` | Intermediate files |

## Requirements

- [Node 22 or newer](https://nodejs.org/en/download)
- [Python 3.11 or newer](https://www.python.org/downloads/) with numpy, scipy and Pillow, installed with [pip from `scripts/requirements.txt`](https://pip.pypa.io/en/stable/user_guide/#requirements-files)
- [ffmpeg](https://ffmpeg.org/download.html) with libx264 and aac
- Chromium for Playwright: `reelly browser` downloads it (see Playwright's [browser install guide](https://playwright.dev/docs/browsers#install-browsers))

Then run `reelly doctor`. It checks every requirement and prints the fix for anything missing. The plugin runs the engine with `npx -y reelly@<version>`, so Claude runs these for you.

## Install

In Claude Code (terminal, desktop app or IDE):

```
/plugin install reelly --marketplace toneflix/reelly
```

On Claude Code older than 2.1.275, run `/plugin marketplace add toneflix/reelly` and then `/plugin install reelly@reelly`. To try a clone without installing: `claude --plugin-dir ./reelly/plugin`.

For **Claude Code on the web**, add the marketplace `toneflix/reelly` at [claude.ai/customize/plugins](https://claude.ai/customize/plugins) and turn on reelly; cloud sessions pick it up from your account. A repository's `.claude/settings.json` marketplaces are not loaded in cloud sessions.

### Other AI tools: the MCP server

`reelly mcp` exposes the same machinery as MCP tools (study, capture, titles, score, compose, review, contact sheets, and the procedure itself as `reelly_guide`), so any MCP host's model can direct a reel. Like the engine, it never calls an AI and needs no key.

```
codex mcp add reelly -- npx -y reelly@0.3.0 mcp        # Codex
```

```json
{ "mcpServers": { "reelly": { "command": "npx", "args": ["-y", "reelly@0.3.0", "mcp"] } } }
```

The JSON form works for Claude Desktop, Cursor and most other hosts. Working inside a clone of this repository, Codex also follows [`AGENTS.md`](AGENTS.md).

**ChatGPT** only connects to remote MCP servers, so it needs `reelly mcp --http 8765` running on a machine with the requirements, behind a public HTTPS tunnel. The product, the browser and the finished reel all live on that machine, and the URL grants whoever holds it the ability to run code there. It works, with limits.

[`docs/install.md`](docs/install.md) has the details for every option: team installs, cloud environment setup, Codex config, ChatGPT and its limits, and the full tool list.

## How it works

1. **Study.** `capture.mjs study` crawls the product in headless Chromium, takes screenshots and records headings, buttons, inputs and text. Claude reads them, plus the README and docs, and writes `storyboard.json`.
2. **Capture.** `capture.mjs` films each shot frame by frame at 1920x1080 with deviceScaleFactor 1.5, so the camera can zoom to 1.6x later without blur. With `"device": "phone"` or `"tablet"` it films a touch viewport at 3x (tablet 2x) instead, and taps show as a fingertip dot. Time is deterministic: `page.clock.install()` before load, `page.clock.pauseAt()` after load, then exactly `runFor(1000/30)` per frame. CSS animations, transitions and videos are paused and stepped from the same clock. The pointer moves along eased, slightly curved paths like a hand, drawn as a cursor with a click ripple.
3. **Titles.** `titles.mjs` renders titles from HTML to transparent PNGs, so real web fonts work.
4. **Score.** `music.py` synthesises an original trailer score on the same beat grid: a drone with a moving low-pass, a 16th-note ostinato of band-limited saw stabs whose filter opens section by section, taiko drums, impacts (boom, crack, sub tail), braams, risers, whooshes, ticks, an accelerating snare roll, a dead-silent half bar before the last hit, convolution reverb per bus and a soft-clipped master at -1 dBFS. Every cut, click, drag, slide change, camera move and title reveal gets a sound. Or bring a track: `music.py analyze song.mp3 reels/<name>` detects its tempo and downbeat and snaps the storyboard to them.
5. **Compose.** `compose.py` crops for camera moves (or, for a phone or tablet, places the screen in a generic device frame and moves the camera over the whole stage), cuts on the beat (hard cuts in action, dissolves only in calm sections, white flashes on big hits), overlays titles, adds a light vignette and pipes raw frames to ffmpeg.
6. **Review.** `review.py` makes contact sheets of the whole reel and of every shot, and checks for blank frames, layout jumps, near-empty frames, text cut off by the camera and text too small to read. Claude looks at them, fixes the storyboard, re-captures only the affected shots and composes again.

The engine is generic: nothing in it knows about any one product, and nothing in it calls an AI API. See [`plugin/skills/product-reel/SKILL.md`](plugin/skills/product-reel/SKILL.md) for the full storyboard schema, pacing and copy rules and the review checklist.

## Try it without an agent

The demo product and its storyboard are in `examples/`. From a clone, after `pnpm install`:

```
node bin/reelly.mjs capture examples/lumen
node bin/reelly.mjs titles examples/lumen
node bin/reelly.mjs score examples/lumen
node bin/reelly.mjs compose examples/lumen
node bin/reelly.mjs review examples/lumen
open examples/lumen/reel.mp4
```

Anywhere else, `npx -y reelly@0.3.0 demo reels/lumen` writes the same storyboard into `reels/lumen`; run the same steps on that folder.

A full 60 s capture takes about 3 minutes and composing about 1 to 2 minutes on a 4-core machine.

## Layout

```
plugin/                        the Claude Code plugin (what the plugin directory receives)
plugin/.claude-plugin/         plugin manifest and icon
plugin/commands/reel.md        /reel <url|path|demo> [notes]
plugin/skills/product-reel/SKILL.md  the procedure, schema, pacing and copy rules, review checklist
.claude-plugin/marketplace.json  makes this repository its own marketplace
package.json                   the reelly npm package: the engine the plugin runs with npx
bin/reelly.mjs                 the reelly CLI
mcp/server.mjs                 MCP server (stdio, or HTTP for ChatGPT) over the same scripts
AGENTS.md                      instructions for Codex and other agents in this repository
docs/install.md                install for Claude Code, cloud, Codex, ChatGPT and other MCP hosts
docs/releasing.md              publishing a new version of the package and the plugin
.github/workflows/publish.yml  publishes the package to npm when a GitHub release is published
scripts/capture.mjs            study crawl + deterministic frame capture
scripts/titles.mjs             HTML titles -> transparent PNG
scripts/music.py               score synthesis, user-track beat detection
scripts/compose.py             camera, cuts, titles, vignette -> ffmpeg
scripts/device.py              phone and tablet frame, status bar and stage camera
scripts/review.py              contact sheets and automatic checks
scripts/lib/storyboard.mjs     storyboard loading and beat-grid layout
scripts/lib/browser.mjs        Chromium launch with a fallback to a preinstalled browser
scripts/lib/demo.mjs           writes the demo storyboard into a reel folder
scripts/doctor                 requirement check
scripts/requirements.txt       Python packages
examples/demo/                 Lumen, a small demo product
examples/lumen/storyboard.json the example storyboard (60 s, 120 BPM)
```

## License

MIT
