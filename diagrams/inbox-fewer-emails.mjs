import { frame, compare } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Claude Inbox', title: ['Fewer ', ['emails']], sub: 'How scheduled reports reach me, before and after November.' },
  compare([
    { title: 'Before', tag: 'Until November', points: ['Each scheduled report sent its own email', 'The security scan, app error review and weekly feature report all arrived separately', 'Anything waiting on me sat wherever its chat was'] },
    { title: 'Now', tag: 'Since November', pick: true, points: ['Reports save to the inbox', 'One Monthly packet email on the 4th, and one weekly review email on Sundays', 'Urgent items, like a serious security finding, still email me right away', 'Anything waiting on me is a row in Needs you'] },
  ]),
);
