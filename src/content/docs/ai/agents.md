---
title: "How Leantime works with your AI agents"
description: "Leantime holds your priorities and progress. Your AI agents work from the same plan: each gets its own to-dos, reports as it works and hands back for review."
head:
  - tag: title
    content: "AI agents and Leantime: one plan for you and your agents"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
---

Leantime is a shared plan for you and your AI agents, tied to why the work matters. It holds your priorities and progress: what matters, what's done and what's still to do. Agents take work from the plan and report back into it. They log their decisions with the reasons (see [Keep a decision log your AI assistant can read](/ai/decision-log/)). You decide what each agent does, and you review what it did. You spend less time tracking work and more time doing it.

Use the agents you already have. Claude and ChatGPT work, and so do coding agents like Codex. They connect through Leantime's [MCP server](/installation/leantime-mcp/). It's on in Leantime Cloud. On your own server, it needs the MCP Server plugin.

## How does it work?

You stay in charge of the plan. The agents work inside it:

- **You set the direction.** Your projects, milestones and goals say what matters and why. An agent reads them before it starts.
- **Each agent has its own to-do list.** Tag to-dos for an agent, like `agent-docs`. In its rules, you tell it to work only on to-dos with its tag. Then several agents can share a project (see [Step 2: Give the agent its rules](/ai/agent-todo-lists/#step-2-give-the-agent-its-rules)).
- **Agents report as they go.** An agent comments on the to-do with its plan, what it did and what it decided. The work and its history stay in one place.
- **You review.** When an agent is done, it hands the to-do back to you in **Waiting for Approval**. It's finished when you say so.
- **Agents hand work to each other.** One agent can leave a to-do for another. Each can read what the others did (see [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)).

## What can an agent see and change?

An agent works with the access of the account it connects with. Connected with your sign-in or your personal token, it sees and changes only what you can. A tag tells it which to-dos are its own, but it doesn't limit what it can change. Its rules do that. An API key works as its own API user instead (see [Step 2: Create a token](/installation/leantime-mcp/#step-2-create-a-token)). From Leantime 3.19, an administrator can switch assistants off for a role (see [Choose who can use assistants](/ai/use-ai-safely/#choose-who-can-use-assistants)). For every safety step in one place, see [Use AI assistants and agents safely](/ai/use-ai-safely/). Admins can follow [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/).

## Where do I keep track?

Where it suits you. Each place does its own job:

- **In your assistant:** ask "What's waiting for my review?" or "What did the agents finish today?"
- **In your morning summary:** what's due soon. It comes in the bell, by email and to your phone (see [Reminders and the morning summary](/using-leantime/reminders/)).
- **On your phone:** the [Leantime app](/using-leantime/mobile-app/) is for your own day. See what's due, focus on one to-do and track time.
- **In Leantime:** the board, the timeline and the reports show the whole picture.

Once your assistant is connected, you can run your day from it without logging in to Leantime. It can even set up new projects for you. Installing plugins and some admin settings stay in Leantime.

## Do I have to use AI?

No. Leantime works fully without AI, and the open source edition has no AI built in. Connecting an assistant or an agent is your choice. You can remove its access any time. Questions about the AI features in Leantime Cloud? Ask us in the chat at the bottom right of this page, or email [support@leantime.io](mailto:support@leantime.io).

## Guides

- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [Hand to-dos to a coding agent](/ai/coding-agent/)
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [Keep a decision log your AI assistant can read](/ai/decision-log/)
- [Keep your projects healthy when AI assistants work with you](/ai/healthy-projects-with-assistants/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/)
- [Get a standup report every morning](/ai/standup-report/)

## Related

- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)
- [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/)
- [AI guides for Leantime](/ai/guides/)
