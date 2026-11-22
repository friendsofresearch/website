# Friends of Research website

The public site for Friends of Research (FoR): **Democratising Research.**
Live at https://friends-of-research.vercel.app (friendsofresearch.com once the domain is connected).

Next.js 16 (App Router, Cache Components), React 19, Tailwind 4, Motion. Deployed on Vercel in the Mumbai region (`bom1`).

## Editing content

Most changes are data edits, no component code needed:

| What | File |
|---|---|
| Tagline, description, social and WhatsApp links, stats | `src/data/site.json` |
| Founders, core team, open roles | `src/data/team.json` |
| FoR sessions (shown on the home page and calendar) | `src/data/events.json` |
| Outside deadlines and conferences on `/calendar` | `src/data/calendar.json` |
| SRMA cohorts (featured + coming soon) | `src/data/cohorts.json` |
| Image credits for third-party images | `src/data/credits.json` |

Empty links in `site.json` (for example `volunteer`, `opportunities`, `instagram`) are hidden on the site until you fill them in.

Third-party images live in `public/research/` and must have an entry in `credits.json` (title, author, licence, source). Use only public-domain or CC BY images.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying

Pushing to `main` deploys to production automatically. Other branches get preview URLs.

Commits must be authored as `friendsofresearch <friendsofresearch@gmail.com>` (set in this repo's git config) or Vercel's Hobby plan will refuse to build them.

## Pages

- `/`: landing page
- `/calendar`: sessions, deadlines and conferences; `/calendar.ics` is a subscribable feed
- `/credits`: image attribution
