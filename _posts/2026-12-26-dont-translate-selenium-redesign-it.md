---
layout: post
section: blog
title: "Don't translate Selenium, redesign it"
description: "Part 1: why we redesigned our test suite instead of copying it, and the early decisions that shaped it."
series: Selenium to Playwright
part: 1
date: 2026-12-26
---

When I started moving our tests from Selenium to Playwright, the old suite had roughly 90 of them. The obvious plan was to translate them one by one: swap the Selenium calls for Playwright ones and leave everything else as it was.

I didn't want to do that. Changing tools was a chance to rethink how our tests were organized, how they prepared their data and how much someone had to know before writing a useful one.

Several people contributed to the migration. I built most of the foundation, but growing the suite was a team effort. These are the decisions we made early on, and why.

## Make tests read like behavior

I wanted a test to describe what a user does, not list clicks and selectors.

So for each feature, we kept two things apart: **where things are** on the page, and **what a user does** there. A test asks for an action, then checks the result. Here is an illustrative example, not real project code:

```ts
await customerPage.do.createCustomer(customer);
await expect(customerPage.check.confirmation).toBeVisible();
```

The names don't matter much. What matters is that you can follow the test without knowing how the page is built.

## Don't click through what you aren't testing

Many tests need something to exist before they can start, such as a customer. If you create that customer through the browser every time, each test spends most of its steps on something it isn't there to check.

By week four, we could create test customers through the API instead. When creating a customer is what we're testing, we still go through the screens. When it's only preparation, we skip them and keep the test focused.

## Give shared setup one home

Tests also share a lot of setup: pages to work with, test data, error monitoring, a database connection. Playwright calls these building blocks fixtures.

We built each one as a separate layer and combined them behind a single import. A test can use what it needs without putting the pieces together itself. The goal was to make the next test easy to write, without making it responsible for the framework.

## Agree on what belongs where

The very first commit included automatic checks for things like formatting and naming. They kept the code tidy, but they couldn't tell us whether a test was well structured.

For that, we needed a shared answer to a simple question: when I add something, where does it go?

- **A test** describes the business flow, its data and the expected result.
- **A page object** knows where things are and what a user can do.
- **Shared code** holds what more than one test needs.

It looks obvious written down. In practice, the rules built up over the first two months, as we worked out what good looked like.

## Restructure while it's still small

About six weeks in, I reorganized the whole repository. Business areas became the top level for UI tests, and shared code got its own home. It touched about 260 files in one change.

It was disruptive, and I wouldn't recommend a move that size casually. But we had about 60 test files then, and by month five we had 195. Every new test and contributor would have made the same move harder.

You don't need to copy our structure. The useful question is whether someone new can tell where things belong.

## What lasted

We have since reused the same foundations in two more projects at work. The migration also gave me the idea for `playwright-boilerplate`, an open-source starting point for Playwright projects.

If you're planning a migration, my advice is to look at the old suite before you translate it. Decide what you want to keep, and why. The tool is the easy part to change.
