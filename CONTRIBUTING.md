# Contributing

Read the [README](README.md) for the package scope and the [layer structure guide](docs/content/2.concepts/3.layer-structure.md) for the responsibilities of the base and Content layers.

## Local development

Use the package manager declared in [package.json](package.json) and the Node release line used by [CI](.github/workflows/ci.yml). The consumer support range is declared in `engines`.

Run `pnpm install` and use `pnpm dev` for the playground or `pnpm docs` for Docus.

## Verification

- Run `pnpm lint`, `pnpm typecheck`, and `pnpm test` for source changes.
- Run `pnpm build` to verify playground routes and the generated content.
- Run `pnpm consumer:check` for package exports, layer registration, or generated types. Follow the [packed examples](examples/README.md) for Chromium setup and lockfile maintenance.
- Run `pnpm docs:typecheck:server` for docs server code and `pnpm docs:build` for pages and generated references. Use `pnpm docs:build:server` for deployments that serve live MCP.

Use the [product docs](docs/content/) for usage guides. Keep version ranges in the relevant manifest and update the existing guide when behavior changes.

## Public contract

Every public feature, export or integration needs a matching test and an update to the [compatibility matrix](docs/content/1.getting-started/6.compatibility.md). Exercise the installed package in the relevant example. Cover the default and enabled states of opt-ins. Keep domain workflows, private inputs and host-specific overrides in their owning projects.

Before a release, use the same archive in disposable copies of representative applications. Record the source revisions, archive checksum, host pins, any direct dependency additions and the results of frozen installs, type checks, builds and relevant local routes. Compare failures with the original host when possible. Record skipped or blocked checks separately. Keep host details and integration evidence out of public fixtures.

## Releases

Use Conventional Commits. During v0, compatible changes increment patch and breaking changes increment minor. Use `pnpm release:preview` to review the proposed version and changelog.

On a clean worktree, `pnpm release` creates a local release commit and annotated tag. For prereleases, use `pnpm release:pre`, `pnpm release:alpha`, or `pnpm release:beta`.

When authorized, push the release commit and tag with `git push --follow-tags`. Tag CI validates the package and creates the GitHub release from the matching version in `CHANGELOG.md`. npm publication is a separate `pnpm publish` step. Use `pnpm publish --tag next` for prereleases.

If tag CI fails, fix the cause and rerun the failed workflow when possible. Prepare a new version if the tagged source needs correction. Preserve published tags.
