import { frame, steps } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Claude Inbox', title: ['How a row ', ['gets there']], sub: 'Chats, project threads and scheduled tasks all write to the same page.' },
  steps([
    { title: 'A chat or scheduled task stops', body: 'It needs a yes, an answer or an approval from me, or it just finished' },
    { title: 'It adds or updates its row', body: 'Title, one "Do this" line, a link back to the chat and a link to the exact page where I act' },
    { title: 'The row lands in Needs you', body: 'Most urgent first, then the nearest due date, then the newest' },
    { title: 'I act where the row points', body: 'In the chat, or on the page itself, like a pull request' },
    { title: 'I clear it', body: 'It moves to Running & done, so I can still find it later' },
  ]),
);
