import { frame, steps } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Decision log', title: ['No source, ', ['no log entry']], sub: 'What happens between a summary saying "the plan changed" and a line in the log.' },
  steps([
    { title: 'The summary says the plan changed', body: 'Example: "We\'re moving to a flat day pass"' },
    { title: 'The assistant points to where it was said', body: 'A line in a transcript, a message in a thread or a comment on a doc' },
    { title: 'I check the source says what the summary claims', body: 'One person\'s aside is not a decision' },
    { title: 'It is logged, logged as a question, or not logged', body: 'Clear source: a decision with a link. Weak source: an open question with an owner. No source: nothing goes in' },
  ]),
);
