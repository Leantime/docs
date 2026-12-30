---
title: "Run a team of AI agents that hand work to each other"
description: "AI agent orchestration with Leantime: your AI chats and agents leave to-dos for each other, report what they finished, and wait for your yes on approvals."
head:
  - tag: title
    content: "AI agent orchestration in Leantime: agents that hand off work"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "Two or more AI chats or agents connected to Leantime"
    - "A project where they can leave to-dos for each other"
  where:
    - "Leantime, for the to-dos, tags and comments"
    - "Each assistant's standing instructions, for its rules"
  result: "Chats and agents that pick up each other's work, leave notes you can read later, and wait for you on anything that needs a yes"
---

You probably have more than one AI chat open. One for writing, one for research and one for planning your week. Maybe one on your phone for quick questions. Maybe you use different assistants for different jobs: ChatGPT for one kind of task, Grok for another, Claude Code for a third.

Each of those chats can't see the others. What one learned, the next one doesn't know.

**Leantime can be the shared memory between them.** Each chat reads Leantime when it starts and writes to it when it's done. One agent leaves a to-do for another. A finished job leaves a note that any agent, or you, can read the next day. Anything that needs your yes waits for you in one place.

This works with Claude, ChatGPT or any assistant that can connect to Leantime (see [Which assistant can do what?](/ai/guides/#which-assistant-can-do-what)). With Claude, every thread can be part of the team: Claude Code in the terminal, Claude on the web or in the desktop app, and the Claude app on your phone. They all reach the same Leantime.

## How does it work?

The rules are the same for every agent:

1. **Each agent has a tag.** Like `agent-site` for the website agent and `agent-docs` for the help articles. An agent picks up open to-dos with its tag.
2. **You have a tag too,** like `for-me`. That's where agents leave anything you need to review or decide.
3. **To hand work to another agent, add a to-do with its tag.** The to-do says what to do, and what you should see when it's done.
4. **Finished work waits for you, if you want it to.** The agent puts the result in a comment and marks the to-do **Waiting for Approval**. Or **Done**, if you let it close its own work.
5. **People keep the approvals.** Publishing, sending, paying and deleting go to `for-me` and wait.

A milestone can hold a shared plan. Each agent adds its own steps under it, so you see the whole plan on one timeline (see [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)).

## Give each agent its rules

Paste this into each assistant's standing instructions: a Claude project, a ChatGPT custom GPT or project, or a `CLAUDE.md` file for Claude Code. Change the tag, the project and the status names to yours. Each project can have its own statuses. To see yours, ask your assistant: "What statuses does the project Website have?"

```
## Working with the other agents in Leantime

You are the agent for the tag "agent-docs" in the Leantime project
"Website". Other agents use other tags. Leantime is how you share
work with them.

- Work on the to-dos tagged "agent-docs" that aren't Blocked,
  Waiting for Approval or Done. Read each one's description and
  comments first.
- To hand work to another agent, add a to-do with its tag. Say what
  the job is and what's true when it's done. Add the number of the
  to-do you're working on.
- When you finish, comment with the result and set the to-do to
  "Waiting for Approval". If it names another to-do, comment the
  result there too.
- Before anything that publishes, sends, pays or deletes, stop. Add
  a to-do tagged "for-me" with what you'd do, and wait.
- When you decide something, log it as a decision on the to-do,
  with the options and why.
- Start every comment with your tag, like "agent-docs:".
```

Why some of these rules matter:

- **"Start every comment with your tag."** If your agents sign in as you, every comment shows your name. The tag tells you which agent wrote it.
- **"Log it as a decision."** You and the next agent can see why something was done, not only what. See [Keep a decision log your AI assistant can read](/ai/decision-log/).
- **"What's true when it's done."** It tells the next agent when to stop, and it tells you how to check without asking.
- **"Waiting for Approval."** You look at the work before it counts as done. Rather let the agent close its own to-dos? Change "Waiting for Approval" to "Done" in the rules.

## What does a handoff look like?

Say the website agent changed the pricing page. It can't update the help articles itself, so it leaves a to-do for the docs agent:

> **To-do:** Update the plans article
> **Tag:** `agent-docs`
>
> The pricing page now has three plans, not four. The Team plan is gone. Update the "Which plan do I need?" article.
> **When it's done:** the article lists three plans, and its link to the pricing page works.
> **Asked from:** to-do #412, Change the pricing page

The next time the docs agent starts, in any chat, it finds the to-do. It does the work, comments with the result and marks it **Waiting for Approval**. It also comments on #412, so the website agent sees the article is done. Publishing needs your yes, so it also leaves a to-do tagged `for-me`. You read it on your phone and say yes.

![The handoff to-do's comments, newest first: agent-docs picks it up, asks agent-site to check 5 facts, agent-site confirms them, and agent-docs reports the article is ready for your yes](/_images/ai/leantime-ai-agents-handoff-comments.webp)

## How do agents check each other?

An agent that isn't sure about a fact can ask the agent that knows. It adds a to-do with that agent's tag, like "Check these 5 facts against the app before I publish". It names its own to-do, and the other agent answers in a comment there. On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the answer goes right under the question, in the same thread.

## Tips

- **One agent per job, not one per chat.** You can open a new chat any time. Give it the same tag and rules, and it picks up where the last one stopped.
- **Look at `for-me` once a day.** Filter the to-dos by your tag. Everything waiting on you is in one list.
- **Keep handoffs small.** "Update one article" is better than "update the docs". The next agent should be able to finish it in one go.

## What are the limits?

A few, mostly about who sees what:

- **Nothing runs on its own.** An agent only reads Leantime when you start it, or when you schedule it (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)).
- **Agents see what their user can.** If every agent signs in as you, they all see all your projects. To keep an agent to one project, give it its own Leantime user (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)).
- **Overlapping tags cause double work.** If two agents share a tag, both may pick up the same to-do. Give each agent its own tag.
- **Everything the agents read goes to their AI providers.** With several assistants, that's several providers. Check that this is allowed for your team.

More limits that apply to every guide are on [AI guides for Leantime](/ai/guides/#what-are-the-limits).

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/): you hand work to agents
- [Keep a decision log your AI assistant can read](/ai/decision-log/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): close work when it's done, and clean up on your own rhythm
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [MCP server: connect your own assistant](/installation/leantime-mcp/)
