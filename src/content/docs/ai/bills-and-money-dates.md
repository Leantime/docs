---
title: "Keep track of bills and money dates"
description: "Have Claude or ChatGPT turn your bills, renewals and tax dates into Leantime to-dos with due dates, so your morning summary reminds you before each one."
head:
  - tag: title
    content: "Track bills and due dates in Leantime with your AI assistant"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For reminders: Leantime Cloud, or 3.17 with MCP Server 2.1.0"
    - "For bills that repeat: the Recurring Tasks plugin (on in Leantime Cloud)"
  result: "A to-do for each bill or money date, with its due date and a reminder before it"
---

Bills, renewals and tax dates are easy to forget because they come up once a month or once a year. Give your AI assistant the list. It makes a to-do for each one with its due date, and your morning summary reminds you before each one is due.

This recipe keeps track of dates. It doesn't move money, and the assistant gives no financial advice.

## What to ask

```
Add these to my Leantime project "Household", assigned to me:
- Electricity bill, due the 9th
- Car insurance renews on 10 January: compare quotes first
- Property tax, due 31 January
- Phone bill, due the 22nd
Remind me 3 days before each one. Show me the list first.
```

You can also send a photo of the bills, or of a list on paper (see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)).

## What you get

- **A to-do for each bill or date**, with its due date.
- **A reminder in your morning summary** every morning from 3 days before, until it's done. Without "3 days before", Leantime reminds you the day before and the morning it's due. See [Reminders and your morning summary](/using-leantime/reminders/).

We tested this: a bill due in 2 days showed up in the morning summary as soon as the assistant set the reminder.

## Bills that repeat

The assistant can't make a to-do repeat yet. Set that up in Leantime: open the to-do, click **Recurring** (↻) next to **Due Date**, and set it to repeat every 1 month. See [How do I make a to-do repeat?](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat). This needs the [Recurring Tasks](/plugins/recurring-todos/) plugin. It's on in every Leantime Cloud workspace.

## Ask about what's coming

- "What bills are due in the next two weeks?"
- "What's overdue in Household?"
- "Mark the electricity bill done."

## Keep private numbers out

What you tell the assistant goes to your AI provider. Leave out account numbers, card numbers and passwords. "Electricity bill, due the 9th" is all the assistant needs. See [What should I never paste into an AI chat?](/ai/working-with-ai/#what-should-i-never-paste-into-an-ai-chat)

## Related

- [Things your AI assistant can do in Leantime](/ai/recipes/): more recipes
- [Share home plans with your partner](/ai/share-with-your-partner/): split the bills between you
- [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/)
- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/): for money you're owed for work
