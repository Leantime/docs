---
title: "Keep a decision log your AI assistant can read"
description: "Log each decision on the to-do it changed. Your AI assistant records the options, the choice and why, and reads them back later, so the why isn't lost."
head:
  - tag: title
    content: "Decision log with AI in Leantime: keep the why next to the work"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For decisions marked as decisions: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "Each decision on the to-do it changed, with the options, the choice and why, and read back before new work starts"
---

You can keep a decision log with an AI assistant like Claude in Leantime. When you decide something in a chat, the assistant records it on the to-do it changed: the question, the options, what you picked and why. Before new work starts, it reads the project's decisions back.

Decisions get lost. They're made in a meeting or a long chat, and a month later nobody remembers why. Chats get long and assistants forget. In Leantime the comment is the record. It sits on the to-do, where the next person or the next assistant will look.

## How do I log a decision with AI?

Right after you decide something, copy this into your assistant. Change the to-do to yours.

```
Log a decision on the to-do "Send the spring menu to the printer":
which printer prints the spring menu. The options were Harbor Print
Shop, $180 and ready in 3 days, or the online printer, $120 and
ready in 8 days. We picked Harbor Print Shop, because the menu has
to be on the tables by March 1.
```

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant records it as a decision. Leantime marks the comment **Decision** and keeps the question, the options, the one you picked and why. It goes on the to-do, on a milestone or on the whole project:

![A decision on a Leantime to-do, marked Decision: the question, two options with their cost and time, the option picked and why](/_images/ai/leantime-ai-decision-log-decision.webp)

On older versions, ask for a comment that starts with "Decision:" instead, and tag the to-do "decision" so you can find it later.

## Read decisions back before new work

```
Show me the decision log for the project "Spring Menu Launch".
Tell me anything that changes what we're about to do.
```

The assistant reads the project's decisions, newest first: the ones on the project and on its to-dos and milestones, with who recorded each one and a link. You can also ask "Why did we choose Harbor Print Shop?" and it finds the decision. On older versions, it searches the project's comments for "Decision:".

## Use it for AI agent orchestration

If you orchestrate several AI agents on one project, a shared decision log keeps them in step. Each agent reads the recent decisions before it picks up a to-do, and writes its own when it makes a call. That way one agent doesn't undo what another decided, and you can see why each one acted. Ask each agent:

```
Before you start a to-do, read the project's decision log from the
last two weeks. When you make a choice another agent or person
should know about, log it as a decision on the to-do, with the
options you weighed.
```

See [Give each AI agent its own to-do list](/ai/agent-todo-lists/) and [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/) for the rest of the setup.

## What should I check?

Look over these before you rely on the result:

- **One decision per comment.** Two decisions in one comment are hard to find and harder to undo.
- **The why is real.** "Because it's better" helps nobody later. Ask the assistant to write the reason you gave.
- **Changes get a new decision.** When you change your mind, log a new decision. Don't edit the old one, so the history stays.
- **Every option is listed.** A decision without the options it beat is hard to revisit later.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't find a decision:** it was written in a status update, a doc or a plain comment, not logged as a decision. Ask it to search everything for the word, then log it properly.
- **Decisions pile up:** that's fine. The assistant reads only the recent ones unless you ask for more.
- **The to-do doesn't exist yet:** ask the assistant to add it first, then the comment.

## Questions people ask

### What is a decision log?

A list of the decisions your team made: what, why, who and when. In Leantime each decision sits on the to-do, milestone or project it changed, so it stays next to the work.

### Is there a decision log template?

Leantime gives every decision the same shape: the question, the options, what was picked and why. The assistant fills it in from what you tell it. Add what you'll check later, and when, to the why.

### Can ChatGPT keep a decision log?

Yes, with Leantime. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The log lives in Leantime, so it stays when the chat ends.

## Related

- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
