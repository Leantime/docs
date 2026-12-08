---
title: "Turn emails into tasks"
description: "Turn customer emails or support conversations into Leantime tasks with Claude: one per conversation, with an owner, priority, due date and tag."
head:
  - tag: title
    content: "Turn emails into tasks with Claude and Leantime's MCP server"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
alsoNeeds:
  - need: gmail
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "A Leantime account and a Claude account"
  result: "Emails turned into Leantime tasks with an assignee, a priority and a due date, on request or every morning"
---

Emails that need work, like customer requests, are easy to lose in an inbox. When Leantime and your mail are both connected to Claude, the assistant reads the emails. It creates one task per conversation in the right Leantime project, with an assignee, a priority and a due date. Ask when you need it, or let it run every morning.

## What do I need?

- **Leantime connected to Claude.** See [Connect your assistant](/ai/recipes/#connect-your-assistant). For the morning schedule, add Leantime as a connector in Claude on the web, not only in Claude Code.
- **A mail connector,** for example the Gmail connector in Claude. The assistant reads your emails through it, and creates the tasks through Leantime.

## Connect your email

In Claude, open **Customize → Connectors** and connect **Gmail**, then sign in with Google. Claude can then search and read your emails and add or remove labels. The connector can also send, reply to and forward emails. This recipe never needs that. So every request on this page says "never send, reply to or forward an email". Keep that line when you write your own.

Gmail can't be connected from Claude Code directly. Connect it in Claude on the web. Claude Code uses it from there when you're signed in with the same account.

## Ask when you need it

Ask in your own words, and name the project:

```
Add yesterday's support emails to the Customer Service project.
One task per conversation. Assign them to Sam, with a due date for the
first reply, and add me as a collaborator. Show me the list first.
Only read and label emails: never send, reply to or forward one.
```

The assistant searches your mail, groups the messages into conversations, and shows you the tasks it would create:

> **You:** Add yesterday's support emails to the Customer Service project. …
>
> **Assistant:** I found 4 conversations from yesterday. I'd create these tasks in Customer Service, assigned to Sam, with you as a collaborator:
>
> 1. **Harbor Café: replacement for a damaged order.** Order 10482 arrived with two broken mugs. High priority, first reply due today.
> 2. **J. Okafor: refund for a double charge.** Receipt R-3391 was charged twice. High priority, first reply due today.
> 3. **Linden School: invoice address change.** Medium priority, first reply due tomorrow.
> 4. **Northside Gym: question about bulk pricing.** Low priority, first reply due Friday.
>
> Shall I create them?
>
> **You:** Yes, but make the Northside one Medium.
>
> **Assistant:** Done. I created 4 tasks in Customer Service and assigned them to Sam.

The tasks in the Customer Service project's table, each assigned to Sam with a priority and a due date:

![Leantime to-dos created by an AI assistant from customer emails: four tasks assigned to one person, with priorities and due dates](/_images/ai/leantime-ai-tasks-from-emails.webp)

Besides the title and description, the assistant can set the **assignee**, **priority** (Critical, High, Medium, Low or Lowest), **due date**, **milestone** and **collaborators**. Ask for what you need. If it isn't sure which project or person you mean, it asks.

**Label the emails you want as tasks.** Give them a Gmail label like `→ Leantime` as they come in, by hand or with a Gmail filter. Then name the label in your request, like "add the emails labelled → Leantime". The assistant only looks at those, so nothing else in your inbox ends up in Leantime. Once the tasks are created, ask the assistant to take the label off those emails. Then the label only ever holds emails that aren't in Leantime yet.

**No mail connector?** Take screenshots of the emails and paste them into the chat with the same request. The assistant reads the screenshots instead.

## Every morning, on a schedule

> This scheduled version wasn't tested from start to finish. Check the tasks it creates on the first few mornings before you rely on it.

Instead of asking each time, mark the emails that need a task, and let a scheduled Claude task turn them into tasks every morning.

1. **Label the emails in Gmail,** for example with a label called `→ Leantime`. Do it by hand, or with a Gmail filter for addresses like your support address.
2. **Connect Leantime and Gmail as connectors in Claude** (see [Add Leantime as a connector in Claude](/ai/recipes/#add-leantime-as-a-connector-in-claude)). A scheduled task runs in the cloud. It uses the connectors of your Claude account, not a Leantime connection you added in Claude Code on your computer.
3. **In a Claude chat, ask for it on a schedule.** Start with when, like "Every morning at 8," then give it instructions like these (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)). If you work in Claude Code, you can create it at [claude.ai/code/routines](https://claude.ai/code/routines) or with `/schedule` instead.

```
Every morning, look in Gmail for conversations with the label "→ Leantime".
Only read emails and change their labels. Never send, reply to or forward
an email.

For each conversation, search the Leantime project "Customer Service" for its
Gmail thread ID. If a task has it, add the new messages as a comment on that
task. If not, create one task, following these rules:
- Title: "Customer: what they need", for example "Harbor Café: replacement
  for a damaged order".
- Description: what the customer asked for, and any order or receipt numbers.
  End it with a line "Gmail thread: " and the conversation's thread ID.
- In every description and comment, leave out email addresses, phone
  numbers and account numbers. Summarize new messages instead of copying them.
- If the same customer asks about the same thing in another conversation,
  add that thread ID and the message to their existing task instead.
- Priority: from the reason they wrote. Money (refunds, billing) and legal
  questions rank higher; how-to questions rank lower.
- Assign it to Sam, with the first reply due the next working day.
- Add me as a collaborator.

- When the task or comment is saved, remove the "→ Leantime" label from the
  conversation.

At the end, list the tasks you created and the comments you added.
```

Good to know:

- **The label holds only what's left to do.** The assistant takes the label off each conversation it handled, so the next run starts with only new ones.
- **Fewer duplicates.** Each task records the Gmail thread it came from. The assistant searches Leantime for that thread before it creates a task. So if a label stays on, or a customer's conversation is labelled again, it doesn't get a second task. A new reply becomes a comment on the existing task. You can see how often a customer followed up. The search doesn't see archived to-dos or closed projects, though. If you archived a customer's task and they write again, they get a new task.
- **It doesn't wait for your OK.** When you ask in a chat, the assistant shows you the list first. A scheduled task creates the tasks on its own and leaves you a summary. You fix anything afterwards. It may still stop to ask before an action it isn't sure about. Check its results for the first few days.
- **Scheduled tasks in Claude Code:** see [Claude's documentation](https://code.claude.com/docs/en/routines) for what they need and how often they run.

## From a support tool instead of email

If your customers write through a help desk or chat tool, the assistant can read those conversations the same way. It needs a way in:

- **The tool's connector,** if your assistant has one for it. Check your assistant's list of connectors.
- **A browser extension,** like Claude in Chrome, when there's no connector. The assistant opens the tool in your browser, where you're already signed in, and reads the conversations on the page.

Ask the same way, and say what it may do in the tool:

```
Open our help desk in the browser and read the conversations in the
"Open" view. For each one, create a task in the Leantime project
"Customer Service" with the usual rules. End the description with a
line "Conversation: " and the conversation's link.
Only read the help desk. Don't reply, close, assign or tag anything there.
Show me the list first.
```

The conversation's link does the same job as the Gmail thread ID. With it, the assistant finds the task again when the customer writes back.

A browser extension clicks around on your behalf. Watch the first few runs, and keep the line about what it may not do in every request.

## Note what your help docs are missing

Some questions come in because the answer isn't in your help docs, or it's hard to find. Add a line to your request:

```
If a question isn't answered in our help docs at help.example.com, also
create a to-do in the project "Help Docs": the question, in the
customer's words, and which page should answer it.
```

Each of those to-dos is a page to write or fix. Once it's done, the same question comes in less often.

## What makes the tasks useful?

The same rules work for both workflows. Put them in your request, or in the scheduled task's instructions:

- **One task per conversation,** not one per email. Replies belong to the same task.
- **The title says who and what:** "Customer: what they need". People can scan the list without opening anything.
- **The description has what the customer asked for,** and the order or receipt numbers someone needs to look it up.
- **The description ends with the Gmail thread,** as a line like `Gmail thread: 18c2f9a1b3e4d5f6`. That's the conversation's ID, not an email address. With it, the assistant finds the task again when the customer replies, and doesn't create a second one. When a customer writes about the same thing twice, for example once through a chat form and once by email, both threads go on the same task.
- **Leave out email addresses, phone numbers and account numbers,** in the description and in comments about later replies. Everyone on the project sees the task. The reply goes out from your mailbox anyway.
- **Set a priority from the reason they wrote.** For example, money and legal questions rank higher, and how-to questions lower.
- **Tag each task by area,** like `billing`, `login` or `how-to`. Use the same tags every time. After a few weeks, you can see which areas bring in the most requests (see [Tags](/using-leantime/tags/)).
- **Set a due date for the first reply.** With the priority, it makes urgent requests stand out on the board and in My Work.
- **Add a collaborator** for whoever should follow along, for example the person who answers the customer while someone else fixes the problem.

## What are the limits?

- **Your emails go to your AI provider.** The emails the assistant reads, and the tasks it creates, are part of your conversation with Claude. Check that this is allowed for your team before you use it for customer mail.
- **The Gmail connector can send emails.** It can also reply and forward. This recipe never needs that. Keep the line "never send, reply to or forward an email" in your request and in the scheduled task. It matters most for the scheduled task, which runs without asking for your OK. Reply to the customer from your mailbox, as usual.
- **Labels are changes to your mailbox.** Until you trust the workflow, ask the assistant to show you what it will change before it adds or removes a label.
- **It can't delete tasks.** If it created tasks you don't want, delete them in Leantime.
- **A browser extension acts as you** in the support tool. It can see everything you can see there. Keep the request to reading, and say what it may not do.

More limits that apply to every recipe are on [Things your AI assistant can do in Leantime](/ai/recipes/#what-are-the-limits).

## Related

- [Things your AI assistant can do in Leantime](/ai/recipes/): more recipes
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Task management](/using-leantime/task-management/)
- [Notifications](/using-leantime/notifications/)
