# LinkedIn posts on andywhyte.com

`/posts/` holds Andy's own LinkedIn posts from 2026 onward, lightly cleaned.

## What goes in

Andy's original posts. Left out, and listed with a reason in `excluded.json`:

- reshares, reposts and other people's clips or quotes
- duplicates (the same post published twice)
- promos, event plugs, launch announcements, hiring ads and time-bound calls to action
- sponsorship news
- posts whose meaning lives in the video or image, not the text
- appeals about a third party's health, and political commentary

To put an excluded post back, delete its entry from `excluded.json` and re-run the import.

## Light clean

Andy's words stay as written. The import only strips hashtags, turns @mentions into plain names, drops "link in the comments" lines and swaps em dashes for commas.

## Files

- `excluded.json`: posts kept off the site, with the reason
- `pillars.json`: pillar overrides by LinkedIn id (the import guesses sales, founder or human by keyword)
- `featured.json`: the "Most read" set (top 15 by reactions plus twice the comments, as of the first import)

## Weekly sync

A scheduled task pulls the last week's posts from AuthoredUp, saves the JSON, judges each new post against the rules above (adding to `excluded.json` and `pillars.json` as needed), then runs:

```bash
node scripts/linkedin-import.mjs <posts.json>
npm run build && node scripts/qa.mjs
```

and pushes to `main`. Existing post files are never overwritten without `--force`, so hand edits survive.
