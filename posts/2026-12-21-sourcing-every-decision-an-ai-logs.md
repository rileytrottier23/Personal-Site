---
title: Sourcing Every Decision an AI Logs
date: 2026-12-21
dek: AI meeting summaries can sound more certain than the room was. Now every logged change needs a source, and only material changes get logged.
category: Product
draft: true
---

I use an AI assistant to summarize meetings and keep track of what's been decided on a project. I noticed the summaries often sound more certain than the room was. Someone thinks out loud for a minute, and the summary writes it down as "the team decided".

That's fine in a recap nobody reads twice. It's a problem when the summary feeds a decision log, because a log is what people check later when they want to know why something changed.

So I changed two rules for how my assistant logs decisions:

1. Every logged change needs a source, a place someone actually said it.
2. Only material changes go in the log. Rewordings don't.

## A made-up example

Say you're the PM on a bike-share app, and the team is choosing between two ways to charge riders:

- Pay per minute, the way it works today
- A flat day pass

There's a pricing call on Tuesday. Most of it is about how long the average ride takes. Near the end, one person says something like "a flat pass would be way simpler to explain". Nobody responds and the call moves on.

The AI summary of that call says "We're moving to a flat day pass." If that line goes straight into the decision log, the next person to read the log (maybe the engineer building checkout) treats it as settled, even though nobody decided anything.

## Rule 1: no source, no log entry

Now when the assistant says the plan changed, I ask it where. It has to point to the spot it got that from, like a line in a meeting transcript, a message in a thread or a comment on a doc. Then I check that the source actually says what the summary claims.

There are three ways that check can go:

1. The source says it clearly. The change goes in the log, with a link to the source.
2. The source says something weaker, like one person's aside. It goes in as an open question with an owner, not a decision.
3. There's no source at all. Nothing gets logged, and I look at where the claim came from.

<figure><img src="../../decision-source-check.png" alt="Four steps: the summary says the plan changed, the assistant points to where it was said, I check the source says what the summary claims, and the change is logged as a decision with a link, logged as an open question with an owner, or not logged" width="1000" height="755" loading="lazy"><figcaption>What happens between a summary saying "the plan changed" and a line in the log.</figcaption></figure>

In the bike-share example, the flat-pass line would land in the second bucket. The log would say something like "Open question: should we offer a flat day pass? Raised on the Tuesday pricing call. Owner: pricing lead." That's much closer to what happened on the call.

This is the same instinct behind the [guardrails on my AI assistant](https://rileytrottier.com/posts/guardrails-for-my-ai-assistant/), where it can't invent numbers. A decision with no source has the same problem as a made-up number. Both look fine on the page, so nobody goes looking for the gap.

## Rule 2: log material changes only

The second rule is about what counts as a change. Early on the log filled up with edits that didn't change anything. A sentence got tightened, a heading got renamed, a paragraph moved. Each one was a "change", and the real ones got lost in between.

Now the assistant only logs a change if it alters what gets built, what it costs, who owns it, or when it ships. Everything else is a rewording and stays out.

<figure><img src="../../decision-material-or-rewording.png" alt="Two columns. Material changes are logged: pay-per-minute replaced by a flat day pass, launch moved from spring to summer, the pricing lead taking over ownership of checkout. Rewordings are not logged: a requirement rephrased with the same meaning, a section renamed from Pricing to Fares, a paragraph moved higher in the doc" width="1000" height="557" loading="lazy"><figcaption>Only the left column goes in the log.</figcaption></figure>

Keeping the log short also makes it possible to undo a change. Each entry says what it was before, what it is now and where the change came from. If a change turns out to be a misread, like the flat pass, I can see what it replaced and put it back.

<figure><img src="../../decision-log-entry.png" alt="The parts of a decision log entry with a bike-share example. What changed: how riders are charged. Before: pay per minute. After: flat day pass. Source: the line in the Tuesday call transcript. Status: open question, owned by the pricing lead" width="1000" height="755" loading="lazy"><figcaption>Every entry carries enough to check it or roll it back.</figcaption></figure>

## Where it fits

The log lives in the memory layer of my [PM operating system](https://rileytrottier.com/posts/operating-system-for-pm-work/), next to the notes the assistant reads at the start of each session. That makes the first rule more important. If a wrong decision gets into memory, the assistant keeps repeating it in later sessions, and it sounds more confident each time.

It does add a step. Every time a summary says something changed, there's a check before it counts, and the log ends up shorter. That's the log I'd want to hand someone who asks why we changed course.

*Views are my own and don't represent Workday.*
