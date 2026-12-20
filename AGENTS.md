# nau-lib-core

A UI-free TypeScript library for Vue 3 apps: composables, utilities, services, content models and test fixtures. Published to npm as `@pedromagalhaes/nau-lib-core`.

During local development, also read the shared workspace rules in `../AGENTS.md` when present.

## Rules

- No UI: no `.vue` files, no CSS. Components belong in `nau-lib-ui`.
- `vue` stays a peer dependency. Never add it to `dependencies` and never bundle it.
- The library never reads an app's content or configuration. App-specific values (allowed link domains, endpoints, labels) are passed in as arguments.
- Every change comes with a unit test next to the code, in `__tests__/`.
- Public API changes go through `src/index.ts` (or `src/fixtures/index.ts` for sample data).

## Checks

Run these commands separately: `pnpm lint`, `pnpm format:check`, `pnpm type-check`,
`pnpm test`, `pnpm build`, `pnpm verify:dist`.
