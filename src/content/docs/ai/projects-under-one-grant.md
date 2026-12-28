---
title: "Set up several projects under one grant"
description: "Set up a program for one grant with a project for each work stream, plus shared goals and milestones. Your AI assistant builds it from your grant summary."
head:
  - tag: title
    content: "Research grant management in Leantime: one grant, many projects"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for a program that holds the grant's projects"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your grant summary or award letter"
    - "The Company Manager role or higher, to add projects and their teams"
    - "For the assistant to create the program: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A program for the grant, a project for each work stream with yearly milestones, goals for each aim and first to-dos"
---

You can set up a multi-part grant with an AI assistant like Claude in Leantime. First, create one program for the grant. The assistant reads your grant summary and builds the rest. It adds a project for each work stream and yearly milestones. Then it adds a goal for each aim and the first to-dos.

A grant with field work, analysis and outreach is three projects that answer to one funder. In Leantime they sit under one program, so you see the whole grant and each part. Leantime connects your AI assistant to your real goals, hours and milestones. That way later reports come straight from this setup.

## Create the program

Ask the assistant to create the program for the grant:

```
Create a program called "NSF Urban Heat grant 2027–2030" for the
client City University, from January 2027 to December 2030.
```

Creating programs needs the Company Manager role or higher, as in Leantime. You can also create it yourself (see [How do I create a program?](/using-leantime/programs/#how-do-i-create-a-program)).

## How do I set up a multi-part grant with AI?

Paste your grant summary into your assistant. Then copy this. Change the program and the work streams to yours.

```
Set up our grant in the program "NSF Urban Heat grant 2027–2030"
with three projects: field work, analysis and outreach. Add yearly
milestones from the summary below, a goal for each aim, and the
first three months of to-dos. Show me the structure first.
```

The assistant shows you the plan before it adds anything:

> **Program: NSF Urban Heat grant 2027–2030**
> - **Field work:** milestones "Year 1: sensors placed" (Aug 2027), "Year 2: second summer of data" (Sep 2028). Goal: sensor sites running, 0 → 40.
> - **Analysis:** milestones "Year 2: heat map draft" (Mar 2029), "Year 3: paper submitted" (Feb 2030). Goal: papers submitted, 0 → 2.
> - **Outreach:** milestone "Year 3: community workshops" (May 2030). Goal: workshops held, 0 → 6.

Change anything that's off, then say "Go ahead." The assistant creates the projects under the program. Then it adds the milestones, goals and first to-dos.

![A program's Kanban board in Leantime: to-dos from all of its projects together, by status](/_images/plugins/leantime-program-kanban-board.webp)

## Add the team

```
Add Ana to field work and analysis, and Ben to outreach.
```

People need to be on a project's team before to-dos can be assigned to them. If you add the team after the to-dos, ask the assistant to assign the first to-dos then.

With the Programs plugin, the assistant can also add the budget lines and each person's hours a week. See [Set up a new grant after the award](/ai/set-up-a-new-grant/).

## What should I check?

Look over these before you rely on the result:

- **One program per grant.** Keep each grant in its own program, so its hours and progress stay separate.
- **Dates from the award.** Use the award's real dates for the milestones. Reports to the funder follow them.
- **Each aim has a number.** "Understand urban heat" can't be tracked. "Papers submitted: 2" can.

## What if something goes wrong?

Most problems come down to one of these:

- **The projects aren't under the program:** you named a program the assistant can't see. Check you're on the program's team, and use its exact name.
- **A to-do isn't assigned:** the person isn't on that project's team yet. Add them, then ask again.
- **Too much at once:** ask for the projects and milestones first, and the to-dos later.

## Questions people ask

### What's the easiest way to do research grant management?

Put the grant in one program and give each work stream its own project. In Leantime the program shows all the work, milestones and hours together, while each team works in its own project.

### Can AI set up my grant project plan?

Yes. With Leantime, an AI assistant reads your grant summary and sets up the projects and milestones. It also adds the goals and first to-dos. You check the plan before anything is created.

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Set up a new grant after the award](/ai/set-up-a-new-grant/)
- [Turn your specific aims into milestones](/ai/specific-aims-to-milestones/)
- [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/)
- [Write a grant progress report from your program](/ai/grant-progress-report/)
- [Programs](/using-leantime/programs/)
- [Leantime for research and grants](/getting-started/research/)
