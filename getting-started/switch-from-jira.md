# Switch from Jira to Leantime

Moving from Jira? This page shows how Leantime organizes work, what each Jira idea is called in Leantime, how to set up a Jira project here, and how to bring your issues over.

**At a glance**

- **Time:** about 30 minutes for a project, plus tidying up afterwards
- **Level:** Beginner
- **You need:** an Administrator or Owner account in Leantime, and access to the Jira project you want to move
- **At the end:** your Jira issues as to-dos in Leantime, with their titles, descriptions, types, statuses, priorities, assignees, due dates, labels, effort and estimates

## How does Leantime organize work?

- **Projects, milestones and to-dos.** A project holds [milestones](using-leantime/roadmap-planning.md), each with a start date, an end date and an owner, and [to-dos](using-leantime/task-management.md), the work itself. [Goals](using-leantime/goals.md) are optional: a number the project wants to reach. Jira epics and versions usually become milestones.
- **To-dos.** A to-do has a type (Task, Subtask, Story or Bug), one assignee and any number of collaborators. To add your own fields, use the [Custom Fields](using-leantime/custom-fields.md) plugin.
- **Statuses.** Each project has its own list of statuses, and a to-do can move from any status to any other.
- **Sprints.** [Sprints](using-leantime/sprints.md) and the backlog are optional. You can also work from the Kanban board and plan with milestones.
- **My Work.** [My Work](using-leantime/my-work-dashboard.md) shows each person their to-dos from every project.

## What is each Jira idea called in Leantime?

### Issues

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Issue | **To-do** | The unit of work. Each to-do has a status, priority, effort, assignee, due date and tags (see [What's on a to-do?](using-leantime/task-management.md#whats-on-a-to-do)). |
| Issue types (Story, Bug, Task) | **Type**: Task, Story or Bug | Under **Organization** on the to-do. Filter and group the board by type. |
| Epic | Usually a **milestone** | A milestone has a start date, an end date, an owner and a progress bar, and shows on the timeline. A small epic can also be a to-do with subtasks. |
| Sub-task | **Subtask** | A to-do of its own, with its own assignee and status, under its parent (see [How do I break a to-do into subtasks?](using-leantime/task-management.md#how-do-i-break-a-to-do-into-subtasks)). |
| Story points | **Effort** | T-shirt sizes: < 2min, XS, S, M, L, XL and XXL. The import turns story points into sizes: 1 is XS, 2 is S, 3 is M, 5 is L, 8 is XL and 13 is XXL. |
| Original and remaining estimate | **Planned Hours** and **Hours Left** | Under **Schedule** on the to-do. The import brings both over, in hours. |
| Priority (Highest to Lowest) | **Priority**: Critical, High, Medium, Low, Lowest | Jira's Highest is Leantime's Critical. |
| Labels | **Tags** | Your own labels, to find related to-dos. |
| Components | **Tags**, or a milestone | Leantime has no components. The import adds each component as a tag. |
| Watchers | **Collaborators** | Collaborators hear about every change to the to-do (see [Can a to-do have more than one person?](using-leantime/task-management.md#can-a-to-do-have-more-than-one-person)). |
| Reporter | The person who created the to-do | Shown as **Created by** at the top of the to-do. |
| Issue links (blocks, is blocked by) | **Blocked** status, or milestone **Depends On** | To-dos don't link to each other except as subtasks. Milestones can depend on each other (see [Can one to-do depend on another?](using-leantime/task-management.md#can-one-to-do-depend-on-another)). |
| Comments and @mentions | **Discussion** | On every to-do, with @mentions and reactions. |
| Attachments | **Files** | A tab on every to-do, and a library per project. |
| Work log | **Time tracking** | Log time on a to-do, or run a timer (see [Time tracking](using-leantime/timesheets.md)). |
| Custom fields | The [Custom Fields](using-leantime/custom-fields.md) plugin | Text, number, dropdown, checkboxes, radio buttons and on/off fields, on to-dos in every project or only some. Several common Jira custom fields have their own place in Leantime: story points (**Effort**), start date (**Work Start**), sprint (**Sprint**) and epic link (**Milestone**). |

### Planning

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Project | **Project** | Each project has its own team, statuses and settings. |
| Version, release, fix version | **Milestone** | One milestone per release, ending on the release date (see [How do I plan releases with milestones?](getting-started/product-and-game-development.md#how-do-i-plan-releases-with-milestones-in-leantime)). |
| Sprint | **Sprint** | Optional. Create one from the menu next to **To-Dos** (see [Sprints](using-leantime/sprints.md)). |
| Backlog | **Backlog** | The to-dos that aren't in a sprint. |
| Timeline, roadmap | The **Milestones** timeline | **Show Tasks** adds the to-dos to it. |
| Goals | **Goals** | A number you want to reach, linked to milestones (see [Goals](using-leantime/goals.md)). |

### Boards and views

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Board (Scrum or Kanban) | The **Kanban** view of **To-Dos** | A column per status. Drag a card to change its status. |
| Workflow | **To-Do Status Settings** | Rename, add, reorder or hide statuses per project, and choose how each one counts in reports (see [How do I change the statuses?](using-leantime/task-management.md#how-do-i-change-the-statuses)). |
| Swimlanes | **Group By** | By priority, effort, type, milestone, person, sprint, due date or parent to-do. |
| Issue navigator | The **Table** view | Sort and hide columns, and **Export** to a CSV file. |
| JQL and saved filters | **Filter**, and search | Filter by person, milestone, type, priority and status. The search box at the top finds anything in any project. There's no query language. |
| Dashboards | **My Work**, the project overview and **Reports** | My Work is each person's own page. The project overview shows the project's progress and its updates. |

### People and pages

| In Jira | In Leantime | Good to know |
| --- | --- | --- |
| Project roles and permission schemes | **Roles** | Each person has one role, from Read Only to Owner, and can have a different role on a project (see [Roles](using-leantime/user-management.md#roles)). |
| Groups | Project **Team** | Add people to each project's team. A project can also be open to a whole client or to everyone. |
| Confluence pages | **Docs** | Written pages that live in the project (see [Docs](using-leantime/docs.md)). |
| Status reports | **Project updates** | A short update with On Track, At Risk or Off Track, on the project overview. |

## How should I set up a Jira project in Leantime?

Before you import, set up the project the way your team will work in it. It takes a few minutes and makes the import land in the right places.

1. **Create the project** with the same name as in Jira. The import matches Jira's project name to it.
2. **Add the team.** Invite everyone who has issues assigned in Jira, and add them to the project's **Team**. The import finds people by name or email, and only assigns to-dos to people on the project's team (see [How do I add someone to a project?](using-leantime/user-management.md#how-do-i-add-someone-to-a-project)).
3. **Make each epic or release a milestone,** with its start and end dates.
4. **Check the statuses.** Every project starts with New, Blocked, In Progress, Waiting for Approval and Done. Rename or add statuses if your team needs them, but keep the list short.
5. **Decide on sprints.** If your team runs sprints, create the current one. If not, you can skip them.

## How do I bring my Jira issues over?

1. **Export from Jira.** Open the issues you want, for example with a filter on your project, and choose **Export → Export CSV (all fields)** (**Export Excel CSV (all fields)** in Jira Data Center). You don't need to change the file. Use all fields: Leantime recognises a Jira export by its columns, and an export of the current fields may not have enough of them.
2. **Open Integrations in Leantime** from the company menu. Under **CSV & Excel Import**, click **Create New Integration** and upload the file.
3. **Choose To-Dos** under **What is each row of this file?** Leantime recognises the file: "This looks like a Jira export. Its rows are usually to-dos." Click **Next: match columns**.
4. **Click Match the columns for me** on the **Match** step. Leantime matches the Jira columns it knows and says how many it matched. Which ones depends on your export:
   - Summary, Description, Issue Type, Status, Priority, Assignee, Due date and Project name
   - every Labels and Components column, combined into **Tags**
   - story points (**Effort**), Original Estimate and Remaining Estimate (**Planned Hours** and **Hours Left**), and Start date (**Work Start**)

   Check the matches, and change any that are wrong. A few more things on this step:
   - **Empty columns are hidden.** Jira's all-fields export has a column for every custom field, most of them empty. Leantime leaves those out and says how many, like **14 empty columns are hidden**.
   - **Issue key** says **Leantime remembers this, so importing the file again can update the to-dos** (see [Can I import the same issues again?](#can-i-import-the-same-issues-again)).
   - **Other custom fields,** like Team: choose **Keep in the description** to add their values to each to-do's description.
   - Columns Leantime can't import, like Sprint or Comment, say **Leantime can't import this yet**.

   No "This looks like a Jira export" on the File step? **Match the columns for me** still matches the usual columns, like Summary and Assignee, but Jira's statuses and priorities aren't translated. Export again with all fields.
5. **Check the rows.** Under **Change several rows at once**, Leantime lists what it translated for you, each with **Undo**:
   - **Statuses** become New, In Progress or Done in your project: To Do, Open and Backlog become New, In Progress and In Review become In Progress, and Done, Closed and Resolved become Done.
   - **Priorities:** Highest becomes Critical. The others stay as they are.
   - **Types:** Epic and Sub-task become Task. Story, Bug and Task stay as they are.
   - **Estimates** are read as hours: Jira exports them in seconds.
   - **Dates** like `01/Dec/26 9:00 AM` are read in your timezone.
   - **People** are found by their full name or email.
6. **Finish what Leantime asks you:** a status it doesn't know, like "Waiting for customer" (choose New, In Progress or Done), a Jira project with no Leantime project (choose one for all its rows), or a person who isn't in Leantime (choose someone, or leave those to-dos unassigned).
7. **Click Import.**

The full steps, and imports from other tools, are in [Import from Jira, Trello, Asana or a spreadsheet](using-leantime/import-csv.md).

### Can I import the same issues again?

Yes. Each to-do imported from a Jira export remembers its issue key. When you import a newer export, the **Check** step shows **Imported before**, with the rows that came in earlier, and asks what to do with them:

- **Update those to-dos:** the rows change the to-dos they made last time. They show **Updates #** and the to-do's number.
- **Import them as new:** they become new to-dos.

Nothing is chosen for you, and **Import** appears once you've chosen. A to-do you deleted since is imported as new. This helps when you move a project over a few days and keep working in Jira meanwhile.

## What doesn't come over from Jira?

| Not imported | What to do |
| --- | --- |
| **Epic links and sub-task links** | Epics and sub-tasks come over as Tasks, on their own, so Leantime can't tell them apart from other tasks. Your Jira export still has each issue's type, parent and epic: use it to put each to-do in its milestone, and to set **Related To** on subtasks. |
| **Sprints** | Create the current sprint and put its to-dos in it. Finished sprints stay in Jira. |
| **Comments and attachments** | Keep the Jira export, or copy the comments that still matter into the to-do's discussion. Upload files that are still needed to the to-do's **Files**. |
| **The reporter and the created date** | Each to-do's creation date is the day you import it. |
| **Work logs** | Time logged in Jira stays there. Log new time in Leantime. |
| **Custom fields** | Story points, estimates, start date and components come over into Leantime's own fields. For others, like Team, choose **Keep in the description** when you match the columns. To keep them as fields, set them up with the [Custom Fields](using-leantime/custom-fields.md) plugin and fill them in on the open to-dos. |

## Tips for switching

- **Move one project first.** Run it in Leantime for a week or two, then move the rest.
- **Only bring what's open.** Filter the Jira export to unresolved issues. Done work can stay in Jira, or in the export file, for reference.
- **Start with the default statuses.** Add more once the team knows which ones it needs.
- **Show the team My Work:** their to-dos from every project, in one place.

## Related

- [Import from Jira, Trello, Asana or a spreadsheet](using-leantime/import-csv.md)
- [To-Dos](using-leantime/task-management.md)
- [Milestones](using-leantime/roadmap-planning.md)
- [Sprints](using-leantime/sprints.md)
- [How should I organize my work?](getting-started/organize-your-work.md)
