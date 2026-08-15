# Resume Loop — Angular Frontend

A dark-themed resume/CV builder dashboard, built with **Angular 17** (standalone components), based on the provided product screenshots.

## Features

- **Dashboard** — quick stats (documents, applications, saved versions, exports), recent documents list, and an application pipeline summary with progress bars.
- **Documents** — searchable, filterable grid of resumes/CVs/cover letters.
- **Templates** — gallery of resume templates (simple & sidebar styles) with live mini-previews.
- **Applications** — Kanban board (drag-and-drop via `@angular/cdk`) across Saved → Applied → Interview → Offer → Rejected, plus a list/table view toggle.
- **Shared links** — manage public resume links (copy, open, print, revoke).
- **Document editor** — edit sections and bullet points on the left, with a live resume preview rendered on the right.

## Tech stack

- Angular 17 (standalone components, no NgModules)
- Angular Router (lazy-loaded routes)
- Angular CDK (drag & drop for the Kanban board)
- Plain SCSS (no UI framework) — dark theme matching the original design
- Mock/static data in `src/app/data/mock-data.ts` (no backend required)

## Project structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/          # Top navigation bar + user menu
│   │   └── footer/           # Site footer
│   ├── pages/
│   │   ├── dashboard/
│   │   ├── documents/
│   │   ├── templates/
│   │   ├── applications/     # Kanban board + list view
│   │   ├── shared-links/
│   │   └── document-editor/  # Section editor + live preview
│   ├── data/
│   │   └── mock-data.ts      # Sample documents, templates, applications, links
│   ├── models/
│   │   └── models.ts         # TypeScript interfaces
│   ├── app.component.ts      # Root shell (navbar + router-outlet + footer)
│   └── app.routes.ts         # Route definitions
├── styles.scss               # Global dark theme, variables, shared classes
├── index.html
└── main.ts                   # Bootstrap
```

## Getting started (local development)

Requires **Node.js 18+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm start

# 3. Open the app
# http://localhost:4200
```

### Build for production

```bash
npm run build
```

Output goes to `dist/resume-loop/`.

## Push this project to GitHub

Repo owner: **MANISHBISHT24**

1. On GitHub, create a new **empty** repository named `resume-loop` (no README, no `.gitignore`, no license — just create it).
2. From inside this project folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Resume Loop Angular app"
git branch -M main
git remote add origin https://github.com/MANISHBISHT24/resume-loop.git
git push -u origin main
```

If GitHub asks for a password and you have 2FA enabled, use a [Personal Access Token](https://github.com/settings/tokens) instead of your account password.

## Deploy a live site (GitHub Pages)

```bash
# 1. Install the deploy tool
npm install -g angular-cli-ghpages

# 2. Build for production with the correct base path
ng build --configuration production --base-href /resume-loop/

# 3. Deploy the build output to the gh-pages branch
npx angular-cli-ghpages --dir=dist/resume-loop/browser
```

After it finishes, your live site will be at:

**https://manishbisht24.github.io/resume-loop/**

Check **GitHub repo → Settings → Pages** — the source should automatically be set to the `gh-pages` branch. It can take a minute or two for the site to go live after the first deploy.

### Note on client-side routing

This app uses Angular's router (`/dashboard`, `/documents`, etc.). GitHub Pages is static hosting, so directly loading or refreshing a sub-route (e.g. `/documents`) can return a 404. If that happens, add a `404.html` that's a copy of `index.html` in the deployed output — GitHub Pages falls back to `404.html` for unknown paths, which lets Angular's router take over and render the correct page.

## Authentication

The app now has real accounts:

- **Sign up** at `/signup` — creates an account (name, email, password) and seeds it with a few sample documents/applications so the dashboard isn't empty.
- **Log in** at `/login`.
- All other pages (`/dashboard`, `/documents`, `/applications`, etc.) are behind an auth guard — you're redirected to `/login` if you're not signed in.
- The JWT token is stored in `localStorage` and attached to every API request automatically via an HTTP interceptor (`src/app/interceptors/auth.interceptor.ts`). A `401` response anywhere logs you out and redirects to `/login`.
- "Sign out" is in the top-right user menu.

## Backend

This frontend talks to a real backend — see the companion **`resume-loop-backend`** project (Node/Express + SQLite + JWT auth). All pages fetch and persist data through `src/app/services/api.service.ts` and `src/app/services/auth.service.ts`.

The API base URL comes from `src/environments/environment.ts` (dev) / `environment.prod.ts` (prod) — **not** hardcoded — so you can point a production build at your deployed backend without touching component code.

To run the full stack locally:

```bash
# terminal 1 — backend
cd resume-loop-backend
npm install
npm run dev      # http://localhost:3000

# terminal 2 — frontend
cd resume-loop
npm install
npm start         # http://localhost:4200
```

If the backend isn't reachable, each page shows a small red banner telling you to start it.

What's live now:
- **Auth** — signup/login/logout, protected routes, per-user data (two different accounts never see each other's documents or applications).
- **Dashboard** — stats, recent documents, and pipeline counts come from `GET /api/dashboard`. "+ New resume" creates a blank resume and opens it in the editor. "Track an application" opens a modal form.
- **Documents** — list/search/filter; "+ New document" creates one and opens it in the editor.
- **Templates** — "Use this template" creates a new document tagged with that template and opens the editor.
- **Applications (Kanban)** — dragging a card between columns persists via `PATCH /api/applications/:id/stage` (and reverts if the request fails). "+ Track application" opens a modal with an optional "linked document" dropdown.
- **Shared links** — list/copy/open/print/revoke.
- **Document editor** — editing a heading or bullet auto-saves (debounced); add/delete section save immediately; **Settings** modal renames the document / changes its template label; **Print view** / **Export** both trigger the browser's native print dialog against a print-only stylesheet showing just the resume — choose "Save as PDF" as the destination to export.

`mock-data.ts` is no longer used by any component — safe to delete, or keep as a reference.

## Deploying (Vercel)

This repo includes `vercel.json`.

1. **First, deploy the backend** (see `resume-loop-backend/README.md` — Render is the easiest option) and note its URL, e.g. `https://resume-loop-backend.onrender.com`.
2. Edit `src/environments/environment.prod.ts` and set `apiBaseUrl` to `https://your-backend-url.onrender.com/api`.
3. Push this frontend to a GitHub repo.
4. On [Vercel](https://vercel.com): **New Project** → import the repo → it auto-detects the `vercel.json` build command/output directory. Deploy.
5. Once live, go back to your **backend's** environment variables and set `CORS_ORIGIN` to the Vercel URL you were just given (e.g. `https://resume-loop.vercel.app`), then redeploy the backend so it accepts requests from the live frontend.

`vercel.json` also includes an SPA rewrite rule, so deep links like `/documents/abc123` work on refresh (unlike plain GitHub Pages hosting, which needs a separate 404.html workaround).

## Notes

- Routing: `/login`, `/signup`, `/dashboard`, `/documents`, `/documents/:id` (editor), `/templates`, `/applications`, `/shared-links`.

## Possible next steps

- Add "forgot password" / email verification.
- Add form validation and section drag-reordering in the editor.
- Add rate limiting on the backend's auth endpoints.
