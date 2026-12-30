---
title: "Set goals and check in on them every week"
description: "Have an AI assistant set up goals in Leantime with milestones and to-dos, then update the numbers every week and post a check-in for your team."
head:
  - tag: title
    content: "Set and check in on project goals with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: schedule
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Goals switched on in the project"
    - "The Editor role or higher, and a place on the project's team"
  result: "Goals with milestones and to-dos, updated numbers every week, and a check-in under Project Updates"
---

Your AI assistant can turn what you want a project to achieve into [goals](/using-leantime/goals/) in Leantime, each with a number to move. It can also plan the milestones and to-dos that should move it. Then, once a week, it can update the numbers, flag the goals that are falling behind, and post a short check-in on the project for your team. If you use OKRs, this is your weekly OKR check-in.

## Set up your goals

Tell the assistant what the project is for, how you'll measure it, and where the numbers are today:

```
In the Website Redesign project, set up goals for the relaunch on a new
goal board called "Relaunch goals":
1. More visitors sign up for the newsletter. We track newsletter
   sign-ups per month: 120 now, 300 by the end of March.
2. More people finish checkout. We track the checkout completion
   rate: 62% now, 80% by the end of March. It depends on the
   "Checkout rebuilt" milestone.
For the first goal, add a milestone "Newsletter sign-up on every page"
from 7 December to 29 January, with to-dos for the work it needs.
Show me the plan before you create anything.
```

The assistant creates the board, then each goal with its start, current and target number. It links the second goal to the milestone you named, and adds the new milestone and its to-dos. Asking for the plan first gives you a chance to change the to-dos before they exist.

![Two goals on a goal board in Leantime after a check-in: one On Track at 20%, one At Risk at 11%, each with its linked milestone](/_images/ai/leantime-ai-goals-board-after-check-in.webp)

Good to know:

- **A goal is a result, not a task.** "More people finish checkout" with a number to move works better than "Rebuild the checkout". The work goes in milestones and to-dos (see [Why doesn't finishing a milestone change the goal's number?](/using-leantime/goals/#why-doesnt-finishing-a-milestone-change-the-goals-number)).
- **Several milestones per goal.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, ask "Also link the goal to the milestone 'Payments live'". The ones already linked stay linked, and the assistant can unlink one too. On older versions, linking another milestone replaces the first. Link more on the goal's **Progress** tab (see [How do I link a goal to milestones?](/using-leantime/goals/#how-do-i-link-a-goal-to-milestones)).
- **Name the board or the goals you want.** The assistant can't list a project's goal boards. When a project has goals already, it finds the board through them. For a new board, ask it to create one.

## Check in every week

Give the assistant this week's numbers:

```
Goals check-in for Website Redesign. This week's numbers:
newsletter sign-ups 156 a month, checkout completion 64%.
Update both goals. For each one, tell me how far it is from start to
target, and whether it's on track for its end date, also looking at
its milestone. Set the status to At Risk when it isn't.
Then post a project update called "Goals check-in" with one line per
goal and what's next, status yellow if any goal is at risk.
```

The assistant updates each goal's **Current** number. It compares the progress with the time left and with how far its milestone has come, and sets the status. It answers with something like this, and posts the same under **Project Updates** on the project's overview:

> **Goals check-in, week of 1 December**
>
> - **More visitors sign up for the newsletter:** 156 a month, up from 120 (target 300). 20% of the way. On track.
> - **More people finish checkout:** 64%, up from 62% (target 80%). 11% of the way, with the checkout rebuild due 30 January. At risk.
>
> Next: the sign-up form in the footer (Newsletter sign-up on every page).

![The goals check-in as a project update on the Website Redesign overview, with status yellow](/_images/ai/leantime-ai-goals-check-in-project-update.webp)

The project's team is told about the update like any project update. It also goes to Slack or another chat tool if the project sends its updates there (see [Project integrations](/using-leantime/integrations/)).

### Where do the numbers come from?

From you, unless the assistant can read them somewhere. Leantime keeps the goal's number, but it doesn't count sign-ups or sales itself. If your assistant is also connected to the tool that has the number, like a spreadsheet or your analytics, ask it to look the number up there first.

### Can it run every week on its own?

> Each step these requests ask for was tested with Leantime 3.17. But the requests weren't run as a whole in an assistant, either by hand or on a schedule. Check the first few check-ins before you rely on them.

Yes. Ask Claude in a chat to run it every week, the same way as the [morning standup](/ai/standup-report/#every-morning-on-a-schedule) (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)). The task needs the numbers from somewhere it can read them. Otherwise it can only update the statuses from the milestones and post a reminder to add the numbers.

## What if something goes wrong?

- **"No goals found":** the assistant only sees goals in projects you're on. Ask an administrator to add you to the project's team, even if you're an owner or administrator yourself. Check too that **Goals** is switched on for the project (see [How do I switch features on or off for a project?](/using-leantime/managing-projects/#how-do-i-switch-features-on-or-off-for-a-project)).
- **A goal won't link to a milestone:** the milestone belongs to another project. A goal can only link to milestones in its own project.
- **The project overview's to-do counts look wrong:** that's Leantime 3.17. Ask the assistant to count from the to-do list instead. From 3.18 the counts are right.
- **The assistant can't link a goal to a bigger goal:** project goals count toward program or strategy goals. That needs the [Programs](/plugins/programs/) or [Strategy Pro](/plugins/strategy-pro/) plugin. It also needs Leantime Cloud or 3.18 with MCP Server 2.2.0. On older versions, link it in Leantime (see [Can a project goal count toward a bigger goal?](/using-leantime/goals/#can-a-project-goal-count-toward-a-bigger-goal)).

## Related

- [Goals](/using-leantime/goals/)
- [Milestones](/using-leantime/roadmap-planning/)
- [Get a standup report every morning](/ai/standup-report/)
- [AI guides for Leantime](/ai/guides/)
