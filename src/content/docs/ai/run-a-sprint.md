---
title: "Plan a sprint and check it's on track"
description: "Plan a sprint with your AI assistant: create it, pick the to-dos, ask if it's on track mid-way, and carry open work into the next sprint."
head:
  - tag: title
    content: "Sprint planning with AI in Leantime: plan, check, carry over"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "VERSION_TBD"
alsoNeeds:
  - need: schedule
    for: "for a check every Monday"
    without: "ask for the check yourself"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Editor role or higher in the project"
  where:
    - "Your AI assistant"
    - "To-Dos, with the sprint chosen at the top"
  result: "A sprint with the right to-dos in it, a quick answer to whether it's on track, and the open work moved to the next one"
---

You can plan sprints with an AI assistant like Claude in Leantime. A sprint is a fixed stretch of time with the to-dos your team plans to finish. It's often two weeks long. The assistant sets it up and tells you mid-way if it's on track. At the end, it moves what's left to the next sprint. You decide what goes in.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime VERSION_TBD with the MCP Server plugin. On older versions, plan sprints [by hand](/using-leantime/sprints/).
:::

## How does it work?

Three moments in each sprint:

| When | You ask | The assistant |
| --- | --- | --- |
| Before it starts | Plan the sprint | Creates it and suggests to-dos. Moves them in once you say yes |
| Mid-way | Is it on track? | Compares what's still open with an even pace |
| At the end | Carry over | Creates the next sprint and moves the open to-dos into it |

## Step 1: Plan the sprint

Copy this into your assistant. Change the project, name and dates to yours:

```
Create a sprint in Website Redesign called "Sprint 1: launch prep",
from January 4 to January 15. Suggest which open to-dos fit, starting
with the ones due soonest. Don't move anything until I say yes.
```

The assistant creates the sprint and lists the to-dos it suggests:

> Created Sprint 1: launch prep (Jan 4 to Jan 15). These are due soonest:
> - Fix the checkout error in Safari (Chloe)
> - Draft the launch announcement email (Maya)
> - Write homepage copy (Ben)
> - Check with legal whether the cookie banner needs changes (Ben)
>
> Move these four into the sprint?

Take some out or add others. Then say yes. The to-dos move into the sprint. The rest stay in the **Backlog**.

Put the to-dos in before the first day. Leantime counts the sprint's size from its first day, so to-dos added later make it look behind.

## Step 2: Ask if it's on track

Mid-way, ask:

```
How is the current sprint in Website Redesign going? List what's
still open and who has it.
```

The assistant reads the sprint's progress and the open to-dos:

> Sprint 1: launch prep started with 8 to-dos. 6 are still open, where an even pace would have 4 open: behind.
> Still open: Fix the checkout error in Safari (Chloe), Write homepage copy (Ben), …

**On track** means the to-dos still open are about where a steady pace would have them. It's the same straight line as the **Sprint Burndown** report (see [How do I follow a sprint's progress?](/using-leantime/sprints/#how-do-i-follow-a-sprints-progress)).

Behind? Ask what to drop: "Which two open to-dos could wait?" Then move them back to the backlog.

## Step 3: Carry over what's left

On the last day, ask:

```
Sprint 1 ends today. Create Sprint 2 from January 18 to January 29,
then list the open to-dos from Sprint 1. Move them into Sprint 2
once I say yes.
```

Nothing moves on its own when a sprint ends. Open to-dos stay in the old sprint until you, or the assistant, move them.

Then look back with your team. See [Turn retro notes into a board and to-dos](/ai/retro-from-notes/).

## Can I change or delete a sprint?

Yes. Ask for it the same way:

- **Change the dates or the name:** "Move the end of Sprint 1 to January 22." The end can't be before the start.
- **Delete it:** "Delete Sprint 1." The assistant asks you first, because it can't be undone. The to-dos aren't deleted: they go back to the backlog.

## Make it a Monday habit

Set your assistant to ask "Is the current sprint on track?" every Monday morning. See [Run your assistant on a schedule](/ai/assistant-on-a-schedule/). Without a schedule, ask yourself at your weekly meeting.

## Can I do it without AI?

Yes. In Leantime, open the project's **To-Dos** and click the name at the top:

- **Create a sprint:** **Create Sprint**. See [How do I create a sprint?](/using-leantime/sprints/#how-do-i-create-a-sprint)
- **Move to-dos:** the **Table** view's **Sprint** column. See [How do I put to-dos in a sprint?](/using-leantime/sprints/#how-do-i-put-to-dos-in-a-sprint)
- **Check progress:** **Reports → Delivery Metrics → Sprint Burndown**.

## What if something goes wrong?

Most problems come down to one of these:

- **It says there's no daily snapshot yet:** Leantime records each sprint's progress once a day. A new sprint has no answer until its first night. On your own server, this needs Leantime's [cron job](/installation/scheduled-jobs-and-redis/#how-do-i-run-the-scheduled-jobs).
- **The sprint looks behind from day one:** to-dos went in after the first day. Plan before the sprint starts next time.
- **It can't change a sprint:** a **Program Sprint** belongs to the program. Change it in the program (see [Can projects in a program share sprints?](/using-leantime/programs/#can-projects-in-a-program-share-sprints)).
- **It can't create the sprint:** creating and changing sprints needs the Editor role or higher in the project.

## Questions people ask

### How do I know if a sprint is on track?

Compare the to-dos still open with a steady pace from the first day to the last. In Leantime, ask your assistant "Is the current sprint on track?" or open the **Sprint Burndown** report.

### Can AI do sprint planning?

Yes, with your say. An assistant connected to Leantime creates the sprint and suggests to-dos from your backlog. You choose what goes in, and it moves them.

### What happens to open to-dos when a sprint ends?

They stay in the old sprint. Move them to the next sprint, or back to the backlog, as in step 3.

## Related

- [Sprints](/using-leantime/sprints/)
- [Scrum](/knowledge-base/scrum/)
- [Retrospectives](/using-leantime/retrospectives/)
- [Turn retro notes into a board and to-dos](/ai/retro-from-notes/)
- [Plan a new feature with your AI assistant](/ai/plan-a-feature/)
- [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)
- [AI guides for Leantime](/ai/guides/)
- [Top agile project management tools](https://leantime.io/top-agile-project-management-tools/) on leantime.io
