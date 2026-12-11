# Script · Module 04 · Part 1 · An environment that actually travels

> Voice-over: Cristian Guerra, first person, natural English (adapted from guion.es.md, not translated word for word). Same scenes, same commands and same real outputs as the Spanish version. Timestamps are the ones measured on the Spanish voice WbPw2BEKJmkwDvOBt9Z9 (elevenlabs, eleven_multilingual_v2); an English voice would need its own timing pass. Evidence: fuentes.md.

## It was on my machine. Not in CI.

[00:00] → E01
I pushed my code and the automated check failed. The message said: Cannot find module. Here, a module is a code file the program needs to load. It was looking for report/html.js. The code was on my machine; it wasn't on the CI machine. The module that generates Markdown, a simple text format, was missing too.

This log comes from jev-ci-triage, one of my public repositories. The run from September 26 ended in failure. CI stands for continuous integration: automated checks that run on every change to the project. A rule meant to ignore reports had also caught a folder of code. What was supposed to travel got left behind.

I'm Cristian Guerra. This is module four, part one: an environment that actually travels. I do QA from Medellín. Today we'll see what another person needs to receive to work on your project, and why having it on your computer isn't enough.

## From the backpack to the kitchen

[01:05] → E02
Now picture your school backpack. Your homework is finished and sitting on your desk, but you get to class without it. Having it at home and bringing it are two different things. In a project, the code and the instructions saved in Git, the tool that records our changes, are what travel. Dependencies can be installed again. Reports can be generated again. And secrets, like passwords, stay out of that shared backpack.

With the essentials packed, let's set up the kitchen. The editor is the table where I write code. The terminal is the window where I give text instructions. A dependency is a piece of someone else's program that mine uses: an ingredient. The package manager gets those pieces for you, like someone doing the grocery run.

That's what we call the environment: the tools, pieces and settings you need to work. If the stove is missing, there's no lunch.

## Node and npm: the stove and the grocery run

[02:05] → E03
Node.js is the program that runs JavaScript outside the browser. JavaScript is a language for writing instructions. In our kitchen, Node is the stove. npm is the package manager that usually comes with it: it does the grocery run and installs the pieces the project needs.

Before installing anything, I look up the compatibility the team asks for. A version identifies one edition of a tool. Two people can both have Node installed and be running different editions. Writing down just "I have Node" only answers half the question.

Then I check support. LTS means long-term support. The list of maintained versions changes, so I check the official page and the project's requirement. Finally, I verify: I ask the terminal for the Node and npm versions. That way, when something breaks, I can compare the labels on our utensils.

## The list and the receipt

[03:05] → E04
I open package.json. It's the project's shopping list: it says which dependencies it needs. It also stores scripts, named commands for repeating tasks. Instead of typing a long instruction every time, I can press the same button.

Then I open package-lock.json, the receipt. It records how the dependency tree was resolved. Think about buying flour: the list asks for flour; the receipt identifies the one they picked. And a dependency can need other pieces, just like a ready-made ingredient brings ingredients of its own. That receipt is also called a lockfile, and it captures that detail.

The difference is precision. The list can accept a range of versions; the receipt keeps the exact resolution. When I share a dependency change, I review both files. The two must travel together. That way the next person knows what I asked for and what was actually picked. To reproduce the environment, they'll also need compatible tools, as we saw with Node.

## npm install or npm ci: which job am I doing?

[04:17] → E05
To choose between npm install and npm ci, I use a simple question: am I changing the groceries, or do I want to repeat them? Picture a cafeteria. The person designing the menu can change ingredients. That's the job of npm install when I modify dependencies: it can create or update the lockfile. Afterwards, I review what changed.

The cook who receives the approved menu has a different job. npm ci installs from an existing lockfile and requires it to match package.json. If the receipt is missing or doesn't match the list, it stops. It doesn't rewrite it just to make everything look fine.

On top of that, npm ci removes the existing node_modules folder before installing. It starts the groceries over from the receipt. That's why it's made for clean installs in automation. In the hands-on part, we'll hide the lockfile on purpose. You can already predict the result before running it: no receipt, so the install should fail.

## npx: looking in the toolbox

[05:25] → E06
Now I open the project's toolbox. npx runs tools that come from packages. If the tool is already installed, it can use it from there. That helps me work with the project's edition instead of relying on a global install, one available to every folder on the computer.

First I check the dependencies: did I already install the pieces the project declares? Then I identify the executable I want to use. In our lab, it'll be tsc, the TypeScript compiler. TypeScript is JavaScript with type information, and its compiler can check and transform that code.

Then I avoid a surprise download. If a package is missing, npx may try to fetch it. That's why we'll ask tsc with the no install option. Finally, I ask for the version. It's reading the label on the screwdriver. Knowing which tool I have still doesn't prove the table is steady: for that, I'll have to use it and check the result.

## The backpack's door

[06:33] → E07
The door of that backpack is .gitignore. Its rules tell Git which new files to ignore. Watch out for one difference: if Git was already tracking a file, adding a rule doesn't automatically take it out of the history.

In jev-ci-triage, the rule report with a trailing slash was too broad. It matched folders named report at any depth. The folder at the root held results we could regenerate. So far, so good. But it also matched src/report, where the code that built those reports lived. We were leaving the homework out along with the scratch paper.

The fix added a leading slash: /report/. Since this .gitignore lives at the root, the rule is anchored there. The generated report stays out; the code in src/report no longer matches. After that, you still have to commit the missing files to Git. Fixing the door and putting the homework in the backpack are two separate actions. In part two we'll check it in the terminal: we'll ask Git which rule matches each path, before and after the fix, and which files ended up committed.

## Branch, diff and commit: setting up the photo

[07:53] → E08
To prepare a change, I start with a branch. It's a line of work inside the history. It lets me write a proposal without merging it into the main line right away, like drawing on a separate sheet before copying it into the shared notebook.

Then I read the diff: the comparison of lines added and removed. That's where I check that I changed what I meant to, and that nothing slipped in that doesn't belong. It's checking what will show up in the photo before you take it.

The commit saves the changes I chose to record. It carries a fingerprint and a message that helps you recognize them later. To write that message I can follow Conventional Commits: a type and a description. For example, docs: explain the local install. The docs type marks documentation. What I care about is that someone else understands the intent.

## PR: a proposal for the bulletin board

[08:50] → E09
When I want to bring my change into another branch, I open a PR, a pull request. It's a proposal for review on a platform like GitHub. Think of the classroom bulletin board: first I prepare my sheet, then I show it, and when it's ready, we pin it up.

I write down the problem I found. For example: the instructions skip a step you need to install. Then I explain the change: I added that step to the README. I include the evidence: the command I ran and the result I got. That way the reviewer can check it without guessing what happened on my computer.

During the review I get comments and fix whatever needs fixing. The merge combines the proposal with the target branch. These are different moments: pushing a branch, asking for review and bringing the change in. The more focused the change, the easier the explanation is to follow.

## README: the button has to lead somewhere

[09:53] → E10
README is a project's front door. That's where I look for how to install it and how to run its tasks. It's the note taped up in the kitchen for whoever comes to visit. If an instruction is missing, that person ends up asking about a utensil you took for granted.

In jev-test-impact, another public repository of mine, I found a button that goes nowhere. The button is the bench:history script, stored in package.json. A script is a named command. This one calls tsx to run bench/build-history.ts. tsx is used to run TypeScript files.

I looked for the destination, and that file doesn't exist in the edition we pinned for the lab. It's like an elevator with a button for a floor that isn't there. In part two we'll run the command and see the error. First we record the contradiction; then we investigate what it was meant to do. The instructions we publish need testing too.

## CI: another kitchen, same recipe

[10:56] → E11
Continuous integration sets up another kitchen to check the change. The project stores a workflow, a file with the automated steps. Depending on how it's configured, it can download the repository, set up tools, install dependencies and run tests.

That whole run starts from whatever was committed and shared. If a piece only lives on my computer, it can be missing in CI. That's what happened with the report files from the beginning.

I move the check earlier, into the setup: I verify which files travel, which versions the project needs and how it installs from the receipt. Then I look at the result of each step. If the install fails, I haven't even reached the tests yet. If the tests pass, I know the result of those checks. Separating each stage helps me look for the problem where it actually happened, and leave evidence someone else can follow.

## Your challenge: explain what travels

[11:55] → E12
Here's a short challenge. Explain to someone else how you'd get this project running without lending them your computer. Start with the kitchen: what Node does, what npm is for and which versions you need. Move on to the receipt: tell apart what package.json declares from what package-lock.json records.

Then open the backpack: point out which code has to travel and which results can be regenerated. Use the report case to explain why a slash at the start of the rule changed its reach. Finish with the proposal: branch, diff, commit and review of the change.

In part two you'll run the checks. We'll install from the lockfile, remove it on purpose and try the command whose file is missing. If this video helped, subscribe and turn on notifications. Leave your questions in the comments; I read them and I answer. A big hug from Medellín.
