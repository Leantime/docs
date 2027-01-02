---
title: "Weekly Planner"
description: "Plan your week in Leantime: pick the to-dos you want to get to, put each one on the day you plan to work on it, and keep due dates as they are."
head:
  - tag: title
    content: "Weekly Planner in Leantime: plan the days you'll work on to-dos"
plugin:
  name: "Weekly Planner"
  url: "https://marketplace.leantime.io/product/weekly-planner/"
checked: "3.18"
glance:
  minutes: 5
  level: Beginner
  needs:
    - To-dos assigned to you, in any project
  where:
    - Leantime, under **My Work → Weekly Planner**
  result: Your week laid out by day, with each to-do on the day you plan to work on it.
---

The Weekly Planner in Leantime is your own plan for the week. You pick the to-dos you'd like to get to. Then you put each one on the day you plan to work on it. Due dates never change.

Open it from **My Work → Weekly Planner** in the left menu.

![Leantime's Weekly Planner: next week with to-dos on Monday to Friday, two with a set time, and three under Any time](/_images/using-leantime/leantime-weekly-planner.webp)

On Leantime Cloud it's already on. On your own server it's a plugin (see [Weekly Planner plugin](/plugins/weekly-planner/)).

## What's on the planner?

The planner shows your week. There's a column for each day, a row for to-dos without a day, and ideas to pick from.

- **A column for each of your days.** Monday to Friday unless you choose others. Each day shows the to-dos planned for it.
- **Any time,** under the days. These are to-dos you picked for the week but haven't put on a day yet.
- **Ideas for this week,** on the left. Suggestions from your to-dos, in groups (see [Where do the ideas come from?](#where-do-the-ideas-come-from)).
- **The week,** at the top right. Use the arrows to switch between this week and next week. The number next to it says how many to-dos are on the week.

Today's column is highlighted. Click another day's name to highlight that day instead.

Finished to-dos stay on their day, crossed through. That way you can look back at your week on Friday.

![This week in the Weekly Planner: most to-dos crossed through as done, two still open, and two under Any time](/_images/using-leantime/leantime-weekly-planner-this-week.webp)

## What does putting a to-do on a day change?

It sets the to-do's **Planned date** to that day. That makes it a planned to-do (see [What do planned and time-boxed mean?](/using-leantime/task-management/#what-do-planned-and-time-boxed-mean)). Anyone who can open the to-do sees that date. It also shows as an all-day **Planned:** item on the calendars of the people assigned to it or collaborating on it. Each person can hide those items (see [Why do some to-dos show as "Planned:"?](/using-leantime/calendars/#why-do-some-to-dos-show-as-planned)).

The due date stays as it is. Planning Wednesday for a to-do due Friday leaves Friday as the due date.

Which to-dos you picked for the week is only yours. Nobody else sees your list.

## How do I plan my week?

Pick a few to-dos, then put each one on a day. Due dates stay as they are. Your plan says when you'll do the work.

![How to plan the week: 1, Leantime suggests to-dos, like Quick wins and Due next week, each with a + and Add all. 2, you pick the day: drag a to-do onto Monday to Friday, or leave it under Any time. Due dates stay put. Your plan says when you'll do the work.](/_images/using-leantime/leantime-weekly-planner-flow.webp)

It takes four steps:

1. **Open the week.** Go to **My Work → Weekly Planner**. To plan ahead, click the arrow at the top right to see next week.
2. **Pick to-dos.** Under **Ideas for this week**, click **+** next to a to-do. It moves to **Any time**. **Add all** adds a whole group.
3. **Put each one on a day.** Drag it from **Any time** onto the day you plan to work on it. You can also drag an idea straight onto a day.
4. **Order the day.** Drag to-dos up or down within a day.

To move a to-do to another day, drag it there. To keep it for the week without a day, drag it back to **Any time**. That clears its **Planned date**.

:::tip
Working on a smaller screen? Click **‹** at the top of the ideas to hide them. The whole week then fits. Click **›** to show them again.
:::

## Where do the ideas come from?

The ideas are your own open to-dos, sorted into groups. A to-do shows in one group only.

| Group | What's in it |
|---|---|
| **Quick wins** | Small to-dos (effort XS) due this week, or already past due |
| **Due this week** | To-dos due between today and the end of the week |
| **To-dos to consider** (**Tasks to consider** before Weekly Planner 1.0.2) | Recent or high-priority to-dos without a due date |
| **Left from last week** | To-dos you picked last week and haven't finished |
| **Overdue** | To-dos past their due date |

On next week, the groups read **Due next week** and **Left from this week**.

**Plan more for this week** at the bottom lists your other open to-dos, soonest due first. It includes to-dos without a due date.

![Ideas for next week: Quick wins, Due next week and To-dos to consider, each with a + to add a to-do](/_images/using-leantime/leantime-weekly-planner-ideas.webp)

### How do I choose which groups show?

Click the **⋮** next to **Ideas for this week**. Turn a group off to hide it. Use the arrows to change the order. **Reset to the default** brings back all groups in the first order.

![Customize suggestions: a switch for each group, arrows to move it up or down, and Reset to the default](/_images/using-leantime/leantime-weekly-planner-customize-ideas.webp)

## How do I add a new to-do to a day?

Use the **+** next to the day's name:

1. **Click + next to the day's name.**
2. **Type the to-do's title.**
3. **Choose the project** under it.
4. **Press Enter.**

The new to-do is planned for that day. It has no due date. The **+** next to **Any time** adds a to-do to the week without a day.

![Adding a to-do to Tuesday: the title field and the project picker under Tuesday's name](/_images/using-leantime/leantime-weekly-planner-add-todo.webp)

<span id="how-do-i-plan-a-to-do-from-my-todos"></span>

## How do I plan a to-do from My To-Dos?

You don't have to open the planner. In the **My To-Dos** widget (**My ToDos** before Leantime 3.19) on [My Work](/using-leantime/my-work-dashboard/), open a to-do's **⋮** menu and choose **Plan**:

- **Today** or **Tomorrow**
- **Pick a day:** choose a date
- **This week:** add it to the week without a day
- **Clear the plan:** remove its **Planned date**. A to-do with a set time has **Clear date and time** instead
- **Take out of this week:** remove it from your week. A to-do with a set time this week stays on its day, so it doesn't have this option

A planned to-do shows its day on its card. For example: **Mon, Dec 14**. Click it to change the plan.

![The Plan menu on a to-do in My To-Dos: Today, Tomorrow, Pick a day with a date field, and This week](/_images/using-leantime/leantime-weekly-planner-plan-menu.webp)

## What about to-dos with a set time?

A to-do with a time on **Planned date** is time-boxed. It shows on its day with a clock and the time, like **10:00 AM**. You can move it, and you can take the time off:

- **To move it to another day,** drag it there, or open its **⋮** menu and choose a day. It keeps its time.
- **To remove the day and the time,** open its **⋮** menu and choose **Clear date and time**. It then waits under **Any time**. The due date stays as it is.
- **To change the time,** open the to-do and change it under **Schedule**.

You can't drag it to **Any time**. It goes back to its day, so you don't lose the time by accident.

**Clear date and time** came with Weekly Planner 1.0.3. On an older version, clear the date and time in the to-do.

## How does it work with my one thing from the phone?

If you use the [Leantime mobile app](/using-leantime/mobile-app/), the one thing you choose each morning also shows in the Weekly Planner. It sits first in today's column, marked **⭐ Your one thing**.

![Today's column in the Weekly Planner, marked Not one of your days, with Check the weekend sales report as Your one thing, due today](/_images/using-leantime/leantime-weekly-planner-one-thing.webp)

- **It shows even if it isn't planned for today.**
- **It stays at the top.** You can't drag it. To change it, pick another one at the top of **Today** in the app (see [How do I choose my one thing for today?](/using-leantime/mobile-app-how-to/#how-do-i-choose-my-one-thing-for-today)).
- **Today's column shows with it,** even when today isn't one of your days.
- **It needs Leantime 3.17 or later** and the latest app.

Choosing your one thing in the app plans it for today. Its due date stays the same. The Weekly Planner itself never changes due dates.

You can also plan any to-do for a day from the phone. It shows on that day here (see [How do I plan a to-do for a day?](/using-leantime/mobile-app-how-to/#how-do-i-plan-a-to-do-for-a-day)).

## How do I change the look and the order?

Click the gear at the top right. Every change saves right away.

- **Show as:** **Simple** lists to-dos as rows. **Cards** shows each to-do as a card, with its priority as a colored edge.
- **Order each day by:** **My order**, **Priority**, **Effort (smallest first)** or **Due date**. **My order** puts set times first. Then comes the order you dragged. To-dos without an effort come last when you order by effort.
- **Your days:** the days you work on. Each one is a column.

![Board settings: Show as Simple or Cards, Order each day by, and Your days with Monday to Friday ticked](/_images/using-leantime/leantime-weekly-planner-settings.webp)

![The same week in Cards view, each to-do a card with a colored edge for its priority](/_images/using-leantime/leantime-weekly-planner-cards.webp)

## Frequently asked questions

### Does the Weekly Planner change due dates?

No. It only sets and clears the **Planned date**. Due dates stay as they are. Choosing your one thing in the mobile app, or planning from it, doesn't change them either.

### Can my team see my plan?

Anyone who can open a to-do you planned sees its **Planned date**. People assigned to it or collaborating on it also see the all-day item on their calendar. Nobody sees your week's list: which to-dos you picked is only yours. The to-dos themselves stay visible as usual, including the ones under **Any time**.

### Why is Saturday showing when I only work weekdays?

A day that isn't one of your days still shows when something is planned on it. It says **Not one of your days**. It goes away when nothing is planned on it.

### Why can't I drag a to-do onto a day?

You probably can't edit to-dos in its project. Planning a day needs edit rights. People with the Read Only or Commenter role can still add to-dos to **Any time** and order them.

A to-do with a set time does move from day to day, but not to **Any time** (see [What about to-dos with a set time?](#what-about-to-dos-with-a-set-time)).

### Can I plan further ahead than next week?

The planner shows this week and next week. To plan a later day, use **Plan → Pick a day** in My To-Dos.

### What happens to to-dos I don't finish?

They keep their **Planned date**. Next week, they show under **Left from last week**. Add them again from there.

### What's different on Leantime 3.17?

The planner works the same. A few things look simpler:

- **The week:** instead of arrows, a **Next week** link (or **This week** when you're on next week).
- **No highlighted day:** today isn't highlighted, and clicking a day's name doesn't highlight its column.
- **Bigger groups:** the idea groups and **Any time** use the larger size.

## What if something goes wrong?

Most problems have a quick fix:

- **There's no Weekly Planner in the menu:** on your own server, the plugin is off. Install it or switch it on (see [Weekly Planner plugin](/plugins/weekly-planner/)).
- **A to-do is missing from the ideas:** the ideas only show open to-dos that aren't on the week yet. Look under **Plan more for this week**.
- **A to-do won't move:** see [Why can't I drag a to-do onto a day?](#why-cant-i-drag-a-to-do-onto-a-day)

## Related

- [My Work dashboard](/using-leantime/my-work-dashboard/)
- [What do planned and time-boxed mean?](/using-leantime/task-management/#what-do-planned-and-time-boxed-mean)
- [Calendars](/using-leantime/calendars/)
- [Weekly Planner plugin](/plugins/weekly-planner/), and the [Weekly Planner on the Leantime Marketplace](https://marketplace.leantime.io/product/weekly-planner/)
- [Work management for ADHD and ADD](https://leantime.io/work-management-for-adhd-and-add/) on leantime.io
