---
title: "Turn retro notes into a board and to-dos"
description: "Paste your retrospective notes into your AI assistant. It fills a Retrospective board in Leantime, and turns each Start card into a to-do you can track."
head:
  - tag: title
    content: "Retrospective notes to a board and to-dos with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Notes from your retrospective: typed, pasted or a photo"
    - "The Editor role or higher in the project"
  where:
    - "Your AI assistant"
    - "Think → Retrospectives in the project"
  result: "A Retrospective board with every card in its column, and a to-do for each change you agreed on"
---

You can turn retrospective notes into a board with an AI assistant like Claude in Leantime. Paste the notes from your sprint or project look-back. The assistant sorts them into **Continue**, **Stop** and **Start** on a new Retrospective board. Then it makes a to-do for each change, so the changes happen.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with MCP Server plugin 2.3.0 or later. On older versions, add the cards [by hand](/using-leantime/retrospectives/#how-do-i-hold-a-retrospective-in-leantime). The to-dos in step 2 work on 3.18 too.
:::

## Step 1: Fill the board from your notes

Copy this into your assistant, then paste your notes under it. Change the project and the board's name:

```
Make a Retrospective board in Website Redesign called "Sprint 1 retro".
Sort these notes into Continue, Stop and Start, one card each. Keep
our words. Put any detail in the card's description.

[paste your notes here]
```

Notes on paper or a whiteboard? Send a photo instead (see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)).

The assistant makes the board and lists what it put where. In Leantime it looks like this:

![A Leantime Retrospective board filled by an AI assistant: cards under Continue, Stop and Start, with descriptions on two of them](/_images/ai/leantime-ai-retro-board.webp)

Open it under **Think → Retrospectives** in the project. Check each card is in the right column before step 2.

To change a card, just ask. For example: "Move 'Daily check-ins' to Continue."

## Step 2: Turn each Start card into a to-do

A retrospective only helps if something changes. Ask:

```
For each card under Start, add a to-do in Website Redesign with an
owner and a due date before the next retro. Ask me who owns each one.
```

The assistant asks you who takes each change, then adds the to-dos:

| Start card | To-do | Owner |
| --- | --- | --- |
| Plan the sprint before the first day | Agree the sprint's to-dos on the Friday before | Maya |
| Name one approver for homepage copy | Name one approver for homepage copy | Ben |

At the next retro, ask: "Which to-dos from the Sprint 1 retro are done?" Start the new board from the answer.

## The same for a SWOT or another blueprint

The other boards on the [Blueprints](/using-leantime/blueprints/) page work this way too, except the Logic Model. Name the board type and paste your notes or a document:

```
Make a SWOT Analysis in Website Redesign from this planning doc.
One card per point, in the right box.
```

The assistant knows each board's boxes. If a card doesn't fit any box, it says so and adds none of that batch. It adds up to 50 cards at a time. With more, the earlier batches stay if a later one fails. Look at the board before you ask again, so cards aren't added twice. For which board to pick and what to check, see [Turn your notes into a SWOT analysis or a canvas](/ai/notes-to-swot-or-canvas/).

## Tips

- **Keep the team's words.** Ask the assistant not to rewrite the notes. People recognize their own points.
- **Tell the team the board is ready.** Cards the assistant adds don't send notifications.
- **One board per retro.** Name it after the sprint or event. Board names must be different within the project.
- **Deleting cards asks first.** The assistant asks you before it deletes a card, because it can't be undone. Whole boards are deleted in Leantime, from the board's **⋮** menu.

## Can I do it without AI?

Yes. Open **Think → Retrospectives** and create a board. Add each card with **Add New** (see [How do I hold a retrospective in Leantime?](/using-leantime/retrospectives/#how-do-i-hold-a-retrospective-in-leantime)). For the follow-up, see [How do I make sure the changes happen?](/using-leantime/retrospectives/#how-do-i-make-sure-the-changes-happen)

## What if something goes wrong?

Most problems come down to one of these:

- **It says a board with that name already exists:** pick another name. Or ask it to add the cards to the board that's there.
- **It can't find the board type:** Blueprints may be switched off for the project. Turn it on in **Project Settings → Modules**.
- **It can't add cards:** adding cards needs the Editor role or higher in the project.

## Questions people ask

### Can AI run a retrospective?

It can do the paperwork. Your team still talks it through. Then an assistant connected to Leantime sorts the notes into a board and turns the changes into to-dos.

### What's a good retrospective format?

Start, Stop, Continue is simple and works for most teams. Ask what went well, what to stop and what to start. Leantime's Retrospective board uses these three columns.

### How do I make sure retro actions get done?

Turn each one into a to-do with an owner and a due date, as in step 2. Then check them at the start of the next retro.

## Related

- [Retrospectives](/using-leantime/retrospectives/)
- [Turn your notes into a SWOT analysis or a canvas](/ai/notes-to-swot-or-canvas/)
- [Blueprints](/using-leantime/blueprints/)
- [Plan a sprint and check it's on track](/ai/run-a-sprint/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [AI guides for Leantime](/ai/guides/)
