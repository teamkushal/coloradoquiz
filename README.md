# Colorado Quiz

A small Angular 22 PWA of quizzes and news, deployed to Firebase Hosting at
https://coloradoquiz.web.app.

## Tech stack

- **Angular 22** — standalone components, **signals** (`input`, `computed`, `linkedSignal`,
  `httpResource`), `@Service()`, **zoneless** change detection (no `zone.js`), the built-in
  control flow (`@if` / `@for`), and lazy-loaded routes.
- **Angular Material 22** with a Material 3 theme (`mat.theme`).
- **Vitest** + **jsdom** for unit tests (replaces Karma/Jasmine).
- **Playwright** for end-to-end tests (replaces Protractor).
- **ESLint** with `angular-eslint` (replaces TSLint).
- **@angular/service-worker** for PWA/offline support. Quizzes, news text and the
  font are cached up front, so they work offline; pictures are cached once viewed.

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26` (matches the Angular 22 CLI engine range)
- Yarn (classic)

## Commands

```bash
yarn install            # install dependencies
yarn start              # dev server at http://localhost:4200
yarn build              # production build -> public/browser (served by Firebase)
yarn test               # unit tests (Vitest, watch mode)
yarn test:ci            # unit tests once, with coverage
yarn lint               # ESLint
yarn e2e                # end-to-end tests (Playwright)
```

The first time you run e2e on a machine, install the browser once:

```bash
yarn playwright install chromium
```

## Keeping dependencies current

`update.sh` runs `ng update` for Angular and `npm-check-updates` for everything else. If the
build or the tests fail afterwards, it goes back to the previous versions.

`ng update` only applies the *required* Angular migrations. The optional ones that move code to
newer APIs have to be run by hand after a major upgrade. To see what is available:

```bash
yarn ng generate @angular/core: --help
```

## Deployment

Pushing to `master` deploys through GitHub Actions once lint, unit tests, e2e tests and the build
pass. Pushes that only change logs, docs or `package.json` (such as the hourly version bump) do not
deploy; use *Run workflow* on the Actions tab to deploy by hand.

`firebase.json` serves the build output from `public/browser`. The production
build writes there directly (`outputPath` in `angular.json`), so a manual deployment is:

```bash
yarn build
firebase deploy
```
