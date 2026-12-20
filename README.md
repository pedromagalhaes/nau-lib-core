# nau-lib-core

Shared logic for the nau projects: composables, utilities, services, content models and test fixtures. It has no UI; components live in `nau-lib-ui`.

## Install

```sh
pnpm add @pedromagalhaes/nau-lib-core vue
```

`vue` is a peer dependency: the app provides it, so there is only ever one copy.

## Entry points

| Import | Contents |
|---|---|
| `@pedromagalhaes/nau-lib-core` | Composables, link safety utilities, the newsletter client and content model types |
| `@pedromagalhaes/nau-lib-core/fixtures` | Sample data for tests and demos. Not part of the main bundle |

App-specific values, such as the allowed link domains or the newsletter endpoint, are always passed in. The library never reads an app's configuration.

## Development

```sh
pnpm install
pnpm lint && pnpm format:check && pnpm type-check && pnpm test
pnpm build && pnpm verify:dist
```

## Releasing

1. Bump `version` in `package.json` in a PR and merge it.
2. Tag the merge commit with `vX.Y.Z` (matching `package.json`) and push the tag.
3. The `Release` workflow checks that the tag matches `package.json`, runs every check and publishes to npm with provenance. No npm token is stored: npm trusts this repo's `release.yml` workflow (trusted publishing).
