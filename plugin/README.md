# reelly

Turn any product that runs in a browser into a cinematic product reel: a 1080p30 MP4 with an original score, a poster frame and the editable storyboard that made it.

```
/reel http://localhost:5173 "60s, suspenseful, show the editor and sharing"
/reel ./dist
/reel demo
```

Claude does the judgment (studying the product, writing the storyboard and copy, reviewing the result). The [`reelly` npm package](https://www.npmjs.com/package/reelly) does the machinery: deterministic capture in Chromium, titles, a synthesised score, the cut and contact-sheet review. The skill runs it with `npx`. Nothing calls an AI API, and there is no key or account.

## Install

In Claude Code 2.1.275 or later:

```
/plugin install reelly --marketplace toneflix/reelly
```

## Requirements

- [Node 22 or newer](https://nodejs.org/en/download)
- [Python 3.11 or newer](https://www.python.org/downloads/) with numpy, scipy and Pillow
- [ffmpeg](https://ffmpeg.org/download.html) with libx264 and aac
- Chromium for Playwright (see Playwright's [browser install guide](https://playwright.dev/docs/browsers#install-browsers))

Each reel starts with the engine's `doctor` check, which prints the fix for anything missing.

Source, other AI hosts and full docs: [github.com/toneflix/reelly](https://github.com/toneflix/reelly). MIT licensed.
