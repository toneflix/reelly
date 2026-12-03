# Releasing

reelly ships twice: the engine as the `reelly` npm package (the repository root), and the Claude Code plugin from `plugin/`. The plugin runs a pinned engine version with `npx -y reelly@<version>`, so both move together.

1. Bump the version in `package.json` and `plugin/.claude-plugin/plugin.json`, and every `reelly@<version>` in `plugin/skills/product-reel/SKILL.md`, `README.md` and `docs/install.md`. `git grep -n 'reelly@[0-9]'` lists them.
2. Check the package contents with `pnpm pack --dry-run`, then run the demo end to end from the packed tarball (`pnpm pack`, then `npx -y --package=./reelly-<version>.tgz reelly demo reels/lumen` and the remaining steps).
3. Merge to `main`, then publish a GitHub release tagged `v<version>`. The [Publish to npm](../.github/workflows/publish.yml) workflow checks that the tag, `package.json`, `plugin.json` and every `reelly@<version>` agree, then runs `pnpm publish` with provenance.
4. Marketplace installs pick up the new plugin version from `main`.
5. For the Claude plugin directory, submit the `plugin/` folder, not the repository root. The directory accepts only Markdown, JSON and images in it from organizations that aren't Verified, which is why the code lives in the package.

## npm access for the workflow

The workflow publishes with npm [trusted publishing](https://docs.npmjs.com/trusted-publishers) when the package is set up for it, and otherwise with an `NPM_TOKEN` repository secret. A trusted publisher can only be added to a package that already exists, so the first release needs `NPM_TOKEN` (a granular access token that can publish). After that, add `toneflix/reelly` and `publish.yml` as the trusted publisher on npmjs.com and delete the secret.
