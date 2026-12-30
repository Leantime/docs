---
title: "Keep your to-do list clear when AI agents work for you"
description: "AI agents add and finish work all day. Close each to-do when the work is done, and clear old ones out on your own rhythm: each milestone, sprint or week."
head:
  - tag: title
    content: "Keep your Leantime to-do list clear when AI agents work for you"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: recurring-tasks
    for: "for a clean-up to-do that repeats"
    without: "add the clean-up to-do again each time"
  - need: schedule
    for: "for a clean-up list sent on a schedule"
    without: "ask for the clean-up list yourself"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime as you, or a few minutes to do it by hand"
    - "The Editor role or higher in your projects"
    - "Leantime Cloud, or 3.19 with MCP Server 2.3.0, for the ready-made request"
  where:
    - "Leantime, in **My To-Dos** on **My Work**"
    - "Your assistant's chat, for the clean-up list"
  result: "A to-do list that shows the work that's really left, cleared out each time a stretch of work ends"
---

When AI agents work for you in Leantime, they add and finish to-dos all day. Some run overnight. Your list grows faster than you can read it. Two habits keep it clear:

- **Close each to-do when the work is done.** Not at the end of the day.
- **Clean up when a stretch of work ends.** Use the rhythm you already have: a milestone, a sprint or a week.

These tips work with any assistant connected to Leantime's MCP server, such as Claude, ChatGPT, Claude Code, Codex or Cursor. You can also do each step by hand. AI is there if you want it.

## When does a stretch of work end for you?

Start with this question. A clean-up works best at a moment you already stop and look back. Pick the row that fits you:

| You work in | Clean up | How |
| --- | --- | --- |
| Milestones or releases | On the milestone's end date | Give the milestone its real end date. Move what isn't done to the next milestone. |
| Sprints | When the sprint ends | Move what isn't done to the next sprint or back to the backlog. |
| Weeks | At the end of the week | Do it next to your [weekly summary](/ai/weekly-summary/). |
| Months, reports or grant periods | At the end of the period | Do it before you write the report. |
| No set rhythm | Once a week | Or when your list grows past a size you choose, like 100 open to-dos. |

Not sure? Start with once a week. You can change it any time.

## Who should own the work my agents do?

You choose. Either way, add the agent's tag. The tag shows which agent does the work (see [Give each AI agent its own to-do list](/ai/agent-todo-lists/)).

- **Assigned to you,** the person who runs the agents: the work shows in your **My To-Dos**. It counts as your work when it's done.
- **Unassigned:** your **My To-Dos** shows only the work you do yourself. You find the agent's work by its tag.

Keep agent work in the same projects as the rest of your work. Don't move it to a separate project to hide it. That hides the progress too.

## Why close a to-do as soon as the work is done?

Leantime records the day a to-do is finished when you set it to **Done**. If you close a week of work on Friday, all of it looks finished on Friday. Your progress and your reports then show the wrong days.

- **Work you did:** set it to **Done** when you finish it.
- **Work an agent did:** the agent sets it to **Waiting for Approval** with the result in a comment. Look at it and set it to **Done** then (see [Review the work](/ai/agent-todo-lists/#step-5-review-the-work)).
- **Work you finished and forgot to log:** tell your assistant. It adds the to-do as **Done** (see [Log your time and the work you already did](/ai/log-finished-work/)).

## What does a clean-up do?

It finds the to-dos that no longer show real work, and you decide what happens to each one. **Clear-out** is a ready-made request that does this with your assistant. It looks at the to-dos assigned to you and sorts them into four groups:

- **Unfinished:** still open in the milestone or sprint that ended.
- **Overdue:** the due date has passed and they aren't done.
- **Untouched:** open, but nothing has changed on them in 30 days or more.
- **Doubles:** two to-dos that look like the same work.

For each to-do, it suggests one of these:

- **Keep it with a new date:** the work still matters. It gets a due date you can keep.
- **Move it** to the next milestone or sprint.
- **Hand it to an agent:** it gets the agent's tag, so the agent picks it up. It stays assigned to you.
- **Archive it:** nobody needs it anymore. It leaves your lists and the board, but keeps its comments, files and time. You can bring it back.

Nothing changes until you answer. The assistant never deletes a to-do.

:::caution[Archived counts as Done]
Reports and milestone progress count **Archived** to-dos as finished. Archive a lot of work nobody did, and your progress looks better than it is. Changing **Counts as** for **Archived** doesn't help: archived to-dos then show in **My To-Dos** and the **Not Done** filter again. So archive what's finished or truly not needed. Keep the rest with a new date.
:::

## How do I ask for a clean-up?

Run **clear-out** when a stretch of work ends. Where you find it depends on your assistant:

- **Claude Code:** type `/mcp__leantime__clear-out`.
- **Other assistants:** it's in the prompt or attachment menu, under Leantime.

You can fill in two things, or leave them empty:

- **What just ended:** a milestone, a sprint or a period like "this month". Left empty, it uses the past week.
- **The project:** left empty, it looks at all your projects.

The assistant shows one numbered list, and waits:

> **Clear-out · Website launch · Monday Dec 28**
>
> **Unfinished** (1)
> 1. #174 Write homepage copy · In Progress → move to Content refresh
>
> **Overdue** (1)
> 2. #98 Fix the cookie banner · due Dec 18 → keep, new date
>
> **Untouched** (1)
> 3. #61 Try a new font · last changed Nov 3 → archive
>
> **Doubles** (1)
> 4. #120 and #133 Compress the photos → archive #133
>
> **Needs you** (1)
> - What date should #98 get?
>
> Change these? Reply yes, a group name with an action (like "Untouched: archive"), or the numbers to change.

Reply in plain words, like "Yes. #98 is due next Friday." If you correct something, it shows the list again. Then it makes the changes and tells you what changed.

## Can I type it myself?

Yes. If your assistant doesn't show ready-made requests, copy this. Change the project to yours:

```
Clear out my open Leantime to-dos in the project "Website Redesign".
Make one numbered list in three groups:
- Overdue: the due date has passed
- Untouched: nothing changed in the last 30 days
- Doubles: two to-dos for the same work
For each one, suggest: keep with a new date, hand to the agent
tagged "agent-site", or archive, with a few words on why.
Don't change anything until I answer.
When you hand one to an agent, replace any other agent's tag and
keep the other tags. If it's Blocked or Waiting for Approval, ask me
for the answer first. Add it as a comment, then set it to New.
```

- **One agent's tag per to-do.** With two agents' tags on it, both can pick it up. The ready-made request adds the new tag and keeps the others, so tell it which tag to take off.
- **Unassigned agent work isn't in the list.** Both requests look at your own to-dos. To include the rest, add: "Also look at to-dos tagged agent-site that nobody is assigned to."
- **A long list:** the assistant shows the 15 that matter most in each group and says how many more there are.

## How do I make the clean-up happen on time?

Tie it to the moment your stretch of work ends. Pick one:

- **A to-do for it:** add a to-do "Clean up my list". Make it due on the milestone's or sprint's end date. It shows up in **My To-Dos** with the rest of your work.
- **A repeating to-do:** for weeks or months, make that to-do repeat (see [How do I make a to-do repeat?](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)).
- **Your assistant on a schedule:** have it send you the clean-up list every Friday (see [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)). Nobody is there to answer, so it only sends the list. Reply when you read it.

Want one only when the list gets long? Add this to a daily schedule: "If I have more than 100 open to-dos, send me the clean-up list."

## Can I clean up without AI?

Yes. Open the project's **To-Dos** and switch to the **Table** view. Click **Filter**. Choose your name under **User** and **Not Done** under **Status**, then click **Search**. Check each to-do's due date to see what's overdue. Then work down the list:

![The To-Dos Table view in Leantime with the filter open: Maya Chen under User and Not Done under Status, with Filter and Search outlined](/_images/ai/leantime-ai-clear-list-filter.webp)

- To keep a to-do, give it a new due date.
- To hand it to an agent, add the agent's tag and remove another agent's tag. If it's **Blocked** or **Waiting for Approval**, write your answer or the changes you want in a comment first. Then set it back to **New**.
- To clear it, set its status to **Archived**.

To carry over a sprint, see [What happens when a sprint ends?](/using-leantime/sprints/#what-happens-when-a-sprint-ends) To see one milestone's to-dos, use **Filter → Milestone** (see [How do I add to-dos to a milestone?](/using-leantime/roadmap-planning/#how-do-i-add-to-dos-to-a-milestone)).

## How does this fit into a week with agents?

A clean-up is one step in a week of working with agents:

1. **Agents work on your list.** Each one picks up the to-dos with its tag (see [Give each AI agent its own to-do list](/ai/agent-todo-lists/)).
2. **In the morning,** see what happened overnight and what waits on you (see [Get a standup report every morning](/ai/standup-report/)).
3. **Hand off work and review it.** Agents leave to-dos for each other. They wait for you on approvals (see [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)).
4. **Close the day.** Match your to-dos to what you did (see [Start and close your workday](/ai/start-and-close-your-day/)).
5. **Keep your list clear.** Clean up when your stretch of work ends: this guide.
6. **Write the weekly summary** for your team (see [Get a weekly project summary](/ai/weekly-summary/)).

## What if something goes wrong?

Most problems come from a to-do archived by mistake or closed late.

- **The ready-made request isn't there:** it needs Leantime Cloud, or Leantime 3.19 with MCP Server 2.3.0. Reconnect the assistant after an update. Or [type it yourself](#can-i-type-it-myself).
- **A to-do was archived by mistake:** ask your assistant to restore it, with its number. It gets back the status it had. By hand, open the project's **To-Dos** in the **Table** view. Click **Filter**, choose **Archived** under **Status** and click **Search**. Set the to-do to another status.
- **The list is the same every week:** the to-dos you keep stay on it. Give each one a new due date, or tell the assistant to skip them next time.
- **My progress shows everything finished on one day:** the to-dos were closed late. From now on, set each one to **Done** when the work finishes.
- **The assistant doesn't find an agent's to-dos:** tags match whole. The tag `agent` doesn't match `agent-site`.

## Related

- [Keep your projects healthy when AI assistants work with you](/ai/healthy-projects-with-assistants/): rules for your assistant
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/)
- [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)
- [My Work dashboard](/using-leantime/my-work-dashboard/)
- [Sprints](/using-leantime/sprints/)
- [AI guides for Leantime](/ai/guides/): more guides
