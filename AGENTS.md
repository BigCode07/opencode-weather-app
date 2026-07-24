# AGENTS.md

## Project overview

Weather app scaffold. Bun + TypeScript, currently at boilerplate stage (minimal `index.html` + `index.ts` that logs "Hello via Bun!").

## Runtime & package manager

- **Bun** — not npm/node. Use `bun install`, `bun run`, `bun add`, etc.
- `package.json` uses `"module": "index.ts"` as entry point (Bun convention).
- Dependencies: only `@types/bun` (dev) + `typescript` (peer). No frameworks installed yet.

## TypeScript

- `tsconfig.json` present with strict mode, ESNext target, bundler resolution.
- `"jsx": "react-jsx"` is enabled but no React dependency is installed — likely planned.
- `noEmit: true` — TS is for type-checking only, Bun runs the source directly.

## Entry points

- `index.html` — browser page (currently just an `<h1>`).
- `index.ts` — Bun-side entry point (currently just a console.log).

## Commands

No scripts defined in `package.json`. To run:
- `bun run index.ts` — execute the TS file directly.
- `bunx tsc --noEmit` — type-check (no emit configured).

## When modifying

- Prefer editing `index.ts` and `index.html` at root.
- No build step — Bun executes TS natively.
- No tests, no lint, no CI configured.
