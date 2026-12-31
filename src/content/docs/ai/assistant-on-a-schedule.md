---
title: "Have your AI assistant check in on a schedule"
description: "Ask Claude in a chat to check Leantime every morning or week, and get the answer on its own. What to ask, where results go, and when reminders are enough."
head:
  - tag: title
    content: "Have AI check Leantime for you on a schedule"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "Leantime added as a connector in your assistant's account (see [Connect your assistant](/ai/guides/#connect-your-assistant))"
    - "An assistant that can run on a schedule, like Claude"
  where:
    - "A chat with your AI assistant"
  result: "An answer from Leantime that arrives on its own, every morning, every week or once"
---

Your AI assistant can check Leantime for you on a schedule, without you asking each time. Ask for it once in a chat, in plain words. The answer comes back at the time you chose.

## Do I need this, or are reminders enough?

It depends on what you want back.

- **To be reminded about a to-do, use Leantime's reminders.** Your assistant can set them up for you ("remind me 3 days before each bill"). After that, Leantime sends them in your morning summary: in the bell, by email and in the Leantime phone app. No schedule needed. See [Reminders and your morning summary](/using-leantime/reminders/).
- **For something written, use a schedule.** The assistant reads Leantime and writes an answer for you: a standup, a weekly summary, a list of bills due in the next two weeks, or what's overdue.

## Set one up in Claude

1. **Add Leantime as a connector in your Claude account** (see [Add Leantime as a connector in Claude](/ai/guides/#add-leantime-as-a-connector-in-claude)). A scheduled check runs in the cloud. It can't use a Leantime connection you added only in Claude Code on your computer.
2. **In any Claude chat, ask for it in plain words.** Say when, what to check and what to send back:

   ```
   Every Sunday at 6pm, use the Leantime connector to list the to-dos
   in my project "Household" that are due in the next two weeks, and
   anything overdue. Only read: don't change anything. Then message
   me the list.
   ```

3. **Check the card.** Claude answers with a card that shows the time, and says what it will do.

When it runs, the answer appears in the same chat.

We tested this with a one-time check. The answer appeared in the chat 10 minutes later. It had the right to-dos from Leantime, and nothing in Leantime was changed. The chat also said it sent a notification. Look in the chat for the answer, rather than waiting for a notification.

## What to ask

- "Every weekday at 8:30, tell me what's due today and tomorrow across my Leantime projects."
- "Every Friday at 4pm, list what got done this week in the project Website Redesign."
- "On the 25th of every month, list the bills due next month in Household."
- "In 3 weeks, check if the to-do Book the venue is done, and tell me if it isn't."

## Share the answer with others

An answer in your chat is only for you. To share it with your partner, your team or a client, have the assistant post it in Leantime:

- **As a project update** on the project's overview. The project's team is told about it. The [standup](/ai/standup-report/) and [weekly summary](/ai/weekly-summary/) guides work this way.
- **As a comment** on a to-do, like "Weekly money check". Leantime tells the team as it does for any comment. An @mention the assistant writes, like `@Sam`, is only text: it doesn't tell Sam. So that someone sees it, @mention them yourself in Leantime. Giving them the to-do helps too, unless they've turned off comment notifications (see [How do I @mention someone?](/using-leantime/comments/#how-do-i-mention-someone)).

Then everyone gets it the way they get any Leantime news: in the bell, by email or in the Leantime phone app. This writes to Leantime, so leave out "only read" for this part.

## Other assistants

Other assistants can run on a schedule too. We haven't tested their schedules with Leantime yet. Check two things in their help pages: that they can run on a schedule, and that the scheduled run can use a connector you added, like Leantime.

- **ChatGPT:** [Scheduled tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt).
- **Gemini:** [Schedule actions in Gemini Apps](https://support.google.com/gemini/answer/16316416).
- **Microsoft 365 Copilot:** [Schedule your most used Copilot prompts](https://support.microsoft.com/en-us/topic/schedule-your-most-used-copilot-prompts-29dfd5fb-211a-4515-88a6-730b8074e489). Copilot only reaches Leantime if your organization connects it.
- **Claude Code:** create a scheduled task with `/schedule`, or at [claude.ai/code/routines](https://claude.ai/code/routines). The result stays in a Claude Code session, so this suits people who already work there.

## Good habits

- **Start with "only read".** Let it post or change things only once you trust its answers.
- **Name a project or a date range.** A check of "all my to-dos" can be very long in a big Leantime, and long answers are where mistakes slip in.
- **Ask for the list, not just a count.** In our tests the assistant once got a total wrong, but its list was right.
- **Read the first few answers.** Adjust your request if something is missing or too long.

## What can go wrong?

- **It says it can't reach Leantime:** add Leantime as a connector in your assistant's account. A connection in Claude Code or on one computer isn't enough.
- **It says it sent a notification, but none came:** look in the chat. The answer is there.
- **It explains something it can't know:** in one test it guessed why a to-do was in the list. If an explanation matters, ask how it knows.

## Related

- [AI guides for Leantime](/ai/guides/): guides that use a schedule
- [Get a standup report every morning](/ai/standup-report/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): a clean-up list on a schedule
- [Reminders and your morning summary](/using-leantime/reminders/)
