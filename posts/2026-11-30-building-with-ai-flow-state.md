---
title: Finding Flow While Building with AI
date: 2026-11-30
dek: Building with AI is hard enough to challenge me, easy enough to learn as I go, and lets me get a lot done in one sitting.
category: Building
---

Some of my favourite hours this year have gone into building things with AI. I sit down to try one thing and the time goes by without me noticing. I think the word for that is flow.

The psychologist Mihaly Csikszentmihalyi described flow as what happens when a task stretches your skills without overwhelming them. If it's too easy you get bored, and if it's too hard you get anxious and quit. Building with AI keeps landing me in the band between the two, and I've been trying to work out why.

First, it's hard enough. I'm a Senior Product Manager, not an engineer, and I had never shipped software before [OnePage](https://rileytrottier.com/posts/onepage-lessons/) in May 2025. Since then I've had to learn how a frontend talks to a backend, what a database migration is and why an app can work in one session and break in the next. Every project hands me a problem I don't know how to solve yet.

Sign-in was one of those. On [ReflectAI](https://rileytrottier.com/posts/building-reflectai/) I built my own first, with accounts, passwords and sessions, and spent a lot of time fixing bugs in it. One showed people the wrong screen after they logged out, because the browser, the app's page rules and the server each had their own idea of who was signed in. I moved to Clerk and most of those problems went away, but its sign-in screens made the app look bad, so I moved again to Better Auth. Each switch meant keeping everyone's entries tied to the right account, which I did by matching on email.

The problems also get harder as I get better. With OnePage the challenge was getting React, Express and a Postgres database to work together at all. This fall it was keeping three apps running: hosting costs, Google sign-ins that expired every seven days because a setting was still in testing mode, and backups for a database full of people's journal entries.

<figure><img src="../../flow-channel.webp" alt="A chart of challenge against skill. Above the band, the challenge is too hard and you get anxious. Below it, the work is too easy and you get bored. Flow sits in the band between. Building with AI keeps me in the band: as my skill grows, the next project brings a harder problem" width="1000" height="681" loading="lazy"><figcaption>Flow sits between too hard and too easy. Each project moves both lines up.</figcaption></figure>

It's also easy enough to learn. When I hit something I don't understand, I can ask about it right there in the middle of the work and get an explanation about the exact thing in front of me. Asking a tool to explain something I felt I should already know was uncomfortable at first. I got over that quickly, and now it's most of how I learn. I usually learn the code by getting it wrong first, and the gap between getting it wrong and understanding why is usually a few minutes.

That short loop is a big part of the flow for me. I don't have to stop, write up a question and wait for someone to answer. I try something, see what happens, ask why, adjust and keep going.

<figure><img src="../../flow-learning-loop.webp" alt="A loop with four steps: try something, see what happens, ask why, adjust. Each lap takes minutes, so the work keeps moving" width="1000" height="528" loading="lazy"><figcaption>The loop that keeps me moving. Each lap takes minutes.</figcaption></figure>

The ReflectAI reports went through that loop. The first version read like a wellness poster: drink water, get some sleep, practice gratitude. Nothing in it showed the AI had read my entries. So I rewrote the instructions to point to specific entries, name the patterns and suggest a next step, and had the model return structured data so the app checks the shape of the report before showing it. The reports got much better, and the fix had very little to do with code.

The loop works at a bigger scale too, though it's slower. Once I added a batch of security improvements to ReflectAI all at once, and some of them broke the live app. I rolled everything back the next day. A few weeks later I added a smaller, more focused set, and that time it worked. I make changes in smaller steps now.

And I can do so much. The first version of OnePage took about two weeks. Repeating tasks came on day one, then a landing page, a sidebar and an archive for finished tasks, then drag and drop. The monthly report from Claude was the last thing I added, on May 21.

In one conversation with Claude this fall, I wrote a security plan for my apps, set up database backups and opened pull requests on three repos. The backup is a job inside Railway that runs once a month, saves the database to a private storage bucket, checks the copy has the tables it should and keeps the last three. The first run saved 24 tables. How much one person can build in a sitting still surprises me. Every session ends with something real: an app that runs, a report that's better than last week's, a bug that's actually gone.

Claude did most of the setup on that, but not all of the deciding. The calls on cost, risk and what users would notice stayed with me.

<figure><img src="../../flow-three-reasons.webp" alt="Three reasons building with AI feels like flow. Hard enough: I'd never shipped software before May 2025, and every project brings a problem I can't solve yet. Easy enough: I can ask about anything mid-task and learn in minutes. Rewarding: I can do so much, and every session ends with something that works" width="1000" height="536" loading="lazy"><figcaption>Why it works for me.</figcaption></figure>

It doesn't always feel good. [Throughline](https://rileytrottier.com/posts/throughline-postmortem/), a dashboard I built, never worked the way I wanted. For weeks its live data wasn't live: the page asked for the Google Tasks connector by the wrong name, so every request failed quietly and it showed old data without saying so. I shut it down on September 30. One ReflectAI bug stopped new people from signing up, and it took a while to find. The tool connecting the app to its database crashed whenever a search came back empty, and for a brand-new user almost every search comes back empty. But even then I could usually see the next thing to try, so it was hard in a way that kept me going.

It's the most rewarding way I've found to learn something new.

*Views are my own and don't represent Workday.*
