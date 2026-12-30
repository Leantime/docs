---
title: "Import from Jira, Trello, Asana, ClickUp, monday.com, Excel or CSV"
description: "Move to-dos and projects into Leantime from Jira, Trello, Asana, ClickUp, monday.com, Microsoft Planner, Excel or a CSV. Leantime asks only what it can't know."
head:
  - tag: title
    content: "Import into Leantime from Jira, Trello, Asana, ClickUp or CSV"
checked: "3.19.1"
glance:
  minutes: 10
  maxMinutes: 30
  level: "Beginner"
  needs:
    - "An Administrator or Owner account in Leantime"
    - "A CSV or Excel export from your old tool, or a Trello board's JSON export"
  where:
    - "Your old tool, to export the file"
    - "Leantime, under **Administration → Integrations → CSV & Excel Import**"
  result: "Your to-dos in Leantime, with their assignees, statuses, dates, sprints and sub-tasks, and nothing imported until you confirm."
---

Leantime imports your to-dos, projects, people, milestones, [goals](/using-leantime/goals/) and [ideas](/using-leantime/idea-management/) from a CSV or Excel file. Any tool that exports one works. Leantime knows the exports of Jira, Trello, Asana, ClickUp, monday.com, Microsoft Planner and Microsoft To Do. It matches them for you. Excel and Google Sheets work too.

Leantime reads your old tool's columns and values for you. It asks only what it can't know. Before anything is imported, you see a preview made from your own rows.

## How does the import work?

The import has four steps. They show at the top of the page:

1. **File:** you upload your file. Leantime shows what it read.
2. **Match:** you check which column goes into which Leantime field.
3. **Check:** Leantime asks anything it needs from you, and shows what it will do. You import from here.
4. **Done:** a summary of what came in.

Nothing is imported until you click the import button at the end of **Check**.

## Before you start

- **Only administrators and owners can import.** The import adds data across the whole company.
- **Add your team first.** To-dos are assigned by email address or full name. Leantime can only assign them to people who already have an account (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
- **Project teams can wait.** Is someone in your file not on the project's team yet? Leantime asks, and can add them to it. A project the import creates puts its people on the team for you. Before Leantime 3.19, [add people to an existing project](/using-leantime/managing-projects/#how-do-i-add-people-to-a-project) first.
- **Projects can wait.** If your file names a project that doesn't exist, Leantime offers to create it.
- **Try a small file first,** with a few rows. Check the result, then import the rest.

People don't get one email per row. Each person gets one summary per project. For example: "Maya added you to 12 imported to-dos in Website Redesign." Done and archived items come in without notifications. A mention like @Ben in a description still notifies that person.

## Export from your old tool

| Tool | Where to find the export |
|---|---|
| Jira | Search for the work items, then **Export** → a CSV with **all fields** (see [From Jira](#from-jira)) |
| Trello | Board menu → **Print, Export, and Share** → **Export as JSON**, on every Trello plan (see [From Trello](#from-trello)) |
| Asana | The arrow next to the project's name → **Export/Print** → **CSV** (see [From Asana](#from-asana)) |
| ClickUp | In a List or Table view, **Customize** → **Export** → **CSV** (see [From ClickUp](#from-clickup)) |
| monday.com | The board's **⋯** (More actions) → **Export board to Excel** (see [From monday.com](#from-mondaycom)) |
| Microsoft Planner | The plan's **⋯** menu → **Export as Excel** (see [From Microsoft Planner](#from-microsoft-planner)) |
| Microsoft To Do | Export the tasks from Outlook (classic) as a CSV (see [From Microsoft To Do](#from-microsoft-to-do)) |
| Excel | Use the file as it is (`.xlsx`), or **Save as** → **CSV UTF-8** |
| Google Sheets | **File** → **Download** → **Microsoft Excel (.xlsx)** or **Comma-separated values (.csv)** |

:::note[Which tools on which version?]
Jira, Excel and CSV files work from Leantime 3.18. Leantime 3.19 and Leantime Cloud also recognise Trello, Asana, ClickUp, monday.com, Microsoft Planner and Microsoft To Do.
:::

The menus of other tools change often. If yours look different, search their help for "export CSV".

You don't need to rename columns or change values first. Leantime recognises the usual column names and values from other tools.

The upload page shows the same steps. Under the drop zone, look for **Moving from another tool?** and click your tool.

![The upload page with Moving from another tool? listing Asana, ClickUp, Jira, Microsoft Planner, Microsoft To Do, monday.com and Trello](/_images/using-leantime/leantime-import-from-another-tool.webp)

## Upload the file

1. **Open Administration → Integrations** in the company menu.
2. **Under CSV & Excel Import, click Import CSV or Excel.**
3. **Drop the file on the page, or click Choose a file.**

![Leantime's Integrations page with the CSV & Excel Import tile and its Import CSV or Excel button](/_images/using-leantime/leantime-import-integrations.webp)

Leantime shows what it found. That's the format, the sheet, the number of rows and columns, and the row with the headings. Click **Change** to pick another sheet, or another row for the headings. Rows above the headings aren't imported.

![The File step after uploading a Jira export: CSV file separated by commas, 8 rows, 18 columns, headings on row 1, and What is each row of this file? with To-Dos](/_images/using-leantime/leantime-import-file.webp)

![An Excel file with Change open: the Sheet and Headings are on row controls, with row 3 taken as the headings](/_images/using-leantime/leantime-import-excel-sheet.webp)

- **Files:** CSV, an Excel Workbook (`.xlsx`) or a Trello board (`.json`, up to 20 MB), up to 500,000 cells. A CSV can be separated by commas, semicolons, tabs or pipes.
- **Older Excel files** (`.xls`) aren't accepted. In Excel, save the file as an **Excel Workbook (.xlsx)** or as **CSV UTF-8** first.
- **Your file is deleted** from Leantime after 24 hours.

## Choose what each row is

Under **What is each row of this file?**, choose **To-Dos**, **Projects**, **Users**, **Ideas**, **Goals** or **Milestones**.

Exports from other tools are usually to-dos. When Leantime recognises the tool, it picks **To-Dos** for you. It says so: "This looks like an export from Asana, so To-Dos is picked. You can change it."

## Match the columns

Each column of your file shows its first value and the Leantime field it goes into.

- **Already matched:** columns named like a Leantime field, like **Title** or **Due Date**.
- **Match the columns for me:** click it to match the usual names from other tools too. Summary, Card Name or Task go into **Title**. Assignee or Owner go into **Assigned To**. Labels go into **Tags**. For a tool Leantime knows, it fills in that tool's matching. You can still change anything.
- **Don't import:** choose this for a column you don't want. Empty columns are hidden.
- **Project:** without a Project column, every row goes into the project you choose. With one, each row goes into the project it names. New rows with an empty cell go into the project you chose. A to-do you imported before stays in its project.

The guide next to the columns says what each field accepts:

| Field | What it accepts |
|---|---|
| **Title** | Every row needs one. |
| **Assigned To** | An email address or a full name. With several people in one cell, like "Sam Rivera, Priya Nair", the first person Leantime knows gets the to-do. A new item with an empty cell stays unassigned. Without the column, new items are yours. A to-do you imported before keeps its assignee. |
| **Priority** | Critical, High, Medium, Low, Lowest, or 1 to 5. |
| **Status** | A status of the project, like New or Done. Leantime asks about other values on the next step. |
| **Dates** | Your date format from **My Profile**, or like 2026-12-01. A column named Work Start or Work End still goes into **Planned date** and **Planned until**. |
| **Hours** | Numbers like 1.5 or 1,5. |

![The Match step after Match the columns for me: Matched as an export from Jira, Project for these to-dos, each column with its first value and Leantime field, and What Leantime needs on the right](/_images/using-leantime/leantime-import-match.webp)

Click **Next: check rows**.

## Check the rows

Leantime only asks what it can't know. You see up to three things.

### Rows that need a fix

"1 of 4 rows needs a fix" means Leantime can't import that row yet. These are problems in a cell, like a date it can't read or text where a number belongs. Each one is explained, for example: "Leantime can't read this date. Use your date format from My Profile, or 2026-12-05."

- Some problems you fix right on the page, like **Leave unassigned**.
- For others, go **Back to matching**. Or fix the file and click **Upload a fixed file**.

Nothing is imported until every row is ready.

![Check: 1 of 4 rows needs a fix, with the date next Friday marked as unreadable, and Back to matching and Upload a fixed file](/_images/using-leantime/leantime-import-check-fix.webp)

### Questions

When a value doesn't match anything in Leantime, Leantime asks what it becomes. It asks one question at a time, like "Who is 'Taylor Brooks' in Leantime?" Questions can be about people, statuses, priorities, types, efforts and projects. For a project, you can also choose to create it. A person marked **(joins the project team)** is added to the project's team when you import.

![Question 1 of 1: Who is Taylor Brooks in Leantime?, with Back, Skip for now and Continue](/_images/using-leantime/leantime-import-check-question.webp)

For a status, you have more choices:

- **New status:** add your file's status to the project, like "Waiting on council". You choose whether it means not started, in progress or done. 
- **Use one status for all of these:** answer every status you haven't picked yet in one go. It also offers **Add each as a new status**.

![Which status is each of these in Leantime? with Use one status for all of these above four statuses from the file](/_images/using-leantime/leantime-import-status-question.webp)

Every question except a project has **Skip for now**. The file's value then stays in each to-do's description. The to-do also gets a tag to find it later, like **person to check** or **status to check**. New to-dos come in without that value: a skipped status becomes **New**, a skipped type **Task**. To-dos you're updating keep the value they had.

A project can't be skipped. Choose one, or create it.

### Ready

When nothing is left to fix or answer, you see **Ready to import** and the number of rows. Leantime lists what it set up from your file. Open a line to see a preview made from your own rows. For example:

- how a to-do will look, including its sub-tasks;
- how each value maps, like "In Review → In Progress";
- epics becoming milestones;
- the sprints that will be created, with their dates;
- a new project with its team: you and the people its to-dos are assigned to. Only they can see it. Administrators and owners see every project.

![Ready to import 8 rows, with 7 rows become to-dos open and a preview of a to-do and its sub-task](/_images/using-leantime/leantime-import-ready.webp)

**Customize** lets you change what Leantime set up:

- **Rows you imported before:** update them, or add them again.
- **Jira epics:** milestones or to-dos.
- **Trello lists:** statuses or milestones (see [From Trello](#from-trello)).
- **Completed tasks:** done, or the status from the file (see [From Asana](#from-asana)).
- **Sprints:** create them, or leave the to-dos out of sprints.
- **Empty values:** fill in one value for every new row without one, like a due date. **Leave empty** keeps them as they are. To-dos you imported before keep their own values.
- **Each translated value:** what it becomes, like **'Backlog' becomes** New. A value you skipped shows **Skipped for now**.

![Customize on a re-import: Rows you imported before set to Update them, Jira epics become Milestones, Sprints not in Leantime yet set to Create them, then one row per translated value](/_images/using-leantime/leantime-import-customize.webp)

## Import

Click the import button at the end of **Check**. It names what will come in, like **Import 7 to-dos and 1 milestone**.

**Done** shows what came in. For example: "7 to-dos imported into Website" and "Also 1 milestone and 2 new sprints." From there, open the project or click **Import another file**.

Did you skip questions? Then **To finish** lists the to-dos to fill in. Each shows its tag, like **Person to check**.

![Done: 7 to-dos imported into Website, also 1 milestone and 2 new sprints, Open Website and Import another file, and To finish with one to-do marked Person to check](/_images/using-leantime/leantime-import-done.webp)

## From Jira

Leantime recognises a Jira export. It puts your epics, stories and sub-tasks back together, and brings the sprints along. Export with all fields, so Leantime has every column it needs.

### How do I export my issues from Jira?

Export them from Jira's search, as a CSV file with all fields. Here's how:

1. **Search for the work you want to move.** In Jira, open the search for work items (issues). Narrow it to what you want. For example, all of one project: `project = WEB`.
2. **Open the export menu.** In Jira Cloud, it's **•••** (More actions) → **Export**. In Jira Data Center, it's **Export** above the results.
3. **Choose all fields.** In Jira Cloud, choose **Export Excel CSV (all fields)** or **Export CSV (all fields)**. In Jira Data Center, choose **CSV (All fields)**.
4. **Upload the file to Leantime** as it is. Don't open and save it in a spreadsheet first. That can change the dates.

Export one project at a time if you can. A Jira project that isn't in Leantime yet can be created during the import.

**A large project?** Jira Cloud exports up to 10,000 work items at once. For more, split the search into smaller parts and import each file. For example, export one year with `project = WEB AND created >= 2025-01-01 AND created < 2026-01-01`. Then change both dates for the next file. Import the oldest file first. A sub-task or story finds its parent or epic only if that one is in the same file or was imported before. If two files overlap, Leantime recognises the rows it imported before. The **Check** step asks whether to update them or import them as new. See Atlassian's [Export search results](https://support.atlassian.com/jira-software-cloud/docs/export-search-results/) and [Export over 10,000 work items](https://support.atlassian.com/jira/kb/export-over-10-000-work-items-in-jira-cloud/).

**Current fields instead of all fields?** Leantime usually still recognises the file as a Jira export. But only the columns you had showing come along. Without Parent and Sprint, epics, sub-tasks and sprints can't be put back together. If you hid most columns, Leantime may not recognise the file at all.

### What happens when I import from Jira?

Leantime knows how Jira names its columns and values. It translates them for you, and you can undo each one on the **Check** step.

| Jira | In Leantime |
|---|---|
| To Do, Open, Backlog, Selected for Development | **New** |
| In Progress, In Review, Review | **In Progress** |
| Done, Closed, Resolved | **Done** |
| Highest, Blocker | **Critical** priority |
| Major | **Medium** priority |
| Minor | **Low** priority |
| Trivial | **Lowest** priority |
| Improvement, New Feature | **Story** |
| Test | **Task** |
| Epic | a **milestone** (you can choose to-dos instead) |
| Sub-task | a **sub-task** under its parent |
| Story points | **Effort** |
| Original and Remaining Estimate | **Planned Hours** and **Hours Left** |
| Labels and Components | **Tags** |
| Sprint | **Sprint** |
| Start date | **Planned date** (**Work Start** before Leantime 3.19) |
| Due date | **Due Date** |

High, Medium and Low priorities stay as they are. So they aren't in the list of translated values.

![Values from your file are matched: Improvement to Story, In Review to In Progress, Backlog to New, Highest to Critical, Minor to Low](/_images/using-leantime/leantime-import-ready-values.webp)

Epics, stories and sub-tasks are put back together from Jira's Parent and Epic Link columns. Sub-tasks land under their parent's **Sub-tasks**.

A to-do has one sprint in Leantime. A Jira issue that was in several sprints goes into its last one.

#### Which Jira columns can't be imported yet?

Reporter, Creator, Updated, Resolved, Time Spent, Comment, Watchers, Attachment, Fix versions, Rank and Parent summary. They're marked **Leantime can't import this yet**. Set them to **Keep in the description** to keep their text with each to-do.

Next to Parent, Parent id and Epic Link, the page says **Used on the next step to put each row under its parent**. Issue key and Issue id are **Kept for links and re-imports**.

![Jira columns on the Match step: Parent used on the next step to put each row under its parent, Comment marked Leantime can't import this yet, and estimates and story points matched to Planned Hours and Effort](/_images/using-leantime/leantime-import-match-jira-columns.webp)

## From Trello

Leantime imports a Trello board from its JSON export, which every Trello plan has. The board becomes a project. Its cards become to-dos, and checklist items become subtasks.

### How do I export a board from Trello?

1. **Open the board** in Trello.
2. **Open the board menu** and choose **Print, Export, and Share**.
3. **Click Export as JSON** and save the file.
4. **Upload the file to Leantime** as it is.

Export one board at a time. See Trello's [Export data from Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/). Trello's CSV export works too. But it isn't on every Trello plan and it has no checklists.

### What happens when I import a Trello board?

| Trello | In Leantime |
|---|---|
| Board | A project. Leantime finds the one with the board's name, or offers to create it. |
| Card | A to-do |
| Checklist item | A subtask of its card |
| List | A status or a milestone (see below) |
| Labels | **Tags**. A label without a name uses its color. |
| Members | **Assigned To**: the card's first member |
| Due date, Start date | **Due Date**, **Planned date** |
| A custom field called Priority | **Priority** |
| A card that's only a link | A to-do with the link as its description |
| Archived card, or a card in an archived list | A to-do with the **Archived** status |

**What are this board's lists?** Leantime asks this first on the **Check** step:

- **Steps the work moves through,** like To Do, Doing and Done: each list becomes a status.
- **Groups of work,** like a phase, a quarter or a topic: each list becomes a milestone with its cards. A card is done when its due date is marked complete in Trello.

![Question 1: What are this board's lists?, with Steps the work moves through and Groups of work](/_images/using-leantime/leantime-import-trello-lists.webp)

![Ready to import 10 rows: project Herb Garden is created, and 3 lists become milestones with their cards, due dates and progress](/_images/using-leantime/leantime-import-trello-ready.webp)

When every list has a name Leantime knows, the lists become statuses without a question. To change that, use **Customize**. It knows names like To Do and Backlog (**New**), Doing and In Review (**In Progress**), and Done (**Done**).

**Archived cards** come in as archived to-dos. They stay off the board, and you can bring them back like any archived to-do. The **File** step says how many there are.

**Want to keep the comments?** On the **Match** step, set **Comments** to **Keep in the description**. Their text goes at the end of the to-do's description. You can do the same for **Other members** and **Checklist** (the checklist's name).

**Older comments can be missing.** Trello's export holds only the board's 1,000 most recent actions, and each comment is one of them (see Trello's [Export data from Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/)).

**Not imported:** attachments. Download the ones you need from Trello.

**Importing the board again** updates its to-dos. Leantime knows each card by its Trello ID, also between a JSON and a CSV export of the same board.

For the whole move, with your team and what to do after, see [Move from Trello to Leantime](/using-leantime/move-from-trello/).

## From Asana

Leantime recognises Asana's CSV export. Subtasks land under their task, and completed tasks come in as done.

### How do I export a project from Asana?

1. **Open the project** in Asana.
2. **Click the arrow next to the project's name** and choose **Export/Print** → **CSV**.
3. **Upload the file to Leantime** as it is.

Export one project at a time.

### What happens when I import from Asana?

| Asana | In Leantime |
|---|---|
| The project you exported | A project. Leantime finds the one with that name, or offers to create it. |
| Name | **Title** |
| Notes | **Description** |
| Section/Column | **Status** |
| Assignee Email | **Assigned To**. An email finds the right person more often than a name. |
| Tags | **Tags** |
| Start Date, Due Date | **Planned date**, **Due Date** |
| Created At | **Created On** |
| A subtask | A subtask under its task |
| A completed task | **Done**, whatever its section |

Sections named like (no section), To do, Backlog, Ready or Next become **New**. Doing, In Progress and In Review become **In Progress**. Done and Complete become **Done**. Leantime asks about other sections.

![Ready to import 6 rows from Asana: a new project, 2 completed to-dos that come in as done, the to-dos with their sub-tasks, and the matched values](/_images/using-leantime/leantime-import-asana-ready.webp)

- **Completed tasks:** a task with a completion date comes in as **Done**, even if its section says Doing. To keep the status from the file instead, use **Customize**.
- **Subtasks:** Asana names a subtask's parent by its title. If two tasks have the same title, their subtasks come in as to-dos of their own. **Ready** says how many. A subtask of a subtask goes under the top task.
- **Tasks in several projects:** they go into the project you exported.
- **Not imported yet:** dependencies (Blocked By and Blocking) and Last Modified.

**Importing the project again** updates its to-dos. Leantime knows each task by its Asana Task ID.

## From ClickUp

Leantime recognises ClickUp's CSV export of tasks, with their subtasks.

### How do I export tasks from ClickUp?

1. **Open the List, Folder or Space** you want to move, in a **List** or **Table** view.
2. **Show the subtasks.** In a List view, show them **As separate tasks**. In a Table view, turn on **Showing Subtasks**. Expand any collapsed groups, since those aren't exported.
3. **Click Customize** in the upper-right corner, then **Export**.
4. **Choose All columns and CSV,** then click **Download**.
5. **Upload the file to Leantime** as it is.

ClickUp limits exports on some plans and roles. See ClickUp's [Export List and Table views](https://help.clickup.com/hc/en-us/articles/6310174308631-Export-List-and-Table-views).

### What happens when I import from ClickUp?

| ClickUp | In Leantime |
|---|---|
| Task Name | **Title** |
| Task Content | **Description** |
| Status | **Status** |
| Assignees | **Assigned To**: the first person Leantime knows |
| Tags | **Tags** |
| Priority | **Priority**. Urgent becomes **Critical**, Normal becomes **Medium**. |
| Due Date, Start Date | **Due Date**, **Planned date** |
| Date Created | **Created On** |
| Time Estimated | **Planned Hours** |
| A task with a Parent ID | A subtask under its task |
| List Name | A project. Leantime finds the one with that name, or offers to create it. |

Statuses named to do, open or backlog become **New**. In progress and in review become **In Progress**. Complete, closed and done become **Done**. Leantime asks about other statuses, like cancelled.

![Ready to import 4 rows from ClickUp: a new project, a to-do with its sub-task, and values matched, like urgent to Critical and a new status waiting on council](/_images/using-leantime/leantime-import-clickup-ready.webp)

- **Several Lists in one file?** Each List becomes its own project. To put them all in one project, set **List Name** to **Don't import** and choose the project on the **Match** step.
- **Not imported yet:** attachments, checklists, comments and time spent.

**Importing the tasks again** updates their to-dos. Leantime knows each task by its ClickUp Task ID.

## From monday.com

Leantime recognises a monday.com board export. It reads the board's groups and headings for you, and subitems become subtasks.

### How do I export a board from monday.com?

1. **Open the board** in monday.com.
2. **Open the ⋯ menu** at the top right of the board, then **More actions** → **Export board to Excel**.
3. **Include the subitems,** so they come in as subtasks. Then click **Export**.
4. **Upload the file to Leantime** as it is. Saved as a CSV works too.

The export takes the board's table view, with its filters. See monday.com's [Export from monday to Excel](https://support.monday.com/hc/en-us/articles/26989749858578-Export-from-monday-to-Excel).

**Want to update the to-dos later?** Before you export, add monday.com's **Item ID** column to the board and to its subitems. Without it, importing the board again adds the to-dos a second time. The **File** step tells you when the column is missing.

![The File step for a monday.com board: some rows have no Item ID, so importing again would add them a second time](/_images/using-leantime/leantime-import-monday-item-id.webp)

### What happens when I import from monday.com?

| monday.com | In Leantime |
|---|---|
| Board | A project. Leantime finds the one with that name, or offers to create it. |
| Name | **Title** |
| Person, People or Owner | **Assigned To** |
| Status | **Status** |
| Priority | **Priority** |
| Date or Due date | **Due Date** |
| Timeline | **Planned date** and **Planned until** |
| Notes or Text | **Description** |
| Tags | **Tags** |
| Subitems | Subtasks under their item |

Not Started becomes **New**. Working on it and Stuck become **In Progress**. Done becomes **Done**.

- **Groups** don't have a place in Leantime yet. To keep a group's name with each to-do, set **Group** to **Keep in the description** or **Tags** on the **Match** step.
- **Not imported yet:** files, the creation log and Last Updated.

## From Microsoft Planner

Leantime recognises the Excel file that Planner exports for a plan.

### How do I export a plan from Microsoft Planner?

1. **Open the plan** in Planner.
2. **Open the ⋯ menu** in the plan's header and choose **Export as Excel**. In the new Planner, it can be under the arrow next to the plan's name.
3. **Upload the workbook to Leantime** as it is. Leantime finds the table below the plan's name.

See Microsoft's [Export a plan to Excel](https://support.microsoft.com/en-us/planner/export-a-plan-to-excel).

### What happens when I import from Microsoft Planner?

| Planner | In Leantime |
|---|---|
| The plan's name | A project. Leantime finds the one with that name, or offers to create it. |
| Task Name | **Title** |
| Description | **Description** |
| Progress | **Status**: Not started is **New**, In progress is **In Progress**, Completed is **Done** |
| Assigned To | **Assigned To**: the first person Leantime knows |
| Priority | **Priority**: Urgent is **Critical**, Important is **High** |
| Labels | **Tags** |
| Start Date, Due Date | **Planned date**, **Due Date** |
| Created Date | **Created On** |

![Ready to import a Planner plan: a new project, the to-dos, and the matched progress and priority values](/_images/using-leantime/leantime-import-planner-ready.webp)

- **Dates:** Leantime reads them in your date format from **My Profile**. Was the plan exported in another format, like 03/10/2026 for March 10? Set that format in **My Profile** before you import.
- **Buckets:** to keep them, set **Bucket Name** to **Tags** on the **Match** step.
- **Not imported yet:** checklists, Late, Is Recurring, and who created or completed a task.
- **English exports** are recognised. An export in another language goes through the matching like any file.

**Importing the plan again** updates its to-dos. Leantime knows each task by its Planner Task ID.

## From Microsoft To Do

Microsoft To Do has no export of its own yet. But its tasks are also in Outlook. Outlook (classic) exports them as a CSV file. Leantime recognises that file as Microsoft To Do.

The To Do apps retire on June 30, 2027. Microsoft says it will add a way to export your tasks before then (see [Moving from Microsoft To Do](https://support.microsoft.com/en-us/planner/to-do-to-planner)).

### How do I export my tasks from Microsoft To Do?

1. **Open Outlook (classic)** on Windows, signed in with the same account. The new Outlook and Outlook on the web don't have this export.
2. **Choose File** → **Open & Export** → **Import/Export**.
3. **Choose Export to a file**, then **Comma Separated Values**.
4. **Choose your Tasks folder** and save the file.
5. **Upload the file to Leantime** as it is.

### What happens when I import from Microsoft To Do?

| Outlook tasks | In Leantime |
|---|---|
| Subject | **Title** |
| Notes | **Description** |
| Status | **Status**: Not Started and Deferred are **New**, In Progress and Waiting on someone else are **In Progress**, Completed is **Done** |
| Priority | **Priority**: Normal is **Medium** |
| Categories | **Tags** |
| Start Date, Due Date | **Planned date**, **Due Date** |

![Ready to import Outlook tasks: the to-dos and the matched statuses](/_images/using-leantime/leantime-import-todo-ready.webp)

- **Project:** the file has no project. Choose one on the **Match** step.
- **Not imported yet:** reminders, % Complete and the other Outlook-only columns.
- **Importing again** adds the tasks again, because the export has no task ID.

## Why didn't everything import?

If some rows can't be saved, Done says how many came in and how many didn't. It lists the rows that failed. Fix those rows, then import only them.

Don't import the whole file again without checking. Leantime updates the rows it recognises from the earlier import. It knows them by their source key (like Jira's issue key) or by a Leantime Id. Other rows come in a second time. The **Check** step says how many rows it recognises from before.

## Can I update items I already imported?

Yes. Leantime remembers where each row came from, like Jira's issue key. Import a newer export of the same file, and the **Check** step offers to update the to-dos you imported before. Leantime doesn't remember your earlier answers, so answer its questions again for the new file.

You can also update to-dos by their Leantime ID: put it in a column matched to **Id**. A row with an Id updates that to-do.

## What can I import?

To-dos, projects, people, ideas, goals and milestones. These are the fields for each. The import needs a column for each required field:

| Import | Required | Other fields you can fill |
|---|---|---|
| To-Dos | Title | Description, Type, Assigned To, Priority, Status, Due Date, Planned date, Planned until, Effort, Planned Hours, Hours Left, Sprint, Tags, Milestone, Project, Created On |
| Projects | Project Name, ClientId (the Id of a client, or `0` for none) | Details, Start Date, End Date, Hour Budget, Dollar Budget, Assigned Users (email addresses), Permission Settings (`all`, `clients` or `restricted`) |
| Users | Email, First Name, Role (`readonly`, `commenter`, `editor`, `manager`, `admin` or `owner`), Send Invite | Last Name, ClientId, Job Title, Job Level, Department, Phone |
| Ideas | Title, Description, CanvasId (the Id of an idea board) | Author, Status, MilestoneId |
| Goals | Title, CanvasId (the Id of a goal board), Start Value, Current Value, End Value | Metric, Metric Type, Status, Start Date, End Date, Assigned To |
| Milestones | Title, Planned Start Date and Planned End Date | Description, Assigned To, Status, Project |

Before Leantime 3.19, the planned dates are called **Work Start** and **Work End**.

An email that's already in Leantime updates that person instead of adding them again.

## Can an AI assistant do the move for me?

Yes, with the [MCP Server](/installation/leantime-mcp/). Ask your assistant to move your work from another tool. It can preview the import first, which saves nothing and shows what it would do. Then it imports with your answers. Like the page, it imports nothing while a row still needs a fix or a choice. Only administrators and owners can use it.

## Related

- [Users and roles](/using-leantime/user-management/): add your team before you import their to-dos.
- [Projects](/using-leantime/managing-projects/)
- [Export your data](/using-leantime/export-data/)
- [Move Leantime to a new server](/installation/move-server/)
- [Custom fields](/using-leantime/custom-fields/#can-i-import-custom-field-values): bring extra columns into fields of your own, with the [Custom Fields plugin](https://marketplace.leantime.io/product/leantime-customfields/).
- [Move from Trello to Leantime](/using-leantime/move-from-trello/): the whole move, with the import or an AI assistant.
- [Move from Jira to Leantime](/using-leantime/move-from-jira/): what each Jira idea is called in Leantime, and how to set up the project.

### Comparing tools before you switch

- [Leantime as a Jira alternative](https://leantime.io/jira-data-center-alternative/) and [Leantime vs Jira](https://leantime.io/leantime-vs-jira-which-is-the-best-project-management-tool-for-you/)
- [Leantime vs Asana](https://leantime.io/leantime-vs-asana-project-management-features-ease-of-use-and-pricing/) and [Asana alternatives](https://leantime.io/asana-alternatives/)
- [Open source Trello alternatives](https://leantime.io/4-best-open-source-trello-alternatives-pricing-features-results/)
- [ClickUp vs open source tools](https://leantime.io/click-up-vs-open-source-leantime-taiga-openproject-freedcamp/) and [Leantime vs Notion vs ClickUp](https://leantime.io/leantime-vs-notion-vs-clickup-head-to-head-comparison/)
