import { frame, rows } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Decision log', title: ['What an entry ', ['holds']], sub: 'Enough to check the change, or roll it back.' },
  rows(['What it is', 'Bike-share example'], [
    { name: 'What changed', values: ['The thing that moved, in a few words', 'How riders are charged'] },
    { name: 'Before', values: ['What it was', 'Pay per minute'] },
    { name: 'After', values: ['What it is now', 'Flat day pass'] },
    { name: 'Source', values: ['A link to where it was said', 'The line in the Tuesday call transcript'] },
    { name: 'Status', values: ['Decision, or open question with an owner', 'Open question, owner: pricing lead'] },
  ]),
);
