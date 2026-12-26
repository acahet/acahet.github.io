---
layout: post
section: blog
title: "We taught AI our rules, and the rulebook got too big"
description: "Part 3: what happened when we wrote our testing rules down for an AI assistant, and what was worth keeping when the work changed."
series: Selenium to Playwright
part: 3
date: 2026-12-26 10:00:00 +0100
---

Our first AI skill was a single file of 164 lines. A week later, it had 380.

A skill is a set of written instructions that an AI assistant follows for one kind of job. Ours had a simple one: take a test that worked but was messy, and reshape it to follow our conventions.

## Teaching it our way

A test can pass and still be hard to read. By month two of our move from Selenium to Playwright, we had agreed what a good one looked like: clearly named steps, shared pieces reused, and page details kept out of the test itself.

The skill put those conventions in writing. We used it on real tests, and what we learned went back into the file. That is also why it kept getting longer.

## Splitting the rulebook

About a week after creating it, I split it up. It became a short starting page of about 50 lines, an index, and one small file per topic.

The total actually got longer. What you opened first got much shorter.

I did it to make the rules easier to find and maintain. There was another benefit: a short starting page gives the assistant less to read before it begins.

It was still one skill, just in smaller files. Separate skills for other jobs came later.

## Let simple checks do the simple work

Not every rule needs an AI. Around the same time, a teammate added an automatic check that ran before a change was saved to the project. It blocked tests that reached directly into the page instead of using our shared code.

A check like that catches a forbidden pattern without asking an AI anything. What it can't do is tell you whether a test is easy to follow. Reshaping a test takes judgment, and that is where the skill helped.

## When the work changed

Partway through the migration, a new priority appeared, so the AI work on it was paused.

When the new work needed the same kind of help, I started from three of our skills: one for refactoring tests, one for choosing how to find things on a page, and one for describing a change to reviewers.

They didn't fit as they were. The versions that lasted were the ones we rewrote. The refactoring skill ended up at 14 lines, pointing to a shared guide. It was the same idea as the split: start short.

We also used more than one AI assistant. A teammate added one instructions file that all of them read. Later, each skill was written once, and the versions for the other AI assistants were generated from it.

## Stopping mistakes earlier

Over time, the checks moved closer to the assistant. Some now stop it before it writes something that breaks a rule, instead of catching the problem afterwards.

Much later, we added one that stops it from rewriting an already reviewed document from scratch. That wastes tokens, the units AI usage is measured in. It also throws away work that people have already reviewed.

## What traveled

I started with the files. What lasted was the ideas behind them:

- Give the assistant a short place to start.
- Let simple checks do the simple work.
- Expect to rewrite the rules.

Skills don't travel as files. They travel as ideas you rewrite when the work changes.
