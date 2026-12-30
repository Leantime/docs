---
title: "Sort your ideas and pick what to do next"
description: "Paste a pile of ideas into your AI assistant. It puts them on a Leantime idea board, helps you sort them and turns the best one into a milestone with to-dos."
head:
  - tag: title
    content: "Brainstorm with AI in Leantime: from a pile of ideas to a plan"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A list of ideas: notes, a chat, a brainstorm"
  where:
    - "Your AI assistant"
    - "The project's Ideas board"
  result: "Your ideas on one board, sorted, and the best one planned as a milestone with to-dos"
---

You can sort a pile of ideas with an AI assistant like Claude or ChatGPT. Ideas come from everywhere. A brainstorm. Customer messages. A note on your phone. Paste them in. The assistant puts them on an idea board in Leantime. It helps you sort them. Then it turns the one you pick into real work.

You need an AI assistant connected to Leantime (see [Connect your assistant](/ai/guides/#connect-your-assistant)). It needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0. Adding and changing ideas needs the Editor role or higher.

## Step 1: Put the ideas on a board

```
Make an idea board called "Website ideas" in the Harbor Coffee
project. Add each of these as an idea, with my notes as its details:

[paste your ideas]
```

The assistant makes the board and adds each idea under **New Idea**. If the project already has a board you want to use, name it instead.

**Your team hears about each idea.** Leantime tells the project team about every new idea, as when you add one yourself. For a long list, warn the team first. Or start the board in a project that's only yours.

## Step 2: Sort them

Ask the assistant to read the board and help you think:

```
Read the "Website ideas" board. Which ideas are really the same
idea? Which ones did customers ask for? Tag those customers-asked.
```

It can point out ideas that say the same thing, add tags and add details. To remove an idea, delete it on the board. You can also just talk it through: "Which three would help the most this spring? Why?" The answer stays in the chat until you ask it to save something.

## Step 3: Park what can wait

```
Move the gift cards idea and the blog idea to Deferred.
```

Deferred means "not now, maybe later". The ideas stay on the board, so nothing gets lost. See [How do I move an idea forward?](/using-leantime/idea-management/#how-do-i-move-an-idea-forward) for what each column means.

## Step 4: Turn the best idea into work

```
Make a milestone called "Online ordering" in Harbor Coffee, from
Jan 11 to Feb 5. Add to-dos for the first steps, under that milestone.
Show me the list first and wait for my OK.
```

Then open the idea in Leantime. Under **Linked Milestone**, link the milestone you just made. The idea now stays connected to the work that delivers it. See [How do I turn an idea into work?](/using-leantime/idea-management/#how-do-i-turn-an-idea-into-work)

## What can go wrong?

- **An idea lands in the wrong column:** drag the card on the board, or ask the assistant to move it. Use the column's name as your board shows it, even if your project renamed the columns. If two columns have the same name, or a name is also a column's key (like research), use the key. The assistant can list them, like In Review (validation). On Leantime 3.18 or older, the assistant may not know renamed columns.
- **The assistant can't find Ideas:** Ideas may be switched off for this project. Check the **Modules** tab of **Project Settings**.
- **Too many notifications:** see Step 1. Each new idea tells the team.

## Questions people ask

### Can an AI assistant add ideas to Leantime?

Yes, on Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. It can make idea boards and add ideas. It can change ideas, tag them and move them between columns.

### Can I have more than one idea board?

Yes. A project can have several idea boards, for a theme or a season. See [Can I have more than one idea board?](/using-leantime/idea-management/#can-i-have-more-than-one-idea-board)

## Related

- [Idea management](/using-leantime/idea-management/)
- [Plan a new feature with your AI assistant](/ai/plan-a-feature/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
