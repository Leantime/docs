---
title: "Turn a grant or thesis timeline into milestones"
description: "Give your AI assistant a thesis plan or a grant's timeline. It sets up milestones in order in Leantime, adds the deadlines as to-dos and reminds you early."
head:
  - tag: title
    content: "Turn a thesis or grant timeline into milestones with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your timeline: a thesis plan, a grant's work plan, or just the phases and dates you know"
  result: "Milestones in order on the project's timeline, deadlines as to-dos, and earlier reminders for the ones that matter most"
---

A thesis, a dissertation or a grant runs for months or years. The plan lives in an application PDF or an email from your advisor, and the deadlines sneak up. Your AI assistant can turn that plan into [milestones](/using-leantime/roadmap-planning/) in Leantime and set them in order. It adds the hard deadlines as to-dos with reminders.

## Give the assistant your timeline

Paste the work plan from your application, or write the phases you know:

```
Set up my thesis timeline in the project "Thesis: urban heat and
tree cover". Phases:
- Literature review chapter: 11 January to 26 March
- Fieldwork, the tree survey: 5 April to 25 June
- Analysis: 5 July to 24 September
- Full draft to my advisor: 4 October to 17 December
Each phase starts after the one before it.
Deadlines: ethics approval renewal by 15 March, interim report to
the funder by 30 June.
Show me the plan before you create anything.
```

Once you say yes, the assistant:

- **Creates one milestone per phase,** with its start and end date. They show on the project's timeline.
- **Links each milestone to the one before it,** so the timeline shows the order. It creates the milestones first, then sets the links.
- **Adds each deadline as a to-do** with its due date and assigns it to you.

If the project doesn't exist yet, ask the assistant to create it first. It may ask which client the project is for. On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, say "none" for a personal project. It then goes under the default client from **Company Settings**. With no default client set, it has no client. On older versions, every project needs a client. Pick one.

## Get reminded earlier for the big deadlines

Leantime's morning summary reminds you the day before a to-do is due and on the morning itself. For a funder report, that's too late. Ask for more:

```
For the interim report to the funder, remind me more often.
```

The assistant sets the to-do to remind you **more**: every morning from its start date, or for the three days before it's due. See [How do reminders work?](/using-leantime/mobile-app/#how-do-reminders-work)

## Break the first phase into steps

A milestone that lasts three months is still too big to start. Ask for the first few steps:

```
Add three to five to-dos under "Literature review chapter" for the
first two weeks. Keep each one small.
```

If one of them still won't start, see [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/).

## What if something goes wrong?

- **The dates look a day off when the assistant reads them back:** it shows dates in UTC. Check the timeline in Leantime, and ask it to move any that are wrong.
- **A milestone isn't linked to the one before it:** ask "Link Analysis to Fieldwork." The assistant sets the link on the milestone.
- **The phases changed:** give the assistant the new dates for every phase that shifts. It moves those milestones.

## Related

- [Turn your specific aims into milestones](/ai/specific-aims-to-milestones/): start from your aims instead of a timeline
- [Track research progress with a number](/ai/research-goal-numbers/)
- [Turn advisor or funder meetings into to-dos](/ai/advisor-meeting-to-todos/)
- [Draft a research update and post it to the project](/ai/research-update/)
- [Organize research and academic work in Leantime](/getting-started/research/)
