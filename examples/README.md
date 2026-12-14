# Packed Nuxt examples

These apps are inputs to the [public package contract](../docs/content/1.getting-started/6.compatibility.md). Both use the same archive from `pnpm pack`. Each owns a separate manifest, frozen lockfile and isolated install outside the UI workspace. The playground alone can see development dependencies that a published consumer would lack.

| App | Start here | What to exercise |
| --- | --- | --- |
| [Base](base/nuxt.config.ts) | [App shell](base/app/app.vue) and [article](base/app/pages/index.vue) | Open search with Enter, close with Escape, then use Ctrl+K and choose Contact, Privacy or Open workshop. The data comes from the app. Reach the maintenance page from the mobile menu or desktop footer. |
| [Content](content/nuxt.config.ts) | [Collections](content/content.config.ts) and [configuration](content/app/app.config.ts) | Search for First, inspect the article and follow its adjacent link. Compare `/packed` with `/supplied`. Inspect `/api/navigation.json` and `/api/search.json` for published articles only. |

The [Studio fixture](../tests/consumer/studio) reuses the Content manifest and lock in a third install. It checks registration without collection overrides, a host clipboard helper and empty search indexes. It needs no credentials.

## Run the checks

From the repository root, install the pinned package manager's dependencies and a Chromium headless shell.

```sh
pnpm install --frozen-lockfile
pnpm --dir tests/consumer exec playwright-core install chromium --only-shell
pnpm consumer:check
```

For an existing Chrome or Chromium installation, skip the browser download and set `CHROMIUM_PATH` to the executable. CI uses the Chrome provided by the runner. The [keyboard test](../tests/consumer/search.mjs) serves generated files inside Playwright at mobile and desktop widths and fails on unexpected requests.

Use `pnpm consumer:check --keep` to print and retain the temporary projects for inspection. Run `pnpm exec nuxt dev` inside the retained `base` or `content` directory. Running inside this repository would let the host workspace affect resolution.

## Maintain the fixtures

The [runner](../scripts/validate-consumer.mjs) copies the repository's installation policy, disables hoisting and adds [version-specific dependency declarations](content/package-extensions.yaml) only to Content apps. It never commits a tarball. If the local archive changes, pnpm refreshes its metadata in the temporary copy. Only the local archive's integrity and version may differ from the checked-in lock. All dependency installations use `--frozen-lockfile`.

For intentional dependency changes run `pnpm consumer:check --update-lockfiles` locally, review both lockfile diffs, update the compatibility matrix and rerun `pnpm consumer:check`. Keep each example focused on public UI behavior. Give new features a matching assertion and test the disabled state of optional integrations.
