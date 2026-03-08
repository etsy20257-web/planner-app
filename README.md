# Planner Hub Pro

Planner Hub Pro is a modern, responsive planner web application built with **Next.js, TypeScript, and Tailwind CSS**. It includes a demo password-protected login flow, 23 planner categories, daily/weekly/monthly views, local data persistence, PDF export, profile management, social link management, backup tools, and a polished UI ready for GitHub and Vercel.

## Demo Login

Use this demo password on the login screen:

```bash
planner2026
```

## Features

- Password-protected starter login flow
- Daily, weekly, and monthly planner modes
- 23 planner categories
- Create, edit, delete, duplicate, search, and favorite planner entries
- Autosave draft content with localStorage
- PDF export using jsPDF
- Social media link manager with clickable icons
- Profile page and theme toggle
- Backup export/import tools
- Responsive desktop/tablet/mobile layout
- GitHub-ready project structure
- Vercel-compatible deployment setup

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- lucide-react
- jsPDF

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Build for production

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to a new GitHub repository.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Keep the default Next.js settings.
5. Click **Deploy**.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial Planner Hub Pro project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Create a ZIP package

### macOS / Linux

```bash
zip -r planner-hub-pro.zip .
```

### Windows PowerShell

```powershell
Compress-Archive -Path * -DestinationPath planner-hub-pro.zip
```

## Notes

- This starter uses `localStorage` for planner data so it runs without a backend.
- The login flow is intentionally simple and designed to be upgraded later with Supabase, Firebase, or NextAuth.
- The PDF export works in the browser.
- For real production authentication, replace the demo password flow with a secure server-based auth provider.
