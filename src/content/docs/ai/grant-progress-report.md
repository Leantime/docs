---
title: "Write a grant progress report from your program"
description: "Draft a grant progress report from the work in Leantime: what you finished, goal numbers, hours and what's next. You approve it before it's posted."
head:
  - tag: title
    content: "Grant progress report: draft a funder update in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for a program per grant"
    without: "run it on the grant's project instead"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A program for the grant, with goals, milestones and status updates"
    - "The Company Manager role or higher, for the team's hours"
    - "For budgets: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A grant progress report drafted from the program's real work, and posted as a status update once you approve it"
---

You can write a grant progress report with an AI assistant like Claude in Leantime. The assistant reads the grant's program. It sees what you finished, where the goals stand, the hours your team gave and what's next. It drafts the report for your funder, and posts it on the program once you approve.

Funders ask for a progress report every quarter or half year, usually in their own form. The facts are already in Leantime. Leantime connects your AI assistant to your real goals, hours and milestones. That way it writes from what happened instead of guessing.

## How do I write a grant progress report with AI?

Copy this into your assistant. Change the grant, the program and the period to yours.

```
Draft the Q4 progress report for the City Youth Grant from the
program "After-School Tutoring". Include outcomes vs targets,
activities completed, hours given and any changes to plan.
Show me first, then post it as a program status update.
```

The assistant reads the program's goals, the milestones of its projects, the hours logged and the status updates. It writes something like:

> **City Youth Grant: progress report, October to December 2026**
>
> **Outcomes.** 72 of 120 tutored students now read at grade level (target 120 by June). 22 volunteer tutors are active (target 30).
>
> **Activities.** Term kickoff and placement, the mid-term reading check and tutor training for cohort 2 are done. End-of-term assessments are due Dec 18.
>
> **Changes to plan.** Four tutors left during exams. We're moving spring recruitment up to January.

If your funder has a form, paste its questions in and ask the assistant to answer each one. Then check every number. You know what the funder will ask about.

![A program's report in Leantime for the quarter: 2 of 4 milestones completed, 2 of 3 goals on track, 26 hours logged, a goal at risk and what the team is saying](/_images/ai/leantime-ai-program-report.webp)

## Check the budget before you report

With the Programs plugin, the assistant can also check the grant's budget lines. Update what's spent on each line first. Leantime doesn't take spending from your accounting. Then ask:

```
Check the budget of the program "Community Food Access grant 2027".
Which lines are 90% spent or more, and which are behind? We're halfway
through the grant year. Classes start in March. Write it as three
sentences for the report.
```

The assistant reads each line, what's budgeted and what's spent. It writes something like:

> We have spent $28,500 of $40,000 (71%). The pantry coordinator salary is 93% spent with six months to go. Class supplies are 15% spent because the classes start in March.

The assistant only writes what Leantime and your prompt tell it. Decisions, like moving funds between lines, are yours to add.

A line is **at-risk** once 90% or more of it is spent. That's the same as on the program's **Budget** tab. See [How do I track the program's budget?](/using-leantime/programs/#how-do-i-track-the-programs-budget)

## Post it on the program

When the draft is right, say "Post it, status green." The report shows under the program's status updates. Next quarter's report starts from it. The program's **Report** also shows it under **What the team is saying**.

## What should I check?

Look over these before you rely on the result:

- **Outcomes, not just activities.** Funders want to see change. If the draft lists only what you did, ask "What changed for the people we serve?"
- **The period.** Use your funder's dates. A grant year often starts in July or October.
- **Changes to plan.** Say them plainly. Funders trust a report that names a problem and a fix.

## What if something goes wrong?

Most problems come down to one of these:

- **The goal numbers are old:** update them first. Or tell the assistant the new numbers and ask it to update the goals.
- **A project is missing:** it's not in the program. Add it (see [How do I add projects to a program?](/using-leantime/programs/#how-do-i-add-projects-to-a-program)).
- **It's too long for the form:** give the word limit: "Each answer under 150 words."

## Questions people ask

### How do I write a grant progress report?

Report what changed (outcomes against targets), what you did, what you spent and what's next. In Leantime that's on the grant's program, so an AI assistant can draft it in minutes. On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, it also reads the program's budget lines for what you spent. Otherwise, give it the spending figures.

### Can AI write my grant report?

It can write the first draft. With Leantime, the assistant reads your program's real goals, milestones and hours. You check the facts and add what only you know.

### Can I use ChatGPT for grant reports?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Draft a research update and post it to the project](/ai/research-update/): the same idea for one project
- [Track every grant across your programs](/ai/grant-tracking/)
- [Prepare a quarterly board report](/ai/board-report/)
- [Leantime for research and grants](/getting-started/research/)
- [Leantime for non-profits](/getting-started/nonprofits/)
- [Grant tracking: from award to report](https://leantime.io/grant-tracking/) on leantime.io
