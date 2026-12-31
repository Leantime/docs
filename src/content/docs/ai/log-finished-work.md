---
title: "Log your time and the work you already did"
description: "Tell your AI assistant what you finished, or start and stop a timer from the chat. It logs the time in Leantime and adds up your hours for the week."
head:
  - tag: title
    content: "Log your time with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: gmail
    for: "to log work from your inbox"
    without: "list the work yourself"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "Claude or ChatGPT connected to Leantime"
    - "Time tracking switched on in the project, to log the time"
  result: "Your work and time in Leantime, and your week's hours whenever you ask"
---

A lot of work is done before anyone writes it down. Someone asks for help, you fix it, and you move on. That work never becomes a to-do. So it doesn't show in Leantime, in your timesheet or in a weekly summary. It still happened, and it still took your time.

Tell your assistant what you finished. It adds each piece of work as a to-do that's already **Done**, logs the time on it and tags it. Do it at the end of the day, or right after a busy hour.

You can also track time as you work. Start a timer on a to-do from the chat and stop it when you're done. Then ask how many hours you logged this week.

## Ask at the end of the day

List what you did in your own words, with roughly how long each thing took:

```
Log what I finished today in the Leantime project "IT Help".
Create one to-do for each item, set it to Done, assign it to me,
and log the time on it for today as General, not billable.
Tag each one with its area.
- Reset the laptop password for a new sales hire. 15 min. Area: accounts
- Got the 2nd floor printer printing again (paper jam). 20 min. Area: printers
- Gave the design team access to the shared photo drive. 10 min. Area: access
Show me the list first.
```

The assistant shows you what it will create and waits:

> **You:** Log what I finished today in the Leantime project "IT Help". …
>
> **Assistant:** I'd create these 3 to-dos in IT Help, all Done, assigned to you, with time logged for today as General, not billable:
>
> 1. **Reset the laptop password for a new sales hire.** 0.25 h. Tag: accounts
> 2. **Got the 2nd floor printer printing again (paper jam).** 0.33 h. Tag: printers
> 3. **Gave the design team access to the shared photo drive.** 0.17 h. Tag: access
>
> That's 45 minutes in total. Shall I create them?
>
> **You:** Yes.
>
> **Assistant:** Done. 3 to-dos are in IT Help, marked Done, with 0.75 hours logged.

You don't need a neat list. "This morning I fixed Dana's printer, about 20 minutes, and set up two laptops for the new hires, an hour" works too. The assistant splits it into to-dos and asks if anything is unclear.

## What do I see in Leantime?

- **The to-dos,** in the project's **Done** column, with their tags. Choose **Table** to see them in a list.
- **The time,** in your timesheet for today (see [Time tracking](/using-leantime/timesheets/)).
- **In summaries:** a [standup report](/ai/standup-report/) or [weekly summary](/ai/weekly-summary/) goes by the day a to-do was set to Done. A to-do that's added straight as Done has no such day, so they can miss it. To count it for today, ask: "Add each one first, then set it to Done as a second step."

![The IT Help to-dos in the Table view: three Done to-dos and one In Progress, each with a tag and its logged hours](/_images/ai/leantime-ai-log-time-todos.webp)

## Log it from your inbox or support tool

If the work happened in emails or support conversations, the assistant can read them instead of your list. It needs that tool connected, for example the Gmail connector in Claude (see [Turn emails into tasks](/ai/emails-to-tasks/)).

```
Read the support conversations I answered today in Gmail, under the
label "Support". For each one, create a Done to-do in the Leantime
project "IT Help" with what the person needed and what I did. Log
10 minutes on each unless the conversation shows it took longer.
Tag each one with its area. Show me the list first.
Only read emails: never send, reply to or forward one.
```

Check the times it suggests. It can only guess how long something took.

## How do I time work as I go?

Start a timer on a to-do from the chat, and stop it when you're done:

```
Start my timer on the Leantime to-do "Set up the new printer in reception".
```

```
Stop my timer.
```

When you stop it, the time is logged on the to-do: 40 minutes shows as 0.67 hours. It's the same timer as **Start timer** in Leantime, so you can also stop it there. On your phone, open **You → Time** in the mobile app and tap **Punch Out**.

The timer logs time as **General, billable**. For work that isn't billable, change the type in your timesheet afterwards (see [Time tracking](/using-leantime/timesheets/)). Or skip the timer and log the time at the end of the day, as above.

## How many hours did I log this week?

Ask for your total and how it breaks down:

```
How many hours did I log this week in the Leantime project "IT Help"?
Break it down by to-do, and by billable and not billable.
```

> **Assistant:** You logged **1.42 hours** in IT Help this week:
>
> - Set up the new printer in reception: 0.67 h
> - Got the 2nd floor printer printing again (paper jam): 0.33 h
> - Reset the laptop password for a new sales hire: 0.25 h
> - Gave the design team access to the shared photo drive: 0.17 h
>
> 0.75 h wasn't billable and 0.67 h was.

Leave out the project name to count every project you logged time in. On your phone, **You → Time** in the mobile app shows the same week (see [How do I track my time?](/using-leantime/mobile-app-how-to/#how-do-i-track-my-time)).

## Tips

- **One to-do per piece of work,** not one for the whole day. Then each one can be counted and tagged.
- **Use the same tags every time,** like `accounts` or `printers`. After a few weeks, you can see where your time goes. Filter the to-dos by a tag (see [How do I find everything with a tag?](/using-leantime/tags/#how-do-i-find-everything-with-a-tag)).
- **Say whether the time is billable.** If you don't, the assistant asks or picks a type. You can change the type later in your timesheet.
- **Add a link or number** that helps find it again later, like the ticket number from another tool. Leave out passwords, phone numbers and other private details.

## What are the limits?

- **Time tracking needs to be on** in the project. If it's switched off, the assistant can create the to-dos but can't log the time.
- **The timer always logs billable time.** A chat can't change that yet.
- **The mobile app's Start Work is a separate timer.** It runs on your phone, and a chat can't see or stop it.
- **Time goes to the Leantime user the assistant connects as.** If you connected with your own sign-in or personal token, that's you. With a shared API key, it goes to the API user, not your timesheet (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)).
- **It made a to-do you don't want.** Ask it to archive the to-do, or to delete it. It asks you before it deletes, and it can't delete a to-do with logged time. (Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later. On older versions, delete it in Leantime.)
- **What you write goes to your AI provider.** Check that this is allowed for your team before you log customer work.

More limits that apply to every guide are on [AI guides for Leantime](/ai/guides/#what-are-the-limits).

## Related

- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/)
- [Make the plan after you start](/ai/plan-after-you-start/): turn a few weeks of finished work into milestones
- [Save handwritten notes and a work log to your private Notes](/ai/notes-and-work-log/)
- [AI guides for Leantime](/ai/guides/): more guides
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Check your week's time before it's approved or billed](/ai/check-your-weeks-time/)
- [Time tracking](/using-leantime/timesheets/)
- [All the ways to start a timer](/using-leantime/start-a-timer/)
- [Leantime mobile app: how to](/using-leantime/mobile-app-how-to/)
- [Tags](/using-leantime/tags/)
