---
title: "Log work you already did"
description: "Tell your AI assistant what you finished today, and it adds each piece of work to Leantime as a done to-do, with the time logged and a tag."
head:
  - tag: title
    content: "Log finished work in Leantime with Claude or ChatGPT"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "Claude or ChatGPT connected to Leantime"
    - "Time tracking switched on in the project, to log the time"
  result: "Done to-dos for the work you finished, each with its time logged and a tag"
---

A lot of work is done before anyone writes it down. Someone asks for help, you fix it, and you move on. That work never becomes a to-do. So it doesn't show in Leantime, in your timesheet or in a weekly summary. It still happened, and it still took your time.

Tell your assistant what you finished. It adds each piece of work as a to-do that's already **Done**, logs the time on it and tags it. Do it at the end of the day, or right after a busy hour.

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
- **In summaries:** a [standup report](/ai/standup-report/) or [weekly summary](/ai/weekly-summary/) counts this work like any other finished to-do.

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

## Tips

- **One to-do per piece of work,** not one for the whole day. Then each one can be counted and tagged.
- **Use the same tags every time,** like `accounts` or `printers`. After a few weeks, you can see where your time goes. Filter the to-dos by a tag (see [How do I find everything with a tag?](/using-leantime/tags/#how-do-i-find-everything-with-a-tag)).
- **Say whether the time is billable.** If you don't, the assistant asks or picks a type. You can change the type later in your timesheet.
- **Add a link or number** that helps find it again later, like the ticket number from another tool. Leave out passwords, phone numbers and other private details.

## What are the limits?

- **Time tracking needs to be on** in the project. If it's switched off, the assistant can create the to-dos but can't log the time.
- **Everything is logged in your name,** as the person signed in to the assistant.
- **It can't delete to-dos.** If it created one you don't want, delete it in Leantime.
- **What you write goes to your AI provider.** Check that this is allowed for your team before you log customer work.

More limits that apply to every recipe are on [Things your AI assistant can do in Leantime](/ai/recipes/#what-are-the-limits).

## Related

- [Things your AI assistant can do in Leantime](/ai/recipes/): more recipes
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Time tracking](/using-leantime/timesheets/)
- [Tags](/using-leantime/tags/)
