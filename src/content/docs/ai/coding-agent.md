---
title: "Hand to-dos to a coding agent"
description: "Tag Leantime to-dos for a coding agent like Claude Code: it plans, does the work, links the pull request and hands each to-do back for your review."
head:
  - tag: title
    content: "Hand Leantime to-dos to an AI coding agent"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: coding-agent
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "Leantime connected to your coding agent"
    - "A Leantime project with to-dos, and the repository the work is in"
  result: "To-dos worked on by the agent, with its plan, result and pull request link in the comments, waiting for your review"
---

A coding agent like Claude Code can work through to-dos in Leantime. You tag the to-dos you want it to do with `agent`. The agent finds them and comments with its plan. It does the work, then comments with the result and a link to the pull request. It moves the to-do to **Waiting for Approval** for you to review. The to-do stays assigned to the person who's responsible for it. The tags show where each one is. That's the whole coding agent workflow: you tag, it works, you review.

Running several agents, or one that isn't a coding agent, like Claude or ChatGPT in the chat or on a schedule? See [Give each AI agent its own to-do list](/ai/agent-todo-lists/).

## How the hand-off works

Tags work like labels in an inbox. Anyone on the project can add one, and everyone sees them. They don't change who the to-do belongs to.

| Tag | Means | Who sets it |
| --- | --- | --- |
| `agent` | Ready for the agent | You, or anyone on the team |
| `agent-done` | The agent finished. Waiting for review | The agent |
| `agent-question` | The agent needs an answer before it can go on | The agent |

Tell the team about the tags the way you'd tell them about any other way of working: in your next meeting, or in the project's description.

## Step 1: Write to-dos the agent can do

The agent only knows what's in the to-do. Write it the way you would for a new colleague:

- **The title says what to do:** "Add alt text to the product images", not "Images".
- **The description says when it's done:** "Done when every product image has alt text and the accessibility check passes."
- **Add the `agent` tag** in the to-do's **Tags** field.

Start with small, clear to-dos. You can always tag more once you've seen how the agent handles them.

## Step 2: Give the agent its rules

Put the rules where the agent reads them every time. For Claude Code, that's the `CLAUDE.md` file in your repository. Adjust the project name and statuses to yours:

```
## Leantime to-dos

You pick up work from the Leantime project "Website Redesign".

1. Find the open to-dos tagged exactly "agent" (not "agent-done" or
   "agent-question"). Work on one at a time, oldest first.
2. Read the to-do's description and all its comments before you start.
3. Set it to "In Progress", and add a comment with your plan.
4. Do the work on a new branch, and open a pull request.
5. Add a comment with what you changed, how you checked it, and the
   pull request link.
6. Set the to-do to "Waiting for Approval". Replace the "agent" tag
   with "agent-done", and keep the to-do's other tags.
7. If something is unclear, add a comment with your question, replace
   "agent" with "agent-question", and go on to the next to-do.

Don't change who a to-do is assigned to.
Start every comment with "Claude:".
```

Why some of these rules matter:

- **"Exactly agent."** So the agent skips to-dos it already finished (`agent-done`) or has a question on (`agent-question`). On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, tags already match whole, so `agent` never finds `agent-done`. The rule still helps on older versions.
- **"Start every comment with Claude:"** The agent signs in as you, so its comments show your name. The prefix tells the team which comments the agent wrote.
- **"Keep the to-do's other tags."** So tags someone else added, like `accessibility`, stay on the to-do. On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the agent swaps one tag and leaves the others as they are.
- **"Waiting for Approval."** You review the pull request before the to-do counts as done. Rather let the agent close its own to-dos? Change "Waiting for Approval" to "Done" in the rules.

## Step 3: Start the agent

Open Claude Code in the repository and ask:

```
Work through the Leantime to-dos tagged agent.
```

The agent lists the to-dos it found and starts on the first one. Leantime doesn't start the agent by itself. It works when you, or your automation, start it.

## What you see in Leantime

When the agent is done with a to-do, it's in **Waiting for Approval**, still assigned to the same person, tagged `agent-done`:

![A Leantime to-do after the coding agent: Waiting for Approval, still assigned to the same person, tagged agent-done](/_images/ai/leantime-ai-coding-agent-todo.webp)

Its comments have the agent's plan, and its result with the pull request link, each starting with "Claude:":

![The agent's two comments on the to-do: its plan, then the result with the pull request link](/_images/ai/leantime-ai-coding-agent-comments.webp)

## Step 4: Review the work

Open the project's to-dos and look at **Waiting for Approval**, or ask your assistant "Which to-dos are tagged agent-done?". For each one, read the agent's comment and review the pull request.

- **It's good:** merge the pull request, set the to-do to **Done**, and remove the `agent-done` tag.
- **It needs changes:** add a comment saying what to change, and replace `agent-done` with `agent` again. The next time you start the agent, it reads your comment before it goes on.
- **It asked a question** (`agent-question`): answer in a comment, and replace `agent-question` with `agent`.

## Good to know

- **The agent works as you.** It sees and changes what your account can. The to-do's history shows your name. To give the agent its own account and name instead, see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member).
- **Statuses differ per project.** If your project calls it "Review" instead of "Waiting for Approval", change the rules to match.
- **Other coding agents** like Cursor, VS Code with GitHub Copilot or Codex connect with a token (see [Step 3: Connect your AI assistant](/installation/leantime-mcp/#step-3-connect-your-ai-assistant)). Put the same rules in their instructions file.
- **Start small.** One or two tagged to-dos at a time are easier to review than ten.
- **Work people push themselves** can be linked too. A CI step comments the pull request on the to-do (see [Link commits and pull requests to to-dos](/api/link-commits/)).

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [To-dos](/using-leantime/task-management/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/)
- [MCP server: connect your own assistant](/installation/leantime-mcp/)
