---
title: Building a Claude Inbox
date: 2026-12-07
dek: One private page that collects every chat, thread and scheduled task waiting on me, and says exactly what to do next.
category: Product
---

I run a lot of my work through Claude now. There are chats in the app, threads in projects, Claude Code sessions and more than ten scheduled tasks. Any one of them can stop and wait on me. One needs a yes before it publishes a post, another wants me to approve a fix to one of my apps, and another has just finished a report. Without one place to look, I had to remember where each of them was.

So I built a Claude Inbox. It's a private page in Claude (an artifact) with a small database behind it, and since late October it has collected about 150 rows.

## What's on the page

The page opens on one big number: how many things need me right now. Under it are five tabs:

1. Needs you, for small tasks and chats that stopped before finishing
2. Larger tasks, for bigger things I'm working on or want to start
3. Later, for rows I've parked
4. Running & done, for chats still working and ones that finished
5. Scheduled tasks, with every task's last run and next run

## How a row gets there

The chats write their own rows. My project instructions say that when a thread stops to wait on me, or finishes, it adds or updates its row in the inbox. Scheduled tasks do the same. The weekly task that checks my apps for errors adds a row whenever it has a fix it needs me to approve, with a link straight to the pull request.

<figure><img src="../../inbox-flow.png" alt="Five steps: a chat or scheduled task stops, it adds or updates its row, the row lands in Needs you sorted by urgency, I act where the row points, and I clear it so it moves to Running and done" width="1000" height="864" loading="lazy"><figcaption>Chats and scheduled tasks all write to the same page.</figcaption></figure>

## What a row says

I asked for each row to take me to the exact place and tell me what to do there, so I never have to read back through a chat or remember what it was about. A row has:

- A short title, which is just the topic
- A "Do this" line, one plain instruction for the next step
- A button back to the chat or thread it came from
- A button to the exact page where I act, like a pull request
- An urgency from 1 to 3, and a due date when there is one

The most urgent rows go to the top, then the nearest due date, then the newest. From the row itself I can mark a step done, move it to Later or Larger tasks, or clear it.

A title like "App error log: 1 needs you" tells me something is waiting, but I'd still have to open the chat to find out what. With "Press Merge if you're OK with this change, or close the PR to say no" and a button to that pull request, I can deal with it right away.

<figure><img src="../../inbox-row.png" alt="The parts of a row with an example of each. Title: the topic only, for example App error log: 1 needs you. Do this: one plain instruction, for example press Merge if you're OK with this change, or close the PR to say no. Open chat: a button back to where it came from. Go there: a button to the exact page, for example the pull request. Urgency: 1 to 3, plus a due date when there is one" width="1000" height="771" loading="lazy"><figcaption>Each part of a row, with an example from the weekly app error check.</figcaption></figure>

Rows stay neutral. The title is the topic only, with no personal details, and that's enough for me to know what it is.

## Fewer emails

The inbox also changed how my scheduled reports reach me. Until November, each report was its own email: the security scan, the app error review, a weekly report on new Claude features and more. In November I asked for fewer emails. Now those reports save to the inbox, and I get one Monthly packet email on the 4th that combines them, plus one weekly review email on Sundays. Anything urgent still emails me right away, like a serious finding in the security scan.

<figure><img src="../../inbox-fewer-emails.png" alt="Before and after. Until November, each scheduled report sent its own email and anything waiting on me sat wherever its chat was. Since November, reports save to the inbox, one Monthly packet email arrives on the 4th and one weekly review email on Sundays, urgent items still email right away, and anything waiting on me is a row in Needs you" width="1000" height="589" loading="lazy"><figcaption>How reports reach me now.</figcaption></figure>

## Scheduled tasks in one table

The last tab reads my scheduled task list straight from Claude each time I open it. It shows each task's name, whether its last run succeeded or failed, and when it runs next. It's the check I wrote about after some of my [scheduled AI jobs failed quietly](https://rileytrottier.com/posts/ai-automations-failed-quietly/): look at the run history yourself instead of assuming no news is good news. Now that's one table instead of a page per task.

## What it doesn't do

The inbox doesn't do the work. Merging a pull request or saying yes to a post still happens in the chat, or on the page the row points to. That's the same line I hold with the [guardrails on my AI assistant](https://rileytrottier.com/posts/guardrails-for-my-ai-assistant/): anything that goes out under my name waits for my yes. Clearing a row only moves it to Running & done, so I can still find it later.

*Views are my own and don't represent Workday.*
