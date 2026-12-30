---
title: "Import from Jira, Trello, Asana, Excel or CSV"
description: "Move to-dos, projects, people, milestones, goals and ideas into Leantime from Jira, Trello, Asana, Excel or any CSV. Leantime asks only what it can't know."
head:
  - tag: title
    content: "Import into Leantime from Jira, Trello, Asana, Excel or CSV"
checked: "3.18"
glance:
  minutes: 10
  maxMinutes: 30
  level: "Beginner"
  needs:
    - "An Administrator or Owner account in Leantime"
    - "A CSV or Excel export from your old tool"
  where:
    - "Your old tool, to export the file"
    - "Leantime, under **Administration → Integrations → CSV & Excel Import**"
  result: "Your to-dos in Leantime, with their assignees, statuses, dates, sprints and sub-tasks, and nothing imported until you confirm."
---

Leantime imports your to-dos, projects, people, milestones, [goals](/using-leantime/goals/) and [ideas](/using-leantime/idea-management/) from a CSV or Excel file. Any tool that exports one works: Jira, Trello, Asana, Monday, ClickUp, Excel or Google Sheets.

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
- **Put them on existing projects' teams.** Each new assignee has to be on an existing project's team (see [How do I add people to a project?](/using-leantime/managing-projects/#how-do-i-add-people-to-a-project)). A project the import creates puts them on its team for you.
- **Projects can wait.** If your file names a project that doesn't exist, Leantime offers to create it.
- **Try a small file first,** with a few rows. Check the result, then import the rest.

People don't get one email per row. Each person gets one summary per project. For example: "Maya added you to 12 imported to-dos in Website Redesign." Done and archived items come in without notifications. A mention like @Ben in a description still notifies that person.

## Export from your old tool

| Tool | Where to find the export |
|---|---|
| Jira | Search for the work items, then **Export** → a CSV with **all fields** (see [From Jira](#from-jira)) |
| Trello | Board menu → **Print, export and share** → **Export as CSV** (not on every Trello plan) |
| Asana | Project menu → **Export/Print** → **CSV** |
| Excel | Use the file as it is (`.xlsx`), or **Save as** → **CSV UTF-8** |
| Google Sheets | **File** → **Download** → **Microsoft Excel (.xlsx)** or **Comma-separated values (.csv)** |

The menus of other tools change often. If yours look different, search their help for "export CSV".

You don't need to rename columns or change values first. Leantime recognises the usual column names and values from other tools.

## Upload the file

1. **Open Administration → Integrations** in the company menu.
2. **Under CSV & Excel Import, click Import CSV or Excel.**
3. **Drop the file on the page, or click Choose a file.**

![Leantime's Integrations page with the CSV & Excel Import tile and its Import CSV or Excel button](/_images/using-leantime/leantime-import-integrations.webp)

Leantime shows what it found. That's the format, the sheet, the number of rows and columns, and the row with the headings. Click **Change** to pick another sheet, or another row for the headings. Rows above the headings aren't imported.

![The File step after uploading a Jira export: CSV file separated by commas, 8 rows, 18 columns, headings on row 1, and What is each row of this file? with To-Dos](/_images/using-leantime/leantime-import-file.webp)

![An Excel file with Change open: the Sheet and Headings are on row controls, with row 3 taken as the headings](/_images/using-leantime/leantime-import-excel-sheet.webp)

- **Files:** CSV or an Excel Workbook (`.xlsx`), up to 500,000 cells. A CSV can be separated by commas, semicolons, tabs or pipes.
- **Older Excel files** (`.xls`) aren't accepted. In Excel, save the file as an **Excel Workbook (.xlsx)** or as **CSV UTF-8** first.
- **Your file is deleted** from Leantime after 24 hours.

## Choose what each row is

Under **What is each row of this file?**, choose **To-Dos**, **Projects**, **Users**, **Ideas**, **Goals** or **Milestones**.

Exports from Jira, Trello, Asana and Planner are usually to-dos. When the file looks like a Jira export, Leantime says so.

## Match the columns

Each column of your file shows its first value and the Leantime field it goes into.

- **Already matched:** columns named like a Leantime field, like **Title** or **Due Date**.
- **Match the columns for me:** click it to match the usual names from other tools too. Summary, Card Name or Task go into **Title**. Assignee or Owner go into **Assigned To**. Labels go into **Tags**. For a Jira export, it fills in the Jira matching. You can still change anything.
- **Don't import:** choose this for a column you don't want. Empty columns are hidden.
- **Project:** without a Project column, every row goes into the project you choose. With one, each row goes into the project it names. New rows with an empty cell go into the project you chose. A to-do you imported before stays in its project.

The guide next to the columns says what each field accepts:

| Field | What it accepts |
|---|---|
| **Title** | Every row needs one. |
| **Assigned To** | An email address or a full name. A new item with an empty cell stays unassigned. Without the column, new items are yours. A to-do you imported before keeps its assignee. |
| **Priority** | Critical, High, Medium, Low, Lowest, or 1 to 5. |
| **Status** | A status of the project, like New or Done. Leantime asks about other values on the next step. |
| **Dates** | Your date format from **My Profile**, or like 2026-12-01. |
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

When a value doesn't match anything in Leantime, Leantime asks what it becomes. It asks one question at a time, like "Who is 'Taylor Brooks' in Leantime?" Questions can be about people, statuses, priorities, types, efforts and projects. For a project, you can also choose to create it.

![Question 1 of 1: Who is Taylor Brooks in Leantime?, with Back, Skip for now and Continue](/_images/using-leantime/leantime-import-check-question.webp)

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
- [Move from Jira to Leantime](/using-leantime/move-from-jira/): what each Jira idea is called in Leantime, and how to set up the project.
- [Leantime as a Jira alternative](https://leantime.io/jira-data-center-alternative/): how Leantime compares, before you switch.
- [Asana alternatives](https://leantime.io/asana-alternatives/): where Leantime fits if you're leaving Asana.
