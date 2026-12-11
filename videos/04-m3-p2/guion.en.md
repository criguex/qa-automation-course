# Script · Module 04 · Part 2 · Checking the environment

> Voice-over: Cristian Guerra, first person, natural English (adapted from guion.es.md, not translated word for word). Same scenes, same commands and same real outputs as the Spanish version. Timestamps are the ones measured on the Spanish voice WbPw2BEKJmkwDvOBt9Z9 (elevenlabs, eleven_multilingual_v2); an English voice would need its own timing pass. Evidence: fuentes.md.

## From explanation to checks

[00:00] → E01
In the previous part we talked about a kitchen, a receipt and a backpack. The kitchen was the environment: the tools and settings you need to work. The receipt was package-lock.json, with the resolved dependencies. The backpack was what we actually committed and shared with Git.

In jev-ci-triage, a rule meant to ignore reports was catching code too. Today I'll compare that rule before and after the fix. Then I'll install the dependencies, hide the lockfile and check what happens. We'll also try a command that points to a missing file.

I'm Cristian Guerra. This is module four, part two: checking the environment. I do QA from Medellín. Open your terminal with me. Ask each question yourself and check the answer.

## A recipe with a pinned edition

[00:54] → E02
I set up a temporary lab. It's a folder for experimenting without touching your working copy. The capturas.sh file gathers the commands and saves the outputs next to the video.

First I clone the public repositories: I get a copy with its history. Then I pin the edition to a specific commit. That identifier lets me come back to the exact same state even if the main branch changes tomorrow. It's like keeping the exact edition of a recipe.

Then I experiment on that copy. I can switch versions or remove a file without changing the original project. When it's done, the script deletes the temporary clones and keeps the evidence.

## Reading the labels on the utensils

[01:39] → E03
I start with the tools. Node is our stove: it runs JavaScript outside the browser. When I ask node --version, I get v25.9.0. npm does the grocery run, it installs packages, and here it answers 11.12.1. Git keeps the history; its check returns 2.50.1, with Apple's identifier.

These are the labels of the machine used to capture the lab. To choose what to install, check the project's compatibility and a supported version; don't copy these numbers as a recommendation. LTS means long-term support.

When someone tells me "it works on my machine", I already have concrete questions: which Node, which npm and which edition of the repository. That's how I compare both kitchens.

## Setting up npm ci: follow the receipt

[02:33] → E04
I'm on the edition of jev-ci-triage that has the fix. To install, I need the receipt: package-lock.json. I also check that it's consistent with package.json. If the two don't match, npm ci stops. It's the cafeteria following an approved grocery list.

In this capture I add three options. Ignore scripts skips the install lifecycle scripts. No audit skips the audit lookup. No fund removes the funding message. That way you can repeat the command.

The install brings in TypeScript. It's JavaScript with type information. Its compiler is called tsc, and we'll use it to check a local version. First I fill the toolbox; then I look at which tool ended up inside.

## I installed the pieces; I checked the tool

[03:26] → E05
The install finished fine. The output says added 60 packages in 679ms: it added sixty packages. The time belongs to this particular capture.

Then I check tsc with npx and no install. npx runs tools from packages; that option stops it from fetching a new one when I ask. The answer is Version 5.9.3. I'm using the compiler that ended up in the project's toolbox.

Keep the two pieces of evidence apart: I was able to install, and I was able to check a version. I haven't compiled anything or run the app's tests yet. Reading the label on the screwdriver still doesn't test the table.

## One rule catches two different folders

[04:12] → E06
I go back to the fix's parent, the edition before it. I use git check-ignore to ask which pattern matches each path. The verbose option, written as dash v, shows the rules file and the line number. No index lets me evaluate the pattern even on files that are already tracked.

First I ask about the code, src/report/html.ts. It matches report/, on line five of .gitignore. Then I ask about the generated report, report/index.html. It matches the same rule.

That's the problem with the door: it was meant to keep out a result we can regenerate, but it was also catching the homework. Now I have a prediction for the fix: keep filtering the report and free up the code folder.

## The fix adds a leading slash

[05:04] → E07
Now I read the fix's diff. git diff between the commit and its parent compares the lines that changed. The minus sign marks what went out; the plus sign, what came in.

The rule dist/ becomes /dist/. And report/ becomes /report/. That leading slash anchors the patterns to the folder where this .gitignore lives: the root of the repository. It's like changing the sign on a door so it points to the right room.

Stop here and predict the result. The report at the root should still be ignored. The file inside src/report should no longer match that rule.

## Checking the door and opening the backpack

[05:46] → E08
I run the ignore check again. The filter returns only report/index.html, under /report/. The code no longer matches. Our prediction about the door held.

Now I check the contents with git ls-files src/report. This command lists the files Git is tracking. We get guidance.ts, html.ts and markdown.ts. The homework is committed, not just allowed in.

These are different checks. A correct rule doesn't automatically commit a new file. When you prepare your own change, look for both answers: what the filter allows, and which files actually got recorded. That way you don't stop at "I already fixed .gitignore" while the other machine keeps getting an incomplete folder. It's opening the backpack after fixing the door, not just trusting the sign.

## The mutation: hiding the receipt

[06:47] → E09
I'm going to cause a controlled failure. A mutation is a small change to check whether a verification catches the problem. Here the question is very specific: what does npm ci do when the receipt is missing?

First I save a backup of package-lock.json inside the temporary directory. I move it, so the file is no longer in the project folder. Then I write down the prediction: the install should fail because it needs that lockfile.

Finally I run the same command as before. I don't change tools or options. It's hiding the key to a door I just opened. If I changed several things at once, it would be hard to know which one caused the result. When I'm done, I'll put the file back so the next check is ready.

## No receipt, and the install stops

[07:41] → E10
The output starts with EUSAGE, npm's usage error. Then it explains that npm ci needs an existing package-lock.json, or the equivalent file it accepts. The receipt is missing and the command stops, just as we predicted.

I also look at the exit code. It's the signal a program returns when it finishes. Here it's one: failure. The script checks that value, not just the message, so the experiment doesn't depend on someone reading the screen.

Now I can compare expected and observed: I expected an error without a lockfile, and I got an error without a lockfile. The safeguard worked: without the key, the door didn't open. What's left is closing the experiment: put the receipt back and check that the install works again.

## Putting the key back and trying again

[08:36] → E11
I restore package-lock.json from the backup. I rerun npm ci with the same options and the install finishes fine again. This round's output says added 60 packages in 441ms. I'm back at the starting point.

Then I check the changes with Git. The comparison of package.json and package-lock.json finishes successfully, with no differences from the chosen edition. No hidden change is left behind for the next experiment.

The cycle is complete: receipt present, it installs; receipt missing, it fails; receipt restored, it installs. It's hiding a key, checking the door won't open, and putting it back. Restoring is part of the test too. If I leave the lab broken, the next failure could be my previous experiment's fault.

## Another repository: a button that goes nowhere

[09:34] → E12
I switch to jev-test-impact. Here I look for a button published in package.json: bench:history. A script is a command saved under a name. This one points to tsx bench/build-history.ts. tsx runs TypeScript files.

Then I look for the destination. The existence check answers false: that file is missing in the chosen edition. It's the elevator button that promises a floor it can't reach.

During the install, a compatibility warning from Vitest, a testing tool, showed up with this Node. I write it down. Now we'll run the history script, whose file we already confirmed is missing. I keep the two signals apart so I don't blame an error on the first warning I happened to see. First I identify which command fails and why.

## The command fails looking for the file

[10:27] → E13
I run npm run bench:history. npm run looks up the script by name and launches the saved command. The output confirms it tried to run tsx with bench/build-history.ts.

Then ERR_MODULE_NOT_FOUND shows up: it couldn't find the module. A module is a unit of code that another part tries to load. The message names the same file we had just looked for, and the program ends with exit code one.

Now the finding has three pieces: the published name, the missing destination and the failure when you run it. I can explain exactly what happened in this edition. To repair it, I'd have to investigate what that script was supposed to build. Swapping in another file with a similar name without understanding what it does would be inventing a new floor just so the button stops complaining.

## Preparing an improvement someone can review

[11:24] → E14
Your practice will be improving one instruction about the environment. It starts with a local branch: docs/setup-local. In the lab we create it and check its name. It's the separate sheet where I prepare something for the bulletin board.

Write the improvement and read the diff, the comparison of your changes. Once you've tested the instructions, save a commit with a clear message. To share it with a team, a PR proposes bringing the change in; the review collects comments, and the merge combines it with the target branch.

I move the inspection earlier: I read and fix while I'm preparing the sheet, before asking anyone to pin it up. Hand in the problem, the change and the command that verifies it. Someone else should be able to understand it without asking you.

## Pause and answer with evidence

[12:18] → E15
Pause for a moment. If a file exists on my machine, will someone else get it when they clone?
[pausa 5 s]
The answer is no. I have to commit it with Git and share that change. Think of the homework still sitting on the desk.

If the lockfile is missing, should npm ci make up a receipt to keep going?
[pausa 5 s]
No again. In our capture it stopped with EUSAGE and returned one. That was the safeguard we wanted to check.

And if I check the tsc version, have the tests passed?
[pausa 5 s]
No. All I know is which version answered. To claim anything more, I need to run the matching check. That's the habit I want you to practice: ask a precise question, keep the answer and explain how far that evidence goes.

## Leave a recipe someone else can follow

[13:21] → E16
Today we checked the backpack's door, installed from the receipt and caused an error by taking it away. We also ran a command whose target file was missing.

Your next deliverable is a recipe someone else can follow. Write down the environment, write the command, explain the expected result and keep the observed one. If they differ, you already have the start of a useful report.

In the next module we continue with Obsidian, a tool for organizing notes and connecting knowledge. If you want to keep going with the course, subscribe and turn on notifications. Leave your questions in the comments. If your output is different, tell me the context and the command, without sharing private data. A big hug from Medellín. See you in the next one.
