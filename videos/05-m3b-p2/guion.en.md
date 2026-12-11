# Script · Module 05 · Part 2 · Open the vault and break it on purpose

> Voice-over: Cristian Guerra (cloned voice), first person, natural English (adapted from guion.es.md, not translated word for word). Same scenes, same commands and same real outputs as the Spanish version. Timestamps are the ones calculated for the Spanish script at 150 words per minute, pauses included; an English voice needs its own timing pass. Evidence: fuentes.md.

## From the notebook to the terminal

[00:00] → E01
In part one we saw that an AI without context is a brilliant intern with amnesia. We covered the three layers of context, and hooks, the rules that happen on their own. Today we put all of that to the test.

I'm Cristian Guerra, I do QA from Medellín, and this is module five, part two: hands-on. We're going to open the vault of a real lab, watch a hook block a push, check that a repo isn't storing any keys, and delete a note on purpose to see whether the test catches it. Open your terminal and follow along.

## Setting up the lab

[00:41] → E02
The lab lives in my war-paradigm repo, in experiment three: second brain. I clone it, which means I download a copy with its full history, and I pin it to one commit, an exact snapshot of the project. That way everything you see here can be repeated, even if the repo changes tomorrow.

Every command lives in a script, capturas.sh, which saves each output next to the video. I work in a temporary folder: if I break something, I break the copy, not the original. To follow along, all you need is Node twenty or newer, and Git.

## Fourteen notes, five folders

[01:19] → E03
I go into the experiment folder and list the vault with ls. At the top there are two notes the AI reads before anything else: READ FIRST and Golden rules. Then five folders, one for each part of the loop: QA process, workflows, knowledge, sessions and templates.

Next I count the Markdown files with find. Fourteen notes. That's not many, and that's fine: structure beats volume. Small, predictable folders are what let the AI find the right note every time. If you have Obsidian, open this folder as a vault and you'll see the same notes.

## Three golden rules

[02:03] → E04
Now I use grep to pull three of the nine golden rules. They're not suggestions: the AI follows them on every task.

Rule four: do not invent. No test data, roles or status codes that aren't in the knowledge folder. If something's missing, you say so and create a task. Rule seven: green three times, not once. A test that passed once is a candidate, not a test yet. And rule nine: close the session with a note, so tomorrow starts where today left off.

## The note that closes every session

[02:44] → E05
Rule nine comes with a template, Session note. A template is a mold: you copy the shape and fill in the blanks. It has four sections. Goal, the purpose in one line. What happened, with links to the notes that changed. Decisions, what we decided and why, because decisions live in the note, not in the chat. And Next, the next steps, each one small enough to fit in a single session.

The vault already has a real one, from September twenty-fourth, with those four sections.

## One note, one question

[03:22] → E06
I open the note Design scenarios with AI. Each note answers one question and links to the rest. Before asking for anything, the AI reads READ FIRST and the golden rules, then the flow note and the roles matrix, and finally the open defects, so it doesn't rediscover them. A defect is a product bug that's already been reported.

The request ends with a key sentence: do not invent roles or data, and it points to the test users note. At the top, the note has frontmatter: a few lines between dashes with type, status and tags.

## From user story to sign-off

[04:09] → E07
For the challenge, you'll write a note that takes a user story all the way to sign-off. A user story is a customer need written in a few lines. The vault includes a model you can adapt: Definition of done for a story. It's a checklist, and the story is signed off when every line is true.

Scenarios built from the acceptance criteria, each one citing its source, and every required item covered. A 403, forbidden, scenario for every protected action, plus the boundary cases. The golden flow, the main path, green, and the mutants killed or reported. Green three times in a row, with evidence attached. And the session note written, using the template we just saw.

## No keys in the history

[04:57] → E08
In part one we said a CLAUDE.md never holds secrets. That can be checked too. In my playwright-jev repo, row twelve of the definition of done is called No secrets. It looks for anything shaped like a Vercel AI Gateway key, a service for using AI models.

I run git grep with that pattern. It prints nothing, and its exit code is one: for git grep, one means no matches. Then I go through the whole history with git log and count the matches: zero. No key ever made it into Git, and row twelve is checked with real commands.

## The hook in action

[05:40] → E09
Back to the lab. I run npm run demo. The demo sends the hook the same kind of message Claude Code would send: the command the AI wants to run, in JSON, which is text organized as names and values.

Look at the result. A push to main: blocked, code two. A force push to main: blocked. A chained command that ends with a push to master: blocked too. And the message tells the AI what to do instead: push a feature branch and open a pull request. On the other hand, a push to a feature branch goes through with zero, and so does pulling from main. Careful, though: it isn't bulletproof. The README lists its limits, like a branch hidden in a variable; the real backstop is protecting main on the server.

## The five vault tests

[06:37] → E10
Now I run npm test. That's forty-five tests: forty for the hook and five for the vault. Both entry notes exist. The five loop folders exist. Every double-bracket link leads to a note that exists. Every note has frontmatter with a type. And no note is an island: each one links out or gets linked to. Result: all forty-five pass.

One detail in the code: links are matched by note name, no matter the folder, the way Obsidian does it. Moving a note breaks nothing; renaming or deleting it does.

## The mutation: delete a note

[07:19] → E11
Mutation time. A mutation is a small change made on purpose to see whether the tests notice. I'm going to delete a linked note: Test data - users, the one with the test users.

First I use grep to see who links to it: six notes. READ FIRST, the test strategy, the AI scenario design note, the open defect, the golden flow and the flow template. Now I write the prediction before running anything: the link test should fail and list those six. I picked this note because it's the one that stops the AI from inventing users.

## Six broken links, mutant caught

[08:00] → E12
I move the note out of the vault and run npm test. Forty-five tests: forty-four pass and one fails, the every-link-leads-to-a-note test. The message has the exact list: READ FIRST points to Test data - users, so does the strategy, and so on, all six. Prediction confirmed: the mutant got caught. In mutation testing, we call that KILLED.

Then I put the note back in its folder and run it again: all forty-five pass. Restoring is part of the experiment too. If I leave the copy broken, the next failure could be my own fault.

## A pending link or a broken one

[08:41] → E13
Here's a nuance to think about. The course question bank has one that says a link to a note that doesn't exist yet isn't always a mistake. While you're writing, it's a marker for pending work. Obsidian's graph, the drawing of all your notes and the yarn between them, shows you those gaps.

So is the lab test overdoing it? No. A template you publish, the one an AI will read as its source of truth, can't have yarn that leads nowhere. Decide where that line sits in your project, and write it down in the rules.

## Your CLAUDE.md: the shape

[09:25] → E14
With all this, write the CLAUDE.md for your course repo. Here's the shape: it's an example, not a file from any repo. A section with the usual commands, like npm ci and npx playwright test. One with conventions: formatted commit messages and one branch per change. One with what's off-limits: no pushing to main, no made-up data, and never commit the .env file, where keys usually live. And a link to READ FIRST for everything else. Short, and without a single secret.

## The challenge and how it's graded

[10:02] → E15
You'll hand in your base vault plus that CLAUDE.md. The vault has the project rules, a glossary and the user-story-to-sign-off note. A glossary is a table of tricky words and what they mean in your project.

There are three criteria anyone can check. The vault has an entry note that links to the others. No note is isolated, and no link points to a note that doesn't exist. And the CLAUDE.md has no secrets.

The rubric goes from one to four. One: the deliverable is missing or doesn't run. Two: it runs, but fails a criterion. Three: it meets everything, so it passes. Four: on top of that, a test breaks the build, the automated build, if there's a broken link or an isolated note. You pass the module with the challenge at level three and six out of eight on the quiz.

## Pause and answer

[10:58] → E16
Three questions. Pause the video if you need more time.

One. Where do the project rules live: in the AI's memory, in CLAUDE.md, or in a random note?
[pausa 5 s]
The answer: in CLAUDE.md. Memory holds facts about you, and the vault holds what the team knows.

Two. You want something to happen every time something else happens. Is that a reminder note, asking the AI each time, or a hook?
[pausa 5 s]
Exactly, a hook. Whatever has to happen on its own gets configured; whatever depends on memory fails.

Three. What should never go in CLAUDE.md: the usual commands, the conventions, or tokens and passwords?
[pausa 5 s]
Never tokens or passwords. CLAUDE.md travels with the repo, and anyone who has the repo can read it.

## What you did today and what's next

[12:06] → E17
Today you opened a real vault with fourteen notes, watched a hook block a push to main, checked that a repo isn't storing keys, and deleted a note on purpose. The test caught it, and once you put it back, everything went green again.

In the next module we move on to TypeScript for QA: types, async and await, and what the compiler can't see. If you want to keep going with the course, subscribe and hit the bell. Leave your questions in the comments, and if your output looks different, tell me which command you ran. A big hug from Medellín. See you in the next one.
