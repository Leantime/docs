---
title: "Keep your to-do list tidy when AI assistants work with you"
description: "AI assistants add to-dos fast. Decide who owns them, close them when the work is done, tag them and tidy up weekly, so My ToDos shows only your work."
head:
  - tag: title
    content: "Keep your Leantime to-do list tidy when AI does the work"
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
    - "Leantime, in the **My ToDos** widget on **My Work**"
  result: "A to-do list that holds only work someone still has to do, and a weekly tidy-up that you approve"
---

AI assistants can add to-dos in Leantime faster than anyone closes them. Give your assistant a few rules: who owns what it adds, when to close it and how to tag it. Then tidy up once a week. Your **My ToDos** list keeps showing only the work you still have to do. A short list is also easier to read and quicker to load.

These tips work with any assistant connected to Leantime's MCP server, such as Claude, ChatGPT, Claude Code, Codex or Cursor.

## Who should own the to-dos an assistant adds?

Assign a to-do to the person who has to do something next. Every open to-do assigned to you shows in **My ToDos** on your [My Work dashboard](/using-leantime/my-work-dashboard/). If the assistant assigns everything to you, its notes and records fill your list too.

| The to-do is | Assign it to |
| --- | --- |
| Work you have to do | You |
| Work a teammate has to do | That teammate |
| Work the assistant does itself | Nobody. Tag it for the assistant instead. |
| A record of work that's already finished | Nobody, and add it as **Done** |

## When should the assistant close a to-do?

The assistant should set a to-do to **Done** as soon as the work is finished. An open to-do stays in someone's list, even when nothing is left to do. A to-do is not a good place to keep a record open.

- **Records of finished work:** the assistant adds them as **Done** straight away. That's how [Log your time and the work you already did](/ai/log-finished-work/) works.
- **Work you want to check first:** the assistant sets it to **Waiting for Approval**. You set it to **Done** after you look (see [Review the work](/ai/agent-todo-lists/#step-5-review-the-work)).

## How do I find everything one assistant added?

Give each assistant its own tag, like `assistant-claude` or `agent-docs`. The assistant adds its tag to every to-do it creates. Then ask your assistant for the to-dos with that tag, like "List the open to-dos tagged assistant-claude". With one tag per assistant, you can check or clean up one assistant's work in one go. [Give each AI agent its own to-do list](/ai/agent-todo-lists/) shows how to work with tags.

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant finds tagged to-dos across all your projects. On older versions, name the project too.

## What rules should I give my assistant?

Put these rules in your assistant's standing instructions, like a Claude project's instructions or `CLAUDE.md`. [Step 3: Set it up on your platform](/ai/agent-todo-lists/#step-3-set-it-up-on-your-platform) shows where. Change the tag to yours:

```
## Keeping my Leantime to-dos tidy

- Assign a to-do only to the person who has to do something next.
  Leave work you do yourself unassigned.
- When you finish the work on a to-do, set it to "Done". If I asked
  to review it first, set it to "Waiting for Approval".
- To record work you already did, add the to-do as "Done".
- Tag every to-do you add with "assistant-claude".
- Put the steps of one piece of work in subtasks of one to-do.
- Never delete a to-do. Suggest archiving it, and wait for my OK.
- When you check in, ask Leantime for what changed since your last
  check, not for every to-do.
```

## How do I tidy up my to-dos each week?

Ask your assistant to list your open to-dos that haven't changed in a while. It suggests what to do with each one, and you decide. It doesn't change anything until you answer:

```
List my open Leantime to-dos that haven't changed in 6 weeks.
For each one, suggest Done, Archive or Keep, with one line on why.
Don't change anything until I answer.
```

Reply with your choices, like "Archive 1 to 12, set 14 to Done, keep the rest". The assistant makes the changes.

Archive a to-do when nobody needs it anymore. Archived to-dos leave your lists and the board, but nothing is lost. Their comments, files and logged time stay. To bring one back, set it to any other status (see [How do I archive a to-do?](/using-leantime/task-management/#how-do-i-archive-a-to-do)).

Finding to-dos by when they last changed needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0.

:::tip[Every Monday]
Put the request on a schedule (see [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)). Nobody is there to answer, so have it only send you the list. Reply when you read it.
:::

## How should an assistant check in?

An assistant should ask what changed, not read every to-do each time. Ask things like these:

- "What changed in my projects since yesterday?"
- "How many to-dos are in progress, and which ones changed this week?"

Leantime answers these with a short summary. That's quicker than a list of every to-do, and it puts less load on your Leantime. Put the same rule in your assistant's standing instructions, so scheduled runs follow it too.

## How do I see one project in My ToDos?

Click the filter button at the top of **My ToDos** and choose the project. Choose **All Projects** to see everything again. To group the list by **Project**, use the group button next to it. See [Where do I see all my to-dos in Leantime?](/using-leantime/my-work-dashboard/#where-do-i-see-all-my-to-dos-in-leantime)

## When should steps be subtasks?

Use subtasks when several steps make up one piece of work. The to-do shows once in **My ToDos**, and its steps fold under it. Ten separate to-dos for one piece of work make ten lines in your list. Ask your assistant: "Add this as one to-do, with each step as a subtask." To add subtasks yourself, see [How do I break a to-do into subtasks?](/using-leantime/task-management/#how-do-i-break-a-to-do-into-subtasks)

## What if something goes wrong?

Most problems come from a to-do archived by mistake or a rule the assistant didn't read.

- **A to-do was archived by mistake:** open the project's **To-Dos** in the **Table** view. Click **Filter**, choose **Archived** under **Status** and click **Search**. Set the to-do to another status.
- **The assistant can't find its to-dos by tag:** tags match whole. The tag `agent` doesn't match `agent-done`. Check the spelling in the rules.
- **The assistant doesn't follow the rules:** check that they're in its standing instructions, not only in one chat. See [Getting good results](/installation/leantime-mcp/#getting-good-results).

## Related

- [Give each AI agent its own to-do list](/ai/agent-todo-lists/): one tag per agent
- [Log your time and the work you already did](/ai/log-finished-work/): records added as Done
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [My Work dashboard](/using-leantime/my-work-dashboard/)
- [To-dos in Leantime](/using-leantime/task-management/)
- [AI guides for Leantime](/ai/guides/): more guides
