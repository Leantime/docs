---
title: "Programs"
description: "Group related projects into a program in Leantime: one board and timeline for their work, shared goals and sprints, and people's hours, budget and partners."
head:
  - tag: title
    content: "Programs in Leantime: manage several related projects together"
plugin:
  name: "Programs"
  url: "https://marketplace.leantime.io/product/leantime-program-plans/"
---

A program groups projects that work toward the same result, like "Community Pantries" with a project for each new pantry. For program management, a program gives the group a place of its own: every project's to-dos on one board, every milestone on one timeline, and shared goals and sprints.

Use it when you run several related projects and keep switching between them to see where things stand.

With Programs 1.8.0 or older, some screens say "Plan" where they mean a program, like **Plan Settings**. Plan and program are the same thing.

![A program's Projects page in Leantime: two pantry projects in the New column, with Add Project outlined](/_images/plugins/leantime-program-projects.webp)

Programs come with the [Programs](/plugins/programs/) plugin. It's already on in Leantime Cloud. On your own server, install it first (see [Programs](/plugins/programs/)).

## How do I create a program?

1. **Open the project menu** at the top of the page and click **Start something new**.
2. **Click Create a Program.**
3. **Enter the title** and fill in **What are you trying to accomplish?**
4. **Choose the client** under **Client / Product**. Every program belongs to a client, like a project does.
5. **Optional:** set a **Start Date** and **Due Date**.
6. **Choose who can see it** under **Who can access this program?**: only the people you choose under **Team**, everyone assigned to the client, or everyone in your organization.
7. **Click Save.**

Creating a program needs the Editor role or higher. Changing its **Program Settings** needs the Company Manager role or higher.

A program has its own menu: **Dashboard**, **Projects**, **Tasks**, **Timeline**, **Resources** (in beta), **Ideas**, **Goals**, **Docs**, **Files**, **Retrospectives**, **Blueprints**, **Report** and, at the bottom, **Program Settings**.

## How do I add projects to a program?

- **A new project:** open **Projects** in the program's menu and click **Add Project**. The new project starts out in the program.
- **A project you already have:** open the project and click **Project Settings**. Choose the program under **Part of a Program or Strategy**, then click **Save**. If you don't use Strategy Pro, the field is just **Part of a Program**.

![Project Settings with Part of Plan or Strategy outlined and set to the Community Pantries program](/_images/plugins/leantime-program-project-settings.webp)

A project belongs to one program at a time. A program can itself sit under a [strategy](/using-leantime/strategies/). Choose the strategy under **Part of a Strategy** in **Program Settings**.

## How do I see all of the program's work?

- **Dashboard:** a card for each project, with its progress, status and team.
- **Projects:** the projects as a board, with a column for each project status.
- **Tasks:** every to-do from every project in the program, as **Board**, **Table** or **List**. The Board columns group to-dos by stage (New, In Progress and Done), so projects with their own statuses still line up. Each card shows its project and its own status.
- **Timeline:** every project and its milestones on one chart. Change the scale with **Timeframe**: day, week or month.

![A program's to-dos on one board, from both of its projects, with Tasks outlined in the menu](/_images/plugins/leantime-program-kanban-board.webp)

![A program's Gantt timeline: both projects and their milestones from December to June](/_images/plugins/leantime-program-gantt-timeline.webp)

## Can projects in a program share sprints?

Yes. A sprint created in the program shows up in each of its projects, so the whole program can work to the same schedule. Edit or delete it in the program. It can't be changed from inside a project.

## How do program goals work?

A program has its own **Goals**, like a project does (see [Goals](/using-leantime/goals/)). If the program is part of a [strategy](/using-leantime/strategies/), the program's goals and its projects' goals can report into the strategy's goals. Then the strategy's numbers move as the work gets done.

## How do I plan people's time with Resources?

**Resources** (in beta) shows whether the program has what its work needs: how many hours each person has, how many they're booked for on each project, and how much time they've logged this week. It also tracks the program's [budget](#how-do-i-track-the-programs-budget) and the [outside partners](#how-do-i-keep-track-of-partners-the-program-relies-on) it relies on.

![A program's Resources page: 94 of 108 hours a week allocated (outlined), hours logged this week, and planned against logged per project](/_images/plugins/leantime-program-resource-capacity.webp)

1. **Click Resources** in the program menu. The first time, Leantime adds everyone on the program's projects for you. It also adds a budget line for each project that has a budget. To add someone else, use **Add Person** on the **People** tab.
2. **Book their hours:** on the **People** tab, click the bar next to a person, enter the hours a week they'll spend on each project, and click **Done**.
3. **Read the totals** on the **Overview** tab:
   - **Allocated:** the hours booked, out of everyone's weekly hours added together.
   - **Actual (this wk):** the time logged this week on the program's to-dos.
   - **Projects:** planned against logged hours for each project.

A new grant? An AI assistant connected to Leantime can set up the program's people, budget and partners from your award letter. See [Set up a new grant after the award](/ai/set-up-a-new-grant/).

### Where do each person's hours come from?

- **From their user:** the **Weekly hours** an administrator sets on their profile under **Company → User Management** (see [How do I set how many hours someone works?](/using-leantime/user-management/#how-do-i-set-how-many-hours-someone-works)). Set them once there, and every program's Resources uses them. Resources shows the number as plain text. To change it, change it on their user.
- **Typed on the People tab:** for people without weekly hours on their user, or who aren't Leantime users. New people start at 40.

The **Employment type** on their user shows as a badge next to the hours: **FTE**, **PT**, **Contract** or **Volunteer**.

### Does it count hours across projects and programs?

Yes. A person's hours are added up across all the projects in the program. If another program's Resources books them too, the People tab shows those hours as "8h elsewhere". They count against the person's weekly hours as well. It doesn't say which program, so no one sees work on programs they can't open.

When the total goes past their weekly hours, the People tab shows how far over they are, like "4h over capacity".

![A program's People tab: four people with the hours booked on each project and logged this week, and Priya Nair 4h over capacity](/_images/plugins/leantime-program-resource-people.webp)

Only hours booked on Resources count. Time estimates on to-dos don't count. Neither do projects that aren't in a program.

### How do I track the program's budget?

The **Budget** tab keeps the program's money in one place: a line for each grant item or cost, what's budgeted and what's been spent so far.

![A program's Budget tab: $19K spent of $34K, a line per project, and Food purchasing at 95% marked at-risk](/_images/plugins/leantime-program-resource-budget.webp)

1. **Click Budget** on the program's **Resources** page.
2. **Click Add Budget Line** and type a name, like "Food purchasing" or "Shelving and fridges".
3. **Choose the project** the money is for. Leave it **unassigned** for costs the whole program shares.
4. **Enter the budgeted amount and the amount spent.** Click a number to change it. It saves when you leave the field.

The top of the tab adds it up: spent out of budgeted, the percentage, and how many lines are at risk. A line is **at-risk** once 90% or more of it is spent. The colored bar shows how the money splits across the projects.

A project's **Budget Cost** in its **Project Settings** becomes a budget line the first time you open Resources. When a project's people or budget aren't in the plan yet, a wand button with a number shows at the top right of the page. Click it to add them. When there's nothing new, it says **Up to date**.

Budget amounts are plain numbers. There's no currency setting, and Leantime doesn't convert anything. Type amounts in your own currency. The Budget tab shows them with a $ sign.

Leantime doesn't take spending from time logged or from anywhere else: you update **spent** yourself, for example from your accounting each month.

### How do I keep track of partners the program relies on?

The **Dependencies** tab lists the outside partners, places and suppliers the program can't run without, and whether each one has said yes.

![A program's Dependencies tab: a food bank and a community center locked in, and a city fund still tentative](/_images/plugins/leantime-program-resource-dependencies.webp)

1. **Click Dependencies** on the program's **Resources** page, then **Add dependency**.
2. **Enter the Partner name** and a **Type**, like funding, venue or food supply.
3. **Tick Locked in** if the partner has committed. Leave it unticked while it's still being agreed.
4. **Click Save dependency.** The dialog stays open, so you can add the next one. Close it when you're done.

Each partner shows **Locked in** or **Tentative**. Click the badge to switch it. To change or remove a partner, use the menu (⋮) on its row. The top of the tab counts how many are confirmed and how many are tentative, so a funder that hasn't said yes yet stays in view.

## What's in the program Report?

**Report** sums up a period across all the program's projects: milestones, goals and hours, what needs attention, people and capacity from the **Resources** plan, and the program's [Logic Model](/blueprints/logic-model/). See [What's in a program or strategy report?](/using-leantime/reports/#whats-in-a-program-or-strategy-report)

## Related

- [Programs: install and set up](/plugins/programs/)
- [Strategies](/using-leantime/strategies/)
- [Projects](/using-leantime/managing-projects/)
- [Milestones](/using-leantime/roadmap-planning/)
- [How should I organize my work?](/getting-started/organize-your-work/)
- [All plugins](/installation/using-plugins/)
