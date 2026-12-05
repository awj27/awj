// Import Andy's LinkedIn posts into src/content/posts/.
//
// Usage: node scripts/linkedin-import.mjs <authoredup-getposts.json> [--force]
//
// The input is the JSON that AuthoredUp's GetPosts returns ({ items: [...] }),
// filtered to Andy's own profile. The script:
//   - skips anything listed in scripts/linkedin/excluded.json (reshares, promos,
//     duplicates, posts whose meaning lives in the video or image)
//   - skips reshares and entity shares automatically
//   - lightly cleans the text: hashtags out, @mentions to plain names,
//     "link in the comments" lines out. Andy's words are otherwise untouched.
//   - tags a pillar (sales, founder, human) by keyword, unless
//     scripts/linkedin/pillars.json pins one
//   - never overwrites an existing post file unless --force is passed, so hand
//     edits survive the weekly sync
//   - marks the top performers as featured (scripts/linkedin/featured.json)
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [, , input, flag] = process.argv;
if (!input) { console.error('Usage: node scripts/linkedin-import.mjs <posts.json> [--force]'); process.exit(1); }
const force = flag === '--force';

const ANDY = 'LNP_ACoAAALFMNwB3GXaODASirPNUebo06fS8F0cVWs';
const OUT = 'src/content/posts';
const CFG = 'scripts/linkedin';
const read = (f, d) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : d);

const excluded = new Set(read(join(CFG, 'excluded.json'), { excluded: [] }).excluded.map((x) => x.id));
const pinned = read(join(CFG, 'pillars.json'), {});
const featured = new Set(read(join(CFG, 'featured.json'), { featured: [] }).featured);
mkdirSync(OUT, { recursive: true });

// Existing files, keyed by LinkedIn id, so a re-run never duplicates a post.
const existing = new Map();
for (const f of readdirSync(OUT)) {
  const m = readFileSync(join(OUT, f), 'utf8').match(/^linkedin_id: "?([^"\n]+)"?$/m);
  if (m) existing.set(m[1], f);
}

const raw = JSON.parse(readFileSync(input, 'utf8'));
const items = (raw.items ?? raw).filter((p) => p.actor_profile_id === ANDY && p.post_published_at);

const FORMAT = { LinkedInVideo: 'video', ExternalVideo: 'video', Image: 'image', TextOverlayImage: 'image', Slideshow: 'image', Document: 'document', Article: 'article' };

function clean(md) {
  let t = md.replace(/\r/g, '');
  t = t.replace(/@\[([^\]]+)\]\((?:LNP|LNC|LNG)_[^)]+\)/g, '$1'); // @mentions to names
  const lines = t.split('\n').filter((line) => {
    const s = line.trim();
    if (/^(#[\p{L}\p{N}_]+[\s,]*)+$/u.test(s)) return false; // hashtag-only line
    if (/\b(link|links|rsvp|sign-?up|register)\b[^\n]*\bcomments?\b/i.test(s)) return false; // "link in the comments"
    if (/\bcomments?\b[^\n]*\b(link|links|rsvp)\b/i.test(s)) return false; // "check the comments for the link"
    if (/\bcomments? below\b/i.test(s) && /\b(link|watch|listen|episode)\b/i.test(s)) return false;
    return true;
  }).map((line) => line
    .replace(/(\s+#[\p{L}][\p{L}\p{N}_]*)+\s*$/u, '') // trailing hashtag run
    .replace(/(^|\s)#([\p{L}][\p{L}\p{N}_]*)/gu, '$1$2') // inline hashtag to word
    .replace(/\s*\u2014\s*/g, ', ') // the site never shows an em dash
    .replace(/[ \t]+$/, ''));
  // Blocks separated by blank lines; single line breaks kept as hard breaks.
  const blocks = lines.join('\n').split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((b) => b.split('\n').map((l) => l.trim()).filter(Boolean).join('\\\n')).join('\n\n');
}

const plain = (s) => s.replace(/\\\n/g, ' ').replace(/\\([*_#\\-])/g, '$1').replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, '$1').replace(/\s+/g, ' ').trim();

function titleAndBody(body) {
  const blocks = body.split('\n\n');
  const firstLine = blocks[0].split('\\\n')[0];
  const t = plain(firstLine);
  if (t.length <= 110) {
    const rest = blocks[0].split('\\\n').slice(1).join('\\\n');
    const remaining = [rest, ...blocks.slice(1)].filter(Boolean).join('\n\n');
    return { title: t, body: remaining.trim() ? remaining : body };
  }
  const cut = t.slice(0, 90).replace(/\s+\S*$/, '');
  return { title: `${cut}...`, body };
}

const KW = {
  human: /\b(imposter|cancer|brother|my son|my father|family|boss|narcissis|authentic|gut|archer|bullseye|comfort|fired|ADHD|kid|growing up|rembrandt|grass is greener|ambition|consistency is|goal)\b/gi,
  founder: /\b(MEDDICC Ltd|at MEDDICC|our (team|studio|CRO|Head|admin|AE)|studio|hire|hiring|hired|team member|bootstrap\w*|startup|founder|CEO|trademark|court|SaaS|venture|VC|vendor|competitor called|culture|MEDI|Masterclass|offsite|business)\b/gi,
  sales: /\b(Champion|Economic Buyer|MEDDP?I?C?C?|MEDDIC|deal|pipeline|AEs?|SDRs?|BDRs?|forecast|discovery|quota|salespeople|salesperson|seller|Decision (Criteria|Process)|Metrics|Paper Process|Pain|qualify\w*|prospect|buyer|SKO|close)\b/gi,
};
function pillarFor(text) {
  const n = (re) => (text.match(re) || []).length;
  const s = { sales: n(KW.sales), founder: n(KW.founder) * 1.5, human: n(KW.human) * 2 };
  return Object.entries(s).sort((a, b) => b[1] - a[1])[0][1] === 0 ? 'sales' : Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
}

const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/[^\x00-\x7F]/g, '').trim().split(/\s+/).slice(0, 8).join('-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'post';
const q = (s) => JSON.stringify(s);

let added = 0, skipped = 0, kept = 0;
const seen = new Set();
for (const p of items) {
  if (excluded.has(p.id) || ['Repost', 'Reshare', 'Entity'].includes(p.content_type)) { skipped++; continue; }
  const text = (p.markdown_content ?? p.text ?? '').trim();
  if (!text) { skipped++; continue; }
  const sig = plain(text).slice(0, 160);
  if (seen.has(sig)) { skipped++; continue; } // same post published twice
  seen.add(sig);
  if (existing.has(p.id) && !force) { kept++; continue; }

  const { title, body } = titleAndBody(clean(text));
  const date = p.post_published_at.slice(0, 10);
  const slug = `${date}-${slugify(title)}`;
  const file = existing.get(p.id) ?? `${slug}.md`;
  const fm = [
    '---',
    `title: ${q(title)}`,
    `slug: ${q(slug)}`,
    `date: ${p.post_published_at}`,
    `pillar: ${pinned[p.id] ?? pillarFor(text)}`,
    `format: ${FORMAT[p.content_type] ?? 'text'}`,
    `linkedin_id: ${q(p.id)}`,
    `linkedin_url: ${q(`https://www.linkedin.com/feed/update/${p.activity_urn ?? p.urn}/`)}`,
    `reactions: ${p.reaction_count ?? 0}`,
    `comments: ${p.comment_count ?? 0}`,
    `featured: ${featured.has(p.id)}`,
    '---',
    '',
  ].join('\n');
  writeFileSync(join(OUT, file), fm + body + '\n');
  added++;
}
console.log(`posts: ${added} written, ${kept} already on the site, ${skipped} skipped`);
