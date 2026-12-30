---
title: "Get a standup report every morning"
description: "Have an AI assistant write a project's standup from Leantime: done, in progress, waiting, blocked and time logged, on request or every morning."
head:
  - tag: title
    content: "Write your daily standup report with AI in Leantime"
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
  result: "A short standup per project, in your chat or posted as a project update every morning"
---

Your AI assistant can write the daily standup for a project from what's in Leantime. It lists what got done since yesterday and what's in progress. Then it adds what's waiting, what's blocked and the time people logged. Ask for it when you need it. Or have Claude write it every morning and post it as a project update. Then the team reads it before the meeting, or instead of one.

## Ask when you need it

```
Write the standup for the Website Redesign project since yesterday
9:00. One line per to-do, with its number. Leave out empty sections.
```

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, that's all it takes. The assistant gets the whole standup from Leantime in one go:

- what was moved to Done, and by whom
- what's in progress, waiting or blocked
- what's coming up or overdue
- the milestones and project updates
- the time logged

Assistants that list ready-made requests also offer it as Leantime's **Project standup**. In Claude Code, type `/` to find it.

On older versions, name each section:

```
Write the standup for the Website Redesign project:
- Done: to-dos that are Done and changed since yesterday 9:00.
- In progress: to-dos In Progress, with who has them and the hours logged on them.
- Waiting for approval: to-dos in Waiting for Approval.
- Blocked: Blocked to-dos, with the latest comment saying why.
- Time: the hours each person logged yesterday.
One line per to-do, with its number. Leave out empty sections.
```

The assistant reads the project's to-dos, comments and timesheets, and answers with something like this:

> **Website Redesign: standup, Tuesday 24 November**
>
> **Done**
> - #12 Write the new homepage copy (Ada)
>
> **In progress**
> - #40 Draft the launch announcement email (Ada), 1.5 hours logged
>
> **Waiting for approval**
> - #42 Add a Back to top link on long pages (Ben)
> - #43 Add alt text to the product images (Ben)
>
> **Blocked**
> - #39 Fix the checkout error in Safari (Chloe). There's no comment saying why: ask Chloe.
>
> **Time logged yesterday:** Ada 1.5 hours

For your own standup across all your projects, ask "Give me my standup: what I finished yesterday, what's due today, and anything overdue or blocked."

## Every morning, on a schedule

> A scheduled run that reads Leantime was tested in Claude. Posting the standup on a schedule wasn't. Read the first few standups it writes before you rely on it.

1. **Add Leantime as a connector in Claude** (see [Add Leantime as a connector in Claude](/ai/guides/#add-leantime-as-a-connector-in-claude)). A scheduled task runs in the cloud. It uses the connectors of your Claude account, not a Leantime connection you added in Claude Code on your computer.
2. **In a Claude chat, ask for it on a schedule.** Start with when, like "Every working day at 9:00," the same time the instructions count from. Then give it instructions like these (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)). If you work in Claude Code, you can create it at [claude.ai/code/routines](https://claude.ai/code/routines) or with `/schedule` instead.

```
Every working day, write the standup for the Leantime project
"Website Redesign", using what changed since the previous working day
at 9:00:
- Done: to-dos moved to Done since then.
- In progress: to-dos In Progress, with who has them and the hours
  logged on them.
- Waiting for approval: to-dos in Waiting for Approval.
- Blocked: Blocked to-dos, with the latest comment saying why.
- Time: the hours each person logged on the previous working day.

One line per to-do, with its number. Leave out empty sections.
Post it as a project update on Website Redesign, formatted as
paragraphs and bulleted lists. Set the status to yellow if anything
is blocked or overdue, otherwise green.
```

The update appears on the project's overview under **Project Updates**. The project's team is told about it, like any project update (see [Notifications](/using-leantime/notifications/)). If the project sends its updates to Slack, Discord, Mattermost, Telegram or Zulip, it goes there too (see [Project integrations](/using-leantime/integrations/)).

Good to know:

- **Scheduled tasks in Claude Code:** see [Claude's documentation](https://code.claude.com/docs/en/routines) for what they need and how often they run.
- **It doesn't wait for your OK.** It posts the update on its own. Read the first few, and adjust the instructions if something is missing or too long.
- **One task can cover several projects.** Name each one, and ask for one update per project.

## What does "done since yesterday" mean?

On Leantime Cloud or 3.18 with MCP Server 2.2.0, it means moved to Done since the time you give. That goes for the short request and for the scheduled one. Leantime reads that from each to-do's status history, with who closed it. A to-do finished last week and edited yesterday doesn't count again.

On older versions, the assistant finds to-dos that are **Done** now and were **changed** since the time you give. It filters on when a to-do last changed, not on when it was moved to Done. So:

- A to-do finished last week and edited yesterday, for example to add a tag, shows up as done again.
- A to-do finished yesterday afternoon shows up, as long as nobody changed it back.

If a to-do appears that wasn't finished recently, ask the assistant to leave it out. The to-do's **History** tab in Leantime shows when its status changed.

## Tips

- **Keep blocked to-dos explained.** The report can only say why something is blocked if someone wrote it in a comment. A rule like "when you set a to-do to Blocked, add a comment" makes the report much more useful.
- **Time needs logging, and the right role.** The hours come from the project's timesheets (see [Time tracking](/using-leantime/timesheets/)). Time nobody logged doesn't show. Seeing everyone's time needs the Company Manager role or higher. As an Editor, leave out "with the hours logged on them" and the Time line, or ask only for your own hours.
- **Statuses differ per project.** If your project uses other names, like "Review" instead of "Waiting for Approval", use them in the request.
- **Formatting:** from Leantime 3.18 a project update keeps its bullets, bold and line breaks. On older versions, ask for "paragraphs and bulleted lists". Line breaks in plain text can run together into one paragraph.

## Related

- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/)
- [AI guides for Leantime](/ai/guides/): more guides
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Get a weekly project summary](/ai/weekly-summary/): the same idea, once a week, for the team, your manager or a client
- [Set goals and check in on them every week](/ai/goals-check-in/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/)
- [Use Leantime from your AI assistant: routines worth keeping](/ai/use-leantime-from-your-ai-assistant/#routines-worth-keeping)
- [Projects: what's on the project overview](/using-leantime/managing-projects/#whats-on-the-project-overview)
