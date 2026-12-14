---
title: Writing With AI Without Sounding Like AI
date: 2026-12-14
dek: Two editing passes, a voice skill built from my own posts and emails, and a few design changes that keep AI-assisted work recognizably mine.
category: Building
draft: true
---

Most of what I publish now starts as a draft from Claude. Blog posts, LinkedIn intros, project write-ups. That saves me a lot of time, but early on it had a cost I didn't notice right away. Some of it didn't sound like me.

The moment it clicked was a LinkedIn intro for one of my posts. The draft was fine on paper, and I still rewrote most of it before posting, because it read like it was written for me rather than by me. Here's the version I actually posted:

> In finance, every wrong number has to be found, explained and fixed, sometimes months later. That has shaped how I think about putting AI into products. The best ground rule I've developed is to let the model read the messy input, and let plain code do the math and check the result.

It starts with a plain fact from my work, connects it to me in one line, says the idea in everyday words and stops. That edit turned into a process. Every draft now goes through two passes before I see it:

1. An AI-writing check that cuts the generic habits.
2. A voice skill that adds my habits back.

Then I make my own edit.

<figure><img src="../../voice-tells.png" alt="A table of common AI writing habits and what I write instead: em dashes become a period or a spaced hyphen, &quot;it's not X, it's Y&quot; becomes just Y, words like leverage and robust become plain words, a hook question becomes a plain fact, lists of three become two or four items, and a summary ending becomes a plain fact, a plan or a feeling" width="1000" height="987" loading="lazy"><figcaption>The habits I cut first, and what replaces them.</figcaption></figure>

## Pass one: cut the tells

The first pass is an AI-writing check. It's a skill that looks for the habits that show up across a lot of machine-written text: em dashes everywhere, "it's not X, it's Y" sentences, words like leverage and seamless, a list of three in every paragraph, and a closing line that sums up the lesson. None of these are wrong on their own. Stacked together, they're what makes a post feel generated. It runs on every draft before I see it, the same way a [writing check runs before my assistant sends anything](https://rileytrottier.com/posts/guardrails-for-my-ai-assistant/).

The skill is called avoid-ai-writing, and it's in my [public skills repo](https://github.com/rileytrottier23/riley-thinking-skills/tree/main/mine/avoid-ai-writing). It's built on blader's open source humanizer skill, which works from "Signs of AI writing", a guide Wikipedia editors keep for spotting machine-written articles. I swapped it in for an earlier skill in October.

The list is sorted by how strong each tell is. A "not X but Y" sentence, a one-line closer that repeats the paragraph before it, or a run-up like "here's the thing" gets fixed on one sighting. Weaker ones, like a single dash or a bit of passive voice, only count when several show up together. Plenty of people write with dashes, and a check that flagged every one would rewrite sentences that were fine.

The Wikipedia list covers habits that show up everywhere. I added a second list for the tells Claude kept adding to my writing in particular. I found them in October by reviewing my site, blog and GitHub, and every one had made it past the earlier check:

- Aphorism closers at the end of a paragraph or post
- "X more than Y" contrasts in disguise
- The same template on every post: hook, story, lesson, reader invitation
- A tie-back to product management in every piece
- Signposted reveals like "What surprised me was"

Now the check looks for each of those by name.

It also has a list of things it must never add. Removing tells can go wrong the other way, when a draft gets a stock kit of "human" moves: "in my experience", "let's be honest", a made-up number to sound specific. If a sentence needs a fact the draft doesn't have, the skill flags the gap and asks me instead of filling it in.

Removing the generic habits isn't enough, though. A post with no tells can still sound like nobody in particular. So the second pass adds mine.

<figure><img src="../../voice-two-passes.png" alt="Four steps: Claude drafts from my notes, an AI-writing check cuts the generic habits, a voice skill built from my own posts and emails adds my habits, and then I make my own edit" width="1000" height="806" loading="lazy"><figcaption>Two passes, then my edit.</figcaption></figure>

## Pass two: add my voice

For that I built a [skill](https://rileytrottier.com/posts/library-of-ai-skills/) called riley-voice. I didn't write it from scratch. Claude read back through my LinkedIn posts and a sample of my emails, looking only at style, and pulled out the patterns. I keep things short. I write in first person and plain words. I thank people by name and say what they did. I use zero to two hashtags, and when I want a dash in casual writing I type a spaced hyphen, not an em dash.

It has rules for each kind of writing:

- Emails put the point in the first line. A company gets "Regards," and a cooler tone, and a friend gets more energy.
- LinkedIn intros stay at two to five sentences, open with something plain from my work and stop without asking the reader a question.
- Blog posts end on the last fact, a plan or a plain feeling, with no summary or lesson.

There's also a rule about lists, because I find text-heavy posts hard to read. If a post names a count, like "five rules", the items are listed right there instead of buried in the paragraphs. Parallel items get bullets. A story or a mixed feeling stays as prose.

The skill also lists what to keep out. No private or family details, nothing internal from work, and no lines that oversell. Both skills check that my title reads Senior Product Manager anywhere a title appears. When I still rewrite something after both passes, that edit shows what the skill is missing.

<figure><img src="../../voice-sources.png" alt="Three sources feed the voice skill: my LinkedIn posts, my emails and my own edits. What it asks for: short plain sentences, first person, a plain fact to start, specific thanks, zero to two hashtags and a plain ending. What it keeps out: private or family details, anything internal from work, and lines that oversell" width="1000" height="883" loading="lazy"><figcaption>The voice skill is built from my own writing, not a style guide.</figcaption></figure>

## The site got the same treatment

The same idea ended up applying to how the site looks. The first set of diagrams I made for these posts was too close to the style of a newsletter I read a lot, so I redid them in this site's own newspaper look. And I changed the site's fonts from Inter, which shows up on a huge number of AI-built sites, to Spectral and Schibsted Grotesk. Small changes, but together they make the site look less like a template.

The diagrams are now drawn from code when the site builds. Each one is a short text file in the site's repo that uses the same fonts and colours as the pages, so a new one matches the rest of the site.

I'm open about using AI, and most of this blog is about building with it. I just want each post to sound like the person you'd get if you called me.

*Views are my own and don't represent Workday.*
