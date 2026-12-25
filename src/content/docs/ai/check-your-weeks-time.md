---
title: "Check your week's time before it's approved or billed"
description: "Ask your AI assistant to check your week's time in Leantime: missing days, long days, wrong types and finished work with no hours. Then fix it in the same chat."
head:
  - tag: title
    content: "Check your Leantime timesheet with AI before approval"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: recurring-tasks
    without: "add the Friday check to-do again each week"
  - need: schedule
    without: "ask for the check yourself on Fridays"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Editor role or higher, to log and fix your own time"
    - "The Company Manager role or higher, to check your team's time"
  where:
    - "Your AI assistant"
  result: "A week of time that's complete and right, before anyone approves or bills it"
---

Once a week, ask your AI assistant to check the time you logged in Leantime. It finds days with no time and days that are too long. It also finds entries without a description, and finished work with no hours. Then you fix it in the same chat. A five-minute check on Friday saves a long hunt when the invoice or the report is due.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with MCP Server plugin 2.3.0 or later. On Leantime 3.18, the assistant can log time but can't change or delete entries. Fix them [by hand](#can-i-check-without-ai) instead.
:::

## When should I check?

Check before someone else uses your time. For most people, that's Friday afternoon:

- **Before your manager approves it,** in the **MGR Approval** column.
- **Before it's billed** (see [Turn timesheets into an invoice](/ai/invoice-from-timesheets/)).
- **Before a report or a grant budget** uses the hours (see [Time and effort reporting](/ai/time-and-effort-reporting/)).

## Check your own week

```
Check my time in Leantime for this week, Monday to Friday:
- Days with no time logged.
- Days with more than 8 hours.
- Entries without a description.
- The same to-do logged twice on one day.
- To-dos I finished this week with no time logged.
List what you find, one line each, with the entry number.
Don't change anything yet.
```

The assistant answers with something like this:

> **This week: 5.5 hours, all on Tuesday.**
>
> - No time on Monday, Wednesday, Thursday or Friday.
> - #17, #18 and #19 have no description.
> - #20 has 0.04 hours (2 minutes). Is that right?

## Fix what it found

Say what to change, in your own words. The assistant changes it and tells you the new numbers.

| To fix | Ask |
|---|---|
| Missing time | "Log 3 hours on Wednesday on 'Get 2 hosting quotes', as Development." |
| Wrong hours | "Change #20 to 0.5 hours." |
| Wrong day | "Move #3 to Thursday." |
| Wrong type | "Make #16 General, billable." |
| No description | "Add 'Reset for the new hire' to #17." |
| Logged twice | "Delete #19. It's a duplicate." |

**Keep approvals on for deleting.** The assistant is told to check with you before it deletes. A deleted entry can't be brought back, so approve each delete yourself (see [Keep approvals on](/ai/use-ai-safely/#keep-approvals-on)).

**Some entries can't be changed.** Time that's marked invoiced or paid can't be changed or deleted from an assistant. If one is wrong, ask your manager. Ask before you log late hours for an invoiced day too. They're added to the invoiced entry and aren't billed.

## Check your team's week

Managers can check everyone's time at once. This needs the Company Manager role or higher.

```
Check everyone's time in Leantime for this week, for the project
"Website Redesign". For each person: total hours, days with no time,
days over 8 hours, and entries without a description.
Don't change anything.
```

Then ask each person to fix their own entries. Or fix one yourself, the same way: "Change Ben's entry #11 to 4 hours."

When it's right, approve it in the **MGR Approval** column of **Company → All Timesheets** (see [How do I mark time as invoiced, approved or paid?](/using-leantime/timesheets/#how-do-i-mark-time-as-invoiced-approved-or-paid)).

## Make it a Friday habit

A repeating to-do reminds you. A schedule does the check for you.

1. **Add a to-do** like "Check my week's time", due every Friday (see [How do I make a to-do repeat?](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)).
2. **Or give your assistant a schedule** for Friday at 3 PM (see [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)). Use the request from [Check your own week](#check-your-own-week). Keep "Don't change anything yet" in it, so you decide each fix.

## Can I check without AI?

Yes. Open **My Work → Timesheets** and pick the week:

- **Week View** shows each day's hours in a row per to-do. Empty days stand out.
- **List View** lists your entries one by one. Click **Edit** next to an entry to change its date or description, or to delete it.

See [How do I fill in a week at a time?](/using-leantime/timesheets/#how-do-i-fill-in-a-week-at-a-time)

## What if something goes wrong?

Most problems come from the dates or from your rights:

- **The assistant checks the wrong week.** Give the dates, like "Monday 14 to Friday 18 December".
- **"This time entry is invoiced or paid, so it stays as it is."** It's already billed. Ask your manager.
- **"Hours are more than 0 and at most 24."** One entry can't be over 24 hours. Split it over the days you worked.
- **The assistant only sees your own time.** Checking the team needs the Company Manager role or higher.

## Related

- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/): bill the hours once they're right
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Time and effort reporting](/ai/time-and-effort-reporting/)
- [Time tracking](/using-leantime/timesheets/)
- [AI guides for Leantime](/ai/guides/)
