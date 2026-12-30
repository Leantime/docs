---
title: "Set up a new grant after the award"
description: "Paste your award letter and approved budget. Your AI assistant sets up the grant in Leantime: projects, budget lines, staff hours and partners, in one go."
head:
  - tag: title
    content: "Post-award grant setup in Leantime: budget, staff and checklist"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for the grant's program, budget lines, staff hours and partners"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your award letter and approved budget"
    - "The Company Manager role or higher"
  where:
    - "Your AI assistant"
    - "The program's Resources page"
  result: "A program for the grant with a project per aim, its budget lines, each person's weekly hours and the partners it relies on"
---

You can set up a new grant with an AI assistant like Claude or ChatGPT. The award came in. Now the grant needs a home. That means the work and the money. It means the people and the partners too. Paste the award letter and the approved budget. The assistant sets it all up in Leantime. You check the plan before it adds anything.

This post-award setup is the start of grant management. Set it up once. Later, the tracker and the progress reports read from it.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.18 on your own server. There, it needs MCP Server 2.2.0 and the Programs plugin 1.7.0 (Program Plans on the marketplace). You also need the **Company Manager** role or higher, to create the program and its projects.
:::

## Step 1: Ask for a plan first

Paste the award letter and the approved budget into your assistant. Then copy this. Change the names, dates and people to yours.

```
Set up our new grant in Leantime from the award below. Make a program
called "Community Food Access grant 2027" for the client Eastside
Food Coalition, from January to December 2027. Then:
- a project for each aim
- a budget line for each line of the approved budget, on the aim
  it pays for
- the people with their hours a week on each aim
- the partners the grant relies on, and whether each one has said yes
Show me the whole plan first and wait for my OK.
```

The assistant shows the plan:

> **Program: Community Food Access grant 2027**
> - **Aim 1: Weekly food pantry.** Ben 20 h a week, Chloe 10 h a week. Budget: pantry coordinator salary $30,000.
> - **Aim 2: Nutrition classes.** Chloe 10 h a week, Sam 8 h a week. Budget: class supplies $4,000.
> - **Whole program.** Budget: evaluation $6,000.
> - **Partners.** Eastside Community Center (venue): said yes.

Change anything that's off in plain words. For example: "Sam is 12 hours, not 8." Then say "Go ahead."

**Effort as a percent?** Budgets often give effort as a percent of a full-time job. Turn it into hours a week first: 25% of 40 hours is 10 hours a week.

## Step 2: Let it build

The assistant creates the program and a project for each aim. It adds each person to their projects' teams. It books their hours a week, and it adds the budget lines and the partners. People need to be on a project's team to log time there. The assistant tells you if someone isn't.

Each new team member is told they were added to the project.

## Step 3: Check it in Leantime

Open the program and click **Resources** in its menu:

- **People** shows each person's hours a week on each project, and anyone booked past their hours.
- **Budget** shows each line, what's budgeted and what's spent.
- **Dependencies** shows each partner as **Locked in** or **Tentative**.

See [How do I plan people's time with Resources?](/using-leantime/programs/#how-do-i-plan-peoples-time-with-resources)

## A post-award checklist

When an award comes in, these are the first things to set up. The assistant does most of them from the request above:

1. **A program for the grant**, with the award's start and end dates.
2. **A project for each aim** or work stream.
3. **Budget lines** from the approved budget, on the aim they pay for.
4. **People and their effort**, in hours a week.
5. **Partners and approvals** the grant relies on, and which ones are still tentative.
6. **Report due dates** as milestones. Ask: "Add a milestone for each report the funder wants, with its due date."
7. **Goals for each aim**, with a number to move. See [Set up several projects under one grant](/ai/projects-under-one-grant/).

## What should I check?

Look over these before you rely on the result:

- **Amounts match the award.** Check each budget line against the approved budget. Spent starts at 0.
- **Hours match the budget.** The hours a week should match the effort the budget pays for.
- **Who said yes.** Only mark a partner as locked in once they've committed.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't create the program:** creating programs and projects needs the Company Manager role or higher.
- **Someone can't log time:** they're not on that project's team. Ask the assistant to add them.
- **A person is booked past their hours:** they work on other programs too. The **People** tab shows those hours as "elsewhere". See [Does it count hours across projects and programs?](/using-leantime/programs/#does-it-count-hours-across-projects-and-programs)

## Questions people ask

### What is post-award grant management?

It's everything after the funder says yes. You set up the work and spend the money as approved. You track staff effort and report on time. In Leantime the grant is a program. Its projects and budget lines sit in one place, with its people and reports.

### Can AI set up a grant budget?

Yes, with Leantime and the Programs plugin. An AI assistant reads your approved budget and adds each line to the grant's program. You check the plan first. Update what's spent each month from your accounting.

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Find grants and track every deadline with AI](/ai/find-grants/): before the award
- [Set up several projects under one grant](/ai/projects-under-one-grant/)
- [Track every grant across your programs](/ai/grant-tracking/)
- [Plan staff and volunteer hours across programs](/ai/staff-and-volunteer-hours/)
- [Write a grant progress report from your program](/ai/grant-progress-report/)
- [Programs](/using-leantime/programs/)
- [Grant tracking: from award to report](https://leantime.io/grant-tracking/) on leantime.io
