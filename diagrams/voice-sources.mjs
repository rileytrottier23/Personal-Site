import { frame, rows, compare } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Writing with AI', title: ['Where my ', ['voice'], ' skill comes from'], sub: 'Built from things I wrote myself, not from a style guide.' },
  rows(['What it learns'], [
    { name: 'My LinkedIn posts', values: ['How I open, how I thank people, how I sign off'] },
    { name: 'My emails', values: ['How short I keep things, and how I actually punctuate'] },
    { name: 'My own edits', values: ['Every time I rewrite a draft, the change shows what was off'] },
  ]),
  compare([
    { title: 'What it asks for', tag: 'Add', pick: true, points: ['Short, plain sentences', 'First person', 'A plain fact to start', 'Specific thanks', '0 to 2 hashtags', 'A plain ending, no closing question'] },
    { title: 'What it keeps out', tag: 'Cut', points: ['Private or family details', 'Anything internal from work', 'Lines that oversell'] },
  ]),
);
