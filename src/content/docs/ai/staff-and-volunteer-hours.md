---
title: "Plan staff and volunteer hours across programs"
description: "See who works on which program and how many hours they logged. Your AI assistant plans each person's week so nobody is booked past their hours."
head:
  - tag: title
    content: "Volunteer schedule and staff hours across programs in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for each program's people and capacity warnings"
    without: "plan from the projects' teams instead"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Each person's weekly hours set on their profile"
    - "The Company Manager role or higher, to read your team's hours"
  result: "Who's on each program, the hours they logged last week, and next week's to-dos spread out so nobody goes past their hours"
---

You can plan staff and volunteer hours with an AI assistant like Claude in Leantime. The assistant reads who's on each program and how many hours they logged last week. Then it spreads next week's to-dos across the days so nobody is booked past the hours they can give.

Small teams and volunteers often work on several programs at once. That's how people end up booked for 30 hours when they can give 20. Leantime connects your AI assistant to your real goals, hours and milestones. That way it plans from what's really on each person's plate.

## Set each person's hours once

Each person's weekly hours live on their profile in Leantime. An administrator sets them once under **Company → User Management** (see [How do I set how many hours someone works?](/using-leantime/user-management/#how-do-i-set-how-many-hours-someone-works)). For volunteers, set the **Employment type** to **Volunteer** too.

With the Programs plugin, the assistant can also read each person's hours on a program. It can change them too. Otherwise, tell it the hours in your request, as below.

## How do I plan my team's week with AI?

Copy this into your assistant. Change the programs, people and hours to yours.

```
Who is working on After-School Tutoring and Family Reading next
week, and how many hours did each person log last week? Sam can
give 20 hours a week. Spread Sam's open to-dos over next week so
he stays under 20, and show me before you change anything.
```

The assistant reads each program's team, last week's hours and Sam's open to-dos. It writes something like:

| Person | Programs | Hours last week | Can give |
| --- | --- | --- | --- |
| Jordan Lee | After-School Tutoring | 38 | 40 |
| Priya Shah | Family Reading | 30 | 32 |
| Sam Rivera | Both | 24 | 20 |

> Sam went over last week. Next week I've put 18 hours of his to-dos on Monday to Thursday. "Ask current tutors to bring a friend" moves to the week after.

Say "Go ahead" and the assistant sets the planned dates on each to-do. Sam sees them on his calendar in Leantime.

## See it per program

With the Programs plugin (Program Plans on the marketplace), each program's **Resources** page books each person's hours per project. The assistant can read and change that plan too:

```
Book Sam Rivera for 12 hours a week on After-School Tutoring and 8
on Family Reading. Then tell me anyone booked past their hours.
```

It shows each person's hours available and planned, so you see who's booked past their hours. The **Resources** page in Leantime marks them too. See [How do I plan people's time with Resources?](/using-leantime/programs/#how-do-i-plan-peoples-time-with-resources)

A person also needs to be on a project's team to log time there. The assistant tells you when someone isn't.

![A program report's Resources & Coverage tab in Leantime: people at 87% of capacity, budget and partners, weekly hours per project, and one person booked over their hours](/_images/plugins/leantime-program-report-resources.webp)

## When someone leaves or cuts back

Staff change in the middle of a grant. Someone leaves, or drops to part-time. Ask the assistant to move their hours and show you the gap:

```
Ben is leaving the Community Food Access grant on Friday. Sam takes
12 of Ben's hours on the food pantry. Show me what's left uncovered,
and check with me before you remove Ben from the plan.
```

The assistant reads the program's plan and books Sam's new hours. It sets Ben's hours to 0 and tells you how many hours nobody covers yet:

> Ben had 20 hours a week on the food pantry. Sam now has 12 of them, so 8 hours a week are uncovered. Sam isn't on the food pantry's team yet, so he can't log time there. Should I add him?

- **Removing someone from the plan can't be undone.** It only takes them off the program's **Resources**. The time they logged stays, and so do their project teams.
- **Leaving for good?** Take them off the projects' teams too. An Administrator can then deactivate their user (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)).
- **Check the budget.** A change in staff often changes the personnel line. Some funders want to approve a change in key staff first.

## What should I check?

Look over these before you rely on the result:

- **Hours that were logged.** "Hours last week" counts time people logged in Leantime. Volunteers often forget. A quick reminder on Friday helps.
- **Each to-do's size.** The assistant plans from the hours planned on each to-do. Give big to-dos a number first, or tell the assistant how long they take.
- **Ask first.** Moving someone's work changes their week. Check with them before you say "Go ahead."

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant only sees your own hours:** reading your team's hours needs the Company Manager role or higher.
- **Someone is missing:** they're not on the program's team. Add them to the team first.
- **Sam asks where his week is:** his planned to-dos are on his **My Calendar**. Planned days show as "Planned:" items, and planned times as "Planned Edit:". No "Planned:" items? He may have turned off **Show planned days** in his calendar settings (see [Why do some to-dos show as "Planned:"?](/using-leantime/calendars/#why-do-some-to-dos-show-as-planned)).

## Questions people ask

### How do I make a volunteer schedule?

Start from the hours each volunteer can give and the work each program needs. In Leantime each person's hours are on their profile, and an AI assistant spreads their to-dos over the week to fit.

### How do I keep staff from being overbooked?

Set each person's weekly hours once, then plan against them. Leantime's Programs plugin warns about anyone booked past their hours. An AI assistant can move to-dos to the next week when someone is full.

### What happens to a grant when someone leaves?

Their hours need a new owner, and the funder may need to know. In Leantime the assistant moves their hours to someone else on the program and tells you what's left uncovered. The time they already logged stays.

### Can I use ChatGPT for this?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then use the same request.

## Related

- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Track every grant across your programs](/ai/grant-tracking/)
- [Programs](/using-leantime/programs/)
- [Leantime for non-profits](/getting-started/nonprofits/)
