---
title: "Keep a decision log your AI assistant can read"
description: "Log each decision on the to-do it changed. Your AI assistant records the options, the choice and why, and reads them back later, so the why isn't lost."
head:
  - tag: title
    content: "Decision log with AI in Leantime: keep the why next to the work"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For decisions marked as decisions: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "Each decision on the to-do it changed, with the options, the choice and why, and easy to find again weeks later"
---

You can keep a decision log with an AI assistant like Claude in Leantime. When you decide something in a chat, the assistant records it on the to-do it changed. It keeps the options and the reason for your pick. Before new work starts, it reads the project's decisions back.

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

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant records it as a decision. Leantime marks the comment **Decision**. It keeps the options and the reason for your pick. A decision can go on a to-do, a milestone or the whole project:

![A decision on a Leantime to-do, marked Decision: the question, two options with their cost and time, the option picked and why](/_images/ai/leantime-ai-decision-log-decision.webp)

On older versions, ask for a comment that starts with "Decision:". Tag the to-do "decision" to find it later.

### Can I log a decision without AI?

Not as a marked decision. Only an assistant can add the **Decision** mark, so a comment you write yourself isn't in the decision log.

You can still write it down where people will look:

- **On the to-do:** write a comment that starts with "Decision:". Say what you picked, why and who decided. You can find it again by searching for "Decision".
- **In a doc:** for a longer decision, use the **Decision Record** template (see [Docs](/using-leantime/docs/)).

## Read decisions back before new work

```
Show me the decision log for the project "Spring Menu Launch".
Tell me anything that changes what we're about to do.
```

The assistant reads the project's decisions, newest first. That includes the ones on its to-dos and milestones. You can also ask "Why did we choose Harbor Print Shop?" and it finds the decision. On older versions, it searches the project's comments for "Decision:".

### Can I see all decisions without AI?

Yes, with [Search](/using-leantime/search/). Type "Picked" in the search box, press **Enter** and choose your project under **Filter**. Every logged decision has a line that starts with "Picked:", so you find them under **Comments**. You don't have to open each to-do.

The page shows 20 at a time. Click **Load more** for the rest. Other comments with the word "picked" show up too.

Searching for "Decision" finds the comments people wrote themselves, if they start with that word. It doesn't find the marked ones.

## How do I find what we decided weeks ago?

Ask your assistant, even in a new chat. The decision is saved in Leantime, so you don't need the old chat.

This helps when nobody remembers what you picked. It also helps when a long chat has started to forget. Copy this and change the names to yours:

```
What did we decide about the printer and the paper for the spring
menu, in the project "Spring Menu Launch"? When, and who decided?
Look at the to-do, its comments and the docs. If two of them
disagree, show me both with their dates. Don't change anything yet.
```

The assistant answers with something like this:

> **Printer:** Harbor Print Shop. Maya logged this decision on December 13.
>
> **Paper:** recycled matte. A comment from December 18 says Ben decided it.
>
> **Still open:** how many copies you need.
>
> **These disagree:** the doc "Spring menu plan" still says the online printer and glossy paper. It was last changed on December 5.

You can also look yourself. Open the to-do and read its comments, or use [Search](/using-leantime/search/) at the top of any page.

### What if it finds no decision?

Ask it to look beyond the decision log. The log only shows comments marked **Decision**. Someone may have written the choice in an ordinary comment.

```
Look beyond the decision log. Search the project "Spring Menu Launch"
for "paper", and read the comments on the to-do "Send the spring
menu to the printer". What did we decide?
```

Search for one word that must be in the comment, like "paper". A whole question finds nothing, because every word has to match.

Found it? Ask the assistant to log it as a decision. Next time it's in the log.

## What if a doc and a decision disagree?

Look at both dates, pick the one that's right and correct the other. The newer one is often right, but you know best.

Don't leave both. A new chat that reads only the old plan would order from the wrong printer. If the decision is right, ask:

```
The decisions on the to-do "Send the spring menu to the printer" are
right. Correct the "Spring menu plan" doc in the project "Spring Menu
Launch" to match, with the date of each decision. If something is
still open, write that in the doc too. Leave the rest as it is.
```

The doc now matches the decisions and shows what's still open:

![The Spring menu plan doc in Leantime after the correction: Harbor Print Shop, recycled matte paper, a date for each decision and the number of copies still open](/_images/ai/leantime-ai-decision-log-corrected-doc.webp)

Read it once to check. Is the doc the one that's right? Then log a new decision that says so.

## What if someone else made the decision?

Tell the assistant who decided and when. The comment shows the name of the person whose assistant saved it. Without the real name, it looks like that person decided.

Add what's still open too, so the next person knows what's left to decide:

```
Log a decision on the to-do "Send the spring menu to the printer":
which paper we use for the menu. The options were recycled matte or
glossy. We picked recycled matte, because glossy menus show every
fingerprint. Ben decided this on December 18. Still open: how many
copies we need.
```

Here Maya's assistant saved the decision, and the reason says Ben made it:

![A decision on a Leantime to-do saved under Maya Chen's name. The reason says Ben decided on December 18 and the number of copies is still open](/_images/ai/leantime-ai-decision-log-who-decided.webp)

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
- **It says who decided.** The name on the comment is the person who saved it.
- **Every option is listed.** A decision without the options it beat is hard to revisit later.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't find a decision:** it may be in an ordinary comment, a status update or a doc. See [What if it finds no decision?](#what-if-it-finds-no-decision)
- **Decisions pile up:** that's fine. The assistant reads only the recent ones unless you ask for more.
- **The to-do doesn't exist yet:** ask the assistant to add it first, then the comment.

## Questions people ask

### What is a decision log?

A list of the decisions your team made: what, why, who and when. In Leantime each decision sits on the to-do, milestone or project it changed. It stays next to the work.

### Is there a decision log template?

Leantime gives every decision the same shape. It has the question and the options, then the pick and the reason. The assistant fills it in from what you tell it. Add what you'll check later to the reason, with a date.

### Can ChatGPT keep a decision log?

Yes, with Leantime. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The log lives in Leantime, so it stays when the chat ends.

## Related

- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
