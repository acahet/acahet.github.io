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
await customerPage.do.createCustomer();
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

## Week six: restructure before the suite gets larger

The first version had application code, configuration, fixtures, loaders and tests under one application folder, with helpers at the repository root. Page and test folders were mostly flat.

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

With this organization, specs could be grouped by business domain, while fixtures, helpers and loaders had a clearer home under `lib/`.

It was disruptive. Moving roughly 260 files in one change is not something I would recommend casually. At that point, the suite was around 50 specs rather than around 200. I made the decision early because the cost of moving everything was likely to increase as more contributors and domains were added.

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

The original idea was to use a data loader and give each test its own data folder. The v2 restructure reinforced that pattern by giving every test its own subfolder.

It looked organized: every test had an obvious home for its data, and the file structure was predictable.

The problem was that a lot of those files weren't doing anything useful. Some were empty. Some were unused. Others repeated the same shared values.

We spent months three to five moving shared values out of per-test data files and into constants. By month five, we had made the individual dataset optional and removed more than 180 data files.

The earlier structure had optimized for uniformity rather than need. It imposed a cost on every new test, whether that test actually needed its own dataset or not.

The better rule was much simpler: **don't create a file per test until the test needs it.**

That is the distinction I want to carry into the next framework. A good foundation makes the common path straightforward, but it doesn't force every case into the same shape. Sometimes the most useful architecture decision is to remove an abstraction you introduced yourself.

---

*Next in Part 2: Our AI instructions grew faster than our ability to enforce them.*
