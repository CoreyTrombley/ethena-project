# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Critical: Read Next.js docs before writing code

This is **Next.js 16.2.6** — APIs, conventions, and file structure differ significantly from prior versions. Before writing any Next.js-specific code, read the relevant guide in `node_modules/next/dist/docs/`. Key areas: `01-app/03-api-reference/` for APIs, `01-app/02-guides/upgrading/version-16.md` for breaking changes.

## Commands

```bash
npm run dev       # Start dev server (Turbopack, localhost:3000)
npm run build     # Production build (Turbopack)
npm run start     # Start production server
npm run lint      # Run ESLint (calls eslint directly, NOT next lint)
```

No test framework is configured.

## Architecture

**App Router** — all routes and layouts live in `app/`. Shared React components go in `src/components/`.

**Path alias**: `@/*` resolves to both `./src/*` and `./` (the project root), so `@/components/Foo` resolves from `src/components/Foo` and `@/app/page` resolves from `app/page`.

**Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` in `postcss.config.mjs`. No `tailwind.config.js` — v4 uses CSS-native configuration instead.

**Fonts**: Geist Sans and Geist Mono loaded via `next/font/google` in `app/layout.tsx`, exposed as CSS variables `--font-geist-sans` and `--font-geist-mono`.

## Next.js 16 breaking changes to know

- **Middleware → Proxy**: The `middleware.ts` file convention is **deprecated**. Use `proxy.ts` with `export function proxy(request: NextRequest)` instead of `middleware`. Migrate with: `npx @next/codemod@canary middleware-to-proxy .`
- **`next lint` removed**: `next build` no longer runs linting. Use `eslint` directly (already configured in `package.json`).
- **Turbopack is default**: `next dev` and `next build` both use Turbopack. Custom `webpack` config will cause `next build` to fail — use `--webpack` flag to opt back in.
- **`serverRuntimeConfig` / `publicRuntimeConfig` removed**: Use environment variables directly in Server Components; prefix with `NEXT_PUBLIC_` for client access.
- **`getConfig()` from `next/config` removed**: Access `process.env` directly. Use `connection()` from `next/server` if you need runtime (not build-time) env reads.
- **`use cache` directive**: Available for file-level, component-level, or function-level caching. Requires `cacheComponents: true` in `next.config.ts`. (`experimental.dynamicIO` has been renamed to this top-level `cacheComponents` flag.)
- **AMP removed**: All AMP APIs and config options are gone.
