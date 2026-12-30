---
title: "Report time and effort on a grant"
description: "Pull the hours each person logged on a grant for time and effort reporting. Your AI assistant totals them by person, project and month, as a percentage too."
head:
  - tag: title
    content: "Time and effort reporting from logged hours in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: files
    for: "for the spreadsheet"
    without: "ask for a table, and paste it into your sheet"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Time logged in Leantime, with the grant's work in its own projects"
    - "The Company Manager role or higher, to read your team's hours"
  result: "Each person's hours on the grant by month, and their share of all the hours they logged, ready for your effort reports"
---

You can prepare time and effort reports with an AI assistant like Claude in Leantime. The assistant totals the hours each person logged on the grant's projects, month by month. It also works out each person's share of all the time they logged. You check the numbers and enter them in your institution's system.

Time and effort reporting (or effort reporting) asks a simple question: how much of each person's work went to this grant? If your team logs time in Leantime, the answer is already there. Leantime connects your AI assistant to your team's real hours. That way the report comes from what was logged instead of from memory.

## How do I prepare an effort report with AI?

Copy this into your assistant. Change the projects, people and months to yours.

```
For the City Youth Grant, total the hours each person logged on the
projects "Fall 2026 Tutoring Term" and "Volunteer Tutor Recruitment",
by month, for October to December. Then show each person's share:
hours on these projects out of all the hours they logged that month.
Look up each person separately. Put it in a table.
```

The assistant reads the hours on the grant's projects and each person's hours across all projects. It writes something like:

| Person | Month | Hours on the grant | All hours logged | Share |
| --- | --- | --- | --- | --- |
| Jordan Lee | October | 128 | 160 | 80% |
| Jordan Lee | November | 120 | 152 | 79% |
| Sam Rivera | October | 52 | 80 | 65% |

You can also ask for the hours by kind of work, like "General, billable".

![All Timesheets in Leantime: everyone's entries with hours, to-do, project, client and milestone, and the Filter and Export buttons](/_images/using-leantime/leantime-timesheets-all.webp)

To check a number, open **Company → All Timesheets** and filter by person and project (see [How do I see everyone's time?](/using-leantime/timesheets/#how-do-i-see-everyones-time)).

## Put it in a sheet

```
Put the table in a spreadsheet, one tab per month.
```

Some assistants make the file for you. Others give you rows to paste. Either way, check it before you send it on.

## What should I check?

Look over these before you rely on the result:

- **This prepares the numbers. It isn't the record.** Your institution's effort certification system is still the record, and the person still certifies their own effort.
- **Time that wasn't logged isn't counted.** If someone logs only part of their week, their share comes out wrong. Ask people to log all their work, not just the grant's.
- **Grant work in other projects.** If some grant work sits in another project, name it in your request.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant only sees your own hours:** reading your team's hours needs the Company Manager role or higher.
- **A month looks low:** someone forgot to log. Ask "Which days in November did Jordan log no time?"
- **The share looks too high:** the person only logged grant work. See the second check above.

## Questions people ask

### What is time and effort reporting?

A record of how much of each person's work went to a grant, usually as a percentage per month. Funders such as federal agencies ask for it. With Leantime, an AI assistant adds up the hours your team logged and works out each share.

### Can Leantime replace our effort certification system?

No. Leantime prepares the numbers from logged hours. Your institution's system stays the record, and each person certifies their own effort there.

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/)
- [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/)
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Check your week's time before it's approved or billed](/ai/check-your-weeks-time/)
- [Timesheets](/using-leantime/timesheets/)
- [Leantime for research and grants](/getting-started/research/)
- [Grant tracking: from award to report](https://leantime.io/grant-tracking/) on leantime.io
