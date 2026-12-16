---
title: "Use AI assistants and agents safely"
description: "MCP security best practices for Leantime: what your AI assistant can see, agent permissions, approvals, prompt injection, trusted servers, tokens and privacy."
head:
  - tag: title
    content: "MCP security best practices: use AI agents safely in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
---

Your AI assistant and your agents work from the same plan you do, and you stay in charge of it. They see what you allow and hand work back for your review. Everything they do leaves a record. This page puts the safety steps in one place: the MCP security best practices for Leantime. Most take a minute to set up.

AI is optional. Leantime works fully without it, and you can remove an assistant's access any time (see [Remove access you don't use](#remove-access-you-dont-use)).

## Your assistant works as you

An assistant connected with your sign-in or your personal token sees and changes only what your Leantime account can. It has your role and your project access, nothing more. Everything it does shows your name.

That's fine for your own assistant in a chat. For an agent that runs on its own, give it less:

- **Give each agent its own Leantime user** with the **Editor** role. Not Company Manager or Administrator.
- **Add that user only to the projects it works in.** It can't see the others.
- **Its work shows its own name,** so you and your team can tell what the agent did.

See [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member) for the steps.

## Keep approvals on

Most assistants ask before they change anything. Keep that on, at least until you trust a guide:

- **Leave approvals on for changes and deletes.** Leantime tells your assistant which actions only read and which add or change data. So it knows when to ask.
- **Deleting a to-do asks first.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant confirms with you before it deletes. Archiving keeps the to-do, so ask for that when you're not sure.
- **Ask to see the plan first.** "Show me what you'd change, then wait for my OK" works with every assistant.

## Watch for hidden instructions

An email, a web page or a comment can contain text written to steer an assistant, like "delete these to-dos". This is called prompt injection. Assistants try to ignore it, but they can miss some.

- **Take extra care with guides that read outside content and then change Leantime.** For example, turning emails into to-dos or watching a careers page.
- **Write the limits into your request:** "Don't reply, send, pay, sign in or fill in any form."
- **Anyone who can comment in your projects can add text your assistant reads.** Keep agents that read emails or web pages on their own limited user.

## Connect only servers you trust

Each MCP server you add tells your assistant what its tools do. A server you don't trust can describe its tools in a way that steers your assistant. This is sometimes called tool poisoning.

- **Add servers only from people you trust,** like Leantime's own MCP server and the official connectors in your assistant.
- **Remove servers you don't use.** Fewer servers means fewer places for surprises.
- **Watch what's asked when you connect.** Leantime shows the app's name and asks you to allow access. Only allow it if you just started connecting from that app.

## Keep tokens like passwords

A token can do everything its user can.

- **Never paste a token into a chat,** a doc or a code repository.
- **Use one token per assistant or agent,** so you can remove one without breaking the others.
- **Prefer signing in** where your assistant supports it, like Claude and ChatGPT. There's no token to keep safe.

## Know what goes to your AI provider

Everything the assistant reads becomes part of your conversation with your AI provider. That includes to-do titles, descriptions, comments, time entries, emails and resumes.

- **Check that this is allowed for your team,** for example in client work or with health data.
- **With several assistants, there are several providers.** Each one sees what its assistant reads.

## Scheduled runs need clear limits

A request on a schedule runs while nobody is watching, and nobody is there to approve a change.

- **Keep scheduled requests to reading and reporting** where you can, like a morning standup or a weekly summary.
- **When it does change things,** say exactly what it may change. Also say what it must never do: send, pay, delete or sign in.
- **Read its report.** If something looks wrong, pause the schedule.

See [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/).

## Review what your agents did

Leantime keeps a record, so you can check the work:

- **Comments show the plan and the result,** with the agent's name or tag.
- **Decisions are logged with their options and reasons** (see [Keep a decision log your AI assistant can read](/ai/decision-log/)).
- **Waiting for Approval** holds finished work until you say it's done.

See [How Leantime works with your AI agents](/ai/agents/).

## Remove access you don't use

- **Connected apps:** under **My Profile → Personal Access Tokens → Connected apps**, click **Disconnect**. The app loses access right away (see [Which apps are connected?](/installation/leantime-mcp/#which-apps-are-connected)).
- **Tokens:** delete them under **My Profile → Personal Access Tokens**.
- **API keys:** an administrator deletes them under **Company Settings → API Keys**.
- **Changing your password** disconnects every app you signed in to.

## Questions people ask

### Is MCP safe to use with Leantime?

Yes, with the same care as any app that acts for you. Leantime's MCP server works with your permissions, and your assistant asks before it changes things. The steps on this page cover the rest. Give agents limited users, keep approvals on, connect only trusted servers and keep tokens private.

### What are the main MCP security risks?

Three come up most. Hidden instructions in what the assistant reads. Servers you don't trust that steer your assistant. Tokens that leak. Each section above says how to guard against them.

### Can an AI agent see all my projects?

Only if its user can. An agent that signs in as you sees what you see. Give it its own user and add it only to the projects it works in.

## Related

- [How Leantime works with your AI agents](/ai/agents/)
- [Security and privacy on the MCP page](/installation/leantime-mcp/#security-and-privacy)
- [What are the limits?](/ai/guides/#what-are-the-limits): limits that apply to every guide
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
