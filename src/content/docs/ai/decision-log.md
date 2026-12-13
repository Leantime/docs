---
title: "Keep a decision log your AI assistant can read"
description: "Log each decision as a comment on the to-do it changed. Your AI assistant writes it and reads it back later, so the why doesn't get lost when the chat ends."
head:
  - tag: title
    content: "Decision log with AI in Leantime: keep the why next to the work"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
  result: "Each decision as a comment on the to-do it changed, tagged so you can find it, and read back before new work starts"
---

You can keep a decision log with an AI assistant like Claude in Leantime. When you decide something in a chat, the assistant writes it as a comment on the to-do it changed. The comment says what you decided, why and who decided. Before new work starts, it reads those comments back.

Decisions get lost. They're made in a meeting or a long chat, and a month later nobody remembers why. Chats get long and assistants forget. In Leantime the comment is the record. It sits on the to-do, where the next person or the next assistant will look.

## How do I log a decision with AI?

Right after you decide something, copy this into your assistant. Change the to-do to yours.

```
We just decided something. Add a comment to the to-do "Choose the
spring recruitment channel" that starts with "Decision:". Say what
we decided, why, who decided, and what we'll check later and when.
Tag the to-do "decision".
```

The assistant adds a comment like this:

> **Decision:** recruit spring tutors through the university volunteer office, not social media ads.
> **Why:** 9 of our 12 fall tutors came from the university. Ads brought 2.
> **Who:** Maya and Sam, Dec 10.
> **Check:** by Feb 15, do we have 8 new sign-ups? If not, add ads back.

The **decision** tag lets you find these to-dos later, and the comment keeps the why next to the work.

## Read decisions back before new work

```
Before you start new work in the project "Volunteer Tutor
Recruitment", find the Decision comments from the last two weeks.
Tell me anything that changes what you're about to do.
```

The assistant searches the project's comments for "Decision:" and reads them first. You can also ask "Why did we choose the university office?" and it finds the comment.

## Use it for AI agent orchestration

If you orchestrate several AI agents on one project, a shared decision log keeps them in step. Each agent reads the recent decisions before it picks up a to-do, and writes its own when it makes a call. That way one agent doesn't undo what another decided, and you can see why each one acted. Ask each agent:

```
Before you start a to-do, read the Decision comments on it and on
the project from the last two weeks. When you make a choice another
agent or person should know about, add a "Decision:" comment to
the to-do.
```

See [Give each AI agent its own to-do list](/ai/agent-todo-lists/) and [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/) for the rest of the setup.

## What should I check?

Look over these before you rely on the result:

- **One decision per comment.** Two decisions in one comment are hard to find and harder to undo.
- **The why is real.** "Because it's better" helps nobody later. Ask the assistant to write the reason you gave.
- **Changes get a new comment.** When you change your mind, add a new "Decision:" comment. Don't edit the old one, so the history stays.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't find a decision:** it was in a status update or a doc, not a to-do comment. Ask it to search everything for the word.
- **Decisions pile up:** that's fine. The assistant reads only the recent ones unless you ask for more.
- **The to-do doesn't exist yet:** ask the assistant to add it first, then the comment.

## Questions people ask

### What is a decision log?

A list of the decisions your team made: what, why, who and when. In Leantime each decision is a comment on the to-do it changed, so it stays next to the work.

### Is there a decision log template?

Use the four lines above: Decision, Why, Who and Check. Ask your AI assistant to use them every time, and every decision in Leantime looks the same.

### Can ChatGPT keep a decision log?

Yes, with Leantime. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The log lives in Leantime, so it stays when the chat ends.

## Related

- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
