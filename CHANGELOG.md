# Changelog


## v0.21.0

### Breaking changes

- The base layer no longer initializes Config Variants or exposes shared Content variants and `useCategoryBadge`. Extend `@happydesigns/ui/content` for these features. Apps with independent registries can register their own module. The Content layer now uses `@happydesigns/config-variants`. See the [upgrade notes](docs/content/1.getting-started/5.upgrade-notes.md).

### Enhancements

- Use `HArticleLayout`, `HBlogArticleLayout` and `useLayoutOptions` with app-owned data in the base layer.
- Configure article collections via `app.articleCollections` and the named Content layout via `app.content.layout`. Existing variant defaults still apply.

### Fixes

- Keep optional article collection settings available to Nuxt's inferred types in packed Content apps.
- Accept inherited variant sorting in article queries and `HSurround`. Only pass complete, valid orders to Nuxt Content.
- Preserve `HCopyButton` feedback when an app provides a different `useClipboard` auto-import.
- Keep separator links outside semantic separators, wrap actions when space runs out and preserve a plain separator when no action resolves.

## v0.20.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.20.1...v0.20.2)

### 🩹 Fixes

- **content:** Use typed Nuxt fetch for search data ([c6dbe3b](https://github.com/happydesigns/ui/commit/c6dbe3b))
- **build:** Align Nuxt dependencies and restore OG rendering ([573461f](https://github.com/happydesigns/ui/commit/573461f))
- **deps:** Update Nuxt UI, Content and Studio ([f49467d](https://github.com/happydesigns/ui/commit/f49467d))

### 💅 Refactors

- **server:** Adopt portable Nuxt docs handlers ([e1b3778](https://github.com/happydesigns/ui/commit/e1b3778))

### ✅ Tests

- Isolate packed consumers and focus on public behavior ([861ef01](https://github.com/happydesigns/ui/commit/861ef01))

### 🤖 CI

- **release:** Publish verified GitHub releases from version tags ([04094d6](https://github.com/happydesigns/ui/commit/04094d6))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.20.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.20.0...v0.20.1)

### 🚀 Enhancements

- **ui:** Add branded maintenance page with subtle background ([d6a638e](https://github.com/happydesigns/ui/commit/d6a638e))
- **search:** Decouple site navigation from content indexes ([9cceb96](https://github.com/happydesigns/ui/commit/9cceb96))

### 🤖 CI

- Consolidate playground build and prerender checks ([63a20f5](https://github.com/happydesigns/ui/commit/63a20f5))

### ❤️ Contributors

- Jan Fröhlich <jan.froehlich.janf@gmail.com>

## v0.20.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.19.3...v0.20.0)

### 💅 Refactors

- ⚠️  Make Nuxt Content an optional UI layer ([a7142bf](https://github.com/happydesigns/ui/commit/a7142bf))

### 🎨 Styles

- Fix import and package file ordering ([0f439f3](https://github.com/happydesigns/ui/commit/0f439f3))

#### ⚠️ Breaking Changes

- ⚠️  Make Nuxt Content an optional UI layer ([a7142bf](https://github.com/happydesigns/ui/commit/a7142bf))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.19.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.19.2...v0.19.3)

### 🚀 Enhancements

- **navigation:** Add shared responsive breadcrumbs ([1bf829c](https://github.com/happydesigns/ui/commit/1bf829c))
- **config:** Support content-managed owner settings ([76630f9](https://github.com/happydesigns/ui/commit/76630f9))

### 🩹 Fixes

- **playground:** Define settings as a singleton ([10c3c36](https://github.com/happydesigns/ui/commit/10c3c36))

### 💅 Refactors

- **config:** Use generated variant app config types ([d12907c](https://github.com/happydesigns/ui/commit/d12907c))

### 🏡 Chore

- Declare supported Node versions ([a1a63e7](https://github.com/happydesigns/ui/commit/a1a63e7))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.19.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.19.1...v0.19.2)

### 🚀 Enhancements

- **content:** Add shared content page renderer ([4710d42](https://github.com/happydesigns/ui/commit/4710d42))
- **shell:** Add reusable site header ([0527c71](https://github.com/happydesigns/ui/commit/0527c71))

### 📖 Documentation

- **shell:** Add header navigation group ([1554dbf](https://github.com/happydesigns/ui/commit/1554dbf))

### ✅ Tests

- **package:** Verify shared page and shell APIs ([07355db](https://github.com/happydesigns/ui/commit/07355db))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.19.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.19.0...v0.19.1)

### 💅 Refactors

- **schemas:** Adopt bound variant resolver ([b4d24fc](https://github.com/happydesigns/ui/commit/b4d24fc))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.19.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.18.0...v0.19.0)

### 🩹 Fixes

- **types:** Preserve flexible collection contracts ([ec887af](https://github.com/happydesigns/ui/commit/ec887af))

### 💅 Refactors

- **content:** ⚠️  Make collections consumer-owned ([528a18d](https://github.com/happydesigns/ui/commit/528a18d))

### 📖 Documentation

- **content:** Explain consumer-owned collections ([f9cc246](https://github.com/happydesigns/ui/commit/f9cc246))

### ✅ Tests

- **content:** Validate arbitrary consumer collections ([1744539](https://github.com/happydesigns/ui/commit/1744539))

#### ⚠️ Breaking Changes

- **content:** ⚠️  Make collections consumer-owned ([528a18d](https://github.com/happydesigns/ui/commit/528a18d))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.18.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.5...v0.18.0)

### 🩹 Fixes

- **layout:** Let toc control sidebar visibility ([2e0fd3f](https://github.com/happydesigns/ui/commit/2e0fd3f))

### 💅 Refactors

- **content:** ⚠️  Unify content page contract ([969348f](https://github.com/happydesigns/ui/commit/969348f))

### 📖 Documentation

- **playground:** Demonstrate content layout modes ([139d170](https://github.com/happydesigns/ui/commit/139d170))

#### ⚠️ Breaking Changes

- **content:** ⚠️  Unify content page contract ([969348f](https://github.com/happydesigns/ui/commit/969348f))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.17.5

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.4...v0.17.5)

### 🩹 Fixes

- **content:** Restore flexible page collections ([0b1d05a](https://github.com/happydesigns/ui/commit/0b1d05a))
- **content:** Respect explicit toc state ([5026490](https://github.com/happydesigns/ui/commit/5026490))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.17.4

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.3...v0.17.4)

### 🩹 Fixes

- **content:** Separate page and content variant traits ([e3a0d19](https://github.com/happydesigns/ui/commit/e3a0d19))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.17.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.2...v0.17.3)

### 🚀 Enhancements

- **layout:** Add content-backed page layout ([8c7e218](https://github.com/happydesigns/ui/commit/8c7e218))

### 📖 Documentation

- **playground:** Showcase shared page layouts ([2d33da3](https://github.com/happydesigns/ui/commit/2d33da3))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.17.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.1...v0.17.2)

### 🩹 Fixes

- **layout:** Restore Nuxt UI page proportions ([9a953b9](https://github.com/happydesigns/ui/commit/9a953b9))

### ❤️ Contributors

- Jan Fröhlich <jan.froehlich.janf@gmail.com>

## v0.17.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.17.0...v0.17.1)

### 🩹 Fixes

- **layout:** Align content header with table of contents ([ddd62dd](https://github.com/happydesigns/ui/commit/ddd62dd))

### 📖 Documentation

- **package:** Improve package discoverability ([55bbd2f](https://github.com/happydesigns/ui/commit/55bbd2f))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.17.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.16.0...v0.17.0)

### 🚀 Enhancements

- **search:** Generalize the sf content search ([7e01c14](https://github.com/happydesigns/ui/commit/7e01c14))
- **navigation:** Generalize sf active link handling ([fe32095](https://github.com/happydesigns/ui/commit/fe32095))
- **playground:** Compose a branded app shell ([21d75e2](https://github.com/happydesigns/ui/commit/21d75e2))
- **playground:** Build the editorial showcase pages ([b3cb3ca](https://github.com/happydesigns/ui/commit/b3cb3ca))
- **search:** Validate generated public indexes ([9b9ce1c](https://github.com/happydesigns/ui/commit/9b9ce1c))
- **docs:** Redesign the documentation landing page ([32add14](https://github.com/happydesigns/ui/commit/32add14))

### 🔥 Performance

- **content:** Batch article author resolution ([08ea5ec](https://github.com/happydesigns/ui/commit/08ea5ec))
- **content:** Index shared collection queries ([d712616](https://github.com/happydesigns/ui/commit/d712616))

### 🩹 Fixes

- **content:** Expose reusable snippet and carousel components ([54201d6](https://github.com/happydesigns/ui/commit/54201d6))
- **layout:** Refine responsive content page structure ([72783ef](https://github.com/happydesigns/ui/commit/72783ef))
- **types:** Normalize configured date format options ([149a345](https://github.com/happydesigns/ui/commit/149a345))
- **css:** Keep shared icon spacing extractor-safe ([d647773](https://github.com/happydesigns/ui/commit/d647773))
- **css:** Preserve runtime display variants in consumers ([88b7f57](https://github.com/happydesigns/ui/commit/88b7f57))
- **css:** Unify Tailwind compilation in consumers ([c63a240](https://github.com/happydesigns/ui/commit/c63a240))
- **layout:** Reclaim width without table of contents ([ec8b0fe](https://github.com/happydesigns/ui/commit/ec8b0fe))
- **content:** Align reactive data with Nuxt patterns ([cf174c4](https://github.com/happydesigns/ui/commit/cf174c4))
- **studio:** Require explicit consumer configuration ([448ce2f](https://github.com/happydesigns/ui/commit/448ce2f))
- **docs:** Use single-language root routes ([ac684d0](https://github.com/happydesigns/ui/commit/ac684d0))
- **docs:** Harden the Docus app shell ([7291d5e](https://github.com/happydesigns/ui/commit/7291d5e))

### 💅 Refactors

- **config:** Use native nuxt-variants inference ([f203b75](https://github.com/happydesigns/ui/commit/f203b75))
- **types:** Tighten public content contracts ([6795a23](https://github.com/happydesigns/ui/commit/6795a23))
- **core:** Harden shared config and UI behavior ([dda9b63](https://github.com/happydesigns/ui/commit/dda9b63))
- **core:** Make the root app shell consumer-safe ([20341fc](https://github.com/happydesigns/ui/commit/20341fc))
- **types:** Preserve Nuxt Content query safety ([6d1bca9](https://github.com/happydesigns/ui/commit/6d1bca9))

### 📖 Documentation

- **css:** Document the single-entry setup ([af05bb5](https://github.com/happydesigns/ui/commit/af05bb5))

### 🏡 Chore

- **release:** Prepare 0.17 beta on the updated Nuxt stack ([dcfdc4d](https://github.com/happydesigns/ui/commit/dcfdc4d))

### ✅ Tests

- **package:** Validate a packed consumer app ([b85eb0a](https://github.com/happydesigns/ui/commit/b85eb0a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.16.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.15.1...v0.16.0)

### 🚀 Enhancements

- **content:** ⚠️  Replace status with published flag ([5238c20](https://github.com/happydesigns/ui/commit/5238c20))

### 🩹 Fixes

- **content:** Stabilize user schemas for Studio ([f3c6b3b](https://github.com/happydesigns/ui/commit/f3c6b3b))

#### ⚠️ Breaking Changes

- **content:** ⚠️  Replace status with published flag ([5238c20](https://github.com/happydesigns/ui/commit/5238c20))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.15.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.15.0...v0.15.1)

### 🚀 Enhancements

- **studio:** Add reusable login button ([4c4c002](https://github.com/happydesigns/ui/commit/4c4c002))

### 🩹 Fixes

- **footer:** Make copyright homepage optional ([f7db86b](https://github.com/happydesigns/ui/commit/f7db86b))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.15.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.14.0...v0.15.0)

### 🚀 Enhancements

- **docs:** Improve generated component references ([ca0a22a](https://github.com/happydesigns/ui/commit/ca0a22a))

### 🩹 Fixes

- Repair ui docs routing and reference data ([c26d253](https://github.com/happydesigns/ui/commit/c26d253))
- **ui:** Harden reusable component contracts ([1b1b7b3](https://github.com/happydesigns/ui/commit/1b1b7b3))
- **content:** Refresh surround navigation on route changes ([1ed07a6](https://github.com/happydesigns/ui/commit/1ed07a6))
- **playground:** Highlight active navigation sections ([4e8fa58](https://github.com/happydesigns/ui/commit/4e8fa58))
- **ci:** Install pnpm before configuring cache ([6c4d991](https://github.com/happydesigns/ui/commit/6c4d991))

### 📖 Documentation

- Fix playground article links ([a4537e7](https://github.com/happydesigns/ui/commit/a4537e7))
- Add happydesigns ui docus site ([0c96efb](https://github.com/happydesigns/ui/commit/0c96efb))
- Fix docus section routing ([3494cb5](https://github.com/happydesigns/ui/commit/3494cb5))
- Clarify section entry pages ([6ae516e](https://github.com/happydesigns/ui/commit/6ae516e))
- Restructure product documentation ([eaa77f9](https://github.com/happydesigns/ui/commit/eaa77f9))
- Record UI quality reference research ([62ae0b3](https://github.com/happydesigns/ui/commit/62ae0b3))

### 🏡 Chore

- **tooling:** Add repository quality gates ([16b6867](https://github.com/happydesigns/ui/commit/16b6867))
- **config:** Set app compatibility dates ([f0cd2c5](https://github.com/happydesigns/ui/commit/f0cd2c5))
- **eslint:** Decouple config from Nuxt layer ([75b86ab](https://github.com/happydesigns/ui/commit/75b86ab))
- Merge UI stabilization changes ([9a3f696](https://github.com/happydesigns/ui/commit/9a3f696))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.14.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.5...v0.14.0)

### 🚀 Enhancements

- **variants:** Add nuxt-variants module with variant registry in nuxt.config ([e5cc9a1](https://github.com/happydesigns/ui/commit/e5cc9a1))

### 🩹 Fixes

- Remove _meta from frontmatter ([5001186](https://github.com/happydesigns/ui/commit/5001186))
- **layouts:** Remove header! non-null assertion in content.vue ([a84a8d6](https://github.com/happydesigns/ui/commit/a84a8d6))
- **content:** Support typed page collections ([cdea3e7](https://github.com/happydesigns/ui/commit/cdea3e7))
- Stabilize content navigation loading ([7416117](https://github.com/happydesigns/ui/commit/7416117))
- Disable lazy article list loading ([fe261cd](https://github.com/happydesigns/ui/commit/fe261cd))

### 💅 Refactors

- **schemas:** Migrate to @h4designs/nuxt-variants schema helpers ([b793aeb](https://github.com/happydesigns/ui/commit/b793aeb))
- **composables:** Replace useCollectionConfig with useVariant ([e5d1212](https://github.com/happydesigns/ui/commit/e5d1212))
- **components:** Migrate to useVariant API ([4a1754f](https://github.com/happydesigns/ui/commit/4a1754f))
- **config:** Migrate app.config from content.* to variants structure ([919ea8c](https://github.com/happydesigns/ui/commit/919ea8c))
- **types:** Comment out old trait and collection config interfaces ([6465604](https://github.com/happydesigns/ui/commit/6465604))
- **layouts:** Migrate content.vue to useVariant API ([a090a8e](https://github.com/happydesigns/ui/commit/a090a8e))
- **types:** Replace commented-out types with ActionButton ([62c7129](https://github.com/happydesigns/ui/commit/62c7129))
- **traits:** Migrate CopyButton and Surround to useVariant with flat props ([9f88b1d](https://github.com/happydesigns/ui/commit/9f88b1d))
- **traits:** Migrate Separator and SeparatorButtons to typed props ([5b90be6](https://github.com/happydesigns/ui/commit/5b90be6))
- **traits:** Replace Authors page prop with typed authors and target ([e0d7f06](https://github.com/happydesigns/ui/commit/e0d7f06))
- **traits:** Replace page prop with specific typed props across display traits ([010cc9a](https://github.com/happydesigns/ui/commit/010cc9a))
- **callers:** Pass specific props to trait components ([6c5260d](https://github.com/happydesigns/ui/commit/6c5260d))
- **utils:** Type resolvePageHeader with schema and Nuxt UI types ([6b5ade4](https://github.com/happydesigns/ui/commit/6b5ade4))
- **layouts:** Broaden article.vue generic to keyof PageCollections & ('article' ([ 'event')](https://github.com/happydesigns/ui/commit/ 'event')))
- **article:** Extract URL query sync into useArticleListQuery ([15a6430](https://github.com/happydesigns/ui/commit/15a6430))
- **traits:** Remove useVariant from trait components, use plain props ([78724d9](https://github.com/happydesigns/ui/commit/78724d9))
- **surround:** Introduce QueryConfig types for proper type safety ([3fa0895](https://github.com/happydesigns/ui/commit/3fa0895))
- **surround:** Remove redundant standalone query props, simplify QueryConfig ([f23de52](https://github.com/happydesigns/ui/commit/f23de52))

### 🏡 Chore

- Migrate to nuxt-variants ([58e6b35](https://github.com/happydesigns/ui/commit/58e6b35))
- Rename package from @h4designs/ui to @happydesigns/ui ([d85c51e](https://github.com/happydesigns/ui/commit/d85c51e))
- Update lockfile ([c726b34](https://github.com/happydesigns/ui/commit/c726b34))
- Set npm package to public ([d6f19eb](https://github.com/happydesigns/ui/commit/d6f19eb))
- Remove unused variable ([18af2e7](https://github.com/happydesigns/ui/commit/18af2e7))
- Promote nuxt variants dependency ([c3f5cee](https://github.com/happydesigns/ui/commit/c3f5cee))
- Update nuxt variants dependency ([5b81497](https://github.com/happydesigns/ui/commit/5b81497))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))
- 1df43df <Jan Fröhlich>

## v0.13.5

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.4...v0.13.5)

### 🚀 Enhancements

- **authors:** Open author links in new tab via configurable user trait ([c06ed5a](https://github.com/happydesigns/ui/commit/c06ed5a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.13.4

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.3...v0.13.4)

### 🚀 Enhancements

- **backButton:** Add independent `to` link, falling back to breadcrumbs ([18e129d](https://github.com/happydesigns/ui/commit/18e129d))

### 🩹 Fixes

- **separator:** Remove gap when no buttons are configured ([f938ca8](https://github.com/happydesigns/ui/commit/f938ca8))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.13.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.2...v0.13.3)

### 💅 Refactors

- **schemas:** Use plain objects for individual exports, wrap in convenience records ([acf1695](https://github.com/happydesigns/ui/commit/acf1695))

### 🏡 Chore

- Update lockfile ([a49d0d6](https://github.com/happydesigns/ui/commit/a49d0d6))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.13.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.1...v0.13.2)

### 💅 Refactors

- **schemas:** Suffix all trait and collection exports ([ed36b3a](https://github.com/happydesigns/ui/commit/ed36b3a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.13.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.13.0...v0.13.1)

### 🚀 Enhancements

- **schemas:** Export traits and collections for app consumption ([eecbe9f](https://github.com/happydesigns/ui/commit/eecbe9f))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.13.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.12.2...v0.13.0)

### 🚀 Enhancements

- Add nuxt-content-traits module and zod dependency ([a81d191](https://github.com/happydesigns/ui/commit/a81d191))
- **traits:** Add surround, copyButton, actionButtons, backButton UI feature traits ([8dc90dc](https://github.com/happydesigns/ui/commit/8dc90dc))
- **config:** Add toc trait to event collection ([d96c129](https://github.com/happydesigns/ui/commit/d96c129))
- **traits:** Add report-github-issue button type and empty default buttons ([4d90822](https://github.com/happydesigns/ui/commit/4d90822))
- **traits:** Register separator as a content trait ([4b95426](https://github.com/happydesigns/ui/commit/4b95426))
- **playground:** Add Articles and Events header navigation links ([6bab216](https://github.com/happydesigns/ui/commit/6bab216))

### 🩹 Fixes

- **playground:** Update content.config and app.config for v2 migration ([2d7c01f](https://github.com/happydesigns/ui/commit/2d7c01f))
- **playground:** Move shared German translations to content.traits ([b4f7218](https://github.com/happydesigns/ui/commit/b4f7218))
- **layouts:** Restore Collections import in event layout ([ce462fb](https://github.com/happydesigns/ui/commit/ce462fb))
- **layouts:** Cast page to any for toc access in unified article layout ([e77ebae](https://github.com/happydesigns/ui/commit/e77ebae))
- **playground:** Pass collection=event to article layout in events page ([d55c05d](https://github.com/happydesigns/ui/commit/d55c05d))
- **traits:** Resolve null vs undefined type error in ActionButtons ([2154ee3](https://github.com/happydesigns/ui/commit/2154ee3))

### 💅 Refactors

- **schemas:** Restructure into traits and collections ([715e0bf](https://github.com/happydesigns/ui/commit/715e0bf))
- Migrate to nuxt-content-traits v2 API in content.config.ts ([6da0157](https://github.com/happydesigns/ui/commit/6da0157))
- **app.config:** Move collection defaults from app to content namespace ([d3d4b6c](https://github.com/happydesigns/ui/commit/d3d4b6c))
- **useCollectionConfig:** Read from appConfig.content.collections ([3849b0e](https://github.com/happydesigns/ui/commit/3849b0e))
- **config:** Extract UI feature trait config types and move defaults to content.traits ([b2cda33](https://github.com/happydesigns/ui/commit/b2cda33))
- **components:** Use useCollectionTraits instead of useCollectionConfig ([e45c2ea](https://github.com/happydesigns/ui/commit/e45c2ea))
- **layouts:** Gate UI feature components behind hasTrait() checks ([7d9fe74](https://github.com/happydesigns/ui/commit/7d9fe74))
- **traits:** Split seo trait into header and toc ([f7f0b6a](https://github.com/happydesigns/ui/commit/f7f0b6a))
- **layouts:** Unify article and event layouts via shared headline components ([aacd0d3](https://github.com/happydesigns/ui/commit/aacd0d3))
- **layouts:** Tighten collection types across layouts and article components ([07761df](https://github.com/happydesigns/ui/commit/07761df))
- **layouts:** Remove event layout in favor of unified article layout ([f7f56b3](https://github.com/happydesigns/ui/commit/f7f56b3))
- **layouts:** Extract TOC into HArticleToc component ([98fd88d](https://github.com/happydesigns/ui/commit/98fd88d))
- **layouts:** Extract HArticlePage and widen collection type ([3eb9a5d](https://github.com/happydesigns/ui/commit/3eb9a5d))
- **components:** Move trait-rendering components to components/traits/ ([684dd6c](https://github.com/happydesigns/ui/commit/684dd6c))
- **components:** Rename Article* traits to Content* and split ArticleFooter ([6427931](https://github.com/happydesigns/ui/commit/6427931))
- **traits:** Replace ContentEditButton/ReportButton with generic ContentActionButtons ([3401ac2](https://github.com/happydesigns/ui/commit/3401ac2))
- **traits:** Remove hasTrait from individual trait components ([d02d0d9](https://github.com/happydesigns/ui/commit/d02d0d9))
- **traits:** Pass config as props instead of resolving collection inside traits ([df0a81a](https://github.com/happydesigns/ui/commit/df0a81a))
- **ContentActionButtons:** Replace map/filter with flatMap to avoid explicit casting ([3d06634](https://github.com/happydesigns/ui/commit/3d06634))
- **traits:** Rename actionButtons → separator, ArticleActionSeparator → ArticleSeparator ([f01e759](https://github.com/happydesigns/ui/commit/f01e759))
- **traits:** Move ArticleSeparator to traits/Separator (not article-specific) ([f89fab1](https://github.com/happydesigns/ui/commit/f89fab1))
- **traits:** Remove Content prefix from trait components ([5491145](https://github.com/happydesigns/ui/commit/5491145))
- **traits:** Rename ActionButtons to SeparatorButtons ([0641fe0](https://github.com/happydesigns/ui/commit/0641fe0))
- **article:** Unify ArticleGridDate and EventGridDate into one component ([4f7c230](https://github.com/happydesigns/ui/commit/4f7c230))

### 🏡 Chore

- **release:** V0.12.2 ([4016901](https://github.com/happydesigns/ui/commit/4016901))
- Add .claude to .gitignore ([7f19e4d](https://github.com/happydesigns/ui/commit/7f19e4d))
- Add nuxt-ui agent skill ([2a3fd9a](https://github.com/happydesigns/ui/commit/2a3fd9a))
- Lint ([2e57ccf](https://github.com/happydesigns/ui/commit/2e57ccf))
- **playground:** Add image ([2421e91](https://github.com/happydesigns/ui/commit/2421e91))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.12.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.12.1...v0.12.2)

### 🩹 Fixes

- **styles:** Avoid ContentSurround collapse ([a6c8bf4](https://github.com/happydesigns/ui/commit/a6c8bf4))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.12.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.12.0...v0.12.1)

### 🩹 Fixes

- **articles:** Improve default sorting and status handling ([c92f60f](https://github.com/happydesigns/ui/commit/c92f60f))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.12.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.11.0...v0.12.0)

### 🚀 Enhancements

- ⚠️  Restructure appConfig to use collections for article and event ([c67072c](https://github.com/happydesigns/ui/commit/c67072c))
- ⚠️  Consolidate surround navigation and introduce shared query configuration ([38ad2e8](https://github.com/happydesigns/ui/commit/38ad2e8))
- ⚠️  Implement configuration inheritance and smart config merger ([c8bc800](https://github.com/happydesigns/ui/commit/c8bc800))

### 🩹 Fixes

- **playground:** Update configuration and fix lint errors ([734fb24](https://github.com/happydesigns/ui/commit/734fb24))
- Set default collection to article in article components ([ee72aef](https://github.com/happydesigns/ui/commit/ee72aef))
- Overwrite arrays in collection config merger ([b216eea](https://github.com/happydesigns/ui/commit/b216eea))
- **articles:** Default to undefined sort, status ([ad68827](https://github.com/happydesigns/ui/commit/ad68827))

### 💅 Refactors

- Update components and layouts for new collections structure and fallback logic ([bee3c2b](https://github.com/happydesigns/ui/commit/bee3c2b))
- Rename config to collectionConfig and remove hardcoded fallback ([c9f6715](https://github.com/happydesigns/ui/commit/c9f6715))
- Rename Content layout components to Article components ([fcafc3f](https://github.com/happydesigns/ui/commit/fcafc3f))
- Use query defaults in useArticleList and simplify playground ([1abf9a7](https://github.com/happydesigns/ui/commit/1abf9a7))

### 🏡 Chore

- Update pnpm-workspace.yaml ([7b4a743](https://github.com/happydesigns/ui/commit/7b4a743))
- Reorganize components into subdirectories ([326eec8](https://github.com/happydesigns/ui/commit/326eec8))
- **playground:** Add justify classes to AppFooter ([f3ab2ea](https://github.com/happydesigns/ui/commit/f3ab2ea))
- **playground:** Fix article ([75adba3](https://github.com/happydesigns/ui/commit/75adba3))

### 🎨 Styles

- Fix import order in useCollectionConfig ([1d73493](https://github.com/happydesigns/ui/commit/1d73493))

#### ⚠️ Breaking Changes

- ⚠️  Restructure appConfig to use collections for article and event ([c67072c](https://github.com/happydesigns/ui/commit/c67072c))
- ⚠️  Consolidate surround navigation and introduce shared query configuration ([38ad2e8](https://github.com/happydesigns/ui/commit/38ad2e8))
- ⚠️  Implement configuration inheritance and smart config merger ([c8bc800](https://github.com/happydesigns/ui/commit/c8bc800))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.11.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.6...v0.11.0)

### 🚀 Enhancements

- **ui:** Make no results message and icon customizable per collection ([282d479](https://github.com/happydesigns/ui/commit/282d479))
- **ui:** Implement article surround navigation for event pages ([529969c](https://github.com/happydesigns/ui/commit/529969c))
- **ui:** Implement generic content action separator and surround components for articles and events ([b92640a](https://github.com/happydesigns/ui/commit/b92640a))
- **ui:** Refactor content components for better type safety and collection-specific surroundings ([e9568cf](https://github.com/happydesigns/ui/commit/e9568cf))

### 💅 Refactors

- **event:** ⚠️  Flatten date structure to improve sorting and surround navigation ([82ada4a](https://github.com/happydesigns/ui/commit/82ada4a))

### 🏡 Chore

- Lint ([274d44f](https://github.com/happydesigns/ui/commit/274d44f))
- **playground:** Add mock events for surround testing ([88b8110](https://github.com/happydesigns/ui/commit/88b8110))
- **playground:** Explicitly sort events page by date DESC ([8718fda](https://github.com/happydesigns/ui/commit/8718fda))
- Lint events ([a5dfdb8](https://github.com/happydesigns/ui/commit/a5dfdb8))

#### ⚠️ Breaking Changes

- **event:** ⚠️  Flatten date structure to improve sorting and surround navigation ([82ada4a](https://github.com/happydesigns/ui/commit/82ada4a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.6

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.5...v0.10.6)

### 🩹 Fixes

- **ui:** Prevent leading or trailing middot in article and event layouts ([0477c2e](https://github.com/happydesigns/ui/commit/0477c2e))
- **ui:** Ensure pagination and category state are persisted in browser history ([44238b9](https://github.com/happydesigns/ui/commit/44238b9))

### 🏡 Chore

- **playground:** Normalize content frontmatter and format markdown files ([8776d9d](https://github.com/happydesigns/ui/commit/8776d9d))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.5

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.4...v0.10.5)

### 🚀 Enhancements

- **articles:** Improve navigation seamlessness with delayed loader and data retention ([c648af5](https://github.com/happydesigns/ui/commit/c648af5))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.4

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.3...v0.10.4)

### 🩹 Fixes

- **articles:** Support MaybeRefOrGetter in useArticleList options ([ee06792](https://github.com/happydesigns/ui/commit/ee06792))
- **articles:** Improve useAsyncData key stability in useArticleList ([4c1872c](https://github.com/happydesigns/ui/commit/4c1872c))

### 🏡 Chore

- **playground:** Filter for published articles ([6b1e806](https://github.com/happydesigns/ui/commit/6b1e806))
- **playground:** Add studio repo ([4fb578f](https://github.com/happydesigns/ui/commit/4fb578f))
- Add cross-env dependency ([0706cea](https://github.com/happydesigns/ui/commit/0706cea))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.2...v0.10.3)

### 🚀 Enhancements

- **articles:** Add sort and status options to useArticleList and components ([8122c43](https://github.com/happydesigns/ui/commit/8122c43))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.1...v0.10.2)

### 🩹 Fixes

- **events:** Add optional chaining to date property access to prevent runtime errors ([39c33bc](https://github.com/happydesigns/ui/commit/39c33bc))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.10.0...v0.10.1)

### 🩹 Fixes

- **events:** Switch to simple dates and only show range if start differs from end ([486bac7](https://github.com/happydesigns/ui/commit/486bac7))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.10.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.9.0...v0.10.0)

### 🚀 Enhancements

- Implement collection-specific configuration system ([7be03f1](https://github.com/happydesigns/ui/commit/7be03f1))
- Add event listing and pages to playground ([8e2a0ad](https://github.com/happydesigns/ui/commit/8e2a0ad))
- Improve event location display and support clickable links ([58295f0](https://github.com/happydesigns/ui/commit/58295f0))
- Use full datetimes for events and add formatDateTime utility ([508b4da](https://github.com/happydesigns/ui/commit/508b4da))
- Inherit Nuxt UI Button schema for event links ([b7849ac](https://github.com/happydesigns/ui/commit/b7849ac))
- Support categories for events and hide empty tags ([4a8b8b4](https://github.com/happydesigns/ui/commit/4a8b8b4))
- Add category display to event layout ([c453518](https://github.com/happydesigns/ui/commit/c453518))

### 🩹 Fixes

- Import missing configuration types in layouts and components ([67a8354](https://github.com/happydesigns/ui/commit/67a8354))
- Import ArticleConfig in useArticleList composable ([96a9ea6](https://github.com/happydesigns/ui/commit/96a9ea6))
- Add event collection to layer content config to resolve type errors ([ff2bf86](https://github.com/happydesigns/ui/commit/ff2bf86))
- Explicitly import date utilities in layouts to resolve TypeScript errors ([fbae5e6](https://github.com/happydesigns/ui/commit/fbae5e6))
- Support both date strings and range objects in ArticleGrid ([6ac5fa6](https://github.com/happydesigns/ui/commit/6ac5fa6))
- Add missing import for formatDateTime in EventGridDate ([8b4d194](https://github.com/happydesigns/ui/commit/8b4d194))
- Ensure event layout uses event-specific footer labels ([ec40836](https://github.com/happydesigns/ui/commit/ec40836))
- **layouts:** Improvements for article and event layouts ([ff5c576](https://github.com/happydesigns/ui/commit/ff5c576))
- **blog:** Improve reactivity, pagination and URL management ([02f2031](https://github.com/happydesigns/ui/commit/02f2031))
- **separator:** Fix TS error by adding optional chaining for config ([036963b](https://github.com/happydesigns/ui/commit/036963b))
- Remove flex class from article ([48e8d61](https://github.com/happydesigns/ui/commit/48e8d61))

### 💅 Refactors

- ⚠️  Simplify article date schema and remove dateEnd reference ([e74773f](https://github.com/happydesigns/ui/commit/e74773f))
- Use slots and dynamic components for modular article grid customization ([afbf1ab](https://github.com/happydesigns/ui/commit/afbf1ab))
- Simplify modular rendering to use standard slots and manual overrides ([67dfaff](https://github.com/happydesigns/ui/commit/67dfaff))
- Move EventGridDate to layer for reusability ([d4b64b8](https://github.com/happydesigns/ui/commit/d4b64b8))
- Move EventGridDate to core layer and use prefixed component ([3d0cd54](https://github.com/happydesigns/ui/commit/3d0cd54))
- Move main.css to layer and include it globally ([a1e529e](https://github.com/happydesigns/ui/commit/a1e529e))
- Use custom variant to avoid using tw classes ([ff95d3e](https://github.com/happydesigns/ui/commit/ff95d3e))

### 🏡 Chore

- Update dependencies and pnpm-workspace configuration ([d1cd203](https://github.com/happydesigns/ui/commit/d1cd203))

### 🎨 Styles

- Update events index page to match blog index style ([16a7250](https://github.com/happydesigns/ui/commit/16a7250))

#### ⚠️ Breaking Changes

- ⚠️  Simplify article date schema and remove dateEnd reference ([e74773f](https://github.com/happydesigns/ui/commit/e74773f))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.9.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.5...v0.9.0)

### 🚀 Enhancements

- ⚠️  Update article schema date field ([e06e6fb](https://github.com/happydesigns/ui/commit/e06e6fb))

#### ⚠️ Breaking Changes

- ⚠️  Update article schema date field ([e06e6fb](https://github.com/happydesigns/ui/commit/e06e6fb))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.8.5

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.4...v0.8.5)

### 🚀 Enhancements

- Refactor article list into modular components with flexible filtering ([1d3974e](https://github.com/happydesigns/ui/commit/1d3974e))
- Add backLabel prop to article layout and footer for custom back links ([16d151c](https://github.com/happydesigns/ui/commit/16d151c))

### 🩹 Fixes

- Resolve TypeScript errors in useArticleList and components ([7f1992d](https://github.com/happydesigns/ui/commit/7f1992d))
- Add unique ID to copy link toast to prevent duplicates ([673411f](https://github.com/happydesigns/ui/commit/673411f))
- Use ToastProps for clipboard options to resolve type error ([49f1574](https://github.com/happydesigns/ui/commit/49f1574))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.8.4

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.3...v0.8.4)

### 🚀 Enhancements

- Use a single global TOC title in app.config ([c6ac9e8](https://github.com/happydesigns/ui/commit/c6ac9e8))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.8.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.2...v0.8.3)

### 🚀 Enhancements

- Implement flexible collection support for layouts and components ([2eb3c79](https://github.com/happydesigns/ui/commit/2eb3c79))

### 🎨 Styles

- Move article header outside of page grid to span full width above content and TOC ([9ce9615](https://github.com/happydesigns/ui/commit/9ce9615))

### ❤️ Contributors

- Jan Fröhlich <jan.froehlich.janf@gmail.com>

## v0.8.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.1...v0.8.2)

### 🚀 Enhancements

- **articles:** Refactor article footer into component and add button configuration ([3ee0166](https://github.com/happydesigns/ui/commit/3ee0166))
- **articles:** Add article action separator and global github configuration ([ec32790](https://github.com/happydesigns/ui/commit/ec32790))
- **articles:** Add status field, ArticleSurround component and fix semantic headings ([618053d](https://github.com/happydesigns/ui/commit/618053d))
- **articles:** Add localized labels for surround navigation and grid positioning ([91e0821](https://github.com/happydesigns/ui/commit/91e0821))
- **articles:** Add ArticleList component, useArticleList composable, and resolvePageHeader utility ([1902b0b](https://github.com/happydesigns/ui/commit/1902b0b))
- **users:** Update user schema to use username as unique identifier ([b8b205b](https://github.com/happydesigns/ui/commit/b8b205b))
- **content:** Add Carousel component and refine article MDC blocks ([43d0f51](https://github.com/happydesigns/ui/commit/43d0f51))

### 🩹 Fixes

- **articles:** Show header if header property is missing ([ca29f30](https://github.com/happydesigns/ui/commit/ca29f30))
- **articles:** Improve ArticleList component and useArticleList composable ([bd2728d](https://github.com/happydesigns/ui/commit/bd2728d))
- **config:** Break circular dependency in ArticleCategoryBadge ([f7bac51](https://github.com/happydesigns/ui/commit/f7bac51))
- **playground:** Remove problematic line in v4.md that breaks CSR ([5cfc279](https://github.com/happydesigns/ui/commit/5cfc279))

### 💅 Refactors

- **users:** Simplify author resolution and remove manual fallbacks ([ee2a5b7](https://github.com/happydesigns/ui/commit/ee2a5b7))

### 🏡 Chore

- **playground:** Update playground with official Nuxt blog posts ([b6d6267](https://github.com/happydesigns/ui/commit/b6d6267))
- **playground:** Add Nuxt 3.15 blog post ([16b895c](https://github.com/happydesigns/ui/commit/16b895c))
- **playground:** Fix sample article by using callout instead of read-more ([bee660f](https://github.com/happydesigns/ui/commit/bee660f))
- **playground:** Replace read-more with manually labeled and iconized callouts ([02bbe7f](https://github.com/happydesigns/ui/commit/02bbe7f))

### 🎨 Styles

- **articles:** Update NavigationMenu to use highlight instead of pill variant ([0d9ef7a](https://github.com/happydesigns/ui/commit/0d9ef7a))
- **playground:** Improve articles index layout and cleanup configuration ([485c721](https://github.com/happydesigns/ui/commit/485c721))
- **playground:** Configuration cleanup and UI overrides ([548f226](https://github.com/happydesigns/ui/commit/548f226))
- **toc:** Remove default 'Inhaltsverzeichnis' title from layouts ([41f927b](https://github.com/happydesigns/ui/commit/41f927b))
- **playground:** Fix AppFooter alignment issues ([48173ec](https://github.com/happydesigns/ui/commit/48173ec))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.8.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.8.0...v0.8.1)

### 🩹 Fixes

- **schemas:** Revert to method-chaining syntax for Zod v4 compatibility ([8503a55](https://github.com/happydesigns/ui/commit/8503a55))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.8.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.7.0...v0.8.0)

### 🚀 Enhancements

- **schemas:** ⚠️  Migrate to Zod v4 ([d486f65](https://github.com/happydesigns/ui/commit/d486f65))

### 🏡 Chore

- **release:** V0.7.0 ([41d42fc](https://github.com/happydesigns/ui/commit/41d42fc))
- **npm:** Add files whitelist ([eac070c](https://github.com/happydesigns/ui/commit/eac070c))
- Refresh lockfile ([67e20dc](https://github.com/happydesigns/ui/commit/67e20dc))

#### ⚠️ Breaking Changes

- **schemas:** ⚠️  Migrate to Zod v4 ([d486f65](https://github.com/happydesigns/ui/commit/d486f65))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.7.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.6.3...v0.7.0)

### 💅 Refactors

- **playground:** Use updated schema imports ([f15f984](https://github.com/happydesigns/ui/commit/f15f984))

### 🏡 Chore

- Add module exports ([5cb114b](https://github.com/happydesigns/ui/commit/5cb114b))
- Add layer name for imports ([7d111aa](https://github.com/happydesigns/ui/commit/7d111aa))
- **layers:** Rename layer ([5460e1c](https://github.com/happydesigns/ui/commit/5460e1c))
- ⚠️  Rename package to @h4designs/ui ([3620e0a](https://github.com/happydesigns/ui/commit/3620e0a))

#### ⚠️ Breaking Changes

- ⚠️  Rename package to @h4designs/ui ([3620e0a](https://github.com/happydesigns/ui/commit/3620e0a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.6.3

[compare changes](https://github.com/happydesigns/ui/compare/v0.6.2...v0.6.3)

### 💅 Refactors

- **schemas:** Extract schemas to .ts files ([99083d1](https://github.com/happydesigns/ui/commit/99083d1))

### 🏡 Chore

- Move Nuxt to devDependencies ([40c4882](https://github.com/happydesigns/ui/commit/40c4882))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.6.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.6.1...v0.6.2)

### 💅 Refactors

- Export content schemas separately in content.config.ts ([705b2bc](https://github.com/happydesigns/ui/commit/705b2bc))

### 🏡 Chore

- Update deps ([03794a5](https://github.com/happydesigns/ui/commit/03794a5))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.6.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.6.0...v0.6.1)

### 🚀 Enhancements

- **content:** Add article collection configuration ([f9d1ad1](https://github.com/happydesigns/ui/commit/f9d1ad1))
- **playground:** Add example article link to footer configuration ([cdab739](https://github.com/happydesigns/ui/commit/cdab739))
- **playground:** Finalize article integration and routing ([a430bd8](https://github.com/happydesigns/ui/commit/a430bd8))
- **users:** Add user schema ([417bf51](https://github.com/happydesigns/ui/commit/417bf51))
- Temporarily remove unimplemented breadcrumbs ([2e5ec5b](https://github.com/happydesigns/ui/commit/2e5ec5b))
- Implement formatDate utility ([5611586](https://github.com/happydesigns/ui/commit/5611586))
- Add category badge support and configuration ([e06ff54](https://github.com/happydesigns/ui/commit/e06ff54))
- Improve article layout with breadcrumbs, category, and date ([2fbae78](https://github.com/happydesigns/ui/commit/2fbae78))
- Add breadcrumb prop to article layout with appConfig fallback ([1ff0669](https://github.com/happydesigns/ui/commit/1ff0669))
- Make article breadcrumbs configurable via appConfig ([b9a6305](https://github.com/happydesigns/ui/commit/b9a6305))
- Use breadcrumbs array in appConfig for more flexibility ([9784ace](https://github.com/happydesigns/ui/commit/9784ace))

### 🩹 Fixes

- **content:** Add path prefixes to article and snippet collections to resolve 404s ([d00b134](https://github.com/happydesigns/ui/commit/d00b134))
- Remove css import in base layer ([d822055](https://github.com/happydesigns/ui/commit/d822055))
- **styles:** Override broken css ([5221d4c](https://github.com/happydesigns/ui/commit/5221d4c))
- Prevent breadcrumb merging by setting empty array as default ([6f792c3](https://github.com/happydesigns/ui/commit/6f792c3))

### 💅 Refactors

- **layouts:** Simplify content layout and fix header fallbacks ([7226d85](https://github.com/happydesigns/ui/commit/7226d85))
- **layouts:** Simplify article layout and tie it to article collection ([8c0e88b](https://github.com/happydesigns/ui/commit/8c0e88b))
- **layouts:** Improve article layout and fix playground articles routing ([451cdaf](https://github.com/happydesigns/ui/commit/451cdaf))
- **layouts:** Improve article and content layouts and fix hydration mismatch ([240e9f1](https://github.com/happydesigns/ui/commit/240e9f1))
- Simplify article category schema ([83591c5](https://github.com/happydesigns/ui/commit/83591c5))
- Simplify article breadcrumbs by using only breadcrumbs prop ([3244c05](https://github.com/happydesigns/ui/commit/3244c05))

### 📖 Documentation

- Rewrite README and add GEMINI context ([90561d7](https://github.com/happydesigns/ui/commit/90561d7))

### 🏡 Chore

- **release:** V0.6.0 ([31acc19](https://github.com/happydesigns/ui/commit/31acc19))
- **playground:** Update content config to match layer changes ([2d567c9](https://github.com/happydesigns/ui/commit/2d567c9))
- Update deps ([f9f0312](https://github.com/happydesigns/ui/commit/f9f0312))
- Remove duplicate deps ([132a3c9](https://github.com/happydesigns/ui/commit/132a3c9))
- **playground:** Add example article categories and date configuration ([fbcdc1a](https://github.com/happydesigns/ui/commit/fbcdc1a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.6.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.5.1...v0.6.0)

### 🚀 Enhancements

- **content:** Respect layout in content files ([ce1ae81](https://github.com/happydesigns/ui/commit/ce1ae81))
- **content:** Remove default layout from schema ([f595965](https://github.com/happydesigns/ui/commit/f595965))

### 🩹 Fixes

- **content:** Resolve UPageHeader type mismatch by switching inheritance and adding cast ([d600ca6](https://github.com/happydesigns/ui/commit/d600ca6))
- Syntax error ([5d0b398](https://github.com/happydesigns/ui/commit/5d0b398))

### 💅 Refactors

- **content:** Improve layout stability and component selection logic ([07bff02](https://github.com/happydesigns/ui/commit/07bff02))
- **content:** Implement preset-based layout architecture and clean metadata inheritance ([f7766aa](https://github.com/happydesigns/ui/commit/f7766aa))
- **content:** Simplify layout logic and lock structural constraints ([16bb114](https://github.com/happydesigns/ui/commit/16bb114))
- **content:** Use property inheritance for header and simplify layout metadata handling ([604284a](https://github.com/happydesigns/ui/commit/604284a))
- **content:** Manually assign header fallbacks and update playground ([6819db9](https://github.com/happydesigns/ui/commit/6819db9))

### 🏡 Chore

- Update content ([f62a8ce](https://github.com/happydesigns/ui/commit/f62a8ce))
- Update deps ([b5bec55](https://github.com/happydesigns/ui/commit/b5bec55))
- **types:** Remove unused UI and index schemas ([feab744](https://github.com/happydesigns/ui/commit/feab744))
- Remove unused usePageLayout ([5286992](https://github.com/happydesigns/ui/commit/5286992))
- **playground:** Update content layout to content ([417c99e](https://github.com/happydesigns/ui/commit/417c99e))
- Update deps ([e1b5a24](https://github.com/happydesigns/ui/commit/e1b5a24))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.5.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.5.0...v0.5.1)

### 🩹 Fixes

- Use key in usePageContent ([7ad8b23](https://github.com/happydesigns/ui/commit/7ad8b23))
- Correct tailwindcss import syntax in FooterColumns.vue ([b260a43](https://github.com/happydesigns/ui/commit/b260a43))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.5.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.4.2...v0.5.0)

### 🚀 Enhancements

- Enhance usePageContent with collection options ([f00aaae](https://github.com/happydesigns/ui/commit/f00aaae))

### 🏡 Chore

- Start playground on nr dev ([12fce09](https://github.com/happydesigns/ui/commit/12fce09))
- Lint ([2064355](https://github.com/happydesigns/ui/commit/2064355))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.4.2

[compare changes](https://github.com/happydesigns/ui/compare/v0.4.1...v0.4.2)

### 💅 Refactors

- Simplify route handling in usePageContent ([97b7721](https://github.com/happydesigns/ui/commit/97b7721))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.4.1

[compare changes](https://github.com/happydesigns/ui/compare/v0.4.0...v0.4.1)

### 🩹 Fixes

- Nuxt UI import path ([b045736](https://github.com/happydesigns/ui/commit/b045736))
- Broken Nuxt UI styles ([1fd956b](https://github.com/happydesigns/ui/commit/1fd956b))

### 🏡 Chore

- Rename playground project ([77bfe7b](https://github.com/happydesigns/ui/commit/77bfe7b))
- Import Nuxt ESLint from root project ([37a9edc](https://github.com/happydesigns/ui/commit/37a9edc))
- Use auto-install-peers over strict-peer-dependencies ([6f42076](https://github.com/happydesigns/ui/commit/6f42076))
- Update deps ([1ea86e2](https://github.com/happydesigns/ui/commit/1ea86e2))
- Rename .playground to playground ([f2ad25a](https://github.com/happydesigns/ui/commit/f2ad25a))
- Lint ([a13a3c6](https://github.com/happydesigns/ui/commit/a13a3c6))
- Refresh lockfile ([4e9b8c3](https://github.com/happydesigns/ui/commit/4e9b8c3))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.4.0

[compare changes](https://github.com/happydesigns/ui/compare/v0.3.0...v0.4.0)

### 🚀 Enhancements

- **content:** Overwrite hero description if template is provided ([ff80656](https://github.com/happydesigns/ui/commit/ff80656))
- **config:** Initialize header links in app config ([5013595](https://github.com/happydesigns/ui/commit/5013595))
- **content:** Refactor usePageContent to accept options object for path and collection ([dbee9ba](https://github.com/happydesigns/ui/commit/dbee9ba))
- Add useClipboard composable ([4631dc7](https://github.com/happydesigns/ui/commit/4631dc7))
- Simplify layouts ([ebc7050](https://github.com/happydesigns/ui/commit/ebc7050))
- Add samples for layouts ([81b400c](https://github.com/happydesigns/ui/commit/81b400c))

### 🩹 Fixes

- **config:** Add missing index signature to AppConfigInput interface ([ea29c0d](https://github.com/happydesigns/ui/commit/ea29c0d))
- **content:** Update container class logic and restructure header layout ([3b880a5](https://github.com/happydesigns/ui/commit/3b880a5))

### 📖 Documentation

- Init docus ([885c39d](https://github.com/happydesigns/ui/commit/885c39d))

### 🏡 Chore

- Update deps ([db4db24](https://github.com/happydesigns/ui/commit/db4db24))
- Update sample data ([5aa99e4](https://github.com/happydesigns/ui/commit/5aa99e4))
- Update play npm script ([d042ebd](https://github.com/happydesigns/ui/commit/d042ebd))
- ⚠️  Update deps ([92f2eba](https://github.com/happydesigns/ui/commit/92f2eba))
- Update deps ([b491306](https://github.com/happydesigns/ui/commit/b491306))
- Update deps ([f678be4](https://github.com/happydesigns/ui/commit/f678be4))

#### ⚠️ Breaking Changes

- ⚠️  Update deps ([92f2eba](https://github.com/happydesigns/ui/commit/92f2eba))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.3.0

[compare changes](https://github.com/happydesigns/ui-base/compare/v0.2.1...v0.3.0)

### 🚀 Enhancements

- **footer:** Mute copyright text ([1791c13](https://github.com/happydesigns/ui-base/commit/1791c13))
- Update schemas for ui components ([5a183ca](https://github.com/happydesigns/ui-base/commit/5a183ca))
- Add default and content layouts ([2c7d8f5](https://github.com/happydesigns/ui-base/commit/2c7d8f5))
- **playground:** Use layout, use AppHeader ([ca2185b](https://github.com/happydesigns/ui-base/commit/ca2185b))
- **playground:** Add sample page for content layout ([d7ef3b0](https://github.com/happydesigns/ui-base/commit/d7ef3b0))

### 🩹 Fixes

- **footer:** Use correct type for footer links ([ffa2f4e](https://github.com/happydesigns/ui-base/commit/ffa2f4e))
- Use correct schema for content header ([3f4177f](https://github.com/happydesigns/ui-base/commit/3f4177f))

### 💅 Refactors

- Replace css variable with utility class ([a7a6948](https://github.com/happydesigns/ui-base/commit/a7a6948))

### 🏡 Chore

- Register content module after ui ([47b8d1a](https://github.com/happydesigns/ui-base/commit/47b8d1a))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.2.1

[compare changes](https://github.com/happydesigns/ui-base/compare/v0.2.0...v0.2.1)

### 🚀 Enhancements

- **footer:** Apply props and appConfig styles ([f73997b](https://github.com/happydesigns/ui-base/commit/f73997b))

### 🩹 Fixes

- Snippet hydration error ([1314458](https://github.com/happydesigns/ui-base/commit/1314458))
- **playground:** Correct footer links ([1488f11](https://github.com/happydesigns/ui-base/commit/1488f11))

### 🏡 Chore

- Update deps ([ce94e30](https://github.com/happydesigns/ui-base/commit/ce94e30))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.2.0

[compare changes](https://github.com/happydesigns/ui-base/compare/v0.1.0...v0.2.0)

### 🚀 Enhancements

- Update FooterColumns to UI v3 ([3c293f7](https://github.com/happydesigns/ui-base/commit/3c293f7))
- Remove sample data from app.config ([8cfd8c3](https://github.com/happydesigns/ui-base/commit/8cfd8c3))
- Improve icon size and position ([4fd46e7](https://github.com/happydesigns/ui-base/commit/4fd46e7))
- **playground:** Add AppFooter example ([aa50b4f](https://github.com/happydesigns/ui-base/commit/aa50b4f))
- **playground:** Add footer separator ([669e4b6](https://github.com/happydesigns/ui-base/commit/669e4b6))

### 💅 Refactors

- Update to Nuxt UI v3 ([bdeff9d](https://github.com/happydesigns/ui-base/commit/bdeff9d))

### 🏡 Chore

- Update deps ([06b7ac5](https://github.com/happydesigns/ui-base/commit/06b7ac5))
- Remove unneeded components ([7a4cf60](https://github.com/happydesigns/ui-base/commit/7a4cf60))
- Fix .playground setup ([c95d475](https://github.com/happydesigns/ui-base/commit/c95d475))
- Add changelogen, ni ([29e8fff](https://github.com/happydesigns/ui-base/commit/29e8fff))
- Update deps ([f0db812](https://github.com/happydesigns/ui-base/commit/f0db812))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](https://github.com/janfrl))

## v0.1.0


### 🚀 Enhancements

- **footer:** Add footer component ([de4ef57](https://github.com/happydesigns/ui-base/commit/de4ef57))
- **footer:** Add left column ([56cd945](https://github.com/happydesigns/ui-base/commit/56cd945))
- **footer:** Add slot for copyright notice ([c292a26](https://github.com/happydesigns/ui-base/commit/c292a26))
- **footer:** ⚠️  Dynamically determine props ([5a340a8](https://github.com/happydesigns/ui-base/commit/5a340a8))
- **footer:** Consider default styles, support app.config ([13972c1](https://github.com/happydesigns/ui-base/commit/13972c1))
- Add prefix 'H' to component names ([8e8c0be](https://github.com/happydesigns/ui-base/commit/8e8c0be))

### 🩹 Fixes

- Project setup ([16d057b](https://github.com/happydesigns/ui-base/commit/16d057b))

### 💅 Refactors

- Migrate to Nuxt 4 directory structure ([021955b](https://github.com/happydesigns/ui-base/commit/021955b))

### 🏡 Chore

- Initialize Nuxt layer ([09652db](https://github.com/happydesigns/ui-base/commit/09652db))
- Specify deps versions ([ee2b1c3](https://github.com/happydesigns/ui-base/commit/ee2b1c3))
- Use @antfu/eslint-config ([fd9f79e](https://github.com/happydesigns/ui-base/commit/fd9f79e))
- Add Nuxt UI ([d429508](https://github.com/happydesigns/ui-base/commit/d429508))
- Add package.json metadata ([3efb79c](https://github.com/happydesigns/ui-base/commit/3efb79c))
- Update deps ([dbbd5dd](https://github.com/happydesigns/ui-base/commit/dbbd5dd))
- Remove hello world ([095f688](https://github.com/happydesigns/ui-base/commit/095f688))
- Improve footer columns example ([a1365a5](https://github.com/happydesigns/ui-base/commit/a1365a5))
- Update deps ([6c3f5b2](https://github.com/happydesigns/ui-base/commit/6c3f5b2))
- Update deps ([fc8a8fc](https://github.com/happydesigns/ui-base/commit/fc8a8fc))

#### ⚠️ Breaking Changes

- **footer:** ⚠️  Dynamically determine props ([5a340a8](https://github.com/happydesigns/ui-base/commit/5a340a8))

### ❤️ Contributors

- Jan Fröhlich ([@janfrl](http://github.com/janfrl))

