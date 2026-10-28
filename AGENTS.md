# AGENTS.md

Persistent project context and working memory for any AI agent or coding assistant working on this repository. **Read this file fully before making changes, and update it at the end of every working session.**

---

## 1. Project Summary

- **What:** A full-stack, dynamic, multi-purpose portfolio website (not a static page) that follows industry-standard practices.
- **Purpose:** Showcase data analytics projects and prove end-to-end engineering skills (frontend, backend, database, deployment, CI/CD, testing).
- **Hard constraints (decided by the owner):**
  - Use **free tools and services only**. Do not introduce anything that requires payment.
  - The site must be a **working application** (database, auth, admin dashboard), not a static page.
  - Use a **trending, in-demand tech stack** so the site stands out.
  - Keep scope small: target **2-3 weeks** of build time. Project case studies are the main content; the site is the showcase.

---

## 2. Tech Stack (agreed)

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling / UI | Tailwind CSS + shadcn/ui |
| Charts | Recharts / Plotly.js |
| Backend | Next.js Route Handlers + Server Actions |
| Optional analytics API | FastAPI (Render free tier or Hugging Face Spaces), Docker |
| Database | PostgreSQL on Neon or Supabase (free tier) |
| ORM | Prisma or Drizzle |
| Auth | Auth.js (or Supabase Auth) for admin login |
| Hosting | Vercel Hobby, default `*.vercel.app` domain |
| Email | Resend (free tier) |
| Spam protection | Cloudflare Turnstile |
| Error tracking | Sentry (free plan) |
| Analytics | Vercel Analytics / Umami / PostHog (free tier) |
| CI/CD | GitHub Actions |
| Testing | Vitest + Playwright |
| Chatbot LLM | Gemini API, Groq, or OpenRouter free models (paid APIs are out of scope) |

> Open choices not yet decided: Neon vs Supabase, Prisma vs Drizzle, FastAPI service vs Next.js-only analytics. Record the decision in section 6 once made.

---

## 3. Planned Features

1. Admin dashboard (add/edit projects, posts, certificates without code changes)
2. Dynamic projects and blog (DB-backed, tags, search, filters)
3. Live data dashboards (interactive charts, dataset upload/explore page)
4. AI assistant ("Ask about my work") using a free-tier LLM, a system prompt, and a JSON context file (no vector DB)
5. Contact system (validated form, email notification, Turnstile, messages stored in DB)
6. Visitor analytics and downloadable résumé
7. Quality basics: SEO metadata, sitemap, rate limiting, Lighthouse 90+, accessibility, tests, README with architecture diagram

---

## 4. Build Order and Status

Update the status column as work progresses (`Not Started`, `In Progress`, `Done`).

| Step | Task | Status |
|---|---|---|
| 1 | Create the Next.js app and push to GitHub | Not Started |
| 2 | Connect database, set up ORM, build project and blog pages | Not Started |
| 3 | Add admin login (Auth.js) | Not Started |
| 4 | Add contact form (Resend + Turnstile) | Not Started |
| 5 | Add live chart / dashboard page | Not Started |
| 6 | Add AI chatbot (free-tier LLM) | Not Started |
| 7 | Set up GitHub Actions CI/CD and tests | Not Started |
| 8 | Polish: SEO, Lighthouse 90+, accessibility, README | Not Started |

---

## 5. Conventions for Agents

**General**
- Use TypeScript everywhere in the Next.js app. Avoid `any`.
- Validate all external input (forms, API bodies) with Zod.
- Keep secrets in `.env.local` and the Vercel dashboard. **Never commit secrets** or print them in logs.
- Read provider, model, and keys from environment variables so services can be swapped.
- Prefer small, focused commits with clear messages.
- Do not add paid services, paid APIs, or dependencies that require a paid plan.

**Free-tier awareness**
- Free FastAPI hosts sleep when idle (first request can take 30-60 s). Show a "waking up the server" message if this service is used.
- Supabase pauses inactive projects. Prefer Neon if this becomes a problem.
- Rate limit the chatbot and contact endpoints to protect free quotas.

**Quality bar**
- Lighthouse 90+, accessible markup, responsive layout, SEO metadata, sitemap.
- Add or update tests for new logic (Vitest for units, Playwright for key flows).
- CI must pass (lint, typecheck, tests) before deploying.

**Content structure for project case studies**
- Problem → Data → Approach → Insights → Business impact, with links to the GitHub repo and a live or embedded dashboard where possible.

---

## 5A. Strict Rules (always follow)

1. **Ask before** adding a major dependency, changing the agreed stack, making destructive database changes, or deleting files.
2. **Never** run `git push --force`, delete branches, or rewrite history unless the owner explicitly says so.
3. **Do not invent facts** about the owner (skills, employers, certificates, metrics). Use only provided content and mark unknowns as `TODO`.
4. **Never claim a task is done without running** lint, type-check, and tests, and reporting the real result.
5. **Stay in scope.** Do only what the current task asks. Put extra ideas in the Session Log under "Next" instead of implementing them.
6. **One focused change per commit.** Commit format: `type(scope): short description` (types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`).
7. **If something might cost money, stop and ask.**
8. **Memory upkeep is mandatory:** update sections 4, 6, and 10 before ending every session, and remove outdated entries instead of piling them up.
9. **Before finishing a task, confirm:** build passes, lint/type-check/tests pass, no secrets or debug code committed, and `documentation.md` is updated if architecture or features changed.
10. **Log every prompt.** After every prompt, append an entry to `logs.txt` using its template (files changed, commands run with real results, outcome, next step). Entries are append-only, and secrets never go in the log. Read the last 3 entries at the start of every session.

---

## 6. Decisions Log

Record each decision with a date and a one-line reason. Newest at the bottom.

| Date | Decision | Reason |
|---|---|---|
| 2026-10-28 | Build a dynamic full-stack site, not a static page | Owner's requirement: full-fledged, working, multi-purpose site |
| 2026-10-28 | Free tools and services only | Owner's requirement |
| 2026-10-28 | Next.js + TypeScript + Tailwind + shadcn/ui as the base | Most in-demand stack, fast to build |
| 2026-10-28 | Free-tier LLM (Gemini/Groq/OpenRouter) for the chatbot | Claude/OpenAI APIs are paid |

---

## 7. Commands (fill in as the project is created)

These are the expected defaults. Confirm and correct them once the repo exists.

```bash
npm install          # install dependencies
npm run dev          # start the dev server
npm run build        # production build
npm run lint         # lint
npm run test         # unit tests (Vitest)
npx playwright test  # end-to-end tests
npx prisma migrate dev   # run migrations (if Prisma is chosen)
```

---

## 8. Environment Variables (names only, never values)

```
DATABASE_URL=
AUTH_SECRET=
RESEND_API_KEY=
TURNSTILE_SECRET_KEY=
LLM_PROVIDER=
LLM_API_KEY=
```

---

## 9. Related Files

- `documentation.md`: full technical documentation (architecture, stack, features, cautions, folder structure).
- `portfolio_website_free_stack.xlsx`: stack table, free LLM options, build plan tracker, features and cautions.
- `logs.txt`: append-only activity log; one entry after every prompt (rules and template inside).

---

## 10. Session Log (append newest at the bottom)

Each session, add: date, what was done, what is next, any blockers.

| Date | Done | Next | Blockers |
|---|---|---|---|
| 2026-10-28 | Chose stack, wrote documentation.md and AGENTS.md, built tracking spreadsheet | Step 1: create the Next.js app and push to GitHub | None |

---

## 11. Instructions for Updating This File

1. At the start of a session, read this file and `documentation.md`.
2. During the session, keep section 4 (status) accurate.
3. When a technical choice is made, add a row to section 6.
4. At the end of the session, add a row to section 10 with what was done, what is next, and any blockers.
5. Never store passwords, API keys, tokens, or personal identification data in this file.