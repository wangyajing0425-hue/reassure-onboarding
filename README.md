# ReaSure (prototype)

A Next.js UI prototype for onboarding, safe zones, check-ins, trusted contacts, and SOS flows. All data is mock/local—no backend or API keys required.

## Requirements

- **Node.js** 20.9+ (matches [Vercel’s default](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) for current Next.js)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (the app redirects to `/onboarding`).

```bash
npm run build   # production build
npm run start   # run production build locally
npm run lint    # ESLint
```

## Deploy on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket (or import a local project with the Vercel CLI).
2. [Create a new Vercel project](https://vercel.com/new) and import the repository.
3. Use the defaults: **Framework Preset: Next.js**, **Build Command:** `next build`, **Output:** Next.js default.
4. **Environment variables:** none required for this prototype.

After deploy, share the production URL (e.g. `https://your-project.vercel.app`). Optional: add a [custom domain](https://vercel.com/docs/domains/working-with-domains) in the Vercel project settings.
