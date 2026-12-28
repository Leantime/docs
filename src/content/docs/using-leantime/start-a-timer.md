---
title: "All the ways to start a timer"
description: "Start a Leantime timer from a to-do's menu, My To-Dos, the Pomodoro timer, your AI assistant or the phone app. See how to stop it and where the time goes."
head:
  - tag: title
    content: "Start a timer in Leantime: every way to track time"
glance:
  minutes: 5
  level: Beginner
  needs:
    - Time tracking switched on in the project
    - A role that can log time (Editor or above)
  where:
    - A to-do in Leantime
    - My Work
    - The Leantime app on your phone
  result: "The time you worked, logged on the to-do and in your timesheet."
---

Leantime has one timer for your work. You can start it from a to-do, from My Work, from your AI assistant or from your phone. It runs on one to-do at a time. When you stop it, the time goes on that to-do and into your timesheet.

## Which way should I use?

Start the timer where you already are. Every way below logs to the same timesheet.

| Where you are | How to start it | Same timer? |
|---|---|---|
| On the board, table or list | The to-do's ⋮ menu → **Start timer** | Yes |
| In an open to-do | The ⋮ menu at the top right → **Start timer** | Yes |
| On My Work | The play button next to a to-do in **My To-Dos** | Yes |
| In a focus session | Drop a to-do on the **Pomodoro Timer**, then click play | Yes |
| In a chat with your AI assistant | "Start my timer on …" | Yes |
| On your phone | **You → Time → Punch In** | Yes |
| On your phone | **Start Work** on a task, or the **Now** tab | No. It runs on your phone but still logs to your timesheet |

## How do I start it from a to-do's menu?

Open the to-do's ⋮ menu and click **Start timer** under **Track Time**. The menu is on every card on the board and on every row in the table and list.

![Leantime time tracking: a to-do's menu on the board, with Start timer under Track Time outlined](/_images/using-leantime/leantime-time-tracking-start-work.webp)

An open to-do has its ⋮ menu at the top right, next to the close button. **Start timer** is under **Track Time** there too.

![An open to-do in Leantime: its menu at the top right, with the timer item under Track Time outlined](/_images/using-leantime/leantime-timer-open-todo-menu.webp)

<span id="how-do-i-start-it-from-my-todos"></span>

## How do I start it from My To-Dos?

Click the play button at the left of a to-do in **My To-Dos** on My Work. Hold the mouse over it, and it says **Start timer**. While the timer runs, the button turns into a stop button.

![My To-Dos on My Work: the play button next to a to-do, with the tip Start timer](/_images/using-leantime/leantime-timer-my-todos-play.webp)

## How do I see and stop the running timer?

The running timer shows at the top of every page. It shows the hours and minutes so far and the start of the to-do's name. Click it to open the to-do or to stop the timer.

![The running timer at the top of Leantime: 00:02 Timer on Order comp, with View To-Do and Stop Timer below it](/_images/using-leantime/leantime-timer-running-header.webp)

You can stop it in any of these ways:

- **At the top of the page:** click the timer, then **Stop Timer**.
- **In the to-do's ⋮ menu:** click **Stop timer**.
- **In My To-Dos:** click the stop button next to the to-do.
- **Move the to-do to a Done status.** This stops its timer and logs the time.

## Can I run two timers at once?

No. You have one timer at a time. While it runs, other to-dos show **Timer set on another To-Do** instead of **Start timer**. In **My To-Dos,** they show a small clock icon instead of the play button. Stop the running timer first, then start the next one.

![The to-do list on My Work while a timer runs: a stop button on the to-do being timed, and a clock icon on the others](/_images/using-leantime/leantime-timer-one-at-a-time.webp)

## How do I start it with the Pomodoro timer?

Drag a to-do from **My To-Dos** onto **Drop a task here to start timer**. Then click the Pomodoro play button. It starts the countdown and the to-do's timer. Pause pauses the countdown and stops the to-do's timer. The Pomodoro timer is on My Work. It's on in Leantime Cloud. On your own server, install the [Pomodoro timer](/plugins/pomodoro/) plugin first.

![The Pomodoro Timer on Leantime's My Work dashboard: 25:00, the play and reset buttons, and a drop zone to start the timer on a task](/_images/plugins/leantime-pomodoro-timer-widget.webp)

Without a to-do dropped in, the Pomodoro timer only counts down. It logs nothing (see [How do I use the Pomodoro timer?](/using-leantime/my-work-dashboard/#how-do-i-use-the-pomodoro-timer)).

## How do I start it from my AI assistant?

Ask your assistant to start the timer on a to-do. Your assistant needs to be connected to Leantime first (see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)).

```
Start my timer on the Leantime to-do "Order compostable cups".
```

```
Stop my timer.
```

It's the same timer, so it shows at the top of the page in Leantime. You can stop it there too. This works when your assistant connects with your own sign-in or personal token. With a shared API key, the timer runs for the API user instead (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)). To log work you already finished, see [Log your time and the work you already did](/ai/log-finished-work/).

## How do I start it on my phone?

Open **You → Time** in the Leantime app and tap **Punch In**. Then pick the task. This is the same timer as **Start timer** in Leantime. Tap **Punch Out** to stop it. You can also stop a timer here that you started on your computer.

The app also has its own timers. **Start Work** on a task opens the **Now** tab on **Track**. The **Now** tab also has a countdown **Timer**. These run on your phone. Leantime and your assistant can't see or stop them. **Track** logs the time when you tap **Stop & log**. The countdown logs it by itself when it ends. To end it early, tap **Stop & log**. See [How do I track my time?](/using-leantime/mobile-app-how-to/#how-do-i-track-my-time)

![The app's Track tab: a timer at 00:00 to tap to start, and the to-do it tracks](/_images/using-leantime/leantime-mobile-app-track-time.webp)

## Where does the time go?

The time goes on the to-do and into your timesheet when you stop the timer. Good to know:

- **It's logged as General, billable.** Change the type afterwards in **List View** of your timesheet (see [What types of work are there?](/using-leantime/timesheets/#what-types-of-work-are-there)).
- **Very short sessions aren't logged.** Leantime rounds the time to hundredths of an hour. A timer stopped in under 54 seconds saves nothing. On your phone, **Track** needs at least a minute.
- **You see it on the to-do.** Its **Time Tracking** tab shows the logged hours against the plan.

## What if something goes wrong?

Most timer problems come from a switched-off setting or a timer that ran too short.

- **There's no Start timer in the menu.** Time tracking may be switched off for the project (see [Can I switch time tracking off for a project?](/using-leantime/timesheets/#can-i-switch-time-tracking-off-for-a-project)). Read Only and Commenter users can't log time either.
- **I forgot to stop the timer.** Stop it, then fix the hours in your timesheet (see [How do I fill in a week at a time?](/using-leantime/timesheets/#how-do-i-fill-in-a-week-at-a-time)).
- **The time didn't show up.** A timer stopped in under 54 seconds logs nothing. On your phone, **Track** needs at least a minute. It logs only when you tap **Stop & log**.
- **Still stuck?** Click the chat button at the bottom right of this page.

## Related

- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/)
- [Timesheets and time tracking](/using-leantime/timesheets/)
- [My Work Dashboard](/using-leantime/my-work-dashboard/)
- [Everyday tasks in the Leantime app](/using-leantime/mobile-app-how-to/)
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Pomodoro timer](/plugins/pomodoro/)
