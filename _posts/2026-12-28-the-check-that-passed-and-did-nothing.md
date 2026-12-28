---
layout: post
section: blog
title: "The check that passed and did nothing"
description: "Part 4: we had plenty of written rules for our tests. Some of them had nothing behind them."
series: Selenium to Playwright
part: 4
date: 2026-12-28 09:00:00 +0100
---

For about 19 weeks, one of our quality checks passed every time. It wasn't checking anything.

I know who switched it off, because it was me.

## A green light with nothing behind it

In the second month of our move from Selenium to Playwright, a teammate improved the check that ran before each change was saved to the project. It looked only at the files you had touched, so it was quick.

A week later, I disabled it. The step still ran, but there was nothing left inside it, so it always passed.

About seven weeks after that, I turned it back on, because too much unused code was getting through. Three weeks later, I turned it off again, inside a change about something else. I left no note saying why.

It stayed off until we rebuilt our checks in month nine. By then, about 160 changes from the whole team had gone past it. That doesn't mean 160 problems. It means 160 times when a green light told us nothing.

## Rules are easy to write

Meanwhile, our written rules kept growing. The first instructions file for our AI assistants had about 300 lines. By the end of month three, all our guidance for them came to about 4,900.

Adding a sentence feels like solving the problem. But some of our rules were only sentences:

- We banned a risky TypeScript shortcut, but the automatic rule for it was off.
- We had a naming rule for branches, but breaking it only printed a message.
- We wrote a custom rule and never connected it to anything.

The text also started to disagree with itself. Three files gave three different answers about how to find things on a page. A person would have to guess which one to follow, and so would an AI assistant.

## Fewer words, more checks

In month nine, we added a short shared guide of about 30 lines. Next to it, we put a small checker that stops a change when it breaks one of a few clear rules, such as using a fixed wait or leaving a test marked to run alone.

Old code already broke some of those rules. Fixing everything first would have delayed the checks, so we listed the existing problems and blocked only new ones. The list started with 24 entries and was later down to 19.

I like this approach because the old problems stay visible. They aren't hidden behind a check that somebody switched off.

## What I'd do now

**Break a rule on purpose.** Do it now and then, and see whether the check really stops you. It's the quickest way to find one that does nothing.

**Make "off" visible.** Sometimes you need to disable a check. Write down why, and when it should come back. With no check, you know you have to look. With one that always passes, everyone assumes somebody already did.

**Ask what fails.** Before adding a rule, ask what happens when someone ignores it. If the answer is "nothing", it's advice. Advice is useful, but someone has to review for it.

We aren't finished. When I last looked, the old instructions were still there beside the short guide, and a few rules were still only words.

But I no longer trust a check just because it's green. I want to have seen it fail.
