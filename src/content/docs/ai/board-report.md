---
title: "Prepare a quarterly board report"
description: "Build a quarterly board report from goals, milestones, budget and status updates. Your AI assistant drafts it, and the strategy report backs it up."
head:
  - tag: title
    content: "Board report template: quarterly progress from Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
alsoNeeds:
  - need: strategy-pro
    for: "for the strategy and its report"
  - need: programs
    for: "for the programs under it"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A strategy with goals, programs and status updates"
    - "The Company Manager role or higher, for the team's hours"
    - "Leantime Cloud, or Leantime 3.18 or later with MCP Server plugin 2.2.0 or later, to read the strategy report and budgets"
  result: "A one-page board report drafted from the quarter's real progress, with the strategy report attached as a PDF"
---

You can prepare a quarterly board report with an AI assistant like Claude in Leantime. The assistant reads what your team finished this quarter, where your goals stand and what the team said in its updates. Then it drafts a one-page report for the board. The strategy's own report goes with it as proof.

A board wants three things each quarter: what got done, what's on track and what needs their help. In Leantime all three already live on your [strategy](/using-leantime/strategies/). Leantime connects your AI assistant to your real goals, hours and milestones. That way it writes from what happened instead of guessing.

## How do I write a board report with AI?

Copy this into your assistant. Change the strategy name and the dates to yours.

```
Draft a one-page board report for Oct to Dec for the strategy
"Every child reads by 10": what we finished, goals on track and
at risk, and the two things the board should discuss.
```

The assistant reads the milestones you finished in the quarter and the goals of the strategy and its programs. It also reads the latest status updates and the hours logged. It writes something like:

> **Board report: October to December 2026**
>
> **What we finished.** Five of nine milestones, including tutor training for our second cohort and the November family night (34 families came).
>
> **Goals.** 72 of 120 students now read at grade level. 41 of 80 families read together every week. Both are on track.
>
> **At risk.** Volunteer tutors: 22 active, and spring needs 30. Four tutors left during exams.
>
> **For discussion.** 1. A spring recruitment push with the university. 2. Tutor training is 92% spent with half the year to go.

Change anything that's wrong, and add what only you know: the conversations behind the numbers.

## Attach the strategy report

The assistant reads the strategy's **Report** for the draft, including what needs attention and how strong your logic model is. The report itself shows the same quarter with charts. Save it as a PDF and attach it to the board pack.

1. **Click Report** in the strategy's menu.
2. **Pick the period** at the top right: **Last quarter**, **This quarter** or **Next quarter**.
3. **Open the menu (⋮)** and click **Print**. Print it, or save it as a PDF.

![A strategy report's Overview in Leantime: 5 of 9 milestones completed, 4 of 5 goals on track, 54 hours logged, a goal at risk and two quiet projects, and what the team is saying](/_images/ai/leantime-ai-board-report-overview.webp)

See [What's in a program or strategy report?](/using-leantime/reports/#whats-in-a-program-or-strategy-report) for each tab.

## What should I check?

Look over these before you rely on the result:

- **The quarter's dates.** Ask for the dates your board uses. A fiscal quarter may not match the calendar.
- **At-risk goals.** The assistant reads the status set on each goal. If a goal is behind but still marked **On Track**, change it first.
- **The budget.** If you track budgets on your programs, the assistant can read them too. Ask it to add any line 90% spent or more.

## What if something goes wrong?

Most problems come down to one of these:

- **A program is missing:** it's not under the strategy. Connect it (see [How do I connect a project or program to my strategy?](/using-leantime/strategies/#how-do-i-connect-a-project-or-program-to-my-strategy)).
- **"What the team said" is empty:** nobody posted a status update this quarter. Post one on each program before the next report.
- **The hours are only yours:** reading the whole team's hours needs the Company Manager role or higher. Without it, leave hours out or take them from the strategy's **Report**.
- **It's too long for the board:** say "One page. Lead with what we need from them."

## Questions people ask

### What should a quarterly board report include?

What you finished, where your goals stand, what's at risk and what you need from the board. Leantime keeps all four on your strategy, so an AI assistant can draft the report from them.

### Is there a board report template?

The sample above is one. It has four parts: what you finished, goals, what's at risk and what to discuss. Ask your AI assistant to use that order every quarter. Leantime's strategy report gives you the charts to go with it.

### Can I use ChatGPT for board reports?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Build your impact report from the year's work](/ai/impact-report/)
- [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Reports](/using-leantime/reports/)
- [Leantime for non-profits](/getting-started/nonprofits/)
