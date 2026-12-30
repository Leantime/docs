---
title: "Plan a new feature with your AI assistant"
description: "Turn a feature idea into a spec doc, one milestone per phase and tagged to-dos in Leantime, so you, your team and your AI agents work from the same plan."
head:
  - tag: title
    content: "Feature planning with AI in Leantime: spec, phases and to-dos"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "An AI assistant connected to Leantime"
    - "A project for new features, or the Company Manager role or higher to create one"
    - "For the spec doc: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A spec doc, a milestone for each phase that starts after the one before, and to-dos under each milestone tagged with the feature"
---

You can plan a new feature with an AI assistant like Claude in Leantime. Describe the idea in a chat. The assistant writes the spec as a doc. It adds a milestone for each phase and puts the to-dos under each one, tagged with the feature. You get a plan everyone can follow, including other AI agents.

New features usually start in a chat, a meeting or someone's head. The spec ends up in one place and the tasks in another. The order of the work lives nowhere. In Leantime the plan has one shape you can repeat for every feature:

- **One doc** for the spec. It says what problem the feature solves and who it's for. It also holds what's in, what's out and the decisions made.
- **One milestone per phase,** each starting after the one before. For example, the build comes before the launch.
- **To-dos under each milestone,** tagged with the feature so you can filter for it.

Use one project for all your new features. Each feature gets its own doc, milestones and tag. The project stays readable as it grows.

## How do I turn a feature idea into a plan?

Copy this into your assistant. Change the feature and the project to yours.

```
I want to add online ordering to the café's website. In the
project "New Features", create:
1. A doc called "Online ordering: spec" with the problem, who it's
   for, what's in the first version, what's not, and open questions.
2. Milestones: "Online ordering: phase 1 build", "Online ordering:
   launch" and "Online ordering: phase 2". Each one starts after
   the one before.
3. To-dos under each milestone, tagged online-ordering. Start
   phase 1 with "Write the plan and get it approved."
Assign everything to me. Show me the spec before you add the to-dos.
```

The assistant writes the spec first and shows it to you. Fix anything that's wrong. Then let it add the milestones and to-dos. The to-dos then come from a plan you agreed to, not a guess.

## Keep the spec as the source of truth

The doc is where decisions live. Give it a **Decisions** section at the end. Each time something is settled, the assistant adds a line with what was decided and why:

```
We decided online ordering won't take payments in phase 1. Add
that to the Decisions in "Online ordering: spec". Move any payment
to-dos to phase 2.
```

From Leantime 3.19, the assistant can also change what's already in a doc. For example, it can update the scope at the top. A change replaces the doc's whole text, so ask it to show you the new text first. Each change is kept in the doc's history. On 3.18, it can only add to the end. Change the rest in Leantime (see [Docs](/using-leantime/docs/)).

Deleting a doc can't be undone. The assistant asks you first.

## Start every phase with a plan to-do

Start each phase with the to-do "Write the plan and get it approved." Then nobody starts too early. Do other people or AI agents know parts of the work best? Add a to-do for each talk, like "Agree the payment setup with Sam." Those happen before the build.

## Use it with AI agents

If AI agents do some of the work, the same plan keeps them in step:

- **Tags tell each agent which to-dos are theirs.** For example, online-ordering-claude on the to-dos an agent builds.
- **The doc is the brief.** Point the agent at it: "Read 'Online ordering: spec' and start with the plan to-do."
- **Each agent updates its to-dos** as it works. You see progress on the milestones without asking.

```
Read the doc "Online ordering: spec" in "New Features". Find the
to-dos tagged online-ordering-claude under phase 1. Start with
"Write the plan and get it approved" and stop for my approval.
```

For the rest of the setup, see [Give each AI agent its own to-do list](/ai/agent-todo-lists/). Also see [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/).

## What should I check?

Look over these before you rely on the plan:

- **Scope is in the doc.** What's in the first version and what's not should be written down. The to-dos alone don't say it.
- **Each milestone starts after the one before.** Then the phases show in order on the project's timeline.
- **Dates are placeholders until there's a plan.** Ask the assistant to say so in each milestone. Change the dates once the plan has an estimate.
- **Every to-do has the feature tag.** Without it, the feature's to-dos are hard to find once the project has several features.

## What if something goes wrong?

Most problems are one of these:

- **Too many to-dos for later phases:** keep later phases short, one to-do per item. Add detail when that phase starts.
- **The assistant can't assign someone:** that person isn't on the project team. Add them to the project first.
- **The milestones overlap or are out of order:** ask the assistant to fix the dates. Each milestone should start after the one before.
- **The assistant can't make the doc:** making docs needs Leantime Cloud, or 3.18 with MCP Server 2.2.0. On older versions, make the doc in Leantime and paste the spec in.

## Questions people ask

### What is feature planning?

Deciding what a new feature does and who it's for. You also decide what's in the first version and the order of the work. In Leantime the plan is a spec doc, a milestone for each phase and the to-dos under them.

### Do I need a separate project for every feature?

No. One project for all new features works better. Each feature gets its own doc, milestones and tag. Filter by the tag to see one feature.

### Can ChatGPT plan a feature in Leantime?

Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The plan lives in Leantime, so it stays when the chat ends.

## The same plan for other work

The same shape works for anything with phases. You get a doc, a milestone per phase and the to-dos under each one.

- **A class:** [Turn your syllabus into a semester plan](/ai/syllabus-to-semester-plan/)
- **A thesis or a grant:** [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/)
- **A party or a wedding:** [Plan a party or a wedding](/ai/plan-a-party/)
- **A renovation:** [Run a home project, on your own or with a contractor](/ai/home-project/)

## Related

- [Turn a brain dump into a project](/ai/brain-dump-to-project/)
- [Sort your ideas and pick what to do next](/ai/sort-your-ideas/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Plan a sprint and check it's on track](/ai/run-a-sprint/)
- [Keep a decision log your AI assistant can read](/ai/decision-log/)
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [AI guides for Leantime](/ai/guides/)
