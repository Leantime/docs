---
title: "Fill in a logic model from your grant proposal"
description: "Turn a grant proposal into a logic model. Your AI assistant pulls out inputs, activities, outputs, outcomes and impact, and fills the board in Leantime."
head:
  - tag: title
    content: "Turn a grant proposal into a logic model with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
alsoNeeds:
  - need: strategy-pro
    for: "for the strategy and its Logic Model"
  - need: programs
    for: "for a program per activity"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your grant proposal or funder application as a file or pasted text"
    - "A strategy for the work"
    - "The Company Manager role or higher, to add projects and put programs under the strategy"
    - "For the strategy and its Logic Model: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A logic model drafted from your proposal, its outcomes set up as goals with targets, and a Logic Model board you can show your funder"
---

You can build a logic model from a grant proposal with an AI assistant like Claude in Leantime. The assistant reads your proposal and pulls out the five parts. Then it sets up the outcomes as goals in Leantime, so the model tracks real work from day one.

Most funders want a logic model (some call it a theory of change or a logframe). Most proposals already hold one, spread across ten pages. If the parts are new to you, start with [What is a logic model?](/knowledge-base/logic-model/). To see a filled-in one first, look at the [free logic model template](https://leantime.io/logic-model-template/).

## How do I turn a grant proposal into a logic model with AI?

Attach your proposal, or paste it in. Then copy this. Change the strategy name to yours.

```
Read my attached proposal. Draft a logic model: inputs, activities,
outputs, outcomes with a number and target, and impact. Show it as
a table. Don't create anything in Leantime yet.
```

The assistant writes something like:

| Part | From the proposal |
| --- | --- |
| **Inputs** | Two staff (Jordan Lee, Sam Rivera), City Youth Grant tutor stipends, Riverside Public Library rooms |
| **Activities** | After-school tutoring, family reading nights |
| **Outputs** | 40 students tutored each week, 12 new tutors trained, 120 reading packs sent home |
| **Outcomes** | Students reading at grade level: 0 → 120. Families reading together every week: 0 → 80 |
| **Impact** | Every child in the Riverside neighborhood can read well by age 10 |

Fix anything that's off before you go on. The proposal is the promise, and you know which parts the funder cares about most.

## Set up the programs

The assistant creates the strategy and a program for each activity, and puts the programs under the strategy:

```
Create a strategy called "Riverside Reading" for this proposal. Then
create a program under it for each activity in the table, for the
client Riverside Literacy Center.
```

Creating strategies and programs needs the Company Manager role or higher, as in Leantime.

## Create the outcomes as goals

```
Now create the outcomes as goals on the strategy "Riverside Reading",
in a focus area called "Children and families". Use the
numbers from the table as start and target. Then add a project under
each program for this school year. Show me the list first.
```

The assistant creates the focus area and a goal for each outcome, with its start, current and target numbers. It adds the projects under the programs you made. Check the list it shows you before you say yes.

## Build the Logic Model board

With Strategy Pro SP_VERSION_TBD or later, the assistant makes the board itself when it's missing. On older versions, open the strategy's **Logic Model** in Leantime once first, so the board exists. Then ask:

```
Fill the Logic Model board of "Riverside Reading" from the table:
inputs, activities, outputs, outcomes and impact. Link each activity
to its program and each outcome to its goal. Then rate each link and
write down the assumption behind it.
```

The assistant adds the items to the board. It links each one to the work that shows it happening, and rates each link. Check the ratings: you know which assumptions are weakest.

You can also build the board in Leantime. Use **Build from what's already here** (see [Build it from the work you already have](/blueprints/logic-model/#build-it-from-the-work-you-already-have)).

![A Logic Model board in Leantime: inputs, activities, outputs, outcomes and impact, with the theory of change written out across the top](/_images/blueprints/leantime-logic-model-board.webp)

Every card that came from your work stays linked to it. When a goal moves, its outcome card shows it.

## What should I check?

Look over these before you rely on the result:

- **Outputs vs outcomes.** Outputs are what you deliver (40 students tutored). Outcomes are the change (students read at grade level). Proposals often mix them up. See [What's the difference between outputs and outcomes?](/knowledge-base/logic-model/#whats-the-difference-between-outputs-and-outcomes)
- **Every outcome has a number.** A goal without a target can't show progress. If the proposal says "improve reading", ask the assistant to suggest a measure.
- **The weak links.** The links you rated **Needs work** or **Gap** are the questions your funder will ask. Write down the key assumption for each.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't put goals on the strategy:** you need to be on the strategy's team. Ask a Company Manager to add you.
- **Build from what's already here doesn't show:** the Logic Model already has cards. Use **Pull in new work** in the menu (⋮) instead.
- **The proposal is a scanned PDF:** the assistant may not read it. Paste the text in instead.

## Questions people ask

### Can AI make a logic model?

Yes. An AI assistant connected to Leantime drafts the five columns from your proposal. It then sets up the outcomes as goals, so the logic model tracks real progress instead of sitting in a file.

### What's an example of a logic model?

Take a tutoring program. Staff and a grant are the inputs. Tutoring sessions are the activity, and 40 students tutored each week is the output. More students reading at grade level is the outcome. Every child reading by 10 is the impact. That's the model on this page, in Leantime.

### Is a theory of change the same as a logic model?

Close, but not the same. A theory of change explains why the change will happen. A logic model lists the parts in a row. Leantime's Logic Model writes your theory of change as a sentence across the top of the board.

## Related

- [What is a logic model?](/knowledge-base/logic-model/)
- [Free logic model template, with filled-in examples](https://leantime.io/logic-model-template/)
- [Turn your theory of change into a work plan](/ai/theory-of-change-to-work-plan/)
- [Logic Model](/blueprints/logic-model/)
- [Leantime for non-profits](/getting-started/nonprofits/)
- [Leantime for research and grants](/getting-started/research/)
