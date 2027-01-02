// Finds the answers and films closest to a question. Runs in the visitor's browser: the question goes nowhere.
import type { Answer } from '../data/ask';

/** [YouTube id, title, tags] */
export type FilmRow = [string, string, string];

const STOP = new Set('a an the and or but if of to in on at for with from by is are was were be been being am do does did doing how what why when where who which should would could can will my your our their his her its i you we they he she it me us them this that these those so as not no just about into out up down over than then there here have has had get got getting really very some any more most don t s re ve ll m d isn doesn im ive dont keep want need think know like going go make way best stop stopped andy tell say says said use using ask asked handle better feel write good find new much many become sales salesperson seller'.split(' '));

// Words people use for a thing, and the words the answers use for it.
const ALSO: Record<string, string> = {
  price: 'expensive budget discount', pricing: 'expensive budget discount', cost: 'expensive budget price', budget: 'expensive price', cheaper: 'expensive price competition', discount: 'expensive price negotiation',
  stuck: 'stalled urgency', stall: 'stalled urgency inertia', quiet: 'stalled inertia champion', ghosted: 'stalled inertia champion', ghosting: 'stalled inertia champion', ghost: 'stalled inertia champion', dark: 'stalled inertia champion', slipping: 'stalled urgency forecast', slip: 'stalled urgency forecast', slipped: 'stalled urgency forecast', replying: 'stalled inertia champion', respond: 'stalled inertia champion',
  eb: 'economic buyer', cfo: 'economic buyer', ceo: 'economic buyer', exec: 'economic buyer', executive: 'economic buyer', decisionmaker: 'economic buyer',
  coach: 'coaching champion', sponsor: 'champion executive', roi: 'metrics value', numbers: 'metrics', data: 'metrics',
  discovery: 'first meeting pain hypothesis', demo: 'first meeting preparation', forecast: 'deal review commit', pipeline: 'qualify qualifying', disqualify: 'qualify qualifying', walk: 'qualify qualifying',
  promoted: 'sales manager leader', leader: 'manager leadership', manager: 'leader leadership', team: 'leadership culture', underperforming: 'pip performance', underperformer: 'pip performance feedback', fired: 'pip performance', performance: 'pip',
  nervous: 'imposter confidence', confidence: 'imposter', fraud: 'imposter', anxious: 'imposter confidence', chatgpt: 'ai', claude: 'ai', gpt: 'ai', llm: 'ai', automation: 'ai',
  procurement: 'negotiation price decision process', negotiate: 'negotiation price', legal: 'decision process', competitor: 'competition differentiation', competitors: 'competition differentiation', rfp: 'decision criteria',
  cold: 'outbound prospecting sdr', prospecting: 'outbound cold sdr', outreach: 'outbound cold sdr', interview: 'hiring interviews career', job: 'career hiring interviews', hire: 'hiring interviews talent', founder: 'startup bootstrapping', close: 'closing', speaking: 'keynote presentation', presentation: 'public speaking keynote',
};

const stem = (w: string) => w.length < 4 ? w : w.replace(/ies$/, 'y').replace(/(?:ing|ers|er|ed|es|s)$/, '').replace(/(.)\1$/, '$1').replace(/e$/, '');
const words = (t: string) => (t.toLowerCase().replace(/[’']/g, "'").replace(/\bdeal(ing)? with\b/g, ' ').replace(/decision[- ]?makers?/g, 'decisionmaker').replace(/\b(left|leaves|quit|quits|quitting)\b/g, 'leaving').replace(/medd?p?icc?/g, 'meddicc').match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w));

interface Doc { i: number; terms: Map<string, number>; n: number; }

function index(docs: [string, number][][]): Doc[] {
  return docs.map((parts, i) => {
    const terms = new Map<string, number>();
    let n = 8;
    for (const [text, weight] of parts) for (const w of words(text)) { const k = stem(w); terms.set(k, Math.max(terms.get(k) ?? 0, weight)); n++; }
    return { i, terms, n };
  });
}

function rank(docs: Doc[], question: string) {
  const asked = [...new Set(words(question))];
  const want = new Map<string, number>(asked.map((w) => [stem(w), 1]));
  for (const w of asked) for (const x of (ALSO[w] ?? ALSO[w.replace(/s$/, '')] ?? '').split(' ').filter(Boolean)) if (!want.has(stem(x))) want.set(stem(x), .55);
  return docs.map((d) => {
    let score = 0;
    for (const [k, w] of want) {
      const f = d.terms.get(k);
      if (!f) continue;
      const seen = docs.reduce((a, b) => a + (b.terms.has(k) ? 1 : 0), 0);
      score += w * f * Math.log(1 + docs.length / seen);
    }
    return { i: d.i, score: score / Math.sqrt(d.n / 16) };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
}

/** Ready answers worth showing, at most two, and films at most five. */
export function makeSearch(answers: Pick<Answer, 'id' | 'q' | 'also' | 'steps'>[], films: FilmRow[]) {
  // the quotes are left out: they match everything
  const a = index(answers.map((x) => [[x.q, 2], [x.also, 1.6], [x.steps.map((s) => s.do).join(' '), .6]]));
  const f = index(films.map(([, title, tags]) => [[title, 1.4], [tags, 1]]));
  return (question: string) => {
    const ra = rank(a, question), rf = rank(f, question);
    return {
      answers: ra.filter((r, n) => n < 2 && r.score >= 2.2 && r.score >= ra[0].score * .6).map((r) => answers[r.i]),
      films: rf.filter((r, n) => n < 4 && r.score >= 3 && r.score >= rf[0].score * .45).map((r) => films[r.i]),
    };
  };
}
