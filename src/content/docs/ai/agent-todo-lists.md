---
title: "Give each AI agent its own to-do list"
description: "Tag Leantime to-dos for each AI agent, and Claude, ChatGPT, Codex, Cursor or Copilot works through them in your order and hands the work back for review."
head:
  - tag: title
    content: "Give each AI agent its own to-do list in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "An AI assistant or agent connected to Leantime"
    - "A project with to-dos you can tag"
  where:
    - "Leantime, in each to-do's **Tags** field"
    - "Your agent's standing instructions, for its rules"
  result: "Tagged to-dos worked through in order, each with the agent's plan and result in its comments, waiting for your review"
---

Tag to-dos for an AI agent, and it works through them in Leantime. It finds the to-dos with its tag, chooses the order, comments as it goes, and hands the finished work back to you for review. With one tag per agent, several agents can work in the same projects without taking each other's work. It's a simple way to manage AI agents next to your own work. It works with any assistant connected to Leantime's MCP server, such as Claude, ChatGPT, Claude Code, Codex, Cursor, VS Code with GitHub Copilot or Windsurf.

For a coding agent that works in a code repository and opens pull requests, see [Hand to-dos to a coding agent](/ai/coding-agent/). It uses the same idea, with the steps for branches and reviews.

## How does it work?

**Each agent has its own tag.** Use one tag per agent, like `agent-site` for the agent that works on the website, and `agent-docs` for the one that writes help articles. An agent only picks up to-dos with its tag. You hand work to an agent by tagging it.

**The status shows where each to-do is:**

| Status | Means |
| --- | --- |
| **New** | Ready for the agent |
| **In Progress** | The agent is working on it |
| **Waiting for Approval** | The agent is done: the result is in a comment, for you to review |
| **Blocked** | The agent needs something from you: its question is in a comment |

On the Kanban board, filtered by the agent's tag, you see each to-do move across:

![A Leantime Kanban board filtered by the agent-site tag after a run: two to-dos Blocked and two Waiting for Approval](/_images/ai/leantime-ai-agent-kanban.webp)

**The agent works in order.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, Leantime gives the agent its to-dos in order. To-dos in a milestone that's in progress come first. Then come to-dos already In Progress, then the rest. Within each group, the most urgent come first: by priority, size and due date. Blocked to-dos come last, and to-dos planned for a later day wait until that day. On older versions, the agent sorts them itself: by priority, then due date. Either way, it skips anything Blocked or Waiting for Approval.

## Step 1: Tag the to-dos

The agent only knows what's in the to-do. Write it the way you would for a new colleague:

- **The title says what to do:** "Write the text for the 404 page", not "404".
- **The description says when it's done,** and holds what the agent needs, like notes, links or examples.
- **Add the agent's tag** in the to-do's **Tags** field. Set the priority and due date you want it to follow.
- **Assign it to yourself, or leave it unassigned.** The tag says which agent does the work. Assigned to you, it shows in your **My To-Dos** and counts as your work when it's done. Unassigned, your list shows only your own work.

![A to-do's fields in Leantime: Status New, Priority High, assigned to Ada, and the agent-docs tag](/_images/ai/leantime-ai-agent-todo-tags.webp)

## Step 2: Give the agent its rules

Rules are what the agent should do every time. Put them where your platform keeps standing instructions (see [Step 3](#step-3-set-it-up-on-your-platform)). Change the tag, the project and the statuses to yours:

```
## Leantime to-dos

You are the agent for the tag "agent-site" in the Leantime project
"Website Redesign".

Finding your to-dos:
- Your to-dos are the open ones tagged "agent-site". Leave every
  other to-do alone.
- Skip the ones that are "Blocked" or "Waiting for Approval".
- Start with the most urgent.

Working on a to-do:
1. Read its description and all its comments first.
2. Set it to "In Progress", and add a comment with your plan.
3. Do the work. Put the result in a comment: the text, a summary,
   or a link.
4. Set it to "Waiting for Approval".
5. If you can't do it, or something is unclear, add a comment with
   your question, set it to "Blocked", and go on to the next one.

Don't change who a to-do is assigned to, its tags or its description.
Start every comment with "Claude:".
```

Why some of these rules matter:

- **"Start every comment with Claude:"** The agent signs in as you, so its comments show your name. Use the agent's name, so the team can tell its comments apart.
- **"Don't change its tags or its description."** Comments keep the agent's work separate from what you and your team wrote.
- **"Waiting for Approval."** You look at the work before it counts as done. Rather let the agent close its own to-dos? Change "Waiting for Approval" to "Done" in the rules.

## Step 3: Set it up on your platform

> These platforms change often. The table follows each vendor's documentation as of 30 November 2026. The Leantime side was tested.

Connect the platform to Leantime first (see [Step 3: Connect your AI assistant](/installation/leantime-mcp/#step-3-connect-your-ai-assistant)). Then put the rules where it reads them every time:

| Platform | Put the rules in | Run it on a schedule |
| --- | --- | --- |
| **Claude Code** | `CLAUDE.md` in the repository, or `~/.claude/CLAUDE.md` for all your projects | Scheduled tasks, with `/schedule` or at claude.ai/code/routines |
| **Claude** (web and Desktop) | A project's instructions, then chat in that project | **Scheduled** tasks |
| **ChatGPT** | **Project settings → Instructions**, then chat in that project | Not with a custom MCP server yet: start it yourself |
| **Codex** | `AGENTS.md` in the repository | `codex exec` from a scheduled job, or **Scheduled** in the ChatGPT desktop app |
| **Cursor** (now Grok Build) | `.cursor/rules/`, or `AGENTS.md` | **Automations**, which run cloud agents |
| **VS Code with GitHub Copilot** | `.github/copilot-instructions.md`, or `AGENTS.md` | **Copilot automations** in the repository |
| **Windsurf** (now Devin Desktop) | `.devin/rules/`, or `AGENTS.md` | **Automations** in Devin |

Before you put an agent on a schedule:

- **Most scheduled runs happen in the platform's cloud, not on your computer.** They use the Leantime connection set up there: a connector on claude.ai, the MCP settings at cursor.com/agents, the repository's Copilot MCP settings, or **Customize → MCPs** in Devin. A connection you added only on your computer, like with `claude mcp add`, isn't there. For these, Leantime has to be reachable from the internet over HTTPS. For Claude, it also has to be on the standard port 443.
- **A job on your own computer**, like `codex exec` from cron, uses your computer's MCP settings. Leantime only has to be reachable from that computer.
- **Copilot automations can't sign in to Leantime:** give them a token in the MCP settings (see [Step 2: Create a token](/installation/leantime-mcp/#step-2-create-a-token)).
- **Use the "Let it run" request** below as the scheduled task's instructions. Nobody is there to answer "Plan, then wait".

## Step 4: Start it

Choose how much the agent does on its own.

### Plan, then wait

The agent lists what it would do, and does nothing until you agree. Use this when you start, or when the list holds work you want to check first:

```
Check your Leantime to-dos. List them in the order you'd work on
them, with one line on what you'd do for each, and the ones you'd
skip and why. Then wait for my OK. I may change the order or take
some out.
```

The answer looks like this:

> 1. **#2177 Write the text for the 404 page** (High, due 3 December): write a short text with links to the home page and the menu.
> 2. **#2178 Check that every page title is under 60 characters** (Medium, due 10 December): list the long titles with a shorter one for each.
> 3. **#2180 Summarize the notes from the user tests** (Low): five points on what people struggled with most.
>
> Skipped: #2179, because it's Blocked.

Reply with "go ahead", or with changes like "skip #2178, do the rest".

### Let it run

The agent works through the list on its own. When a to-do needs you, it asks in a comment, sets it to Blocked and goes on to the next one. Use this for an agent on a schedule, or once you trust how it handles the work:

```
Work through your Leantime to-dos, one at a time, following your
rules. Stop when none are left, or after five, and tell me what you
did, what's waiting for approval, and what's blocked.
```

## What you see in Leantime

After a run, the project's to-dos show where each one is. Here, the agent finished two to-dos, asked a question on one, and left the other agent's to-do alone:

![Leantime to-dos after an AI agent's run: two Waiting for Approval, two Blocked, and one tagged agent-docs still New](/_images/ai/leantime-ai-agent-todo-list.webp)

Each to-do has the agent's plan and its result in the comments:

![The agent's two comments on a to-do: its plan, then a five-point summary, ready for review](/_images/ai/leantime-ai-agent-comments.webp)

## Step 5: Review the work

Open the project's to-dos and look at **Waiting for Approval** and **Blocked**, or ask your assistant "Which agent-site to-dos are waiting for approval or blocked?".

- **It's good:** set the to-do to **Done**.
- **It needs changes:** add a comment saying what to change, and set it back to **New**. The next time the agent runs, it reads your comment first.
- **The agent asked a question:** answer in a comment, and set it back to **New**.

![The agent's question on a Blocked to-do: it can't open the website, and asks for the page titles in a comment](/_images/ai/leantime-ai-agent-question.webp)

## Good to know

- **Tags match whole.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the agent finds its to-dos by tag across your projects. The tag `agent` doesn't match `agent-done`. A search returns 20 to-dos unless the agent asks for more. With many to-dos, name the project or ask for more. On older versions, name the project: the agent reads its open to-dos and keeps the ones with its tag.
- **The agent works as you.** It sees and changes what your account can. The to-dos' history shows your name. To give an agent its own name, connect it with its own Leantime user (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)). That user counts like any other: toward your Leantime Cloud plan and your plugin licenses.
- **Running several agents at once?** Give each one its own name: its own user, or the agent's name at the start of each comment, as in the rules above. Have each agent clean up only what it created, never "everything since" a point in time. Another agent may have added things in between.
- **One tag, one agent.** Setting a to-do to In Progress tells other agents it's taken, but it doesn't lock it. Two agents with the same tag can both start on the same to-do. The last change wins. Keep each agent's tag its own.
- **Statuses differ per project.** If your project calls it "Review" instead of "Waiting for Approval", change the rules to match.
- **Start small.** Two or three tagged to-dos are easier to review than twenty.

## Related

- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/): agents leave work for each other
- [Keep a decision log your AI assistant can read](/ai/decision-log/): agents read and write the why
- [Hand to-dos to a coding agent](/ai/coding-agent/)
- [Keep your projects healthy when AI assistants work with you](/ai/healthy-projects-with-assistants/): who owns what agents add, and a weekly tidy-up
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): close work when it's done, and clean up on your own rhythm
- [AI guides for Leantime](/ai/guides/): more guides
- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)
- [MCP server: connect your own assistant](/installation/leantime-mcp/)
