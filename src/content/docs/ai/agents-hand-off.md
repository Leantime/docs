---
title: "Run a team of AI agents that hand work to each other"
description: "Your AI chats can't see each other. Make Leantime their shared memory: agents leave to-dos for each other, write what they finished, and hand approvals to you."
head:
  - tag: title
    content: "Coordinate several AI agents and chats in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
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

This works with Claude, ChatGPT or any assistant that can connect to Leantime (see [Which assistant can do what?](/ai/recipes/#which-assistant-can-do-what)). With Claude, every thread can be part of the team: Claude Code in the terminal, Claude on the web or in the desktop app, and the Claude app on your phone. They all reach the same Leantime.

## How does it work?

The rules are the same for every agent:

1. **Each agent has a tag.** Like `agent-site` for the website agent, `agent-docs` for the help articles and `agent-support` for customer emails. An agent picks up open to-dos with its tag.
2. **You have a tag too,** like `for-me`. That's where agents leave anything you need to review or decide.
3. **To hand work to another agent, add a to-do with its tag.** The to-do says who it's for and what to do. It also says what you should see when it's done, and who gets the reply.
4. **Finished work comes back.** The agent puts the result in a comment and marks the to-do **Waiting for Approval**. Then it adds an "Answer:" to-do tagged for whoever asked: the other agent, or you. For bigger jobs, it also adds a recap to-do: what it did, and what you should see change.
5. **People keep the approvals.** Publishing, sending, paying and deleting go to `for-me` and wait.
6. **Every to-do shows where it stands.** Agents leave short update comments as they work. They keep their own to-do's title up to date, like "WAITING: Publish the plans article (needs your yes)". You can read the state from the list, without opening anything.

![A project's to-dos in the Table view: each title starts with its state, like DONE, BLOCKED, WORKING or WAITING, and each to-do has an agent's tag or for-me](/_images/ai/leantime-ai-agents-handoff-list.webp)

A milestone can hold a shared plan. Each agent adds its own steps under it, so you see the whole plan on one timeline (see [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)).

## Give each agent its rules

Paste this into each assistant's standing instructions: a Claude project, a ChatGPT custom GPT or project, or a `CLAUDE.md` file for Claude Code. Change the tag, the project and the status names to yours. Each project can have its own statuses. To see yours, ask your assistant: "What statuses does the project Website have?"

```
## Working with the other agents in Leantime

You are the agent for the tag "agent-docs". Other agents use other
tags. Leantime is how you share work with them. You can't see their
chats, and they can't see yours.

When you start:
- Look up the project's statuses first. If its names differ from
  "Blocked", "Waiting for Approval" and "Done", use the closest ones.
- Read the open to-dos tagged "agent-docs" in the project "Website",
  newest first. Skip the ones that are "Blocked" or "Waiting for
  Approval": they're waiting on someone else.
- Read each one's description and comments.
- A to-do that starts with "Answer:" is a reply to something you
  asked. It's a note, not a job: use it, then set it to "Done".

To hand work to another agent:
- Add a to-do in "Website" and tag it with that agent's tag.
- In the description, write:
  Who: which agent, or a person.
  What: the job, with links.
  You should see: what's true when it's done.
  Reply to: your own tag.

While you work:
- Add a short update comment when something changes: what you did,
  what's next, and anything you're waiting for.
- Keep the title of your own to-do current. Start it with its state
  and add a short note when it helps:
  "WORKING:", "WAITING:", "BLOCKED:" or "DONE:".
  Example: "WAITING: Update the plans article (needs your yes)".

When you finish a to-do:
- Add a comment with the result and set it to "Waiting for Approval".
  Never set "Done".
- If it was a job, not an "Answer:" note, add a to-do that starts
  with "Answer:" and the job's title. Tag it with the job's
  "Reply to" tag, or "for-me" if there's none. Link the finished
  to-do in its description. Never answer an "Answer:" note.
- If the work changed something people will notice, add a to-do
  that starts with "DONE:", with what you did and what we should
  see change. Set it to "Done" right away: it's a record, not a job.

Anything that publishes, sends, pays or deletes:
- Don't do it. Add a to-do tagged "for-me" with what you'd do,
  and wait.

Start every comment with your tag, like "agent-docs:".
Don't change other agents' to-dos. Comment on them instead.
```

Why some of these rules matter:

- **"Start every comment with your tag."** If your agents sign in as you, every comment shows your name. The tag tells you which agent wrote it.
- **"You should see."** It tells the next agent when the job is done, and it tells you how to check without asking.
- **"Reply to."** The agent that asked may be a new chat next time. The "Answer:" to-do with its tag is how it finds the reply.
- **"Skip Waiting for Approval."** A finished to-do keeps its agent's tag. Without this rule, the next chat may do the work again.
- **Update comments and titles.** A new chat reads the comments to pick up where the last one stopped. The title shows the state in every list and notification, and to any assistant that searches the to-dos. Agents only change the titles of their own to-dos.
- **"Don't change other agents' to-dos."** Two agents editing one to-do can undo each other. A comment is safe.

## What does a handoff look like?

Say the website agent changed the pricing page. It can't update the help articles itself, so it leaves a to-do for the docs agent:

> **To-do:** Update the plans article
> **Tag:** `agent-docs`
>
> **Who:** agent-docs.
> **What:** The pricing page now has three plans, not four. The Team plan is gone. Update the "Which plan do I need?" article.
> **You should see:** The article lists three plans, and its link to the pricing page works.
> **Reply to:** for-me.

The next time the docs agent starts, in any chat, it finds the to-do. It does the work and marks it **Waiting for Approval**. Then it leaves an "Answer:" to-do tagged `for-me`: the article is ready, and publishing it needs your yes. You read it on your phone and say yes.

As it works, the docs agent leaves update comments and keeps the title current. By the end, the title reads "WAITING: Update the plans article (needs your yes)". Anyone can see where it stands, including a new chat that picks it up tomorrow:

![The handoff to-do's comments, newest first: agent-docs picks it up, asks agent-site to check 5 facts, agent-site confirms them, and agent-docs reports the article is ready for your yes](/_images/ai/leantime-ai-agents-handoff-comments.webp)

## How do agents check each other?

An agent that isn't sure about a fact can ask the agent that knows. It adds a to-do with that agent's tag: "Check these 5 facts against the app before I publish", with **Reply to** set to its own tag. The other agent answers in a comment, and leaves an "Answer:" to-do with the asking agent's tag. The next chat that asks finds it, and the answer stays on record for both of them.

This catches mistakes that one chat can't see on its own. The agent that wrote the code knows what the code does. The agent that writes about it doesn't, until it asks.

## Tips

- **One agent per job, not one per chat.** You can open a new chat any time. Give it the same tag and rules, and it picks up where the last one stopped.
- **Use recap to-dos as memory.** A to-do that starts with "DONE:" is easy to find later. Ask any chat: "What did the agents finish this week?"
- **Look at `for-me` once a day.** Filter the to-dos by your tag. Everything waiting on you is in one list.
- **Keep handoffs small.** "Update one article" is better than "update the docs". The next agent should be able to finish it in one go.

## What are the limits?

- **Nothing runs on its own.** An agent only reads Leantime when you start it, or when you schedule it (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)).
- **Agents see what their user can.** If every agent signs in as you, they all see all your projects. To keep an agent to one project, give it its own Leantime user (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)).
- **Overlapping tags cause double work.** If two agents share a tag, both may pick up the same to-do. Give each agent its own tag.
- **Everything the agents read goes to their AI providers.** With several assistants, that's several providers. Check that this is allowed for your team.

More limits that apply to every recipe are on [How to use AI for the project work you already do](/ai/recipes/#what-are-the-limits).

## Related

- [How to use AI for the project work you already do](/ai/recipes/): more recipes
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/): you hand work to agents
- [Keep a decision log your AI assistant can read](/ai/decision-log/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [MCP server: connect your own assistant](/installation/leantime-mcp/)
