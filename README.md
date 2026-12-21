# nau-lib-core

Shared TypeScript logic for Vue 3 applications. The [public API](src/index.ts)
covers countdowns, email validation, theme preferences, scroll reveal, link
handling, a newsletter client and content models. Sample data has a
[separate entry point](src/fixtures/index.ts).

## Role in NAU

For a countdown that shows the wrong remaining time, check `getTimeLeft` here.
For clipped labels, check the component in [nau-lib-ui](https://github.com/pedromagalhaes/nau-lib-ui).
The application supplies the deadline and translated labels.

[nau-web](https://github.com/pedromagalhaes/nau-web) uses the published package.
The sandbox can read a fictional Jira request that selects `nau-lib-core`.
Changes here still go through maintainer PRs. The [delivery roadmap](https://github.com/pedromagalhaes/ai-delivery-sandbox/blob/main/docs/proposal.md#implementation-order)
introduces explicit targets first and AI-assisted selection for **Not sure** later.

## Install

```sh
pnpm add @pedromagalhaes/nau-lib-core vue
```

`vue` is a peer dependency provided by the application.

## Entry points

| Import | Contents |
|---|---|
| `@pedromagalhaes/nau-lib-core` | Composables, link safety utilities, the newsletter client and content model types |
| `@pedromagalhaes/nau-lib-core/fixtures` | Sample data for tests and demos. Not part of the main bundle |

App-specific values, such as the allowed link domains or the newsletter endpoint, are always passed in. The library never reads an app's configuration.

## Development

Use Node from `.nvmrc` and the pnpm version pinned in `package.json`.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm lint
pnpm format:check
pnpm type-check
pnpm test
pnpm build
pnpm verify:dist
```

## Releasing

A maintainer reviews the version bump, checks that npm trusted publishing
is configured for [release.yml](.github/workflows/release.yml), then tags the
reviewed commit with the matching `vX.Y.Z` version. The workflow checks that
the commit is on main, verifies the version and runs lint, type checks, tests,
the build and distribution checks before publishing to npm via OIDC.

Merging a library PR leaves consumers on their existing versions. Update the
dependency and lockfile in a separate consumer PR after publication.
