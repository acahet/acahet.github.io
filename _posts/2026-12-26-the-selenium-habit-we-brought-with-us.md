---
layout: post
section: blog
title: "The Selenium habit we brought with us"
description: "Part 2: we set out to redesign our test suite, and still copied one old habit without questioning it."
series: Selenium to Playwright
part: 2
date: 2026-12-26 09:00:00 +0100
---

["Don't translate, redesign"]({{ '/blog/dont-translate-selenium-redesign-it/' | relative_url }}) was the whole idea behind our move from Selenium to Playwright. Then we took one habit from the old suite and copied it without questioning it.

It was a small one. In the old suite, every test had its own data file: the values it typed into forms, or expected to see on the screen. So in the new suite, every test got its own data file too.

## It looked tidy

This wasn't an accident. Our own conversion guide told people to do it: take the old data file, turn it into a new one, one per test.

It had a lot going for it. Every test had an obvious home for its data, and the folders were predictable. If you knew the test, you knew where to find its file.

That is what makes this kind of habit hard to spot. Nothing was broken. It was familiar, and it looked organized.

## Then the suite grew

At the end of the first month, we had 43 test files. By month five, the team had grown that to nearly 200. Each new test brought its own data file, whether it needed one or not.

That is when the cracks showed. The same values were repeated in file after file. Some files were empty. Others weren't used by anything.

We had built for every test looking the same, not for what each test needed. Every new test paid for that with one more file to create.

## Putting data where it belongs

The fix wasn't clever. Over months four and five, we moved the data to where it was used:

- **Values that several tests shared** went into a few files, grouped by business area.
- **Values that only one test needed** went into that test.

More than 180 files disappeared, most of them within about a week.

The rule we ended up with fits on one line: **don't create a file for a test until the test needs it.**

## The word "flaky" deserved a second look too

Old files weren't the only thing we had to look at more closely. When a test fails only some of the time, it's easy to call it flaky and move on.

Some of ours turned out to be something else. One timeout was really a server error. In another case, a date picker had stayed open on the page. "Flaky" would have told us nothing useful about either.

It's the same mistake in a different place: accepting a familiar explanation without checking whether it's true.

## What I'd ask now

You can rewrite every line of a test suite and still bring the old design with you. The code was new. The assumption behind it wasn't.

So before you recreate something from the old suite, ask what problem it solves in the new one. If you have a good answer, keep it. If the answer is "that's how we did it before", leave it behind.
