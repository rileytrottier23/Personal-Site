import { frame, rows } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Writing with AI', title: ['The tells I ', ['cut'], ' first'], sub: 'What AI drafts tend to do, and what I write instead.' },
  rows(['What I write instead'], [
    { name: 'Em dashes in every other sentence', values: ['A period, or a spaced hyphen - the way I type'] },
    { name: '"It\'s not X, it\'s Y"', values: ['Just say Y'] },
    { name: 'Leverage, robust, seamless, game-changer', values: ['Use, strong, smooth, or say what changed'] },
    { name: 'A hook question to open', values: ['Start with a plain fact from my work'] },
    { name: 'Lists of three, everywhere', values: ['Two items, four items, or a sentence'] },
    { name: 'Ending on a lesson or summary', values: ['End on a plain fact, a plan or a feeling, or just stop'] },
  ]),
);
