# Releasing

reelly ships twice: the engine as the `reelly` npm package (the repository root), and the Claude Code plugin from `plugin/`. The plugin runs a pinned engine version with `npx -y reelly@<version>`, so both move together.

1. Bump the version in `package.json` and `plugin/.claude-plugin/plugin.json`, and every `reelly@<version>` in `plugin/skills/product-reel/SKILL.md`, `README.md` and `docs/install.md`. `git grep -n 'reelly@[0-9]'` lists them.
2. Check the package contents with `npm pack --dry-run`, then run the demo end to end from the packed tarball (`npm pack`, then `npx -y --package=./reelly-<version>.tgz reelly demo reels/lumen` and the remaining steps).
3. Publish the engine with `npm publish` (see npm's [publishing guide](https://docs.npmjs.com/creating-and-publishing-unscoped-public-packages)).
4. Merge to `main`. Marketplace installs pick up the new plugin version from there.
5. For the Claude plugin directory, submit the `plugin/` folder, not the repository root. The directory accepts only Markdown, JSON and images in it from organizations that aren't Verified, which is why the code lives in the package.
