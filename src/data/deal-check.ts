// The deal check: eight questions, one per letter of MEDDPICC, and what to do about each gap.
// The wording is a draft for Andy to edit.
export interface Letter { letter: string; name: string; question: string; action: string; }

export const letters: Letter[] = [
  { letter: 'M', name: 'Metrics', question: 'Has the customer given you a number they would defend in their own boardroom?', action: 'Get a number, a baseline and an agreement, in the customer’s words.' },
  { letter: 'E', name: 'Economic Buyer', question: 'Have you met the person who can say yes when everyone else has said no?', action: 'Ask your Champion for thirty minutes with the Economic Buyer before the end of the month.' },
  { letter: 'D', name: 'Decision Criteria', question: 'Have you seen, in writing, what they will choose on?', action: 'Ask to see the scoring sheet the evaluation team is using.' },
  { letter: 'D', name: 'Decision Process', question: 'Do you have the steps, the people and the dates between a decision and a signature?', action: 'Walk the steps back from signature with your Champion. Put a name and a date on each one.' },
  { letter: 'P', name: 'Paper Process', question: 'Do you know who signs, who reviews, and how long their queue is?', action: 'Ask who signs, who reviews and how long their queue is.' },
  { letter: 'I', name: 'Implicate the Pain', question: 'Has the customer put a cost on doing nothing?', action: 'Ask what it costs them if nothing changes. Write down their number, not yours.' },
  { letter: 'C', name: 'Champion', question: 'Has your Champion done something for this deal when you were not in the room?', action: 'Run the Champion Test. Ask for something that costs them effort, then watch what happens.' },
  { letter: 'C', name: 'Competition', question: 'Do you know what else wants this budget, including doing nothing?', action: 'Ask what happens if they choose nobody. Doing nothing is a competitor.' },
];

/** Which gap to work on first: Champion, Economic Buyer, Pain, Metrics, then the rest. */
export const priority = [6, 1, 5, 0, 2, 3, 4, 7];

export const answers: [number, string][] = [[2, 'Yes, proven'], [1, 'I think so'], [0, 'No idea']];

/** The deal loaded when the page opens, so the verdict makes sense before anyone answers. */
export const example = [2, 1, 2, 1, 0, 2, 1, 0];

export type Verdict = 'low' | 'mid' | 'high';
export const verdicts: Record<Verdict, { line: string; maxim: number; width: string }> = {
  low: { line: 'You are forecasting a guess.', maxim: 12, width: '100%' },
  mid: { line: 'You have the start of a deal. The gaps are the agenda.', maxim: 1, width: '92%' },
  high: { line: 'This deal has evidence behind it.', maxim: 20, width: '78%' },
};

export interface Result { proven: number; done: boolean; verdict: Verdict; line: string; agenda: string[]; }

/** a holds 2 for proven, 1 for "I think so", 0 for "no idea" and -1 for not answered yet. */
export function check(a: number[]): Result {
  const proven = a.filter((v) => v === 2).length;
  const done = a.every((v) => v >= 0);
  const verdict: Verdict = proven < 3 ? 'low' : proven < 7 ? 'mid' : 'high';
  const agenda = priority.filter((i) => a[i] === 0 || a[i] === 1).sort((x, y) => a[x] - a[y]).slice(0, 3).map((i) => letters[i].action);
  return { proven, done, verdict, line: done ? verdicts[verdict].line : 'Answer all eight.', agenda };
}
