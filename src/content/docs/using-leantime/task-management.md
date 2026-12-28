---
title: "Task management"
description: "Manage to-dos (tasks) in Leantime: subtasks, repeating to-dos, custom fields, kanban, table and list views, swimlanes, statuses and time tracking."
head:
  - tag: title
    content: "To-dos (tasks) in Leantime: kanban, subtasks and sprints"
---

To-Dos are the work in a Leantime project. Each one has an owner, a status, a priority and a size. It can also belong to a milestone. Open **To-Dos** in a project's menu to see them as a [Kanban](/knowledge-base/kanban/) board, a table or a list. Break bigger to-dos into subtasks, add collaborators who need to follow along, and group the board into swimlanes when it gets busy.

![Leantime's to-do board: columns New, Blocked, In Progress, Waiting for Approval and Done, with New outlined](/_images/using-leantime/leantime-todos-kanban-board.webp)

## How do I add a to-do in Leantime?

Use **+ New**, or add one straight into a column:

- **From anywhere on the page:** click **+ New → Add To-Do**. A window opens where you fill in everything at once.
- **Straight into a column:** click the **+** next to a Kanban column's name. It shows when you point at the column. On a board grouped with **Group By**, each swimlane has its own **+** at the top of each column. Before Leantime 3.18, it's **Add To-Do** at the top of the column. Type the title and press **Enter**. **Shift+Enter** saves it and starts the next one. **Esc** cancels (see [Keyboard shortcuts](/using-leantime/keyboard-shortcuts/)). The to-do starts in that column's status and is assigned to you.
- **In the List view:** type the title in the **Add a to-do** box and click **Save**.

Adding to-dos needs the Editor role or higher.

## What's on a to-do?

Click a to-do's title to open it. The **Details** tab holds everything about it:

![A to-do's Details tab: status, priority, effort, assignee, collaborators (outlined), due date, tags and description](/_images/using-leantime/leantime-todo-details.webp)

| Field | What it's for |
| --- | --- |
| **Status** | Where the work is: New, In Progress, Done and so on (see [How do I change the statuses?](#how-do-i-change-the-statuses)) |
| **Priority** | Critical, High, Medium, Low or Lowest |
| **Effort** | How big it is: < 2min, XS, S, M, L, XL or XXL |
| **Assigned to** | The one person who owns it. **Assign to me** takes it yourself. You can only pick people who can see the project. |
| **Collaborators** | Others who work on it or need to follow it |
| **Due Date** | When it's due, with an optional time |
| **Tags** | Your own labels, to find related to-dos (see [Tags](/using-leantime/tags/)) |
| **Type**, **Project**, **Milestone**, **Sprint**, **Related To** | Under **Organization**: what kind of to-do it is (Task, Subtask, Story or Bug), which project and milestone it belongs to, which sprint, and which to-do it's part of |
| **Planned date**, **Planned until**, **Planned Hours / Hours Left** | Under **Schedule**: when you plan to work on it and how long it should take |

Below the form are the to-do's **Subtasks** and the **Discussion**, where your team comments and @mentions each other (see [Comments, @mentions and reactions](/using-leantime/comments/)). The other tabs hold the to-do's **Files** (see [Files](/using-leantime/files/#how-do-i-attach-a-file-to-a-to-do)), its **Time Tracking** and its **History**.

## How do I see what changed on a to-do?

Open the to-do and click its **History** tab. It lists each change, newest first. Each line shows who made the change and when. It also shows the field, with the old value and the new one. For the description, it only says **Description was updated**.

## Can a to-do have more than one person?

A to-do has one **assignee**, who owns it. That way it's always clear who moves it forward. Anyone else who works on it or needs to follow it goes in **Collaborators**.

- **The assignee** gets an "Assigned to you" notification, unless they assigned it to themselves.
- **Collaborators** are told when the to-do is created, changed or moves to another status, even if their [notification settings](/using-leantime/notifications/) would otherwise hide that project's updates.
- **Anyone you @mention** in a comment or the description is notified too.

If several people each do a separate part, give each part its own subtask and assignee.

## How do I break a to-do into subtasks?

Add them at the bottom of the to-do:

1. **Open the to-do** and scroll to **Subtasks**.
2. **Click + Add Subtask** (**Add Task** before Leantime 3.18), type what needs doing, and click **Save**.

![A to-do's Subtasks section: Add Task (outlined), and two subtasks with their effort and status](/_images/using-leantime/leantime-todo-subtasks.webp)

A subtask is a to-do of its own: it has its own assignee, status, effort and due date, and it inherits its parent's project, milestone and sprint. Change its status right in the list. Open it to change the rest. On the Kanban board, each subtask is its own card with the parent's name above the title. The parent's card shows how many subtasks it has.

To make an existing to-do a subtask of another one, pick the parent under **Organization → Related To**.

## Can one to-do depend on another?

Leantime links to-dos in one way: a subtask belongs to its parent (**Related To**). There's no separate "depends on" or "blocked by" link between two to-dos.

- **Waiting on something?** Move the to-do to **Blocked**. Say what it's waiting for in a comment.
- **One stage can't start before another ends?** Use milestones. A milestone can **depend on** another milestone. The Milestones timeline draws an arrow between them (see [Milestones](/using-leantime/roadmap-planning/)).
- **Work that has to happen in order inside one to-do?** Break it into subtasks and work through them.

## What do planned and time-boxed mean?

**Planned date** and **Planned until**, under **Schedule**, say when you plan to work on a to-do. Each has a date and an optional time. Before Leantime 3.19, they were called **Work Start** and **Work End**. The time decides what kind of plan it is:

| Kind | What you set | How it shows on your calendar |
| --- | --- | --- |
| **Planned** | A **Planned date**, without a time | An all-day "Planned:" item. With a later **Planned until** date, one on every day from **Planned date** up to the day before **Planned until**. |
| **Time-boxed** | A time on **Planned date** or **Planned until** | A "Planned time:" block from **Planned date** to **Planned until** |

- **A time-boxed to-do is planned too.** Both kinds put the to-do on your calendar for the days they cover.
- **The Due Date is separate.** It's when the to-do has to be done, not when you'll work on it.
- **To plan a whole week at once,** use the [Weekly Planner](/using-leantime/weekly-planner/). Putting a to-do on a day there sets its **Planned date**.
- **Only time-boxed to-dos count** toward **Scheduled to-dos done today** on [My Work](/using-leantime/my-work-dashboard/). To time-box a to-do quickly, drag it from **My To-Dos** onto a time in the calendar there.
- **All-day "Planned:" items are new in Leantime 3.17.** Before 3.17, every planned to-do showed as "Planned Edit:". To hide them, open **My Calendar**, then **Calendar Settings**. Under **Planned days**, clear **Show planned days on my calendar**.

## How do I make a to-do repeat?

Some work comes back on a schedule: restocking every Monday, a report at the end of every month, a check-in every two weeks. Set the to-do up to repeat once instead of adding it again each time.

![Recurring to-do settings: repeat every week on Monday, triggered on the due date, creating a new task each time](/_images/plugins/leantime-recurring-tasks-settings.webp)

Repeating to-dos come with the Recurring Tasks plugin. It's already on in Leantime Cloud. On your own server, install it first (see [Recurring to-dos](/plugins/recurring-todos/)).

1. **Open the to-do** and click **Recurring** (↻), next to **Due Date**.
2. **Switch on Repeat Task.**
3. **Set Repeat every:** a number, and **Day(s)**, **Week(s)**, **Month(s)** or **Year(s)**. Every two weeks is "2 Week(s)". Every quarter is "3 Month(s)".
4. **For weeks, tick the days** under **Repeat on**. For months, choose the day of the month.
5. **Choose what starts the next one** under **Trigger Recurrence On** (see below).
6. **Choose what happens:** **Create new task** adds a new to-do each time. **Reset status to 'New'** reuses the same to-do.
7. **Click Save.**

The link next to **Due Date** now describes the schedule, like "Repeats every week on Monday". You also find the ↻ icon on the to-do's card on the Kanban board and in **My To-Dos** on your dashboard.

Setting up a repeat needs the Editor role or higher in the project.

### When is the next one created?

It depends on **Trigger Recurrence On**:

| Trigger | When the next one comes |
| --- | --- |
| **Due Date** | When the next due date arrives. The copy is created then, already due, not ahead of time. |
| **Scheduled Start Date** | When the next start date arrives, counted from the to-do's **Planned date**. |
| **Task is set to done** | Shortly after someone moves it to a Done status, so the next one only comes once this one is finished. |

The new to-do is a copy: same title, description, assignee, project and milestone, starting in **New**. Each copy shows up as a subtask of the first to-do, so the repeats stay together. If the first to-do is a subtask itself, the copies go under its parent. With **Reset status to 'New'**, the same to-do goes back to **New** instead. With the **Due Date** or **Scheduled Start Date** trigger, its date moves to the next time too.

### How do I stop a to-do from repeating?

With **Create new task**, the schedule moves to each new copy. So open the most recent to-do in the series, click the ↻ link next to **Due Date**, switch off **Repeat Task** and click **Save**. To-dos that were already created stay. Change the schedule the same way.

Deleting the most recent to-do in the series also stops it from repeating.

## Can I add my own fields to a to-do?

Yes, for the details your team tracks that Leantime doesn't have a field for, like a budget code or a cost estimate. An Administrator or Owner sets them up once. They show on a **Custom Fields** tab on the to-do. See [Custom Fields](/using-leantime/custom-fields/).

## Which views can I use?

Switch between them at the top left of the To-Dos page. Leantime opens the one you used last.

- **Board:** a column per status. Drag a card to change its status. Change a card's milestone, effort, priority or assignee from its chips, without opening it. **Board settings**, the gear at the top right, chooses what each card shows and how cards are sorted (before Leantime 3.18, the **Cards** menu). Click a column's name to highlight that column. Click it again to show all columns the same.
- **Table:** one row per to-do, with columns you can sort and hide (**Columns**), and **Export** to a CSV file.
- **List:** to-dos on the left. Click one to edit it on the right.

On a phone, the table has too many columns to read. From Leantime 3.19, phones show Board and List only. A link to the table opens the List view instead, with the same filters. Tap a to-do in the list to open it.

The timeline isn't here. It's under **Milestones** in the project menu. There, **Show Tasks** adds to-dos to it.

## How do I use swimlanes?

Swimlanes split the Kanban board into rows, so a busy board is easier to scan. In Leantime they're under **Group By**. Click it and choose what each row stands for, like **User**, **Milestone**, **Priority**, **Sprint** or **Due Date**. Choose **No Grouping** to go back.

![Kanban swimlanes grouped by priority: a Critical row and a High row, with Group By outlined](/_images/using-leantime/leantime-kanban-swimlanes.webp)

Dragging a card to another row changes that field, like its assignee or milestone. Grouped by **Type** or **Parent Task**, it changes only the status. See [Kanban swimlanes](/using-leantime/swimlanes/) for every grouping, what the rows show, and how to add to-dos straight into a row.

## How do I filter or find to-dos?

Click **Filter** and choose a **User**, **Milestone**, **Type**, **Priority** or **Status**, or type a **Search Term**. Then click **Search**. The number on the button shows how many filters are on. **Not Done** under Status hides finished work.

![The to-dos Filter panel: User, Milestone, Type, Priority, Status and Search Term, with the Search button](/_images/using-leantime/leantime-todos-filter.webp)

To find a to-do in any project, use the search box at the top of every page, or press **⌘K** or **Ctrl+K** (see [Search](/using-leantime/search/)).

## How do I change the statuses?

Every project starts with **New**, **Blocked**, **In Progress**, **Waiting for Approval** and **Done**. There's also **Archived**, which is hidden from the board.

To rename, add, reorder or hide statuses, open **Project Settings → Statuses**. For each status you set its label, color, whether it shows as a board column, and how Reports count it (**Counts as**: New, In Progress, Done, or **Not counted**). A to-do in a status that counts as Done counts as finished in Reports and milestone progress. If you move it there while your timer runs on it, your timer stops. Other people's timers keep running. **Archived** can't be renamed or removed. You need the Company Manager role or higher.

![The to-do status settings in Project Settings (outlined): each status with its position, label, color, how it counts in reports and whether it shows on the board](/_images/using-leantime/leantime-todo-status-settings.webp)

The **⋮** menu on a Kanban column has the same options for that column: **Edit Label** and **Add/Remove Columns**.

## How do I move a to-do to another project?

Open the to-do's **⋮** menu and choose **Move To-Do**, then pick the project. Its sprint, milestone and parent are cleared, because they belong to the old project. You need edit rights in both projects.

From Leantime 3.19, its subtasks move with it, so nothing is left behind in the old project. That includes subtasks of subtasks. They also lose the old project's sprint and milestone. Before, the subtasks stayed in the old project.

## How do I archive a to-do?

Set its status to **Archived**. Open the to-do and choose **Archived** under **Status**. Archived to-dos are hidden from the board, but nothing is lost. Their comments, files and logged time stay.

To see them again, switch to the **Table** view. Click **Filter**, choose **Archived** under **Status** and click **Search**. To bring one back, set it to any other status. The board has no Archived column, so it never shows them.

Reports and milestone progress count **Archived** to-dos as finished. If you change its **Counts as** (see [How do I change the statuses?](#how-do-i-change-the-statuses)), archived to-dos show in **My To-Dos** and the **Not Done** filter again. For a regular clean-up of old to-dos, see [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/).

Archiving is the way to clear finished work off the board without deleting it. It also keeps big projects fast (see [Keep Leantime fast](/using-leantime/keep-leantime-fast/)). To archive a whole project, close it (see [Should I close or delete a finished project?](/using-leantime/managing-projects/#should-i-close-or-delete-a-finished-project)).

## How do I delete a to-do?

Open the to-do's **⋮** menu. It's on its card on the board or at the top of the to-do. Choose **Delete To-Do**, then click **Delete**. Deleting can't be undone. You need the Editor role or higher.

Does the to-do have subtasks? From Leantime 3.18, tick **Also delete its subtasks** to delete them with it. Nothing is deleted if you can't delete all of them, or if one has time logged.

**"Task has timesheets attached":** Leantime doesn't delete a to-do that has time logged on it. This keeps the hours in your timesheets and reports. Either delete its time entries first, or move the to-do to the **Archived** status instead. You can delete your own entries (see [How do I fill in a week at a time?](/using-leantime/timesheets/#how-do-i-fill-in-a-week-at-a-time)). Someone else's entries can only be deleted by them or by a Company Manager, Administrator or Owner. Those roles use **Company → All Timesheets** (see [How do I see everyone's time?](/using-leantime/timesheets/#how-do-i-see-everyones-time)). Archived to-dos are hidden from the board and keep their hours.

### Can I delete several to-dos at once?

No. Leantime deletes one to-do at a time. To clear finished work off the board without deleting it, move each to-do to **Archived**. A connected AI assistant can archive many at once (see [Can I archive many to-dos at once?](/using-leantime/keep-leantime-fast/#can-i-archive-many-to-dos-at-once)).

## Can Leantime remind me about a to-do?

Yes, from Leantime 3.17. Your morning summary lists your to-dos that are due soon. To choose how often one to-do reminds you, open its **⋮** menu and choose **Remind me** (see [Reminders and the morning summary](/using-leantime/reminders/)).

## How do I track time on a to-do?

Open the to-do's **⋮** menu and choose **Track Time → Start timer**. Choose **Stop timer** when you're done. To log time afterwards, open the to-do's **Time Tracking** tab. Both need time tracking to be on for the project (see [Time tracking](/using-leantime/timesheets/)).

## What about sprints?

Sprints are optional. Use the menu next to **To-Dos** at the top of the page to **Create Sprint**. The same menu switches between **All To-Dos**, the **Backlog** and each sprint. A to-do's **Sprint** field puts it in one. See [Sprints](/using-leantime/sprints/).

## Who can do what with to-dos?

It depends on your role:

| Role | To-dos |
| --- | --- |
| Read Only | See them |
| Commenter | Also comment and add files |
| Editor and above | Create, edit, move and delete them |
| Company Manager and above | Also change the project's statuses |

See [User Management](/using-leantime/user-management/) for the roles.

## Can an AI assistant create and update to-dos?

Yes. Connected to Leantime, an assistant like Claude can turn your notes or a meeting's notes into assigned to-dos, report on what's done and blocked, or work through the to-dos you tag for it. See [AI guides for Leantime](/ai/guides/), for example [Turn meeting notes into to-dos](/ai/meeting-notes-to-todos/) and [Hand to-dos to a coding agent](/ai/coding-agent/).

## Related

- [How should I organize my work?](/getting-started/organize-your-work/)
- [Milestones](/using-leantime/roadmap-planning/)
- [My Work Dashboard](/using-leantime/my-work-dashboard/)
- [Notifications](/using-leantime/notifications/)
