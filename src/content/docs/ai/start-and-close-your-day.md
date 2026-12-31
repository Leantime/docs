---
title: "Start and close your workday with your AI assistant"
description: "Two ready-made requests for your AI assistant: pick what to work on now, and close out the day so your Leantime to-dos match what you really did."
head:
  - tag: title
    content: "Start work and close out your day with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime as you"
    - "The Editor role or higher in your projects"
    - "Leantime Cloud, or 3.19 with MCP Server 2.3.0"
  where:
    - "Your AI assistant"
  result: "A clear first task each morning, and to-dos that match your day each evening"
---

You can start and end your workday with an AI assistant like Claude in Leantime. In the morning, **start-work** suggests what to do now and starts it. In the evening, **close-day** puts what you did onto your to-dos. Each is one ready-made request. Nothing is written until you say yes.

Connect your assistant as yourself: sign in, or use your own [Personal Access Token](/installation/leantime-mcp/#personal-access-token-recommended). With a shared API key, it reads the key's to-dos and time, not yours. Starting a to-do and updating it in the evening need the Editor role or higher in the project.

## How do I use a ready-made request?

Leantime gives your assistant these requests when you connect it (see [Connect your AI assistant](/installation/leantime-mcp/)). Where you find them depends on the assistant:

- **Claude Code:** type `/mcp__leantime__start-work` or `/mcp__leantime__close-day`.
- **Other assistants:** they're in the prompt or attachment menu, under Leantime.

Both work without filling anything in. You can add a project, and close-day also takes a tag.

Don't see them? Your assistant may not show ready-made requests. Copy the [requests below](#can-i-type-it-myself) instead.

## Start work: pick what to do now

Run **start-work** when you sit down, or after a meeting. The assistant:

1. **Reads your next to-dos** across your projects, in the order Leantime suggests.
2. **Checks your calendar** for your next meeting, so it knows how much time you have.
3. **Suggests up to three,** with the reason for each. It skips to-dos marked **Blocked**.
4. **Asks which one you'll start.** It changes nothing until you choose.

When you choose, it sets the to-do to in progress. Then it asks if you want a timer. The timer runs until you stop it (see [All the ways to start a timer](/using-leantime/start-a-timer/)).

## Close the day: match your to-dos to what you did

Run **close-day** at the end of the day, in the same chat you worked in if you can. The assistant:

1. **Gathers today's work:** what you finished in the chat and the time you logged. It also reads your to-dos that changed today.
2. **Matches it to your to-dos.** It adds a new to-do only when none fits.
3. **Shows one numbered list,** and waits.

The list looks like this:

> **Close-out · Wednesday Dec 23**
> New to-dos go in: Website Redesign
>
> **Add, done** (1)
> 1. Reply to Chloe about the logo files · Website Redesign
>
> **Update** (1)
> 2. #96 Fix the checkout error in Safari: In Progress → Done, fix is live
>
> **Comment** (1)
> 3. #174 Write homepage copy: Reviewed with Ben, two changes left
>
> **Needs you** (1)
> - #98 cookie banner changed today. Was that your work?
>
> Write these? Reply yes, or with the numbers to change or drop.

Reply **yes**, or with the numbers to change, like "drop 3". Answer the **Needs you** lines too. The assistant shows the list again after each change. It writes only after you say yes to the list as shown. Then it tells you what it wrote, with each to-do's number.

## Can I type it myself?

Yes. If your assistant doesn't show ready-made requests, copy these.

In the morning:

```
What should I work on now? Look at my next to-dos and my calendar
for today. Suggest up to three, skip anything blocked, and wait for
me to choose. Then set it in progress and ask about a timer.
```

At the end of the day:

```
Close out my day in Leantime. Gather what I did today: work from this
chat, my to-dos that changed today and the time I logged. Match it to
my to-dos, and show me one numbered list of what you'd add, update or
comment on. Write nothing until I say yes.
```

## Tips

- **Close the day in the chat you worked in.** The assistant only knows the work it saw, plus what's in Leantime.
- **Read the Needs you lines.** A to-do that changed today isn't always your work. Someone else may have changed it.
- **Done means finished.** The assistant marks a to-do done only when the work is finished. Work that's only started stays open.
- **Log your time first.** Close-day reads the time you logged today. See [Log your time and the work you already did](/ai/log-finished-work/).

## Can I do it without AI?

Yes. Your [My Work dashboard](/using-leantime/my-work-dashboard/) shows your to-dos in order. Start a timer from any to-do (see [All the ways to start a timer](/using-leantime/start-a-timer/)). At the end of the day, update each to-do's status and add a comment.

## What if something goes wrong?

Most problems come down to one of these:

- **The ready-made requests aren't there:** they need Leantime 3.19 with MCP Server 2.3.0, or Leantime Cloud. Reconnect the assistant after an update. Or [type them yourself](#can-i-type-it-myself).
- **The list has to-dos you didn't work on:** drop them by number, like "drop 2 and 4".
- **It says it showed only part of the list:** more than 100 of your to-dos changed today. Name a project to narrow it.
- **It asks which project:** more than one project matches the name. Pick one, or give the project the next time.

## Questions people ask

### What's a good end-of-day routine?

Write down what you finished, what's still open and what's next. Then update your to-dos to match. In Leantime, an AI assistant does this with one request. You check the list before it writes.

### How do I decide what to work on next?

Start with what's due soonest and fits the time before your next meeting. In Leantime, ask your assistant "What should I work on now?" It suggests up to three to-dos and why.

### Does the assistant change my to-dos without asking?

No. Both requests wait for you. Start-work changes nothing until you choose a to-do. Close-day writes nothing until you say yes to the list.

## Related

- [Log your time and the work you already did](/ai/log-finished-work/)
- [Make the plan after you start](/ai/plan-after-you-start/): turn a few weeks of finished work into milestones
- [Get a standup report every morning](/ai/standup-report/)
- [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/): the clear-out request, for the end of a week or milestone
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Save handwritten notes and a work log to your private Notes](/ai/notes-and-work-log/)
- [All the ways to start a timer](/using-leantime/start-a-timer/)
- [AI guides for Leantime](/ai/guides/)
