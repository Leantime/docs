---
title: "Track every grant across your programs"
description: "Grant tracking for every grant in one place: your AI assistant pulls the work, hours and budget lines from Leantime each month."
head:
  - tag: title
    content: "Track a grant in Leantime: work, hours and budget per grant"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for a program per grant, with its budget"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A program for each grant, with its projects"
    - "The Company Manager role or higher, to read your team's hours"
    - "For budgets: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A monthly grant tracker: each grant's progress, hours and milestones, next to the budget you check on each program"
---

You can track all your grants with an AI assistant like Claude in Leantime. Set up a program for each grant. Once a month, the assistant reads each program's progress, hours and milestones and writes them up in one table. You add the money from each program's **Budget** tab.

Most grant tracking lives in a spreadsheet that's out of date the day after you fill it in. In Leantime the work and the hours are already recorded. Leantime connects your AI assistant to your real goals, hours and milestones. That way it writes from what happened instead of guessing.

## How do I track grants with AI?

Copy this into your assistant. Change the dates to yours.

```
For each program, list the grant, its projects, the milestones
finished and due, and the hours logged this quarter. Count the
finished to-dos for each project. Put it in one table and flag
anything overdue.
```

The assistant reads each program and its projects. It writes something like:

| Grant (program) | Milestones done | Next due | Hours this quarter | Flag |
| --- | --- | --- | --- | --- |
| City Youth Grant (After-School Tutoring) | 3 of 5 | End-of-term assessments, Dec 18 | 412 | Spring recruitment not started |
| Library Foundation grant (Family Reading) | 2 of 4 | December reading packs, Dec 20 | 198 | — |

## Add the money

With the Programs plugin, the assistant reads each program's budget lines, with what's budgeted and spent:

```
Add each program's budget to the table: budgeted, spent, and any line
that's 90% spent or more.
```

On each program's **Budget** tab in Leantime, a line turns **at-risk** once 90% of it is spent. Open **Resources** in the program's menu, then **Budget**. See [How do I track the program's budget?](/using-leantime/programs/#how-do-i-track-the-programs-budget)

![A program's Budget tab in Leantime: $32K spent of $46K, the City Youth Grant tutor stipends line at 66%, and tutor training at 92% marked at-risk](/_images/ai/leantime-ai-grant-budget-tab.webp)

A new program can start its budget from its projects. Set each project's **Budget Cost** in **Project Settings** yourself. Then ask:

```
Fill the budget for the program "After-School Tutoring" from its
projects.
```

The assistant adds a budget line for each project's **Budget Cost**. Lines that are already there stay as they are.

## What should I check?

Look over these before you rely on the result:

- **One program per grant.** If two grants pay for the same program, the tracker can't split them. Note the split in the program's description, or use one budget line per grant.
- **Hours need logging.** The hours column only counts time your team logged in Leantime.
- **Spent comes from you.** Leantime doesn't take spending from your accounting. Update **spent** each month, before you run the tracker.

## What if something goes wrong?

Most problems come down to one of these:

- **A grant is missing:** its program is closed, or you're not on its team. Ask "Which programs can you see?"
- **The hours are only yours:** reading your team's hours needs the Company Manager role or higher.
- **The budget didn't fill:** the projects have no **Budget Cost** yet. Set it in **Project Settings**, then ask again.

## Questions people ask

### What's the best way to track grants?

Keep each grant's work, hours and budget in one place, and look at it every month. In Leantime each grant is a program. An AI assistant pulls the numbers together, so the tracker is never out of date.

### Is there grant tracking software for small nonprofits?

Leantime is open source project management that small nonprofits use for grants. With the Programs plugin (Program Plans on the marketplace), each grant gets its own program with a budget. It's on in Leantime Cloud.

### Can ChatGPT track my grants?

Yes, with Leantime. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request each month.

## Related

- [Find grants and track every deadline with AI](/ai/find-grants/): before the award
- [Set up a new grant after the award](/ai/set-up-a-new-grant/)
- [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/)
- [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/)
- [Write a grant progress report from your program](/ai/grant-progress-report/)
- [Prepare a quarterly board report](/ai/board-report/)
- [Programs](/using-leantime/programs/)
- [Leantime for non-profits](/getting-started/nonprofits/)
- [Grant tracking: from award to report](https://leantime.io/grant-tracking/) on leantime.io
- [Grant management template](https://leantime.io/grant-management-template/), with examples
