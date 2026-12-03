# Privacy policy

reelly runs entirely on the machine that makes the reel. It has no server, no account and no analytics, and toneflix receives no data from it.

## What reelly touches

- **The product you film.** reelly opens the URL or local folder you give it in a headless Chromium and saves screenshots, page snapshots, frames and the finished reel under `reels/<name>/` on your machine. Nothing is uploaded.
- **Your AI assistant.** Claude, or another assistant driving the reelly MCP server, reads those screenshots, contact sheets and reports to write and review the reel. That goes through your assistant under its own provider's terms, not through reelly.

## Network requests reelly makes

- **npm registry**, when `npx` downloads the `reelly` package and its dependencies.
- **Playwright's download servers**, if you run `reelly browser` to fetch Chromium.
- **Google Fonts**, when a storyboard's titles use a web font. The request carries the font name and the usual browser headers.
- **The product's own URL** and whatever that product loads, the same as opening it in a browser.

reelly sends no telemetry and doesn't contact toneflix.

## MCP server over HTTP

If you run `reelly mcp --http` behind a tunnel, whoever holds its URL can use the tools on that machine. That server is yours to run and secure; see [docs/install.md](docs/install.md#chatgpt).

## Contact

Questions go to [GitHub issues](https://github.com/toneflix/reelly/issues).
