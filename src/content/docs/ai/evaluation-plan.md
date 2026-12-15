---
title: "Draft an evaluation plan from your logic model"
description: "Draft an evaluation plan from your goals and logic model: what you'll measure, how, when and who does it. Ready for a grant application or your board."
head:
  - tag: title
    content: "Evaluation plan template from your logic model, in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: strategy-pro
    for: "for the strategy and its Logic Model"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Goals with a number to track, and a logic model if you have one"
    - "For the Logic Model: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "An evaluation plan as a table: each outcome, how you'll measure it, the data source, how often and who owns it"
---

You can draft an evaluation plan with an AI assistant like Claude in Leantime. The assistant turns each goal into an indicator and each milestone into an output measure. Then it adds the data source, how often you'll measure and who owns it. You get the table most grant applications ask for.

An evaluation plan answers one question for a funder: how will you know it worked? Your goals in Leantime already hold most of the answer: the metric, the start and the target. Leantime connects your AI assistant to your real goals, hours and milestones. That way the plan matches the work you're tracking.

## How do I write an evaluation plan with AI?

Copy this into your assistant. Change the strategy name to yours.

```
Draft an evaluation plan for the strategy "Every child reads by 10".
For each goal: the indicator, data source and how often we measure.
Add a row for each assumption on the strategy's Logic Model links.
Leave the owner empty, and I'll fill it in.
```

The assistant reads the assumptions from your [Logic Model](/blueprints/logic-model/) board, with how you rated each link. They are the weak links a good evaluation plan tests.

The assistant reads the goals of the strategy and its programs, with their metrics. Leantime goals don't have an owner, so you name who collects each measure. It writes something like:

| Outcome | Indicator | Data source | How often | Owner |
| --- | --- | --- | --- | --- |
| Students read at grade level | Students reading at grade level (target 120) | School reading assessments | Each term | Maya Ortiz |
| Families read together | Families reading together every week (target 80) | Family survey at reading nights | Monthly | Priya Shah |
| Tutors stay | Active volunteer tutors (target 30) | Tutor sign-in sheets | Monthly | Sam Rivera |
| *Assumption:* tutoring twice a week is enough | Reading gains for students tutored once vs twice a week | Mid-term reading check | Mid-term and end of term | Jordan Lee |

Change what's off. You know which data you can really collect. These five columns work as an evaluation plan template for most funders, built from your own logic model.

## Turn it into work

A plan nobody follows is a document. Ask:

```
Add a to-do for each measurement in the plan, in the right project,
assigned to the owner, due on the first date we measure.
```

The assistant adds the to-dos. Now each measurement shows up on the owner's list when it's due.

## What should I check?

Look over these before you rely on the result:

- **You can get the data.** An indicator you can't measure is a promise you can't keep. Cut it, or name the data you'll collect instead.
- **Every outcome has a number.** If a goal has no target, ask the assistant to suggest one, then decide yourself.
- **Assumptions are tested.** The rows from your assumptions are what reviewers look for. Keep at least one.

## What if something goes wrong?

Most problems come down to one of these:

- **Goals are missing:** they're on a project outside the strategy. Name the project in your request.
- **The owners are missing or wrong:** goals don't store an owner, so the assistant can't know. Tell it who collects each measure, then ask it to update the table.
- **Your funder has its own form:** paste the form's headings and ask the assistant to fill those instead.

## Questions people ask

### What goes in an evaluation plan?

List each outcome you promise and the indicator that shows it. Then say where the data comes from, how often you measure and who does it. Add how you'll test your key assumptions. Leantime keeps the outcomes and targets as goals, so an AI assistant can draft the table.

### How is an evaluation plan related to a logic model?

The logic model says what you expect to happen. The evaluation plan says how you'll check that it did. Start from the outcomes and assumptions in your logic model (see [What is a logic model?](/knowledge-base/logic-model/)).

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Fill in a logic model from your grant proposal](/ai/logic-model-from-grant-proposal/)
- [Track research progress with a number](/ai/research-goal-numbers/)
- [What is a logic model?](/knowledge-base/logic-model/)
- [Leantime for research and grants](/getting-started/research/)
- [Leantime for non-profits](/getting-started/nonprofits/)
