# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **commercetools Custom View** (a "Custom Panel") called "Integrated Preview". It renders an inline iframe preview of product or category pages inside the Merchant Center, sourced from an external storefront URL. It detects the current MC context (product/category/variant page) from `hostUrl` and renders a responsive preview at mobile/tablet/desktop breakpoints.

> **NOTE**: This is NOT official commercetools code and is NOT production ready.

## Commands

All commands are run from the `integrated-preview/` subdirectory:

```bash
cd integrated-preview

yarn start                   # Dev server
yarn build                   # Production build
yarn test                    # Run unit tests (jest)
yarn test:watch              # Watch mode
yarn lint                    # ESLint via jest-runner-eslint
yarn typecheck               # TypeScript type check (no emit)
yarn format                  # Prettier format
yarn compile-html:local      # Compile HTML for local prod testing
yarn start:prod:local        # compile-html:local + serve
yarn extract-intl            # Extract i18n messages to src/i18n/data/core.json
```

To run a single test file:
```bash
yarn test --testPathPattern="path/to/test"
```

## Environment Variables

Copy/edit `integrated-preview/.env`. Required variables:

| Variable | Description |
|---|---|
| `CLOUD_IDENTIFIER` | One of: `gcp-us`, `gcp-eu`, `aws-us`, `aws-eu` |
| `INITIAL_PROJECT_KEY` | Dev project key |
| `CUSTOM_VIEW_ID` | Provided by Merchant Center when registering the Custom View |
| `APPLICATION_URL` | Production URL |
| `PREVIEW_CSP` | CSP domain(s) for `connect-src` and `frame-src` |
| `PREVIEW_HOSTS` | JSON array: `[{"projectKey":"...","previewHost":"..."}]` |

## Architecture

### Custom View Type

Configured as `type: 'CustomPanel'` with `size: 'LARGE'`. It is embedded as a side panel in the MC on product/variant/category detail pages (see `locators` in `custom-view-config.mjs`).

### Core Data Flow

1. `useCustomViewContext` provides `hostUrl` — the URL of the MC page currently being viewed.
2. `preview.tsx` parses `hostUrl` to detect whether we're on a product or category page and extracts the relevant ID.
3. The appropriate preview component (`ProductPreview` or `CategoryPreview`) fetches CTP data via Apollo (`useMcQuery`) using GraphQL queries in `src/hooks/use-preview-connector/`.
4. `retrievePreviewHost` (in `helpers.ts`) matches the current `projectKey` against the `PREVIEW_HOSTS` env var (a JSON array) to find the storefront base URL.
5. A URL is constructed and rendered in `PreviewFrame` as an `<iframe>`.

### Key Files

- `custom-view-config.mjs` — Custom View configuration (locators, OAuth scopes, env vars, CSP headers)
- `src/routes.tsx` — Single route rendering `<Preview />`
- `src/components/previews/preview.tsx` — Main logic: parses `hostUrl`, selects preview type, renders device viewport switcher
- `src/components/previews/preview-frame/` — Simple iframe wrapper
- `src/hooks/use-preview-connector/` — Apollo hooks for fetching product/category data from CTP platform GraphQL
- `src/helpers.ts` — `retrievePreviewHost` resolves storefront URL from env config per project key

### GraphQL

Queries use `GRAPHQL_TARGETS.COMMERCETOOLS_PLATFORM`. Generated TypeScript types live in `src/types/generated/ctp/`. GraphQL files follow the `*.ctp.graphql` naming convention and are auto-validated via `eslint-plugin-graphql`.

### i18n

Messages are defined per component in `messages.ts` files using `react-intl`. Run `yarn extract-intl` to update `src/i18n/data/core.json`. Supported locales are loaded via `src/load-messages.ts`.

## Deployment

Deployed via the commercetools Connect platform. The `connect.yaml` at the repo root defines the connector configuration. The app is a `merchant-center-custom-view` application type. Netlify (`netlify.toml`) handles SPA routing with a catch-all redirect to `index.html`.
