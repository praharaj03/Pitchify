# Pitchify

A startup pitch directory for founders, makers, and curious people. Share an idea, explore pitches by category, and discover the people building them.

Built with Next.js 16, React 19, TypeScript 7, Tailwind CSS 4, Auth.js, and Sanity. The embedded content studio is available at `/studio`.

## Local setup

Use Node.js 26 and npm 12.2.2. `.nvmrc` selects Node 26. Current Node 22 (22.22.2+) and Node 24 (24.15+) are also supported by the package engines.

```sh
npm ci
```

Copy `.env.example` to `.env.local` if you do not already have a local environment file. Fill the following required values:

| Variable | Where to get it |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Project ID in [Sanity Manage](https://www.sanity.io/manage) |
| `NEXT_PUBLIC_SANITY_DATASET` | Public dataset name, usually `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Keep `2024-10-14`, the app's pinned API version |
| `SANITY_WRITE_TOKEN` | Sanity project Settings → API → Tokens; use Editor permissions |
| `AUTH_SECRET` | A cryptographically random secret, at least 32 characters |
| `AUTH_GITHUB_ID` | GitHub OAuth application's Client ID |
| `AUTH_GITHUB_SECRET` | GitHub OAuth application's client secret |
| `AUTH_URL` | `http://localhost:3000` locally; your final HTTPS origin in production |

Generate a local auth secret once:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Create a [GitHub OAuth application](https://github.com/settings/applications/new) with:

- Homepage: `http://localhost:3000`
- Redirect URI: `http://localhost:3000/api/auth/callback/github`
- Wildcard matching and Device Flow: disabled

In Sanity's API → CORS origins, allow `http://localhost:3000` with credentials enabled for the embedded Studio. The directory reads published documents from a public dataset. Keep private data out of published documents; API projections intentionally exclude founder email addresses.

```sh
npm run env:check
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run one development server per checkout. Port 3000 is fixed so another invocation cannot silently start on port 3001 and corrupt the shared `.next` directory.

## Demo content

Six fictional pitches with bundled SVG artwork appear automatically when the published directory is empty. Search, categories, detail pages, and founder profiles work for these demos. They are labeled as samples and are never written to your Sanity dataset.

Publish your first real pitch and the homepage uses your real content instead. Set `ENABLE_DEMO_CONTENT=false` to disable demo routes and the empty-directory showcase entirely.

## Production deployment

The app runs on Vercel or any supported Node.js host. No experimental rendering flags are needed.

1. Import this GitHub repository into Vercel as a Next.js project. Set Node.js to **26.x** and keep the repository root as the project root.
2. Add the required environment variables above in Vercel's project settings. Use separate production credentials and a new `AUTH_SECRET` for production. Never commit `.env.local`.
3. Reserve the final production URL, such as `https://pitchify.example.com` or your project's `vercel.app` domain. Create a separate GitHub OAuth application with that homepage and `https://YOUR_DOMAIN/api/auth/callback/github` as its exact redirect URI.
4. Set `AUTH_URL=https://YOUR_DOMAIN` in the production environment. Add the same origin to Sanity's CORS settings with credentials enabled for Studio.
5. Use `npm ci` to install and `npm run build` to build. Deploy the build, then visit the homepage and `/api/health`. Test a fresh GitHub login, create a pitch, open its detail page, and check the founder profile.

Keep preview deployments on a stable preview URL with their own OAuth application if preview sign-in is needed. Exact redirect URIs must match the environment being used.

To run a production build locally, first stop the development server:

```sh
npm run check
npm run build
npm start
```

Do not run `next dev`, `next build`, or `next start` concurrently against the same `.next` folder. For a self-hosted deployment, keep the application running behind an HTTPS reverse proxy and provide the same environment variables to the Node process.

## Search and social previews

The public production origins are configured in `.env.production` as `SITE_URL=https://pitchify-one.vercel.app` and `AUTH_URL=https://pitchify-one.vercel.app`. This file contains public URLs only. To use another domain, update these values or set them in Vercel → Project → Settings → Environment Variables → Production, then redeploy. Vercel's environment values take precedence. When `SITE_URL` is empty, SEO URLs use `AUTH_URL`, then Vercel's production project domain. Development and Vercel preview deployments are marked `noindex`.

- Public pages have canonical URLs, descriptive titles, Open Graph metadata, and Twitter cards.
- `/opengraph-image` provides a branded 1200×630 PNG for social sharing.
- `/sitemap.xml` lists the homepage, published pitches, and their founders. It excludes demo content, search results, Studio, and private routes. It is generated on demand from published Sanity content, so CI builds do not need live data.
- `/robots.txt` advertises the sitemap only for the configured public production site.
- Demo pages and search results use `noindex, follow`. Studio, auth/API routes, and pitch creation also carry `noindex` headers. Demo pages remain crawlable so search engines can read their `noindex` directives, following [Google's indexing guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
- Real directory, pitch, and founder pages include JSON-LD structured data. Fictional demos are not marked up as real businesses or people. User-supplied text is escaped before being embedded in JSON-LD.

After publishing, submit `https://YOUR_DOMAIN/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and inspect the homepage and a real pitch URL. Deployment and domain verification are required before indexing can be checked on the public web.

## Optional Sentry monitoring

Set `NEXT_PUBLIC_SENTRY_DSN` to your own Sentry project's DSN to enable reporting. Leave it empty to disable Sentry. Source-map uploads additionally need `SENTRY_ORG`, `SENTRY_PROJECT`, and `SENTRY_AUTH_TOKEN` during builds. Tokens remain server-only; the DSN is public configuration.

## Quality checks

```sh
npm run typegen    # Extract schemas and generate types for the app's GROQ queries
npm run typecheck # Check TypeScript
npm run lint      # ESLint, with no warnings allowed
npm test          # Search, validation, demo relationships, OAuth, and SEO regression tests
npm run check     # TypeScript, ESLint, and regression tests
npm run build     # Production compilation and route generation
```

GitHub Actions runs the checks and production build on Node 22 and 26 for pushes to `main` and pull requests. CI uses a valid-shaped placeholder Sanity project ID for build-only configuration; it never receives production credentials or changes live data. Runtime integration checks must use the configured deployment.

Generated Sanity types are committed. Run `npm run typegen` after changing schemas or GROQ queries; starting the app does not need the Sanity CLI or your CLI login. Targeted dependency overrides keep CLI and CSS parser dependencies on patched releases.

Direct package versions are pinned for reproducible installs. Auth.js follows the current v5 beta channel used by this application's authentication API. TypeScript 7 provides `tsc`; the official `@typescript/typescript6` compatibility package is installed under the `typescript` alias for ESLint and tooling that needs the compiler API, following [Microsoft's side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-60). Tailwind theme tokens and utilities live in `app/globals.css`, with `@tailwindcss/postcss` and `tw-animate-css` replacing the v3 configuration and animation plugin.

Next.js 16.4's lint configuration includes an ESLint 10 compatibility layer. Scoped overrides align legacy plugins' older peer ranges with that verified integration and keep the TypeScript parser on a patched glob matcher.

## Content and security

- All pitch creation goes through authenticated, server-side validation.
- Markdown is rendered with raw HTML disabled.
- View counts use atomic increments; demo views do not mutate the CMS.
- Missing pitches, authors, playlists, and images have safe handling.
- GitHub issuer and OAuth state checks remain enabled.
- Only public Sanity configuration uses `NEXT_PUBLIC_` names. Write tokens and OAuth secrets are server-only.

The original application structure was adapted from the JavaScript Mastery startup-directory tutorial, with production configuration, demo content, validation, and UI updates for Pitchify.
