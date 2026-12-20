# CampusFund — College Budget Allocator

A responsive college budget planning dashboard built with React + Vite. It includes editable budget categories, live allocation calculations, a visual allocation mix, CSV export, rule-based budget checks, and an AI review endpoint powered by Google Gemini.

## Run locally

1. Install **Node.js LTS** from https://nodejs.org/
2. Extract this project and open the extracted `college-budget-allocator` folder in VS Code.
3. Open the VS Code terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

The dashboard works without an AI key. The AI review button requires the serverless API route, so it will work after deployment and configuration.

## Turn on AI (Gemini)

1. Create an API key at https://aistudio.google.com/apikey.
2. Keep the key private. **Do not put it in React code or commit it to GitHub.**
3. Deploy the project to Vercel (steps below).
4. In Vercel, open your project → **Settings → Environment Variables**.
5. Add:
   - Name: `GEMINI_API_KEY`
   - Value: your Gemini API key
   - Environments: Production, Preview, Development (or at least Production)
6. Save, then go to **Deployments** and redeploy the latest deployment.

The backend function in `api/ai.js` calls Gemini securely; the key is never sent to the browser.

## Publish on GitHub

1. Sign in at https://github.com and create a **New repository**.
2. Repository name: `college-budget-allocator` (Public is useful if your college needs to view the code). Do not initialize with a README if you are uploading this folder as-is.
3. In VS Code, open the extracted project folder. Open Terminal and run:

   ```bash
   git init
   git add .
   git commit -m "Build CampusFund college budget allocator"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/college-budget-allocator.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to sign in, complete the browser authentication.

## Deploy on Vercel

**Easy method (recommended):**

1. Visit https://vercel.com and sign up/log in using GitHub.
2. Click **Add New → Project** and import your `college-budget-allocator` GitHub repository.
3. Vercel should detect Vite automatically. Use:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**.
5. To enable AI, add `GEMINI_API_KEY` in **Project → Settings → Environment Variables**, then redeploy.
6. Your live URL will look like `https://your-project-name.vercel.app`. Open it and test the dashboard and AI review.

Every push to the connected GitHub `main` branch will trigger a new Vercel deployment.

## What to submit in your college Google Form

- **GitHub repository link:** `https://github.com/YOUR-USERNAME/college-budget-allocator`
- **Live deployed website:** `https://your-project-name.vercel.app`

Submit the live Vercel URL if the form asks for the website/project link. If it asks for source code, submit the GitHub repository URL.

## Features

- Change the total college budget and edit category names/amounts.
- Add or remove budget categories.
- Live allocated, remaining and percentage calculations.
- Allocation donut chart and category breakdown.
- Built-in checks for overspending, reserve funds and missing cost heads.
- AI budget review with Gemini (after adding the Vercel environment variable).
- Export the budget as CSV.
- Responsive layout for desktop and mobile.

## Important

This is a student project/demo, not an accounting or procurement system. Review AI suggestions before making real financial decisions. Prices and recommendations are not independently verified.
