---
title: "Move from Jira to Leantime"
description: "Moving from Jira? See what each Jira idea is called in Leantime, set up your project, bring your issues over with the import, and know what stays in Jira."
head:
  - tag: title
    content: "Move from Jira to Leantime: what each Jira idea is called"
checked: "3.18"
glance:
  minutes: 30
  maxMinutes: 60
  level: "Beginner"
  needs:
    - "An Administrator or Owner account in Leantime"
    - "Access to the Jira project you want to move"
  where:
    - "Jira, to export your issues"
    - "Leantime, under **Administration → Integrations → CSV & Excel Import**"
  result: "Your Jira issues as to-dos in a Leantime project, with their epics, sub-tasks, sprints, people, statuses and estimates."
---

Moving from Jira? This page shows what each Jira idea is called in Leantime. Then it walks you through setting up a project and bringing your issues over. Most Jira ideas have a place in Leantime. A few work a little differently.

## How does Leantime organize work?

Leantime keeps the same building blocks as Jira, with fewer settings:

- **Projects, milestones and to-dos.** A project holds [milestones](/using-leantime/roadmap-planning/) and [to-dos](/using-leantime/task-management/). A milestone has a start date, an end date and an owner. Jira epics and versions usually become milestones. [Goals](/using-leantime/goals/) are optional: a number the project wants to reach.
- **To-dos.** A to-do has a type (Task, Subtask, Story or Bug), one assignee and any number of collaborators. To add your own fields, use the [Custom Fields](/using-leantime/custom-fields/) plugin.
- **Statuses.** Each project has its own list of statuses. A to-do can move from any status to any other.
- **Sprints are optional.** Use [sprints](/using-leantime/sprints/) and the backlog, or work from the Kanban board and plan with milestones.
- **My Work.** [My Work](/using-leantime/my-work-dashboard/) shows each person their to-dos from every project.

## What is each Jira idea called in Leantime?

Most Jira ideas have the same or a similar name in Leantime. These four tables cover issues, planning, boards and people.

### Issues

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Issue | **To-do** | The unit of work. Each to-do has a status, priority, effort, assignee, due date and tags (see [What's on a to-do?](/using-leantime/task-management/#whats-on-a-to-do)). |
| Issue types (Story, Bug, Task) | **Type**: Task, Story or Bug | Under **Organization** on the to-do. Filter and group the board by type. |
| Epic | Usually a **milestone** | A milestone has dates, an owner and a progress bar, and shows on the timeline. The import asks if epics become milestones or to-dos. As milestones, the work in each epic goes into it. |
| Sub-task | **Subtask** | A to-do of its own, with its own assignee and status, under its parent (see [How do I break a to-do into subtasks?](/using-leantime/task-management/#how-do-i-break-a-to-do-into-subtasks)). |
| Story points | **Effort** | Sizes from < 2min to XXL. The import turns story points into sizes: 1 is XS, 2 is S, 3 is M, 5 is L, 8 is XL and 13 is XXL. Any other number is flagged on the **Check** step, to pick a size. |
| Original and remaining estimate | **Planned Hours** and **Hours Left** | The import brings both over, in hours. |
| Priority (Highest to Lowest) | **Priority**: Critical, High, Medium, Low, Lowest | Jira's Highest is Leantime's Critical. |
| Labels | **Tags** | Your own labels, to find related to-dos. |
| Components | **Tags**, or a milestone | Leantime has no components. The import adds each component as a tag. |
| Watchers | **Collaborators** | Collaborators hear about every change to the to-do (see [Can a to-do have more than one person?](/using-leantime/task-management/#can-a-to-do-have-more-than-one-person)). The import doesn't add them. |
| Reporter | **Created by** | At the top of the to-do. The import sets it to the person who imports. |
| Issue links (blocks, is blocked by) | **Blocked** status, or milestone **Depends On** | To-dos don't link to each other, except as subtasks. Milestones can depend on each other (see [Can one to-do depend on another?](/using-leantime/task-management/#can-one-to-do-depend-on-another)). |
| Comments and @mentions | **Discussion** | On every to-do, with @mentions and reactions (see [Comments](/using-leantime/comments/)). |
| Attachments | **Files** | A tab on every to-do, and a library per project (see [Files](/using-leantime/files/)). |
| Work log | **Time tracking** | Log time on a to-do, or run a timer (see [Time tracking](/using-leantime/timesheets/)). |
| Custom fields | The [Custom Fields](/using-leantime/custom-fields/) plugin | Several common Jira custom fields have their own place in Leantime: story points (**Effort**), start date (**Planned date**, called **Work Start** before Leantime 3.19), sprint (**Sprint**) and epic link (**Milestone**, when epics become milestones). |

### Planning

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Project | **Project** | Each project has its own team, statuses and settings. |
| Version, release, fix version | **Milestone** | One milestone per release, ending on the release date (see [How do I plan releases with milestones?](/getting-started/product-and-game-development/#how-do-i-plan-releases-with-milestones-in-leantime)). |
| Sprint | **Sprint** | Optional. Create one from the menu next to **To-Dos** (see [Sprints](/using-leantime/sprints/)). |
| Backlog | **Backlog** | The to-dos that aren't in a sprint. |
| Timeline, roadmap | The **Milestones** timeline | **Show Tasks** adds the to-dos to it (see [Roadmap and milestones](/using-leantime/roadmap-planning/)). |
| Goals | **Goals** | A number you want to reach, linked to milestones (see [Goals](/using-leantime/goals/)). |

### Boards and views

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Board (Scrum or Kanban) | The **Kanban** view of **To-Dos** | A column per status. Drag a card to change its status. |
| Workflow | **Statuses** in the project's settings | Called **To-Do Status Settings** before Leantime 3.19. Rename, add, reorder or hide statuses per project. Choose how each one counts in reports (see [How do I change the statuses?](/using-leantime/task-management/#how-do-i-change-the-statuses)). |
| Swimlanes | **Group By** | Rows by person, milestone, priority, sprint, due date and more (see [Kanban swimlanes](/using-leantime/swimlanes/)). |
| Issue navigator | The **Table** view | Sort and hide columns, and **Export** to a CSV file. |
| JQL and saved filters | **Filter**, and search | Filter by person, milestone, type, priority and status. The search box at the top finds anything in any project. There's no query language. |
| Dashboards | **My Work**, the project overview and **Reports** | My Work is each person's own page. The project overview shows the project's progress and its updates (see [Reports](/using-leantime/reports/)). |

### People and pages

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Project roles and permission schemes | **Roles** | Each person has one role, from Read Only to Owner. Editors and below can have a different role on one project (see [Roles](/using-leantime/user-management/#roles)). |
| Groups | Project **Team** | Add people to each project's team. A project can also be open to a whole client or to everyone. |
| Confluence pages | **Docs** | Written pages that live in the project (see [Docs](/using-leantime/docs/)). |
| Status reports | **Project updates** | A short update marked On Track, At Risk or Off Track, on the project overview. |

## How should I set up a Jira project in Leantime?

Set up the team first, then let the import do the rest. It takes a few minutes, and the import lands in the right places.

1. **Add the team.** Invite everyone who has issues assigned in Jira (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)). The import finds people by email, or by full name. Jira exports display names, so each person's first and last name in Leantime must match their Jira name. Two people with the same name aren't matched. The import flags them.
2. **Create the project** with the same name as in Jira. Add the team to it. Or let the import create the project for you. It offers to when a Jira project isn't in Leantime yet.
3. **Check the statuses.** Every project starts with New, Blocked, In Progress, Waiting for Approval and Done. Rename or add statuses if your team needs them, but keep the list short. From Leantime 3.19, the import can also add a status your project doesn't have yet. It asks you first.
4. **Leave epics and sprints to the import.** It can turn epics into milestones and create the sprints your issues were in. Jira's export has no sprint dates, so each new sprint takes its dates from its issues. Check them after the import.

## How do I bring my Jira issues over?

Export your issues from Jira as a CSV file with all fields, then import it into Leantime. Leantime recognises a Jira export and asks only what it can't work out:

- **Epics** become milestones or to-dos, as you choose. As milestones, the work in each epic goes into it. As to-dos, its stories come in on their own.
- **Sub-tasks** go under their parent, if the parent is in the file too. Otherwise they come in as to-dos, and the **Check** step says how many.
- **Sprints** come along. Sprints that aren't in Leantime yet are created, if you say so. They take their dates from their issues, or start today if those have none.
- **Statuses, priorities and types** are translated. You can undo each one.
- **Story points and estimates** go into **Effort**, **Planned Hours** and **Hours Left**.

Nothing is imported until you click the import button. The steps are in [Import from Jira, Trello, Asana, ClickUp, monday.com, Excel or CSV](/using-leantime/import-csv/#what-happens-when-i-import-from-jira).

**Moving over a few days?** Import a newer export later. Leantime recognises the issues it imported before, and asks whether to update those to-dos or add them as new.

## What stays in Jira?

Most of an issue comes over. These parts don't, or need a step from you:

| Not imported | What to do |
| --- | --- |
| **Comments and attachments** | Set the Comment columns to **Keep in the description** when you match the columns. Their text lands at the end of the description, as Jira wrote it in the export. Attachment columns only hold links into Jira, so upload files that are still needed to the to-do's **Files**. |
| **The reporter and creator** | Each to-do shows the person who imported it under **Created by**. A new to-do keeps Jira's created date. An update keeps the to-do's own. |
| **Issue links** | Use the **Blocked** status, or milestone dependencies, for work that waits on other work. |
| **Fix versions** | A to-do has one milestone. Did your epics become milestones? Then use a tag for the release, like `release-2.4`. Each to-do stays in its epic. If not, create a milestone for each release and move its to-dos in. |
| **Watchers** | Add the people who need to follow a to-do as **Collaborators**. |
| **Work logs and time spent** | Time logged in Jira stays there. Log new time in Leantime. |
| **Updated and resolved dates, and rank** | These stay in Jira. Leantime sets its own as people work. |
| **Other custom fields** | For fields like Team, choose **Keep in the description**. To keep them as fields, use the [Custom Fields](/using-leantime/custom-fields/#can-i-import-custom-field-values) plugin. Then you can match the column to a field, or make a new field from it. |

## Tips for switching

- **Move one project first.** Run it in Leantime for a week or two, then move the rest.
- **Only bring what's open, plus its epics.** Filter the Jira export with `resolution = Unresolved OR issuetype = Epic`. Leave out a finished epic or parent, and its open work comes in without it. Done work can stay in Jira, or in the export file.
- **Start with the default statuses.** Add more once the team knows which ones it needs.
- **Show the team My Work:** their to-dos from every project, in one place.

## Related

- [Import from Jira, Trello, Asana, ClickUp, monday.com, Excel or CSV](/using-leantime/import-csv/)
- [To-dos](/using-leantime/task-management/)
- [Roadmap and milestones](/using-leantime/roadmap-planning/)
- [Sprints](/using-leantime/sprints/)
- [How should I organize my work?](/getting-started/organize-your-work/)
- [Leantime as a Jira alternative](https://leantime.io/jira-data-center-alternative/): how Leantime compares, before you switch
