# Releasing

reelly ships twice: the engine as the `reelly` npm package (the repository root), and the Claude Code plugin from `plugin/`. The plugin runs a pinned engine version with `npx -y reelly@<version>`, so both move together.

1. Optionally check the package first: `pnpm pack`, then run the demo end to end from the tarball (`npx -y --package=./reelly-<version>.tgz reelly demo reels/lumen` and the remaining steps).
2. Publish a GitHub release on `main` tagged with the new version (`v0.4.0`, `reelly@0.4.0` or `0.4.0`). The [Publish to npm](../.github/workflows/publish.yml) workflow sets that version in `package.json`, `plugin/.claude-plugin/plugin.json` and every `reelly@<version>` pin in the docs and skill, commits the change to `main`, moves the tag onto that commit, then runs `pnpm publish` with provenance. You can also run it by hand from the Actions tab with a version.
3. Marketplace installs pick up the new plugin version from `main`.
4. For the Claude plugin directory, submit the `plugin/` folder, not the repository root. The directory accepts only Markdown, JSON and images in it from organizations that aren't Verified, which is why the code lives in the package.

## npm access for the workflow

The workflow publishes with npm [trusted publishing](https://docs.npmjs.com/trusted-publishers) when the package is set up for it, and otherwise with an `NPM_TOKEN` repository secret. A trusted publisher can only be added to a package that already exists, so the first release needs `NPM_TOKEN` (a granular access token that can publish). After that, add `toneflix/reelly` and `publish.yml` as the trusted publisher on npmjs.com and delete the secret.
