# blair_waldorf

A [Fastify](https://fastify.dev/) app written in TypeScript.

> **This project uses [Yarn 4](https://yarnpkg.com/) only.** `npm install` and `pnpm install` are blocked.
>
> The Yarn release is committed in `.yarn/releases/` and pinned in `.yarnrc.yml`, so any globally installed `yarn` (even 1.x) runs that version automatically. Alternatively, run `corepack enable` once.

## Getting started

```sh
yarn install
```

## Available scripts

### `yarn dev`

Builds the app, then watches `src/` and restarts on changes.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `yarn start`

Compiles TypeScript to `dist/` and starts the app in production mode.

### `yarn test`

Type-checks the source and tests, then runs the test suite.

### `yarn build:ts`

Compiles `src/` to `dist/`.

## Project layout

- `src/app.ts`: application entry point
- `src/plugins/`: shared plugins (decorators, hooks), autoloaded
- `src/routes/`: route plugins, autoloaded
- `test/`: tests, run with Node's test runner via `tsx`

## Learn more

To learn Fastify, check out the [Fastify documentation](https://fastify.dev/docs/latest/).
