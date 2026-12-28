---
title: "Keep your projects healthy when AI assistants work with you"
description: "AI assistants add to-dos fast. Decide who owns them, review their work before it counts as done, tag it and tidy up each week to keep projects healthy."
head:
  - tag: title
    content: "Keep Leantime projects healthy when you work with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant or agent connected to Leantime"
  where:
    - "Your assistant's standing instructions, for its rules"
    - "Leantime, in the **My To-Dos** widget on **My Work**"
  result: "Projects where every open to-do is work someone still has to do, and a weekly tidy-up that you approve"
---

AI assistants can add to-dos in Leantime faster than anyone closes them. A healthy project shows what's left to do, who does it and what's stuck. Give your assistant a few rules: who owns what it adds, who decides it's done and how to tag it. Then tidy up once a week. Your projects and your **My To-Dos** list keep showing the work that's really left.

These tips work with any assistant connected to Leantime's MCP server, such as Claude, ChatGPT, Claude Code, Codex or Cursor.

## Who should own the to-dos an assistant adds?

Assign a to-do to the person who has to do something next. Every open to-do assigned to you shows in **My To-Dos** on your [My Work dashboard](/using-leantime/my-work-dashboard/). For work the assistant does itself, you choose. Assigned to you, it shows in your list and counts as your work when it's done. Unassigned, your list shows only what you do yourself. Either way, its tag shows which assistant does it.

| The to-do is | Assign it to |
| --- | --- |
| Work you have to do | You |
| Work a teammate has to do | That teammate |
| Work the assistant does itself | You, or nobody. Either way, add the assistant's tag. |
| A record of work that's already finished | You, and add it as **Done** |

## Who decides a to-do is done?

You do. When the assistant finishes a to-do, it sets it to **Waiting for Approval**. The result goes in a comment. You look, then set it to **Done** (see [Review the work](/ai/agent-todo-lists/#step-5-review-the-work)). Don't leave finished work open. An open to-do says there's still work to do, so it makes the project look further behind than it is.

- **Work you already finished:** tell the assistant what you did. It can add the to-do as **Done** straight away. You did the work, so it's your call. That's how [Log your time and the work you already did](/ai/log-finished-work/) works.
- **Want the assistant to close its own to-dos?** Change "Waiting for Approval" to "Done" in its rules. Do this only for work you don't need to check.

## How do I find everything one assistant added?

Give each assistant its own tag, like `assistant-claude` or `agent-docs`. The assistant adds its tag to every to-do it creates. To see them in one project, open its **To-Dos** and click **Filter**. Type the tag as the **Search Term** and click **Search** (see [How do I find everything with a tag?](/using-leantime/tags/#how-do-i-find-everything-with-a-tag)). For all your projects at once, ask your assistant: "List the open to-dos tagged assistant-claude." With one tag per assistant, you can check or clean up one assistant's work in one go. [Give each AI agent its own to-do list](/ai/agent-todo-lists/) shows how to work with tags.

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant finds tagged to-dos across all your projects. A search returns 20 to-dos unless the assistant asks for more. On older versions, name the project too.

## What rules should I give my assistant?

Put these rules in your assistant's standing instructions, like a Claude project's instructions or `CLAUDE.md`. [Step 3: Set it up on your platform](/ai/agent-todo-lists/#step-3-set-it-up-on-your-platform) shows where. Change the tag to yours. If your project renamed its statuses, like **Review** instead of **Waiting for Approval**, use your names:

```
## Keeping my Leantime to-dos tidy

- Assign a to-do to the person who has to do something next.
  Assign work you do yourself to me, with your tag.
  (To keep it off my list, write: leave it unassigned.)
- When you finish the work on a to-do, set it to "Waiting for
  Approval" and put the result in a comment. I set it to "Done".
- When I tell you about work I already finished, add it as "Done".
- Tag every to-do you add with "assistant-claude".
- Put the steps of one piece of work in subtasks of one to-do.
- Never delete a to-do. Suggest archiving it, and wait for my OK.
- When you check in, ask Leantime for what changed since your last
  check, not for every to-do.
```

## How do I tidy up my to-dos each week?

Once a week is a good start. For a clean-up at the end of each milestone, sprint or month, with stale, overdue and duplicate to-dos in one list, see [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/).

Ask your assistant to list your open to-dos that haven't changed in a while. It suggests what to do with each one, and you decide. It doesn't change anything until you answer:

```
List my open Leantime to-dos that haven't changed in 6 weeks.
For each one, suggest Done, Archive or Keep, with one line on why.
Don't change anything until I answer.
```

Reply with your choices, like "Archive 1 to 12, set 14 to Done, keep the rest". The assistant makes the changes.

A search returns 20 to-dos unless the assistant asks for more. With a long backlog, add "Look at up to 50" to the request. To-dos you set to Done or archive drop off the next list. The ones you keep stay on it, so tell the assistant to skip them next time.

Archive a to-do when nobody needs it anymore. Archived to-dos leave your lists and the board, but nothing is lost. Their comments, files and logged time stay. To bring one back, set it to any other status (see [How do I archive a to-do?](/using-leantime/task-management/#how-do-i-archive-a-to-do)).

Finding to-dos by when they last changed needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0.

:::tip[Every Monday]
Put the request on a schedule (see [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)). Nobody is there to answer, so have it only send you the list. Reply when you read it.
:::

## How should an assistant check in?

An assistant should ask what changed, not read every to-do each time. Ask things like these:

- "What changed in my projects since yesterday?"
- "How many to-dos are in progress, and which ones changed this week?"

Leantime answers these with a short summary: what moved, what's stuck and what's waiting on you. A list of every to-do hides that in the details. Put the same rule in your assistant's standing instructions, so scheduled runs follow it too.

<span id="how-do-i-see-one-project-in-my-todos"></span>

## How do I see one project in My To-Dos?

Click the filter button at the top of **My To-Dos** and choose the project. Choose **All Projects** to see everything again. To group the list by **Project**, use the group button next to it. See [Where do I see all my to-dos in Leantime?](/using-leantime/my-work-dashboard/#where-do-i-see-all-my-to-dos-in-leantime)

## When should steps be subtasks?

Use subtasks when several steps make up one piece of work. The work stays together as one to-do, with its steps on it. Ten separate to-dos for one piece of work look like ten pieces of work. Ask your assistant: "Add this as one to-do, with each step as a subtask." To add subtasks yourself, see [How do I break a to-do into subtasks?](/using-leantime/task-management/#how-do-i-break-a-to-do-into-subtasks)

In **My To-Dos**, subtasks fold under their to-do when it's in your list too, in the same group. Group by **Project** to keep them together. Grouped by **Due Dates** or **Priority**, a subtask with a different date or priority shows on its own line. So does a subtask whose to-do isn't assigned to you or is already Done.

## What if something goes wrong?

Most problems come from a to-do archived by mistake or a rule the assistant didn't read.

- **A to-do was archived by mistake:** open the project's **To-Dos** in the **Table** view. Click **Filter**, choose **Archived** under **Status** and click **Search**. Set the to-do to another status.
- **The assistant can't find its to-dos by tag:** tags match whole. The tag `agent` doesn't match `agent-done`. Check the spelling in the rules.
- **The assistant doesn't follow the rules:** check that they're in its standing instructions, not only in one chat. See [Getting good results](/installation/leantime-mcp/#getting-good-results).

## Related

- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): a clean-up on your own rhythm
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/): one tag per agent
- [Log your time and the work you already did](/ai/log-finished-work/): records added as Done
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [My Work dashboard](/using-leantime/my-work-dashboard/)
- [To-dos in Leantime](/using-leantime/task-management/)
- [AI guides for Leantime](/ai/guides/): more guides
