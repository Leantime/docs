---
title: "Turn your notes into a SWOT analysis or a canvas"
description: "Paste your notes or a planning doc into your AI assistant. It fills a SWOT analysis, Lean Canvas or Business Model Canvas in Leantime, one card per point."
head:
  - tag: title
    content: "Notes to a SWOT analysis or Lean Canvas with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your notes, or a doc about the idea"
    - "The Editor role or higher in the project"
    - "Leantime Cloud, or 3.19 with MCP Server 2.3.0"
  where:
    - "Your AI assistant"
    - "Think → Blueprints in the project"
  result: "A filled board your team can check, change and act on"
---

You can turn notes into a SWOT analysis or a canvas with an AI assistant like Claude in Leantime. Paste what you have: meeting notes, a planning doc or a few rough lines. The assistant sorts each point into the right box. You start from a filled board, not an empty one.

## Which board fits my notes?

Pick the question you want to answer:

| Your question | Board |
| --- | --- |
| Where do we stand, and what could help or hurt us? | [SWOT Analysis](/blueprints/swot-analysis/) |
| Is this new idea worth trying? | [Lean Canvas](/blueprints/lean-canvas/) |
| How does our organization work and pay for itself? | [Business Model Canvas](/blueprints/business-model-canvas/) |
| What could go wrong? | [Risk Analysis](/blueprints/risk-analysis/) |

Not sure? Ask your assistant: "Which Leantime blueprint fits these notes?" It knows each board in your project and its boxes.

## Step 1: Fill the board from your notes

Copy this into your assistant and paste your notes under it. Change the project and the board's name:

```
Make a SWOT Analysis in Café Operations called "Second café plan".
Sort these notes into the right boxes, one card per point. Keep our
words. Use only what's in the notes, and tell me which boxes are thin.

[paste your notes here]
```

The assistant makes the board and tells you what it put where. In Leantime it looks like this:

![A SWOT Analysis board in Leantime filled by an AI assistant: two cards each under Strengths, Weaknesses, Opportunities and Threats](/_images/ai/leantime-ai-swot-from-notes.webp)

Open it under **Think → Blueprints** in the project.

For an idea you want to test, ask for a Lean Canvas:

```
Make a Lean Canvas in Café Operations called "Office catering idea"
from this doc. One card per box, two at most. Leave a box empty if
the doc doesn't say, and list the empty ones for me.

[paste your doc here]
```

![A Lean Canvas board in Leantime filled by an AI assistant: one card in each box, from Problem and Solution to Cost Structure, all marked Draft](/_images/ai/leantime-ai-lean-canvas-from-notes.webp)

Cards on a Lean Canvas or a Business Model Canvas start as **Draft**. Change the status when you've checked if a card is true.

## Step 2: Check it with your team

The assistant only sorted what you gave it. Your team knows what's missing. Go through the board together:

- **Is each card in the right box?** On a SWOT, strengths and weaknesses are inside your team. Opportunities and threats are around it.
- **What's a fact, and what's a guess?** Ask: "Which of these cards have nothing in the notes to back them up?"
- **What's missing?** An empty box is a good question for the team.

To change a card, just ask: "Change 'Only two people can open and close' to 'Only Maya and Ben can open and close'." The assistant can also move a card to another box.

## Step 3: Turn the top cards into work

A board helps when something happens next. Choose one to three cards, then ask:

```
From the board "Second café plan", take "Only two people can open and
close" and "Empty corner unit next to the ferry". Suggest two to-dos
for each, with an owner and a due date. Show me the list first.
```

Say yes to the ones you want. The assistant adds them to the project. For a bigger piece of work, [turn the plan into a milestone](/ai/plan-to-milestone/).

## Tips

- **Ask it not to fill gaps.** An assistant can write a believable card about something you never said. "Use only what's in the notes" keeps the board yours.
- **One board per question.** Start a new board for each idea or each year. Then you can compare them. Boards of the same type need different names in a project.
- **Tell the team it's ready.** Cards the assistant adds don't send notifications.
- **Notes on paper?** Send a photo (see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)) and ask for a board instead of to-dos.

## Can I do it without AI?

Yes. Open **Think → Blueprints** in the project and click the board you want. Add each card with **Add New** (see [How do I add a card?](/using-leantime/blueprints/#how-do-i-add-a-card)).

## What if something goes wrong?

Most problems come down to one of these:

- **It can't find the board type:** Blueprints may be switched off for the project. Turn it on in **Project Settings → Modules**.
- **It says a board with that name already exists:** pick another name. Or ask it to add the cards to the board that's there.
- **It says a box isn't part of the board:** nothing from that batch was added. Ask it to try again with the board's own boxes.
- **It can't add cards:** adding cards needs the Editor role or higher in the project.

## Questions people ask

### Can AI do a SWOT analysis for me?

It can sort what you know into the four boxes. It can't know your team, your customers or your budget. Give it your notes, then check the board with the people who do the work.

### What's the difference between a SWOT and a Lean Canvas?

A SWOT looks at where you stand today. A Lean Canvas looks at a new idea: who has the problem, what you'd offer and how it pays for itself.

### What do I need to write down first?

A few lines are enough. For a SWOT, write what goes well, what's hard and what's changing around you. For a canvas, write who has the problem and what you'd offer them.

## Related

- [Blueprints](/using-leantime/blueprints/)
- [SWOT Analysis](/blueprints/swot-analysis/)
- [Lean Canvas](/blueprints/lean-canvas/)
- [Turn retro notes into a board and to-dos](/ai/retro-from-notes/)
- [Sort your ideas and pick what to do next](/ai/sort-your-ideas/)
- [AI guides for Leantime](/ai/guides/)
