import { frame, compare } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Decision log', title: ['Material change ', ['or rewording']], sub: 'Only changes to what gets built, what it costs, who owns it or when it ships go in the log.' },
  compare([
    { title: 'Material', tag: 'Logged', pick: true, points: ['Pay per minute replaced by a flat day pass', 'Launch moved from spring to summer', 'The pricing lead takes over checkout'] },
    { title: 'Rewording', tag: 'Not logged', points: ['A requirement rephrased, same meaning', 'A section renamed from Pricing to Fares', 'A paragraph moved higher in the doc'] },
  ], 'A made-up bike-share app.'),
);
