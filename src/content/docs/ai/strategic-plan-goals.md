---
title: "Set strategic plan goals that add up"
description: "Set yearly goals for your strategic plan and let project goals count toward them. Your AI assistant sets up the goals and targets and links them."
head:
  - tag: title
    content: "Nonprofit strategic plan in Leantime: goals that add up"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: strategy-pro
    for: "for the strategy and goals that add up"
  - need: programs
    for: "for program goals under the strategy"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "An AI assistant connected to Leantime"
    - "A strategy, with the programs or projects that do the work under it"
    - "For linking goals from chat: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "Your strategic plan's goals on the strategy, a goal on each program that counts toward one of them, and numbers that add up on their own"
---

You can turn a strategic plan into goals that add up with an AI assistant like Claude in Leantime. The assistant creates your plan's goals on a strategy, with targets. Then it adds a goal to each program that counts toward one of them. Once you link them, the strategy's numbers move as the programs make progress.

A strategic plan usually ends up as a PDF with three big goals and no way to see if they're moving. In Leantime it becomes a [strategy](/using-leantime/strategies/): the plan's goals sit on top, and the work underneath feeds them. Leantime connects your AI assistant to your real goals, hours and milestones. That way it writes from what happened instead of guessing. You can ask how the plan is doing any day.

## How do I set up strategic plan goals with AI?

Copy this into your assistant, with your plan's goals under it. Change the strategy name to yours.

```
Here are our three strategic plan goals for 2027. Create them on our
strategy "Every child reads by 10" in a focus area called "Children
and families", with a metric, start and target for each. Then add a
goal to each program that counts toward the right one. Show me how
they fit together before you create anything.
```

The assistant shows you the plan first:

> **Strategy: Every child reads by 10** (focus area: Children and families)
> - Students reading at grade level: 0 → 120
>   - After-School Tutoring: Tutored students reading at grade level: 0 → 120
> - Families reading together every week: 0 → 80
>   - Family Reading: Families reading together every week: 0 → 80
> - Active volunteer tutors: 0 → 30
>   - After-School Tutoring: Volunteer tutors active this term: 0 → 30

Say "Go ahead" when it's right. The assistant creates the focus area and the goals on the strategy and on each program.

## Link the goals so they add up

Ask the assistant to link them:

```
Let each strategy goal add up the program goals under it. Then link
each program goal to the strategy goal it reports into.
```

The assistant sets each strategy goal to **Link & Report**. Its **Current Value** then becomes the sum of the goals linked to it. Then it links each program goal. In Leantime, the same settings are **Dependency Reporting** on the strategy goal and **Which goal will this report into?** on the program goal. On versions before 3.18, set them there yourself.

![A project goal in Leantime with Which goal will this report into? set to a strategy goal](/_images/plugins/leantime-goal-reports-into.webp)

The assistant can also list the strategy goals a program can link to. Ask "Which strategy goals can the program After-School Tutoring report into?" when you're not sure. See [How do my projects' goals count toward the strategy?](/using-leantime/strategies/#how-do-my-projects-goals-count-toward-the-strategy)

## Check in on the plan

```
How is our strategic plan doing? For each strategy goal, show the
target and the program goals that feed it, with their numbers added
up.
```

The assistant reads each strategy goal and the program goals linked to it. Ask it every month, or before a board meeting.

## What should I check?

Look over these before you rely on the result:

- **Every goal has a number.** "Strengthen families" can't add up. "Families reading together every week: 80" can.
- **The program is under the strategy.** A program goal can only link to the goals of the strategy it belongs to. Connect the program first (see [How do I connect a project or program to my strategy?](/using-leantime/strategies/#how-do-i-connect-a-project-or-program-to-my-strategy)).
- **Don't count twice.** If two programs feed the same goal, make sure they count different people.

## What if something goes wrong?

Most problems come down to one of these:

- **The strategy goal shows the wrong total:** check that it's set to **Link & Report** and that each program goal is linked to it.
- **The program goal can't link:** the strategy goal is set to **Do not link**, or the program isn't under the strategy.
- **The assistant can't create goals on the strategy:** you need to be on the strategy's team.

## Questions people ask

### How do I make a nonprofit strategic plan measurable?

Give each goal in the plan a number, a start and a target. Then link the work that moves it. In Leantime the plan's goals sit on a strategy, and program goals add up into them.

### Can I use OKRs for a nonprofit?

Yes. Treat each strategy goal as a key result with a number and a target. The program goals that feed it are each team's own key results, and Leantime adds them up.

### Can ChatGPT help with a strategic plan?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Fill in a logic model from your grant proposal](/ai/logic-model-from-grant-proposal/)
- [Prepare a quarterly board report](/ai/board-report/)
- [Set goals and check in on them every week](/ai/goals-check-in/)
- [Strategies](/using-leantime/strategies/)
- [Leantime for non-profits](/getting-started/nonprofits/)
