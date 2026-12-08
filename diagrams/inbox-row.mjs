import { frame, rows } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Claude Inbox', title: ['What a row ', ['tells me']], sub: 'Each row is written so I never have to read back through a chat to know what to do.' },
  rows(['What it is', 'Example'], [
    { name: 'Title', values: ['The topic only, no personal details', 'App error log: 1 needs you'] },
    { name: 'Do this', values: ['One plain instruction for the next step', "Press Merge if you're OK with this change, or close the PR to say no"] },
    { name: 'Open chat', values: ['A button back to the chat or thread it came from', 'Opens the task that found the error'] },
    { name: 'Go there', values: ['A button to the exact page where I act', 'Opens the pull request'] },
    { name: 'Urgency', values: ['1 to 3, plus a due date when there is one', '2, no due date'] },
  ]),
);
