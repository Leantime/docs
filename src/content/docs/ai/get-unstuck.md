---
title: "Get unstuck: find the first step that fits your energy"
description: "Have an AI assistant work backwards from what you want done, size each step, and pick the one that fits the energy and time you have right now."
head:
  - tag: title
    content: "Beat task paralysis with an AI assistant in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A to-do you keep putting off"
  result: "Small steps with effort sizes under your to-do, one picked for right now and on your calendar"
---

Some to-dos are too big to start. You know what to do, and you still can't begin. That's task paralysis, and it isn't laziness. Your AI assistant can help you beat it. It works backwards from the finished result to a first step small enough to do now. Then it picks the step that fits the energy you have, not the energy you wish you had.

Not too big, just hard to care about? [Find a reason to start it](/ai/find-your-why/) instead.

## Work backwards from done

Tell the assistant which to-do you're stuck on and what done looks like:

```
I'm stuck on "Write a short story for each project" in the
Portfolio site relaunch project. Done means eight short stories,
one per project, ready to paste into the site.
Work backwards from that to the first step. Add each step as a
subtask with an effort size. Keep every step small. Show me the
steps first.
```

The assistant reads the to-do, plans the steps from the finished result back to the first one, and shows you the list. Once you say yes, it adds them as [subtasks](/using-leantime/task-management/#how-do-i-break-a-to-do-into-subtasks) under the to-do, each with an effort size from XS to XXL:

> 1. List the 8 projects in one note (XS)
> 2. Write one sentence per project: who it was for (S)
> 3. Add what changed for the client (M)
> 4. Read them out loud and cut what drags (S)

The steps show under the to-do's **Subtasks** with their effort sizes:

![A to-do's subtasks in Leantime: four small steps for training someone on a new till, each with an effort size from XS to M](/_images/ai/leantime-ai-get-unstuck-steps.webp)

Want the steps on your calendar too? Say so when you say yes to the list:

```
Looks good. Add the steps and put them on my calendar in order,
starting tomorrow at 9.
```

On Leantime Cloud or 3.18 with MCP Server 2.2.0, each step becomes a [time box](/knowledge-base/timeboxing/). It goes in your free time during the working day. It shows at its time on your calendar and in the [Weekly Planner](/using-leantime/weekly-planner/). Each one comes after the one before. A step that doesn't fit moves to the next day.

Steps already added? Don't ask the assistant to add them again. That makes copies. Give it a time for each step instead, like step 1 tomorrow at 9 for 15 minutes.

Good to know:

- **A time box doesn't log time.** Start the timer when you start a step. Or ask the assistant: "Start the timer on step 1." Forgot? Ask it to log the time afterwards (see [Time tracking](/using-leantime/timesheets/#how-do-i-start-a-timer-on-a-to-do)).
- **Ask for smaller steps** if the first one still feels big: "Make step 1 smaller. I want something I can do in ten minutes."

## Sort the steps by energy

Effort says how big a step is. Tags can say what kind of energy it takes, such as `low-energy`, `quick-win` or `deep-focus`:

```
Tag the steps: low-energy for the ones I could do tired,
deep-focus for the ones that need a clear head.
```

The assistant adds the tags after it creates the steps. From Leantime 3.18 it keeps any tags a step already has. On older versions, tagging replaces them. Tag new steps, or say which tags to keep.

## Pick the step that fits right now

```
I have low energy and about 30 minutes. Which one step fits?
Tell me why, and put it on my calendar at 2 pm today.
```

The assistant picks a step by its effort and tags. It says why, then adds a time box for it on your calendar.

Not sure which to-do to pick at all? Ask:

```
Which of my to-dos should I start with?
```

On Leantime Cloud or 3.18 with MCP Server 2.2.0, the assistant gets your open to-dos in work order. Then it suggests the first one that fits your energy. To see it in your phone's calendar too, see [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/).

## Mark steps done as you go

```
I finished the first two steps. Mark them done and tell me
what's next.
```

Finished steps show as done under the to-do's **Subtasks**. To share your progress, ask the assistant to post a short update on the project as well:

```
Post a short update on the project: what I finished today
and what's next. Status green.
```

The update shows under **Project Updates** on the project's overview.

## On a low day: just the next right thing

When you're worn out but still need to keep moving, ask for one step and nothing else:

```
I'm running on empty today. Give me only the next right thing:
one small step. Don't show me the rest of the list.
```

On your phone, the [Leantime app](/using-leantime/mobile-app-how-to/) works the same way. Pick **your one thing** for the day on **Today**, and leave the rest for later. Small to-dos (effort XS) due in the next seven days show up under **Quick Wins**.

## Watch the trend

Getting stuck more often can be a sign you're running low. Once a week, ask:

```
Look at the last four weeks. How many steps did I finish each
week, and what size were they? Is the number dropping?
```

The assistant counts to-dos marked done in each week. It's a rough count: Leantime gives it the date a to-do last changed, not the date it was finished. A to-do finished one week and edited the next counts in the second week.

## What if something goes wrong?

- **The assistant can't find the to-do:** name the project, or give the to-do's number (#123).
- **The steps come out too big:** ask for steps it would size XS, or "small enough to start in five minutes".
- **You want to delete a step:** ask the assistant to delete that subtask. From Leantime VERSION_TBD it archives it, so you can bring it back. On 3.18 with MCP Server 2.2.0 it asks you to confirm, then deletes it. On older versions, delete it in Leantime.
- **Tags you had are gone:** before Leantime 3.18, adding tags through the assistant replaces a to-do's tags. Ask it to add them back.

## Related

- [Find a reason to start a to-do you keep putting off](/ai/find-your-why/)
- [Turn a brain dump into a project](/ai/brain-dump-to-project/)
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Set goals and check in on them every week](/ai/goals-check-in/)
- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)
