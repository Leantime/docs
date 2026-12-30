---
title: "Keep track of bills and money dates"
description: "Have Claude or ChatGPT turn your bills, renewals and tax dates into Leantime to-dos with due dates, so your morning summary reminds you before each one."
head:
  - tag: title
    content: "Track bills and due dates with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: recurring-tasks
    for: "for bills that repeat"
    without: "add each bill as its own to-do"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For reminders: Leantime Cloud, or 3.17 with MCP Server 2.1.0"
  result: "A to-do for each bill or money date, with its due date and a reminder before it"
---

Bills, renewals and tax dates are easy to forget because they come up once a month or once a year. Give your AI assistant the list. It makes a to-do for each one with its due date, and your morning summary reminds you before each one is due.

It works as a bill due date tracker: it keeps track of dates. It doesn't move money, and the assistant gives no financial advice.

## What to ask

```
Add these to my Leantime project "Household", assigned to me:
- Electricity bill, due the 9th
- Car insurance renews on 10 January: compare quotes first
- Property tax, due 31 January
- Phone bill, due the 22nd
Remind me 3 days before each one. Show me the list first.
```

You can also send a photo of the bills or a list on paper (see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)).

## What you get

- **A to-do for each bill or date**, with its due date.
- **A reminder in your morning summary** every morning from 3 days before, up to the day it's due. Without "3 days before", Leantime reminds you the day before and the morning it's due. See [Reminders and your morning summary](/using-leantime/reminders/).

After the due date, a bill isn't listed on its own any more. It's only counted in one line, like "2 still open from earlier". So mark bills done when you pay them, and ask now and then what's overdue.

We tested this: a bill due in 2 days showed up in the morning summary as soon as the assistant set the reminder.

![Leantime's Coming up panel listing Pay the electricity bill, due Wednesday, in the Household project](/_images/ai/leantime-ai-bills-coming-up.webp)

**The reminders come from Leantime, not your assistant.** Your assistant only sets them up. Leantime sends the morning summary at 8:00, or the time you choose:

- in the bell at the top of Leantime
- by email, if you get email notifications
- on your phone, if you use the [mobile app](/using-leantime/mobile-app/)

## Bills that repeat

Ask the assistant to make a bill repeat:

```
Make the electricity bill repeat every month on the 9th.
```

It needs the Recurring Tasks plugin. It also needs Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. You can also set it up in Leantime:

1. **Open the bill's to-do** and click **Recurring** (↻) next to **Due Date**.
2. **Switch on Repeat Task.**
3. **Set Repeat every** to 1 **Month(s)**. Set **Repeat on day** to the day it's due, like 9.
4. **Click Save.**

![A to-do's repeat settings: Repeat every 1 Month(s), Repeat on day 9, and Leantime's note that it creates a new task every month on day 9](/_images/ai/leantime-ai-bills-repeat-monthly.webp)

When the assistant sets it up, the same to-do comes back each month. It goes back to **New** with the next due date. For a new copy each month instead, say "a new to-do each month". Set up in Leantime, each month gets its own copy. **Either way, the next one comes on the day it's due.** It reminds you that morning, not days before. See [When is the next one created?](/using-leantime/task-management/#when-is-the-next-one-created)

**For a warning days ahead, add the bills as separate to-dos instead.** Ask the assistant: "Add the electricity bill for the next 12 months, due on the 9th. Remind me 3 days before each one." Then each one reminds you on time.

Repeating to-dos come with the [Recurring Tasks](/plugins/recurring-todos/) plugin.
- **Leantime Cloud:** included. Nothing to set up.
- **Your own server:** buy it on the [Marketplace](https://marketplace.leantime.io/product/recurring-tasks/).
- **Without it:** ask the assistant to add the next 12 at once, as above.

## Ask about what's coming

Your assistant only answers when you ask:

- "What bills are due in the next two weeks?"
- "What's overdue in Household?"
- "Mark the electricity bill done."

## Have your assistant check in on its own

To get a money check without asking, ask your assistant for it on a schedule. In a Claude chat, for example:

```
Every Sunday at 6pm, list my bills and money dates due in the next two
weeks, and anything overdue, in my Leantime project "Household". Only
read: don't change anything. Then message me the list.
```

The answer appears in the same chat each Sunday. See [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/) for how it works, and how to share the answer with your partner.

## Keep private numbers out

What you tell the assistant goes to your AI provider. Leave out account numbers, card numbers and passwords. "Electricity bill, due the 9th" is all the assistant needs. See [What should I never paste into an AI chat?](/ai/working-with-ai/#what-should-i-never-paste-into-an-ai-chat)

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Share home plans with your partner](/ai/share-with-your-partner/): split the bills between you
- [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/)
- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/): for money you're owed for work
