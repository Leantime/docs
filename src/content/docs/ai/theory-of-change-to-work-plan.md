---
title: "Turn your theory of change into a work plan"
description: "Turn a theory of change into real work: milestones for each output, to-dos for each activity and goals with targets for each outcome, all in Leantime."
head:
  - tag: title
    content: "Theory of change to work plan: milestones, to-dos and goals"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
alsoNeeds:
  - need: programs
    for: "for work that spans several projects"
    without: "keep the plan in one project"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your theory of change as a document or pasted text"
    - "A project for the work, and the Editor role or higher"
  result: "A work plan in Leantime: a milestone for each output, to-dos for each activity and a goal with a target for each outcome"
---

You can turn a theory of change into a work plan with an AI assistant like Claude in Leantime. The assistant reads your theory of change and sets up the work: a milestone for each output, to-dos for each activity and a goal with a target for each outcome. The plan on paper becomes work your team can start on Monday.

A theory of change explains how your work leads to the change you want. It's often written for a funder, then filed away. In Leantime it becomes the plan you track every week. Leantime connects your AI assistant to your real goals, hours and milestones, so you can see later whether the theory held.

## How do I turn a theory of change into a plan with AI?

Attach your theory of change, or paste it in. Then copy this. Change the project name to yours.

```
Here's our theory of change. Turn it into a work plan in Leantime,
in the project "Fall 2026 Tutoring Term": a milestone for each
output with a date, to-dos for each activity, and a goal with a
target for each outcome. Show me the plan first.
```

The assistant shows you the plan before it adds anything:

> **Milestones (outputs)**
> - Term kickoff and placement, by Sep 15
> - Mid-term reading check, by Oct 31
> - End-of-term assessments, by Dec 18
>
> **To-dos (activities)**
> - Match each student with a tutor (Jordan, Sep 10)
> - Run the mid-term reading check (Jordan, Oct 30)
>
> **Goals (outcomes)**
> - Tutored students reading at grade level: 0 → 120

Change anything that's off: dates, owners, the order. Then say "Go ahead." The assistant creates the milestones, adds the to-dos under them and sets up the goals.

![The to-dos of a tutoring program in Leantime: each with its milestone, effort, priority, owner and due date](/_images/ai/leantime-ai-work-plan-todos.webp)

## What if the work spans several projects?

Put the projects under one program, so you see all the work together. The Programs plugin (Program Plans on the marketplace) does this. It's on in Leantime Cloud.

<!-- by-hand: 14591 -->
Create the program yourself in Leantime first (see [How do I create a program?](/using-leantime/programs/#how-do-i-create-a-program)). The assistant can't create programs yet. Adding projects, by you or the assistant, needs the Company Manager role or higher. Then ask:

```
Add a project under the program "After-School Tutoring" for each
part of the plan, and set up each one's milestones, to-dos and goals.
```

## Already on a Logic Model board?

If your theory of change is already on a strategy's [Logic Model](/blueprints/logic-model/) board in Leantime, you don't need the assistant for this step. This needs the Strategy Pro plugin (Leantime Strategies on the marketplace). Open the board's menu (⋮) and click **Create Work from Canvas**. It makes the same milestones, to-dos and goals, and keeps each one linked to its card. See [Turn the model into work](/blueprints/logic-model/#turn-the-model-into-work).

## What should I check?

- **Every outcome has a target.** "Better reading" can't be tracked. "72 of 120 students at grade level" can.
- **Owners are on the team.** Leantime only assigns a to-do to someone who can see the project. Add people to the team first.
- **Dates are real.** The assistant guesses dates from your theory of change. Move them to fit your term, your grant period or your board meetings.

## What if something goes wrong?

- **A to-do isn't assigned:** the person isn't on the project's team. Add them, then ask the assistant to assign it again.
- **The plan puts work in the wrong project:** say where each part belongs before you say "Go ahead." The plan the assistant shows you names the project for each part.
- **The plan is too big:** ask for the first three months only, and plan the rest later.

## Questions people ask

### How do I turn a theory of change into an action plan?

Give each output a milestone with a date, each activity its to-dos and owners, and each outcome a goal with a target. An AI assistant connected to Leantime sets all three up from your document in a few minutes.

### Is a theory of change the same as a logic model?

Close, but not the same. A theory of change explains why the change will happen. A logic model lists the parts in a row. See [What is a logic model?](/knowledge-base/logic-model/)

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Fill in a logic model from your grant proposal](/ai/logic-model-from-grant-proposal/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Set goals and check in on them every week](/ai/goals-check-in/)
- [What is a logic model?](/knowledge-base/logic-model/)
- [Free logic model template, with filled-in examples](https://leantime.io/logic-model-template/)
- [Leantime for non-profits](/getting-started/nonprofits/)
