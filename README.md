# College Fest Budget Allocator

A responsive, flat-file college fest budget planner. All project files are in this one folder; there are no source subfolders and no third-party npm dependencies.

## Run locally

1. Install Node.js 18 or newer.
2. Open this folder in VS Code.
3. Open Terminal and run `npm.cmd install` (no packages are required, but this is safe).
4. Run `npm.cmd run dev`.
5. Visit http://localhost:5173.

You can also open `index.html` directly in a browser.

## Publish to GitHub

1. Extract the ZIP.
2. In GitHub Desktop choose **File → Add Local Repository** if the folder is already a Git repository, or **File → New Repository** and choose this folder as the local path.
3. Commit the files and choose **Publish repository**.

Alternatively, create an empty GitHub repository and upload the contents of this folder using **Add file → Upload files**. Drag all files together; keep `index.html`, `style.css`, `script.js`, `package.json`, `build.js`, `preview.js`, `vercel.json`, `.gitignore`, and `README.md` at the repository root.

## Deploy to Vercel

1. Import the GitHub repository in Vercel.
2. Framework Preset: **Other**.
3. Build Command: `npm run build`.
4. Output Directory: `.` (a single dot).
5. Deploy.

## Features

- Editable total budget and department allocations.
- Live remaining balance and percentage calculations.
- Add and remove categories.
- Visual budget split and allocation bars.
- Budget review suggestions and overspend warnings.
- CSV export.
- Responsive layout for mobile and desktop.

The budget assistant uses local budget rules; this version does not call a paid AI API or require an API key. It is designed as a static site so every file can remain in the project root without a serverless-function subfolder.
