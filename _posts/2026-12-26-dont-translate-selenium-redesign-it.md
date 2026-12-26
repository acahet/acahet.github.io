---
layout: post
section: blog
title: "Don't translate Selenium, redesign it"
description: "Part 1: what building Playwright migration foundations taught me about page objects, fixtures, repository structure and the cost of premature abstraction."
series: Selenium to Playwright
part: 1
date: 2026-12-26
---

When I started working on a migration from Selenium to Playwright and TypeScript, the legacy suite contained roughly 90 tests. The obvious approach was to translate what already existed, one test at a time: replace the Selenium calls with Playwright equivalents and keep the rest of the design intact.

I didn't want to do that. We had an opportunity to reconsider how we organized automation, how tests prepared their state and how much knowledge a new contributor needed before they could write a useful spec.

Several people contributed to the migration. I built most of the foundation, but the growth of the test suite was a team effort. This is the story of the architecture decisions I made, what we changed along the way and, importantly, what I got wrong.

## Week one: build the foundation, not a translation layer

The first week went from an empty repository to working specs. The foundation included page objects, a test data loader, TypeScript path aliases, Git hooks and a separate Playwright setup project for login.

The separate login project was important because authentication should be an explicit prerequisite, not something every spec has to repeat.

There was also a useful early lesson: the initial configuration enabled full parallelism. Within days it was disabled again. Shared users and test data were likely part of the reason, but that is an inference; I don't have enough evidence to say exactly why the change was made.

Parallelism is a property of the whole testing system. A configuration flag cannot make shared state independent. A framework must make the right behavior possible before the configuration can safely assume it.

## Page objects: separate where from what

I wanted the specs to read more like a description of behavior than a list of interactions.

For each feature, I separated the responsibilities:

- **Locators:** where things are.
- **Actions:** what a user does, when a feature needs those operations.
- **Page:** one place through which specs access both.

Generic locators shared across features lived in a base page instead of being repeated in each feature.

This is an illustrative, generic example of what that separation looks like, not code from the company repository:

```ts
await customerPage.do.createCustomer(customer);
await expect(customerPage.check.confirmation).toBeVisible();
```

The important part isn't the names `do` and `check`. The point is to make the distinction visible to the person writing the spec: actions change state, while locators provide something the test can assert on. Assertions remain explicit in the spec.

## Weeks two to five: make prerequisites and dependencies explicit

In week two, we introduced optional API login and ported database helpers from the old framework.

By week four, we could create test customers through the API. That changed how we could approach UI tests. If the behavior under test happened after a customer existed, we no longer needed to perform every prerequisite through the browser just to reach that behavior.

The distinction matters: when customer creation itself is what we are testing, the UI path remains valuable. When it is only a prerequisite, setting up the customer via the API can keep the test focused. I am not claiming an execution-time improvement here; we do not have comparative measurements.

Around the same time, timing values moved into constants, and the fixture organization evolved. In week five, we added a database fixture and a first-day setup guide.

### Composition instead of one large fixture file

The fixture system initially had three layers:

1. Pages.
2. Test data.
3. Monitoring.

Database support came next. Playwright's `mergeTests` allowed these layers to be combined while preserving a single import for specs. The monitoring layer ran automatically and attached captured browser errors to the test result.

Here is an **illustrative** composition pattern using generic names:

```ts
import { mergeTests, expect } from '@playwright/test';
import { test as pages } from './pages';
import { test as data } from './data';
import { test as monitoring } from './monitoring';
import { test as database } from './database';

export const test = mergeTests(pages, data, monitoring, database);
export { expect };
```

Each layer has a responsibility, and the spec imports the combined `test` and `expect` rather than assembling the infrastructure itself.

The distinction I was aiming for was simple: make it easy to write the next test without making that test the owner of the framework's infrastructure.

## Setting the rules before the suite grew

The structure only helps if people agree on how to use it. That agreement started in week one and built up over the first two months.

The very first commit included Git hooks that checked formatting, linting (including naming rules), commit messages and branch names. The hooks were reworked within that first week, and the commit message check was removed.

These checks kept the code tidy. What they couldn't tell us was whether a test was well structured. A spec could pass every check and still contain raw selectors, hardcoded endpoints and a long flow that was hard to follow.

### Agreeing what belongs where

We needed a clear answer to a simple question: when I add something, where does it go?

- **Spec:** the business flow in named `test.step()` blocks, with its test data and expected outcomes. No raw selectors, hardcoded endpoints or repeated UI labels.
- **Page object:** the locators, actions and page class described earlier, reached through `page.do.x()` and `page.check.y`.
- **Shared code:** generic locators in a base page; endpoints, labels and timeouts in constants; setup in fixtures.

Here is an **illustrative** spec that follows those rules, using generic names:

```ts
test('creates a customer', async ({ customerPage, customer }) => {
  await test.step('Create the customer', async () => {
    await customerPage.do.createCustomer(customer);
  });

  await test.step('Check the confirmation message', async () => {
    await expect(customerPage.check.confirmation).toHaveText(labels.customerCreated);
  });
});
```

You can read the steps and understand what the test is for without knowing how the page is built.

We didn't have all of this written down on day one. The page object structure was documented in the first week, and in week five a contributor guide brought it together with the rest of the workflow. In week six, I expanded our AI instructions into development guidelines and added three Playwright agents: a planner, a generator and a healer.

### Refactoring to the guidelines

The first skill came days later, in week seven. Its job was to take a flat, working spec and restructure it to our conventions: add `test.step()` blocks, use shared locators, move endpoints, selectors and labels out of the spec, and extract repeated flows into Actions.

It ended with a quality checklist, so each refactor was checked against the same list.

Six days after that, a teammate added a pre-commit hook that blocked raw `getBy*` calls in staged spec and locator files. It pointed people to the shared generic methods instead.

The two did different jobs. A hook can catch a forbidden call. It cannot easily judge whether a flow belongs in an Actions class, or whether a step is well named.

Meanwhile, the skill file kept growing as we used it. The day after the hook arrived, I split it into a short entry point, one procedure per topic, examples and the quality checklist. Over the next few weeks, separate skills followed, including one for choosing locators and one for writing PR descriptions. Lessons from real refactors went back into the refactoring skill.

What I took from this: hooks block what a machine can detect. The AI skill helped with the restructuring a simple rule can't do. Both depended on the team first writing down what good looks like.

That is a short look ahead. Back in week six, we were writing down what belonged where, but the repository layout did not yet make those boundaries obvious.

## Week six: restructure before the suite gets larger

The first version had application code, configuration, fixtures, loaders and tests under one application folder, with helpers at the repository root. Page folders were mostly flat, and specs sat in feature folders under a generic parent.

About six weeks into the migration, I made a significant change. The restructure affected about 260 files in one change and established a clearer division between the application-specific code and reusable infrastructure.

The new shape was approximately this:

```text
src/
  pages/
  components/
  data/
  tests/
    domain-a/
    domain-b/

lib/
  fixtures/
  helpers/
  loaders/
```

*Illustrative structure with generic business domains.*

With this organization, business domains became the top level for UI specs, while fixtures, helpers and loaders had a clearer home under `lib/`.

It was disruptive. Moving roughly 260 files in one change is not something I would recommend casually. At that point, the suite was about 60 specs rather than around 200. I made the decision early because the cost of moving everything was likely to increase as more contributors and domains were added.

That doesn't mean every project should adopt this exact structure. The useful question is whether ownership boundaries are obvious: where does domain-specific behavior live, and where does reusable infrastructure live?

## What growth looked like

By the end of the fifth month, the team had grown the new repository to 195 specs and 30 locator classes.

| Repository size | End of month 1 | Month 2 | Month 5 |
|---|---:|---:|---:|
| Specs | 43 | 104 | 195 |
| Locator classes | 7 | 21 | 30 |

These are whole-repository counts. They aren't a one-to-one mapping between Selenium tests and Playwright specs, nor evidence of faster runs, better pass rates or improved coverage. They show how the repository changed while the team was contributing to it.

The migration also gave me the idea for `playwright-boilerplate`. I applied the framework foundations to two additional projects at work, and developed an open-source starting point for Playwright automation with reusable AI skills, automated checks and human review.

Reusability meant learning which decisions deserved a place in a shared foundation and which should be left to the project. My best example of that distinction came from a decision I thought was sensible at the beginning.

## The turning point: the data-folder mistake

The original idea was to use a data loader and give each test its own data folder. The v2 restructure kept that pattern and moved every test's subfolder into the new layout.

It looked organized: every test had an obvious home for its data, and the file structure was predictable.

The problem was that a lot of those files weren't doing anything useful. Some were empty. Some were unused. Others repeated the same shared values.

We spent months three to five moving shared values out of per-test data files and into constants. In month five, we made the individual dataset optional, and within about a week more than 180 data files were gone, including every per-test file in the main dataset.

The earlier structure had optimized for uniformity rather than need. It imposed a cost on every new test, whether that test actually needed its own dataset or not.

The better rule was much simpler: **don't create a file per test until the test needs it.**

That is the distinction I want to carry into the next framework. A good foundation makes the common path straightforward, but it doesn't force every case into the same shape. Sometimes the most useful architecture decision is to remove an abstraction you introduced yourself.

Our standards had a similar lesson waiting. The AI instructions that helped us apply them kept growing, and that is where Part 2 begins.

---

*Next in Part 2: Our AI instructions grew faster than our ability to enforce them.*
