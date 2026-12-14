import { frame, steps } from '../lib/diagrams.mjs';

export default frame(
  { kicker: 'Writing with AI', title: ['Two passes, then ', ['me']], sub: 'Every post and LinkedIn intro goes through the same steps.' },
  steps([
    { title: 'Draft', body: 'Claude writes a first version from my notes' },
    { title: 'Cut the tells', body: 'An AI-writing check removes habits that show up in a lot of AI writing: stacked buzzwords, reveal sentences, summary endings' },
    { title: 'Add my voice', body: 'A voice skill built from my own posts and emails adds my habits: short plain sentences, first person, specific thanks' },
    { title: 'My edit', body: "I change what still doesn't sound like me" },
  ], { loop: 'Cutting the generic habits first leaves room for mine' }),
);
