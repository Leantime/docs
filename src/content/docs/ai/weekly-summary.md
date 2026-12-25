---
title: "Get a weekly project summary"
description: "Have an AI assistant write a project's weekly summary from Leantime and post it as a project update: done, blocked, next week, milestones and hours."
head:
  - tag: title
    content: "Write your weekly status update with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: schedule
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For everyone's logged hours: the Company Manager role or higher"
    - "For the short request: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A project update with the week's summary and a green, yellow or red status"
---

Your AI assistant can write a project's weekly summary, or status report, from what's in Leantime: what got done, what's waiting for approval or blocked, what's due next week, how the milestones are doing, what was decided and the time logged. It posts the summary as a project update. Then the team, your manager or a client can read where the project stands without a meeting. Ask for it on Friday, or have Claude write it every Friday on a schedule.

## Ask for it on Friday

```
Write the weekly summary for the Leantime project "Website Redesign",
since Monday. Show it to me first, and post it as a project update
after my OK.
```

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, that's enough. The assistant gets the whole week from Leantime in one go:

- what was moved to Done
- what's waiting or blocked
- what's coming up or overdue
- the milestones
- the decisions in this week's project updates
- the time logged

It sets the update's status too. Red means a milestone will be missed. Yellow means something is blocked or overdue. Otherwise it's green. Assistants that list ready-made requests also offer it as Leantime's **Weekly project summary**. In Claude Code, type `/` to find it.

On older versions, name each section:

```
Write the weekly summary for the Leantime project "Website Redesign",
for this week, since Monday:
- Done: to-dos that are Done and changed this week.
- Waiting for approval and Blocked: each to-do with who has it.
- Coming up: open to-dos due next week, and anything overdue.
- Milestones: each one's progress and end date.
- Decisions: from this week's project updates.
- Time: the hours logged this week, per person.
One line per to-do, with its number. Leave out empty sections.
Show it to me first, and wait for my OK before you post it as a
project update, formatted as paragraphs and bulleted lists. Set the
status to yellow if anything is blocked or overdue, red if a milestone
will be missed, otherwise green.
```

The assistant reads the project's to-dos, milestones, project updates and timesheets, shows you the summary, and waits. Once you say it's fine, it posts the summary as a project update. The update appears on the project's overview under **Project Updates**:

![A weekly summary posted by an AI assistant as a yellow Leantime project update: done, waiting for approval, blocked, coming up next week, milestones, decisions and time logged](/_images/ai/leantime-ai-weekly-summary-project-update.webp)

The project's team is told about it, like any project update (see [Notifications](/using-leantime/notifications/)). If the project sends its updates to Slack, Discord, Mattermost, Telegram or Zulip, it goes there too (see [Project integrations](/using-leantime/integrations/)).

To read it yourself without posting it, leave out the last four lines of the request.

## Every Friday, on a schedule

> A scheduled run that reads Leantime was tested in Claude. Posting the summary on a schedule wasn't. Read the first few summaries it posts before you rely on it.

1. **Add Leantime as a connector in Claude** (see [Add Leantime as a connector in Claude](/ai/guides/#add-leantime-as-a-connector-in-claude)). A scheduled task runs in the cloud. It uses the connectors of your Claude account, not a Leantime connection you added in Claude Code on your computer.
2. **In a Claude chat, ask for it on a schedule.** Start with when, like "Every Friday at 3pm," then give it instructions like these (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)). If you work in Claude Code, you can create it at [claude.ai/code/routines](https://claude.ai/code/routines) or with `/schedule` instead.

```
Every Friday, write the weekly summary for the Leantime project
"Website Redesign", for the week since Monday:
- Done: to-dos moved to Done this week.
- Waiting for approval and Blocked: each to-do with who has it.
- Coming up: open to-dos due next week, and anything overdue.
- Milestones: each one's progress and end date.
- Decisions: from this week's project updates.
- Time: the hours logged this week, per person.

One line per to-do, with its number. Leave out empty sections.
Post it as a project update on Website Redesign, formatted as
paragraphs and bulleted lists. Set the status to yellow if anything
is blocked or overdue, red if a milestone will be missed, otherwise green.
```

Good to know:

- **Scheduled tasks in Claude Code:** see [Claude's documentation](https://code.claude.com/docs/en/routines) for what they need and how often they run.
- **It doesn't wait for your OK.** It posts the update on its own. Read the first few, and adjust the instructions if something is missing or too long.
- **One task can cover several projects.** Name each one, and ask for one update per project.

## Who is it for?

- **The team,** who see the week in one place instead of in the board.
- **Your manager or a client** who can open the project: the updates are on its overview.
- **You, next week,** when you write the next one: the project's updates keep the history of every week.

## Tips

- **"Done this week" means moved to Done this week,** on Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. On older versions it means changed this week. A to-do finished earlier and edited this week shows up too (see [What does "done since yesterday" mean?](/ai/standup-report/#what-does-done-since-yesterday-mean)). If one appears that wasn't finished this week, ask the assistant to leave it out.
- **Keep blocked to-dos explained.** The summary can only say why something is blocked if someone wrote it in a comment.
- **Decisions come from project updates.** If your team records decisions in meeting notes, post them as a project update first (see [Turn meeting notes into to-dos](/ai/meeting-notes-to-todos/)).
- **Time needs logging, and the right role.** The hours come from the project's timesheets (see [Time tracking](/using-leantime/timesheets/)). Seeing everyone's time needs the Company Manager role or higher. Without it, the short request shows only your own hours and says so. On older versions, leave out the Time line or ask only for your own hours.
- **Statuses differ per project.** If your project uses other names, like "Review" instead of "Waiting for Approval", use them in the request.

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Get a standup report every morning](/ai/standup-report/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): a clean-up next to the weekly summary
- [Use Leantime from your AI assistant: routines worth keeping](/ai/use-leantime-from-your-ai-assistant/#routines-worth-keeping)
- [Projects: what's on the project overview](/using-leantime/managing-projects/#whats-on-the-project-overview)
