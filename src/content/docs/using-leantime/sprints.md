---
title: "Sprints"
description: "Plan work in sprints in Leantime: create a sprint, move to-dos in from the backlog, follow the sprint burndown, and carry open work into the next one."
head:
  - tag: title
    content: "Sprints in Leantime: backlog, sprint planning and burndown"
checked: "3.15"
---

A sprint is a fixed stretch of time with the to-dos your team plans to finish in it. It's often two weeks long. When it ends, you look at what got done and plan the next one. To-dos that aren't in a sprint wait in the **Backlog**.

Sprints are optional. Many teams work from one board without them. To decide whether they suit your team, see [Scrum](/knowledge-base/scrum/) and [Kanban](/knowledge-base/kanban/).

## How do I create a sprint?

1. Open the project and click **To-Dos** in the left menu.
2. Click the name next to **To-Dos** at the top of the page (it reads **All To-Dos** at first), then **Create Sprint**.
3. Give the sprint a name, like "Sprint 1: launch the checkout".
4. Check **First Day** and **Last Day**. Leantime suggests today until two weeks from now.
5. Click **Save**, then close the window.

![Leantime's new sprint window: sprint name, project, first and last day, and Save outlined](/_images/using-leantime/leantime-sprint-new.webp)

## How do I switch between sprints and the backlog?

Click the name next to **To-Dos** at the top of the page. The menu has:

- **All To-Dos:** every to-do in the project, in a sprint or not.
- **Backlog:** the to-dos that aren't in any sprint.
- **Each sprint,** with its dates.

![The To-Dos sprint menu (outlined): Create Sprint, All To-Dos, Backlog, and the current sprint with its dates](/_images/using-leantime/leantime-sprint-menu.webp)

Your choice applies to the Kanban, Table and List views. Leantime keeps it while you move around. The number of to-dos in the view shows at the top right.

## How do I put to-dos in a sprint?

- **Add them while the sprint is open.** With a sprint chosen at the top, a to-do you add with **Add To-Do** on the board goes into that sprint.
- **Use the Table view.** Click **Table**, then the **Sprint** of a to-do, and choose the sprint. This is the quickest way to move several to-dos from the backlog.
- **Open the to-do** and choose a **Sprint**.

![The to-dos table's Sprint column, with one to-do's sprint menu open (outlined)](/_images/using-leantime/leantime-sprint-todos-table.webp)

To take a to-do out of a sprint, choose **Not assigned to a sprint**. It goes back to the backlog.

To see the sprint on the board in other ways:

- **Group By → Sprint** gives each sprint its own lane.
- **Cards → Sprint** shows the sprint's name on each card.

## How do I follow a sprint's progress?

Open **Reports** (under **Data Room** in the left menu) and click **Delivery Metrics**. **Sprint Burndown** shows how much work is left in the sprint each day, next to a straight line to zero at the end of the sprint. New to burndown charts? See [how to read one](/knowledge-base/burndown-chart/#how-do-i-read-a-burndown-chart). Pick the sprint above the chart, and switch between **Number of To-Dos**, **Effort** and **Hours**.

- The chart grows one point a day. Leantime takes a snapshot of each project once a day. A new sprint's chart stays empty until the first snapshot.
- The starting point is the first day's snapshot. Put the to-dos in the sprint before it starts, so the chart starts from the full amount.
- **Effort** and **Hours** only show numbers when the to-dos have an effort, or hours remaining.
- On a self-hosted server, the daily snapshot needs Leantime's [cron job](/installation/scheduled-jobs-and-redis/#how-do-i-run-the-scheduled-jobs).

## What happens when a sprint ends?

Nothing changes on its own. To-dos that aren't done stay in the old sprint. To carry them over:

1. [Create the next sprint](#how-do-i-create-a-sprint).
2. Open the old sprint and click **Table**. Move each open to-do to the new sprint, or back to the backlog.

An AI assistant can also do this for you (see [Plan a sprint and check it's on track](/ai/run-a-sprint/)). Then look back with the team: what worked, and what to change next time. See [Retrospectives](/using-leantime/retrospectives/).

## How do I change or delete a sprint?

Open the sprint from the menu at the top, then click the **⋮** at the top right of the page:

- **Edit Sprint** changes its name or dates.
- **Delete Sprint** removes the sprint. Its to-dos aren't deleted: they go back to the backlog.

A sprint marked **Program Sprint** belongs to the program the project is in. Change or delete it in the program (see [Can projects in a program share sprints?](/using-leantime/programs/#can-projects-in-a-program-share-sprints)).

## Who can do what with sprints?

| Role in the project | Sprints |
| --- | --- |
| Read Only and Commenter | See sprints and switch between them |
| Editor and above | Create, edit and delete sprints, and move to-dos in and out |

See [User Management](/using-leantime/user-management/) for what each role does.

## Related

- [Plan a sprint and check it's on track](/ai/run-a-sprint/)
- [To-Dos](/using-leantime/task-management/)
- [Scrum](/knowledge-base/scrum/)
- [Reports](/using-leantime/reports/)
- [Retrospectives](/using-leantime/retrospectives/)
- [Programs](/using-leantime/programs/)
- [Organize product and game development](/getting-started/product-and-game-development/)
