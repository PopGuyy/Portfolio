# Portfolio Website: Technical Documentation

A full-stack, dynamic, multi-purpose portfolio website built entirely on free tools and following industry-standard practices.

> Free tiers change over time. Verify each provider's pricing page before committing.

---

## 1. Goals

- Stand out with a modern, in-demand tech stack.
- Be a real working application (not a static page): admin dashboard, database, auth, live dashboards, AI chatbot.
- Use only free tools and services.
- Demonstrate end-to-end skills: frontend, backend, database, deployment, CI/CD, testing.
- Keep the site's scope small enough (2-3 weeks) that it does not take time away from the data analytics projects it showcases.

---

## 2. Architecture Overview

```
Visitor / Admin
      |
      v
Next.js 15 (App Router, TypeScript)   -- hosted on Vercel Hobby
  |-- UI: Tailwind CSS + shadcn/ui, Recharts / Plotly.js
  |-- Backend: Route Handlers + Server Actions
  |-- Auth: Auth.js (or Supabase Auth)
  |-- ORM: Prisma or Drizzle
  |        |
  |        v
  |   PostgreSQL (Neon or Supabase)
  |
  |-- Email: Resend        |-- Spam protection: Cloudflare Turnstile
  |-- LLM: Gemini / Groq / OpenRouter (free tiers)
  |
  v (optional)
FastAPI analytics service (Render free tier / Hugging Face Spaces, Docker)
```

---

## 3. Tech Stack

| Layer | Tool | Cost | Notes |
|---|---|---|---|
| Frontend | Next.js 15 (App Router) + TypeScript | Free (open source) | Most in-demand React framework |
| Styling / UI | Tailwind CSS + shadcn/ui | Free (open source) | Clean, professional components |
| Charts | Recharts / Plotly.js | Free (open source) | Live data visualizations |
| Backend | Next.js Route Handlers / Server Actions | Free | Same host as frontend |
| Analytics API (optional) | FastAPI on Render free tier or Hugging Face Spaces | Free tier | Free instances sleep when idle; first request can take 30-60 s |
| Database | Neon or Supabase (PostgreSQL) | Free tier | Supabase pauses inactive projects |
| ORM | Prisma or Drizzle | Free (open source) | |
| Auth | Auth.js or Supabase Auth | Free | Admin login |
| Hosting | Vercel Hobby | Free (personal, non-commercial) | |
| Domain | `yourname.vercel.app` | Free | Custom domain is optional and the only paid item |
| Email | Resend free tier | Free tier | Contact-form notifications |
| Spam protection | Cloudflare Turnstile | Free | |
| Error tracking | Sentry free plan | Free tier | One project |
| Analytics | Vercel Analytics (basic) / Umami / PostHog | Free tier | |
| CI/CD | GitHub Actions | Free (public repos) | Lint, test, deploy on push |
| Testing | Vitest + Playwright | Free (open source) | |
| Containers | Docker Desktop | Free (personal use) | For the optional FastAPI service |

---

## 4. Features

1. **Admin dashboard:** log in to add or edit projects, blog posts, and certificates without touching code (a CMS you built yourself).
2. **Dynamic projects and blog:** stored in the database, with tags, search, and filters.
3. **Live data dashboards:** interactive charts powered by your own API, plus a dataset upload and explore page.
4. **AI assistant ("Ask about my work"):** a chatbot that answers questions about your projects, skills, and résumé.
5. **Contact system:** validated form, email notification, spam protection, and messages saved in the database.
6. **Visitor analytics and résumé download:** analytics for your own use, and a résumé generated from your data.
7. **Quality basics:** SEO metadata, sitemap, rate limiting, Lighthouse 90+, accessibility, automated tests, and a clear README with an architecture diagram.

---

## 5. Free AI Chatbot Options

Claude and OpenAI APIs are paid, so use a free-tier LLM:

| Provider | Free offering | Notes |
|---|---|---|
| Google Gemini API | Free tier with rate limits | Good default for a small project chatbot |
| Groq | Free tier, very fast | Runs open models such as Llama |
| OpenRouter | Some models are free | Easy to switch models later |

**Implementation guidance**

- Keep it simple: a system prompt plus a JSON file describing your projects and skills is enough. No vector database is needed.
- Add rate limiting so visitors cannot burn through your free quota.
- Read the provider and model from environment variables so you can switch later.

---

## 6. Suggested Build Order (target: 2-3 weeks)

| Step | Task | Category |
|---|---|---|
| 1 | Create the Next.js app and push it to GitHub | Setup |
| 2 | Connect Neon, set up Prisma, build the project and blog pages | Core |
| 3 | Add admin login (Auth.js) | Core |
| 4 | Add the contact form (Resend + Turnstile) | Core |
| 5 | Add a live chart / dashboard page | Data |
| 6 | Add the AI chatbot (Gemini or Groq) | Extra |
| 7 | Set up GitHub Actions CI/CD and tests | Quality |
| 8 | Polish: SEO, Lighthouse 90+, accessibility, README with architecture diagram | Quality |

Progress tracking lives in the `portfolio_website_free_stack.xlsx` workbook (Build Plan sheet).

---

## 7. Project Content Guidelines

Recruiters judge the work shown on the site more than the framework behind it.

- Feature 3-5 strong projects rather than 10 weak ones.
- Structure each case study as: **Problem → Data → Approach → Insights → Business impact**.
- Link each project to its GitHub repo and, where possible, an embedded live dashboard.
- Include a one-page résumé download, LinkedIn link, and a clear headline such as "Data Analyst | SQL, Python, Power BI".

---

## 8. Cautions and Best Practices

| Area | Guidance |
|---|---|
| Cold starts | Free hosts for FastAPI sleep when idle. Show a "waking up the server" message, or skip FastAPI and put analytics in Next.js route handlers. |
| Free-tier limits | Do not hard-code any provider. Use environment variables so you can switch later. |
| Secrets | Keep keys in `.env.local` and the Vercel dashboard. Never commit them to GitHub. |
| Database pausing | Supabase pauses inactive projects. Visit it occasionally, or use Neon. |
| Scope and timeline | Cap the site at 2-3 weeks. The analytics projects are the main content; the site proves you can build end to end. |

---

## 9. Suggested Folder Structure (starting point)

```
portfolio/
├── app/
│   ├── (public)/            # home, projects, blog, contact
│   ├── admin/               # protected admin dashboard
│   ├── api/                 # route handlers (contact, chat, analytics)
│   └── layout.tsx
├── components/              # shadcn/ui + custom components
├── lib/                     # db client, auth config, utilities
├── prisma/                  # schema.prisma + migrations
├── content/                 # JSON context for the chatbot
├── tests/                   # Vitest + Playwright
├── .github/workflows/       # CI/CD
├── .env.local               # secrets (not committed)
└── README.md
```

---

## 10. Environment Variables (template)

```
DATABASE_URL=
AUTH_SECRET=
RESEND_API_KEY=
TURNSTILE_SECRET_KEY=
LLM_PROVIDER=gemini
LLM_API_KEY=
```
