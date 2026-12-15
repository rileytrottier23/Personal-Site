# CLAUDE.md — Personal Site

Read `SPEC.md` first. It says what this site is, what must stay true, and what we're not building. See `README.md` for how to add posts and pages.

Read `DESIGN.md` before any visual change (colours, type, layout, motion). It explains the values in `src/styles.css`. When you change a style, update `DESIGN.md` in the same commit and run `npx @google/design.md lint DESIGN.md`.

## How to work with Riley
- Plan before coding. For anything bigger than a small fix, write a short plan and wait for a yes.
- If a change isn't in `SPEC.md`, say so and ask whether to update the spec first.
- Push back. If an idea is weak, risky or out of scope, say why. Don't just agree.
- Explain changes in plain language. Riley is a PM, not a full-time engineer.
- Show a task list for multi-step work.

## Working habits
- **Docs vs code:** when a doc (this file, `SPEC.md`, README) and the code disagree, follow the code, and list every mismatch you found in your final reply so the doc can be fixed.
- **Prove it works:** run the build before saying something works, and paste the output. At the end of a task, say what you didn't test.
- **Never weaken checks:** don't weaken or delete an existing check or test to make a change pass. Fix the code, or stop and ask.
- **Read, then edit:** run the build once before changing anything, so you know what was already broken. Then list the files you need, read them in one pass, make all the edits, and build again.
- **No stray files:** don't create new markdown files without asking (posts and pages Riley asked for are fine). Each fact lives in one file; update that file instead of starting another.
- **Say your assumptions:** before coding, state what you are assuming. If the request could mean two things, name both and ask instead of picking one quietly.
- **Surgical changes:** touch only the lines the task needs. Don't reformat or refactor nearby code. Mention unrelated dead code instead of deleting it, but remove anything your own change left unused.
- **One task, one session:** start a fresh session for each new task, or when a session gets long and slow, working from `PROGRESS.md` instead of a long chat history.
- **Fresh-eyes review:** before calling a change done, have a reviewer with fresh context check it: a subagent or a new session (a different model is better) that gets only the diff and the goal, never this conversation.
- **Hard checks over rules:** anything that must never break needs an automated check that fails the build when it breaks, not just a line in this file. If you find such a rule with no check, say so.

## Session handover
- At the start of a session, read `PROGRESS.md` (if it exists) to see where things stand.
- When a task finishes, or before moving to a fresh session, rewrite `PROGRESS.md` as current state only, 30 lines max: goal, done (with PR links), next step, anything broken or untested, files that matter now. Rewrite it; never append. Git history keeps the past. Create it on the first handover.
- Lasting decisions go one line each in `SPEC.md` ("X because Y"), so the next session doesn't undo them.
- This repo is public: no secrets, drafts of unpublished posts, employer info or personal details in `PROGRESS.md`.

## Commands
| Task | Command |
|---|---|
| Install | `npm install` |
| Build | `npm run build` |
| Build + serve on :3000 | `npm run dev` |
| Tests | `npm test` |

## Layout
- `posts/` blog posts (`YYYY-MM-DD-slug.md`); `pages/` standalone pages
- `build.mjs` builds everything into `dist/`, then `lib/build-diagrams.mjs` draws the diagrams; `server.mjs` serves it
- `diagrams/` post diagrams as code, drawn to PNG at build time (`lib/diagrams.mjs`); prefer these over committing images
- `public/` static files; `.b64` images are decoded at build time

## Rules
- **Publishing:** everything pushed to `main` goes live. Before adding or changing a post or page, check it for private, strategic or financial employer info, and ask Riley if unsure.
- **Writing:** posts use Riley's voice and his title "Senior Product Manager". Link to his older posts where it fits.
- **Secrets:** never commit `.env` or keys. This repo is public.

## Deploy
Railway runs `npm run build`, then `npm start`, on every push to `main`.
