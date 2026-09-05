# Arete Systems Website

A polished one-page website for Arete Systems, positioning the business around operational excellence, practical AI adoption, workflow automation, and team enablement.

**Live site:** https://zpalevani.github.io/ai-automation-website/

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- npm

## Local Setup

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality Checks

Run the TypeScript check:

```bash
npm run check
```

Build for production:

```bash
npm run build
```

## Cloudflare Pages Deployment

Use Cloudflare Pages with the following settings:

- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Output directory: `out`
- Node.js version: 20 or newer

The site is configured as a static export because it does not require server-side rendering, API routes, or runtime environment variables.

## GitHub Pages Preview

GitHub Pages must use the included GitHub Actions workflow, not `Deploy from a branch`.

Use these GitHub repository settings:

- Settings > Pages > Source: `GitHub Actions`
- Production branch: `main`

The workflow builds the static site into `out` and deploys that output to GitHub Pages.
