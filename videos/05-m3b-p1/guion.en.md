# Script · Module 05 · Part 1 · The notebook your AI reads

> Voice-over: Cristian Guerra (cloned voice), first person, natural English (adapted from guion.es.md, not translated word for word). Same scenes and the same evidence as the Spanish version. Timestamps are the ones calculated for the Spanish script at 150 words per minute; an English voice needs its own timing pass. Evidence: fuentes.md.

## Clean code that tests nothing

[00:00] → E01
Picture this. You ask an artificial intelligence assistant to write tests for a flow in an app it has never seen. An AI assistant is a program that writes text and code when you ask it to. What comes back is clean, well-written code, and it tests nothing that matters. Wherever information was missing, it filled the gap with placeholders.

The fix wasn't asking with better words. It was writing down, in one place, what an experienced QA knows, and having the assistant read it before every task. The note from that session says it plainly: the scenarios came back with the project's real roles, status codes and data.

I'm Cristian Guerra, I do QA from Medellín, and this is module five, part one: Obsidian, your second brain. Today you'll see why an AI needs a notebook, what goes in it, and which rules can't be left to memory.

## The class notebook

[01:05] → E02
Think about the class notebook. The first page has the rules of the game: who's who, where the balls are kept and what's not allowed. With that notebook, anyone can play well without asking you everything. Even the kid who just joined today.

An AI is like that new kid, except it's new every single day. It doesn't remember yesterday. If the notebook is well written, it reads it and plays like it's been in the class for months. If there's no notebook, it guesses. And when it guesses, it gets things wrong with total confidence.

We'll call that notebook context: the information you give the AI before you ask it for anything.

## A brilliant intern with amnesia

[01:53] → E03
There's one sentence my whole method stands on: an AI without context is a brilliant intern with amnesia. An intern is someone who's still learning on the job. Brilliant, because it writes fast and well. Amnesia, because every session starts from zero. A session is one working conversation with the AI. When it ends, what you talked about doesn't carry over to the next one.

That's why documentation comes before the AI. Documenting means writing down how the project works so someone else can read it. Think about an intern who starts on Monday: hand them the manual and they're helping within an hour. Don't, and they spend the week asking questions. And the AI doesn't even ask. It guesses.

## The loop: write, read, work

[02:43] → E04
This works as a loop, a cycle that keeps repeating. First, you document. Then the AI reads that documentation before it starts. With that context it works: it designs scenarios, writes tests, helps you look into failures. The tests run and leave evidence, meaning a saved record of what happened: a report, a screenshot. That evidence gets linked back to the notes. And every session ends with a short note.

It's like a travel journal. Every night you write down where you stopped. The next morning you read it and keep going, instead of starting over from home. That loop is phase zero of my method: before I automate, I write.

## Obsidian: notes that link to each other

[03:30] → E05
To write that notebook I use Obsidian, a free note-taking app. Each note is a plain text file in Markdown, a simple format: a hash sign at the start makes a heading, and a dash makes a list. The notes live in regular folders on your computer. Obsidian calls the folder that holds all your notes a vault.

The special part is the links. You type the name of another note inside double square brackets, and you get a path from one note to the other. It's like tying a piece of yarn between two pages of the notebook. In the lab, the test users note has a piece of yarn leading to the roles note. The AI can follow that yarn and land right on what it needs.

## Living docs or dead docs

[04:22] → E06
So what makes documentation alive? It gets updated as part of everyday work, and it lives where you work. Dead documentation was written once for an auditor, someone checking from the outside, and nobody touched it again. That kind starts lying within a few weeks, because the system changes and the note doesn't.

Think about the class schedule stuck on the fridge. If it's January's schedule and it's already June, you'll walk into the wrong classroom. A living schedule gets changed the same day the class changes. Your project works the same way: when you change something in the system, you update the note in that same change, not "later".

## Three layers of context

[05:09] → E07
Not all context belongs in the same place. I use three layers, and to picture them, think about your school.

Layer one: the rules posted on the classroom door. In a project, that's a file called CLAUDE.md, or AGENTS.md depending on the tool. It holds the project rules: the commands we use most, the conventions, meaning how we've agreed to do things, and what's off-limits. It lives in the repository, right next to the code.

Layer two: the teacher who remembers how you like to work. That's persistent memory: facts about you that the AI keeps from one session to the next.

Layer three: the school library. That's the vault, with what the team knows: the flows, the roles, the known bugs and the lessons learned.

And one rule that isn't up for debate: everyone who walks by reads the rules on the door. So a CLAUDE.md never holds secrets. No passwords, no tokens, which are digital keys that let you into a service. Those go in a secrets manager, a safe built for exactly that.

## Not everything, not nothing: the map

[06:23] → E08
Next: give enough context, not all of it. If you paste the entire vault every time you ask the AI for something, the important part gets lost in all that text. On top of that, the AI can only read so much at once, and that's called the context window. What works is pointing to the note that helps. Asking for payment tests? Give it the note with the service contract and the known traps in the data.

If a new kid asks you where the library is, you don't hand them an encyclopedia. You show them the school map. That's why the vault has an entry note called READ FIRST. The note says it itself: it's the map, not the territory. Every section leads to the note with the details.

There's one more way to give context: MCP, the Model Context Protocol. It's a standard protocol for connecting tools and data sources to the model, which is the AI's brain. Think of a power outlet: any device that matches its shape works in the wall. With MCP, the model can use a browser or a database, instead of you copying and pasting everything.

## A lesson you only pay for once

[07:45] → E09
Now imagine you fix a really weird bug after four hours. If you write nothing down, the next person who runs into it, or you six months from now, pays those four hours all over again. If you write a note with the root cause, meaning the real reason underneath, plus the fix and how to spot it and prevent it, you only pay for those hours once.

Here's an example from another repo of mine, spec-review-case-study. It has a checklist for reviewing specifications, the documents that say what a system is supposed to do. It has twenty-six boxes, and the document says it clearly: every line exists because a real finding needed it. And twenty-two of them carry the code of the finding that created them. It's a packing list built from everything you forgot on your last trip.

## Hooks: things that happen on their own

[08:44] → E10
Now for the most important part: hooks. A hook is something that happens on its own every time something else happens. Think about the school bell at recess: it doesn't depend on the teacher remembering to check the clock. It just rings on time.

Why isn't it enough to write the rule in CLAUDE.md? Because a written rule can be ignored. Anything that depends on memory, human or AI, fails sooner or later. A hook doesn't forget.

The lab for this module has a real one. A settings file tells Claude Code, the assistant I use, to run a script, a small program, before it runs any command. If the command is a push, meaning sending changes straight to main, the main branch, the script exits with code two. That number means blocked: the command doesn't run, and the AI sees the message. Anything else exits with zero, and work carries on.

## Docs get tested too

[09:54] → E11
One last idea: documentation gets tested too. If a note points to a note that no longer exists, the AI follows a piece of yarn that leads nowhere. The lab has an automated test that checks the links in the vault. In part two we'll break it on purpose.

Here's the same idea in another repo of mine, playwright-jev. Its GOAL.md file is its definition of done, and it opens like this: each item is a command with an exact expected outcome. A clean install with npm ci has to exit with zero. The integration tests: zero failed and zero flaky. Every box gets checked with a command, not with an "I think it's done".

## Context, memory or hook?

[10:42] → E12
Here's a question for every rule you write. If it's about how the project works, it goes in CLAUDE.md. If it's about you, it goes in memory. If it's what the team knows, it goes in the vault. And if it has to happen every time, no exceptions, it's a hook.

Quick recap. Documenting first is what makes the AI useful. Each thing goes in its own layer, and you give just enough context. And anything that must always happen becomes a hook, so it doesn't depend on anyone.

In part two we'll open the lab vault, watch the hook block a push, and delete a note to see if the test catches it. If this video helped, subscribe and hit the bell. Drop your questions in the comments; I read them and I'll get back to you. A big hug from Medellín.
