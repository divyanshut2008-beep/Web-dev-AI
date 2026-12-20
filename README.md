# CampusFund — College Budget Allocator

A responsive college budget dashboard with editable categories, live calculations, a budget breakdown chart, CSV export, budget-health checks, and an optional Gemini AI review.

## Features
- Edit total budget and category amounts; add or remove categories.
- Live allocated, remaining, percentage, budget health and chart updates.
- Export the current budget as a CSV spreadsheet.
- Rule-based budget warnings work without an API key.
- Optional AI review through a Vercel serverless function. The Gemini key is kept server-side and is never exposed in browser code.
- No frontend framework or third-party runtime dependencies.

## Deploy to Vercel (recommended)
1. Extract this ZIP. Create a new **public or private** GitHub repository (do not add a README, .gitignore or license on GitHub because these are already included).
2. Upload the contents of this folder to the repository's root. Ensure `package.json`, `vercel.json`, `api/`, `public/`, and `scripts/` are at the repository root—not nested inside another project folder.
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy. Vercel should detect the build command `npm run build` and output directory `dist` from `vercel.json`.
4. The dashboard and CSV export work without any API key. To enable AI review, create a Gemini API key at https://aistudio.google.com/apikey.
5. In Vercel → Project → Settings → Environment Variables, add `GEMINI_API_KEY` with that key. Apply it to Production (and Preview if desired), save, then go to Deployments and redeploy the latest deployment.
6. Open the deployed site and test **Review my budget**. Never paste the key into `public/`, `app.js`, GitHub source, or a chat.

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run build
npm start
```

Open http://localhost:4173. The local preview serves the static dashboard. The `/api/ai` endpoint is a Vercel serverless function and is not run by this simple preview server; test AI after deploying to Vercel or using the Vercel CLI (`vercel dev`).

## Project structure
- `public/` — browser app (HTML, CSS, JavaScript)
- `api/ai.js` — server-side Gemini API proxy for Vercel
- `scripts/build.js` — dependency-free build step
- `scripts/preview.js` — simple local static preview
- `vercel.json` — Vercel build/output and SPA routing configuration

## Notes
- Budget figures are entered in Indian rupees (₹).
- The dashboard currently stores edits in page memory; refreshing restores the demo values. Export a CSV to keep a copy.
- AI review requires a valid Gemini API key and an active Vercel deployment. Provider quotas and availability apply.
