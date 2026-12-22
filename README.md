# nau-lib-core

Shared TypeScript logic for Vue 3 applications. The [public API](src/index.ts)
covers countdowns, email validation, theme preferences, scroll reveal, link
handling, animation timing, formatting, sorting, a newsletter client and content models. Sample data has a
[separate entry point](src/fixtures/index.ts).

## Role in NAU

[nau-web](https://github.com/pedromagalhaes/nau-web) decides what a delivery
step means and which language to use. Core supplies timing, sorting and
formatting. [UI](https://github.com/pedromagalhaes/nau-lib-ui) renders the
controls.

The motion and formatting exports below require version 0.2.0 or later.
Check [npm](https://www.npmjs.com/package/@pedromagalhaes/nau-lib-core) before
adopting them. A Git tag alone does not confirm publication.

The [sandbox](https://github.com/pedromagalhaes/ai-delivery-sandbox) can
check this repository as an explicit Jira target. The website already uses
[version 0.2.0](https://www.npmjs.com/package/@pedromagalhaes/nau-lib-core/v/0.2.0).
A complete Jira delivery to this library remains on the
[roadmap](https://github.com/pedromagalhaes/ai-delivery-sandbox/blob/main/docs/proposal.md#implementation-order).

## Motion and data helpers

Use `useReducedMotion()` to observe the system preference. Pass an element
ref to `useSectionStage` for an active flag and a `later` scheduler that clears
pending timers when the stage deactivates or unmounts. With reduced motion,
scheduled callbacks run immediately. `useSteps` uses that scheduler to count
visible steps. The application chooses the sequence and timing.

`compareNumbers` keeps nulls last in both directions. `formatCount`,
`formatDate` (UTC), `formatDuration` (milliseconds), `formatShare` (fraction)
and `formatUsd` take a locale such as `pt-PT` as their second argument.
The application maps its language settings to locales.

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

## Review and merge

Every change to `main` requires a pull request and passing CI. The
[owner check](.github/workflows/owner-review.yml) runs after PR checks and
review events. For changes from a contributor or the delivery App, the
repository owner must approve the latest commit. New commits require fresh
approval. Owner-authored changes still need passing checks.

Only administrators can merge through a PR. The owner is the sole
administrator. Revisit this restriction before adding another administrator.

## Releasing

A maintainer reviews the version bump, checks that npm trusted publishing
is configured for [release.yml](.github/workflows/release.yml), then tags the
reviewed commit with the matching `vX.Y.Z` version. The workflow checks that
the commit is on main, verifies the version and runs lint, type checks, tests,
the build and distribution checks before publishing to npm via OIDC.

Merging a library PR leaves consumers on their existing versions. Update the
dependency and lockfile in a separate consumer PR after publication.
