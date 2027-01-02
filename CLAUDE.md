# AWJ, the Andy Whyte Journal

The codebase for **andywhyte.com**. Live via Cloudflare Pages (project `awj`), source on GitHub `awj27/awj` (Andy's GitHub user is `awj27`).

> A journal of principles for sales, founding and being human. Twenty handwritten Maxims, one line each, each written in full.

## Stack

- **Astro 6**, static output. Content collections for the journal, hubs, glossary, frameworks, landing pages and editorial pages (`src/content.config.ts`).
- **TypeScript** strict. **No frameworks**: the journal hero is CSS 3D plus a few kilobytes of vanilla script.
- **Cloudflare Pages** hosting. **Pages Functions** for `/api/contact` (Resend) and `/api/subscribe` (the Beehiiv fallback, see Newsletter) and `/api/ask` (questions for Andy, see Ask).
- **GitHub Actions**: `.github/workflows/deploy.yml` builds and deploys to Cloudflare Pages on every push to `main`.

## Operating mode

Work on a branch, deploy a preview, review, then merge to `main`.

```bash
cd ~/Code/awj
npm run dev                                   # http://localhost:4321
npm run build
npx wrangler pages deploy dist --project-name=awj --branch=<branch-name> --commit-dirty=true
```

A branch deploy gets an alias at `https://<branch-name>.awj-ehz.pages.dev`, protected by Cloudflare Access (one-time code to Andy's email). Pushing to `main` deploys production through the Action; the `PUBLIC_GA_MEASUREMENT_ID` build variable lives in `deploy.yml`. Wrangler is already authenticated on Andy's Mac.

## Design

Andy's handwriting is the headline, and each room has one colour. Everything derives from the real journal photographed in October 2026. Redesigned 26 December 2026; the decisions are in the last section of `docs/redesign-brief.md`.

- Tokens in `src/styles/notebook.css`: cover blue `#3B4DB2`, ink `#224A8F`, paper `#F3F1EE`, white canvas, yellow accent `#FFCE00`, text `#11152B`. Square corners and square buttons. Typeface Instrument Sans, self-hosted from `public/fonts/`.
- The mark is Andy's handwritten "AWJ" lifted from page one: `public/notebook/mark/` (ink, blue, white; 320px versions for UI).
- Rooms: home and footer blue, book yellow, speaking black, Maxims and the Deal check white. `SiteLayout` takes the room as `tone`; the room classes are in `notebook.css`.
- Handwriting is vector: `public/notebook/ink/mNN.svg`, drawn by the `Ink` component, which can write itself in line by line. Never set a Maxim in a handwriting font.
- Maxim pages are photographs: `public/notebook/pages/awj-NN.webp`, cut and paper-normalised from the shoot in `Dropbox/Claude-Work/PROJECTS/AWJ/Maxim Notebook Images`. Social previews in `public/notebook/og/`.
- No scribbles, no textures, no logos. Yellow is for calls to action, highlights and the book's room.
- The decisions behind all of this are in `docs/redesign-brief.md`. Read it before changing the design.

## Repo layout

```
src/
├── content.config.ts         # collection schemas
├── content/
│   ├── journal/              # one Maxim per file: awj-NN-<slug>.md
│   ├── hubs/                 # the four topic hubs (meddpicc, sales-leadership, keynote-speaking, imposter-syndrome)
│   ├── glossary/             # one term per file
│   ├── frameworks/           # one framework per file
│   ├── landing/              # meddpicc-training, sales-keynote-speaker-uk
│   └── pages/                # start-here
├── data/
│   ├── site.ts               # site constants, nav, hubs list, Person/Organization/WebSite schema
│   └── notebook-pages.ts     # the photographed pages, pillars, helpers
├── layouts/SiteLayout.astro  # head, structured data, analytics, header, footer, view transitions
├── components/v2/            # SiteHeader, SiteFooter, InkHero (home: the handwriting, Andy, the smile), MaximWall, Ink, Film, NotebookHero (the journal and the Maxim sheet, on /maxims/), SubscribeForm, FAQ
├── components/analytics/     # GA4 loader, consent banner, YouTube tracker
├── lib/                      # maxims.ts helpers, analytics.ts, videos.ts
├── pages/
│   ├── index.astro           # the ink hero, the wall of Maxims, then the way in to each room
│   ├── [slug].astro          # hubs, landing pages and editorial pages at the root
│   ├── maxims/, pillars/, journal/[slug].astro, journal/rss.xml.ts
│   ├── deal-check.astro      # the eight letters scored; wording and rules in src/data/deal-check.ts, nothing leaves the browser
│   ├── ask.astro             # answers from his films, and the form that sends Andy a question; answers in src/data/ask.ts
│   ├── glossary/, frameworks/
│   └── about, speaking, book, media, contact, subscribe, privacy, 404
public/
├── notebook/                 # cover, pages, mark, og images
├── portrait/                 # the hero cutouts: andy-serious and andy-smile, 900 and 1600 wide, WebP with alpha
├── fonts/                    # Instrument Sans woff2
├── media/                    # portraits, gallery, candids, clients, icons, video, book
├── _redirects                # legacy WordPress URLs, 301
├── robots.txt, llms.txt, llms-full.txt
functions/api/                # contact.ts (Resend), subscribe.ts (Beehiiv fallback), ask.ts (questions)
db/ask.sql                    # the questions table
docs/redesign-brief.md        # the decisions
```

## Adding a Maxim

1. Write the page in the journal, photograph it like the others, cut it to `public/notebook/pages/awj-NN.webp`, then trace the line with `scripts/trace-ink.py` and add its size to `src/data/ink.ts` (paper normalised to `#F3F1EE`; the cutting script lives in the redesign session's scratchpad, or redo it with sharp).
2. Add the page to `notebookPages` in `src/data/notebook-pages.ts` (number, title, pillar, alt text). Numbers 16 and 17 are in `library` with only a film: drop the `film` there once the page exists.
3. Create `src/content/journal/awj-NN-<slug>.md`:

```yaml
---
title: "The Maxim line"
awj_number: NN
slug: the-maxim-line
pillar: sales        # or founder | human
date: 2026-MM-DD
modified: 2026-MM-DD
video_id: abcXyz123  # optional, with video_date: 2026-MM-DD
video_line: "..."     # optional line beside the film
---
The Maxim, written in full.
```

4. Run `node scripts/og-images.mjs` to make the social preview, build, deploy.

Numbers 16 and 17 are on film; their pages are still to be written and photographed. The site's numbering is the source of truth; handwritten numbers that differ get retouched.

## Newsletter

The journal is published on Substack. Set `substackUrl` in `src/data/site.ts` to the publication address and every subscribe form will hand the email to Substack's own sign-up page. Until it is set, forms post to `/api/subscribe`, the existing Beehiiv function, so no sign-up is lost. The old Beehiiv auto-publish Action has been removed.

## Ask

`/ask/` has three parts. The search box matches a question to the answers and films in the visitor's browser (`src/lib/ask-search.ts`, film list in `public/ask/films.json`); nothing typed there is sent. The ready answers in `src/data/ask.ts` quote Andy word for word from film transcripts: never paraphrase inside the quotation marks, and only use films where he is certainly the one speaking (the two-host shows are not safe). The form posts to `/api/ask`, which keeps the question in the D1 database bound as `ASK_DB` (schema `db/ask.sql`) and emails it to Andy. It works with either one, so a missing binding loses nothing as long as Resend is up.

## Voice

Calm authority. Direct. Instructional. British English. No em dashes, ever. Observation, principle, model, application. Capitalise defined concepts (Champion, Economic Buyer). End on a question where it fits. The `andy-whyte-writing` skill holds the full voice model; use it for any new copy.

## Language

Corrected by Andy on 30 October 2026. `node scripts/qa.mjs` flags these in the built pages.

- It is a journal. Never a notebook, a notepad or a pad in anything a visitor or a crawler reads. File names, class names and asset paths keep `notebook`; copy does not.
- They are Maxims. Never essays. A Maxim is the handwritten line and the writing beneath it: "read the Maxim", "the Maxim in full", "the thinking behind it".
- MEDDIC, MEDDICC and MEDDPICC are a common language used for qualification, methodology and value selling. Never "a qualification framework", "a sales methodology" or "the MEDDICC framework".

## Facts to use everywhere

Twenty years in sales. Founder and CEO of MEDDICC (2021). The MEDDICC book: over 100,000 copies, 4.7 stars across 1,447+ reviews. The Masterclass: more than 35,000 graduates. Keynotes for CrowdStrike, Microsoft, Amazon Web Services, Dun and Bradstreet. Email hello@andywhyte.com.

## Analytics

GA4 behind a consent banner (`src/components/analytics/`), Cloudflare Web Analytics optional via `PUBLIC_CF_ANALYTICS_TOKEN`. Page dimensions `pillar`, `awj_number`, `page_type` are passed through `SiteLayout` props. Events: `subscribe_submit`, `subscribe_success`, `subscribe_error`, `video_play`, `video_progress`, `video_complete`, `deal_check_complete`, `deal_check_copy` (counts only, never the answers), `ask_search`, `ask_open`, `ask_sent` (never the words typed). YouTube embeds need `id`, `data-yt-track`, `data-yt-title` and `data-yt-type` to be tracked. The privacy page describes all of it; update its `lastUpdated` when this changes.

## Things that bite

- `PUBLIC_*` env vars are inlined at build time, so the GA id must be present where the build runs (it is, in `deploy.yml`).
- Cloudflare Pages caps files at 25 MiB. Compress video with ffmpeg and images with sharp.
- `gh` needs the `workflow` scope to push changes under `.github/workflows/`.
- Component scripts must initialise on `astro:page-load`, because the site uses Astro's ClientRouter for view transitions.
- The journal lives at `/maxims/` and owns two hash schemes: `/maxims/#awj-NN` turns to a page, `/maxims/#maxim-NN` turns to it and opens the Maxim sheet. The sheet changes the URL through Astro's `navigate()` so the router keeps its history state; a plain `history.pushState` would make the back button re-render the page. Never give an element the id `maxim-NN` or `awj-NN`, or the browser will scroll to it. The home page forwards the old `/#awj-NN` and `/#maxim-NN` links.
- A client-side navigation resets the classes on `<html>`, so the inline script in `SiteLayout` puts `js` back on `astro:after-swap`.
- In the journal the paper stack sits 3px behind the page on top. Count a page's depth from the top page, never from the first, or later pages disappear behind the paper.
- The sheet fetches the Maxim page and lifts out `[data-sheet-prose]` and `[data-sheet-video]`; keep those attributes on `journal/[slug].astro`.
