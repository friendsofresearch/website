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
| Opportunities database (472 listings) | `src/data/opportunities.json`, rebuilt with `python scripts/build-opportunities.py "../MBBS Opportunities India"` |
| ICMR STS selected topics | `src/data/icmr-sts.json`, rebuilt with `python scripts/build-icmr-sts.py "../ICMR STS Projects - From Web.xlsx"` |
| Webinar call windows (blurred tiles) | `public/sessions/`, made by `python scripts/blur-sessions.py <screenshots folder> <frame.png>` |
| Blog posts | `src/content/blog/*.md` (copy `_template.md`; `draft: true` keeps a post off the live site) |

Empty links in `site.json` (for example `volunteerPortal`, `instagram`) are hidden on the site until you fill them in.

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
- `/webinars`: every webinar, at equal weight
- `/opportunities`: the opportunities database (search, seven sections, `/opportunities/method`)
- `/icmr-sts`: searchable ICMR STS selected topics
- `/volunteer`: the volunteer programme (links to the portal once `volunteerPortal` is set)
- `/blog`: posts from `src/content/blog`
- `/calendar`: sessions, deadlines and conferences; `/calendar.ics` is a subscribable feed
- `/credits`: image attribution
