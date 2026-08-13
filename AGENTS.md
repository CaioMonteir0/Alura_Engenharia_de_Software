# Repository Guidelines

## Project Structure & Module Organization

This pnpm workspace has two applications:

- `apps/api/`: NestJS API. Code is in `src/`; unit tests are `*.spec.ts`; end-to-end tests are in `test/`.
- `apps/web/`: Vite + React client. Code and styles are in `src/`; images and SVGs are in `src/assets/` and `public/`.

Keep changes within the relevant app. Do not edit `dist/` or commit dependencies, coverage, or local environment files.

## Build, Test, and Development Commands

Run commands from the repository root with pnpm 11:

- `pnpm dev:web`: start the Vite development server.
- `pnpm dev:api`: run the NestJS API in watch mode (default port: 3000).
- `pnpm build:web` / `pnpm build:api`: create production builds.
- `pnpm lint:web` / `pnpm lint:api`: run Oxlint for the web app or ESLint for the API.
- `pnpm test:api`: execute API unit tests.
- `pnpm test:e2e:api`: execute API end-to-end tests.

## Coding Style & Naming Conventions

Use TypeScript for API code and TSX for React. Follow two-space indentation, single quotes, and no semicolons in web files; API formatting is enforced by Prettier and ESLint. Use PascalCase for components and Nest classes (`AppController`), camelCase for variables/functions, and kebab-case for non-code assets.

Use Atomic Design: `atoms/` (primitives), `molecules/` (small compositions), `organisms/` (sections), `templates/` (layouts), and `pages/` (routed screens). Use Tailwind utility classes; add component CSS only when utilities cannot express the need.

## REST API Design

Design endpoints as RESTful resources. Use plural nouns and standard methods (`GET /users`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id`), never verbs in paths. Return appropriate status codes, validate input, and use consistent error bodies. Keep requests stateless; make `PUT` and `DELETE` idempotent. Add pagination, filtering, and sorting to collections when needed. Version breaking public APIs, for example `/v1`.

## Testing Guidelines

Use Jest for API tests: unit tests are `*.spec.ts` in `apps/api/src/`; end-to-end tests are `*.e2e-spec.ts` in `apps/api/test/`. Cover new controller/service behavior and failures. Every frontend component needs a `ComponentName.test.tsx` beside it, covering essential rendering and interactions; use Vitest with React Testing Library when adding the test setup. Run relevant tests, lint, and builds before a pull request.

## Commit & Pull Request Guidelines

Use Conventional Commits: `type(scope): imperative summary`, e.g. `feat(api): add health endpoint`. Types include `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, and `build`. Keep commits focused. Pull requests need a description, validation commands, related issues, and screenshots for visible web changes.
