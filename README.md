<div align="center">

# GitHub Growth Agent

**Analyze any public GitHub repo or profile, get an honest rule-based score with actionable suggestions, generate a professional README, and download a shareable report card.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-github--growth--agent.vercel.app-000000?style=for-the-badge&logo=vercel)](https://github-growth-agent.vercel.app)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express)](https://expressjs.com)
[![Tests](https://img.shields.io/badge/tests-5%20passing-brightgreen?style=for-the-badge)](#tests)

</div>

> **Status:** frontend live at [github-growth-agent.vercel.app](https://github-growth-agent.vercel.app). The production API was crashing (serverless function missing its dependencies); that is fixed in this repo and takes effect on the next Vercel redeploy.

## Features

- **Repo Analyzer** — scores any public repository 0–100 across documentation (README presence *and* size, description, homepage), community (license, topics, wiki), activity (based on last **push**, not metadata updates), and popularity (log-scaled stars/forks), with prioritized suggestions.
- **Profile Analyzer** — scores completeness, repositories, community, and longevity from the GitHub public API; top repos sorted by stars locally (GitHub's API has no star sort); totals over the 100 most recently pushed repos, labelled when sampled.
- **README Generator** — template-based professional README from a form: badges, features, stack, setup, contributing, license. Input is capped and sanitized server-side; non-http(s) demo/portfolio URLs are dropped.
- **Report Cards** — downloadable PNG score cards (bundled `html-to-image`, no runtime CDN).
- **Legitimate by design** — analytics and advice only. No fake stars, followers, engagement automation, or spam features.

## Stack

React 18 + Vite + Tailwind + React Router · Node/Express API (same app locally and as a Vercel serverless function via `api/index.js`) · GitHub REST API (unauthenticated 60 req/hr per IP; optional `GITHUB_TOKEN` raises to 5,000/hr) · own API rate-limited to 60 req/min/IP.

## Run locally

```bash
npm run install:all   # server + client deps
npm run dev           # frontend :5173, backend :5000
```

Optional: copy `.env.example` to `server/.env` and add a `GITHUB_TOKEN` (no scopes needed for public data).

## Deploy (Vercel, free)

Import the repo; `vercel.json` installs root + client deps and builds the client, `/api/*` rewrites to the serverless Express app. Set `GITHUB_TOKEN` (optional) and `ALLOWED_ORIGINS` (only if calling the API cross-origin) in project env vars.

## Tests

```bash
npm test   # node:test — URL parsing, scoring rules, README caps, rate limiter
```

## Honest limitations

- Scores are a transparent heuristic, not an official GitHub metric — treat them as a checklist, not a ranking.
- Public data only; private repos/profiles cannot be analyzed.
- Profile star/fork totals cover the 100 most recently pushed owned repos and are labelled when sampled.
- Without `GITHUB_TOKEN`, shared hosting IPs can hit GitHub's 60 req/hr unauthenticated limit; the API returns an honest 429 in that case.
- Rate limiter is single-instance (resets on serverless cold start).

## Author

**Samin Yeasar Rubai** — [@Rubai106](https://github.com/Rubai106) · [LinkedIn](https://www.linkedin.com/in/samin-yeasar-rubai/)
