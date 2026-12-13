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

The import has five steps. They show at the top of the page:

1. **File:** you upload your file. Leantime shows what it read.
2. **Match:** you check which column goes into which Leantime field.
3. **Check:** Leantime lists anything it needs from you, and shows what it will do.
4. **Import:** you click the import button.
5. **Done:** a summary of what came in.

Nothing is imported until you click the import button in step 4.

## Before you start

- **Only administrators and owners can import.** The import adds data across the whole company.
- **Add your team first.** To-dos are assigned by email address or full name. Leantime can only assign them to people who already have an account (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
- **Projects can wait.** If your file names a project that doesn't exist, Leantime offers to create it.
- **Try a small file first,** with a few rows. Check the result, then import the rest.

People don't get one email per row. Each person gets one summary per project, like "Maya added you to 12 imported to-dos in Website Redesign." Done and archived items come in without notifications.

## Step 1: Export from your old tool

| Tool | Where to find the export |
|---|---|
| Jira | Filters → **Export** → **Export Excel CSV (all fields)** |
| Trello | Board menu → **Print, export and share** → **Export as CSV** (not on every Trello plan) |
| Asana | Project menu → **Export/Print** → **CSV** |
| Excel | Use the file as it is (`.xlsx`), or **Save as** → **CSV UTF-8** |
| Google Sheets | **File** → **Download** → **Microsoft Excel (.xlsx)** or **Comma-separated values (.csv)** |

The menus of other tools change often. If yours look different, search their help for "export CSV".

You don't need to rename columns or change values first. Leantime recognises the usual column names and values from other tools.

## Step 2: Upload the file

1. **Open Administration → Integrations** in the company menu.
2. **Choose CSV & Excel Import.**
3. **Drop the file on the page, or click Choose a file.**

Leantime shows what it found: the format, the sheet, how many rows and columns, and which row has the headings. Click **Change** to pick another sheet, or another row for the headings. Rows above the headings aren't imported.

- **Files:** CSV or an Excel Workbook (`.xlsx`), up to 500,000 cells. A CSV can be separated by commas, semicolons, tabs or pipes.
- **Older Excel files** (`.xls`) aren't accepted. In Excel, save the file as an **Excel Workbook (.xlsx)** or as **CSV UTF-8** first.
- **Your file is deleted** from Leantime after 24 hours.

## Step 3: Choose what each row is

Under **What is each row of this file?**, choose **To-Dos**, **Projects**, **Users**, **Ideas**, **Goals** or **Milestones**.

Exports from Jira, Trello, Asana and Planner are usually to-dos. When the file looks like a Jira export, Leantime says so.

## Step 4: Match the columns

Each column of your file shows its first value and the Leantime field it goes into.

- **Already matched:** columns named like a Leantime field, like **Title** or **Due Date**.
- **Match the columns for me:** click it to match the usual names from other tools too. For example, Summary, Card Name or Task go into **Title**, Assignee or Owner into **Assigned To**, and Labels into **Tags**. For a Jira export, it fills in the Jira matching. You can still change anything.
- **Don't import:** choose this for a column you don't want. Empty columns are hidden.
- **Project:** without a Project column, every row goes into the project you choose. With one, each row goes into the project it names. Rows with an empty cell go into the project you chose.

The guide next to the columns says what each field accepts:

| Field | What it accepts |
|---|---|
| **Title** | Every row needs one. |
| **Assigned To** | An email address or a full name. An empty cell stays unassigned. Without the column, new items are yours. |
| **Priority** | Critical, High, Medium, Low, Lowest, or 1 to 5. |
| **Status** | A status of the project, like New or Done. Leantime asks about other values on the next step. |
| **Dates** | Your date format from **My Profile**, or like 2026-12-01. |
| **Hours** | Numbers like 1.5 or 1,5. |

Click **Next: check rows**.

## Step 5: Check the rows

Leantime only asks what it can't know. You see up to three things.

### Rows that need a fix

"3 of 60 rows need a fix" means Leantime can't import those rows yet. Each problem is explained, for example: "No one in Leantime by this name. Use an email address, or add the person first."

- Some problems you fix right on the page, like **Leave unassigned**.
- For others, go **Back to matching**. Or fix the file and click **Upload a fixed file**.

Nothing is imported until every row is ready.

### Questions

When a value doesn't match anything in Leantime, Leantime asks what it becomes. For example, a person's name it doesn't know, a status the project doesn't have, a priority, a type, an effort or a project. For a project, you can also choose to create it.

Every question except a project has **Skip for now**. The file's value then stays in each to-do's description. The to-do also gets a tag to find it later, like **person to check** or **status to check**. New to-dos come in without that value: a skipped status becomes **New**, a skipped type **Task**. To-dos you're updating keep the value they had.

A project can't be skipped. Choose one, or create it.

### Ready

When nothing is left to fix or answer, Leantime lists what it set up from your file. Open a line to see a preview made from your own rows. For example:

- how a to-do will look, including its sub-tasks;
- how each value maps, like "In Review → In progress";
- epics becoming milestones;
- the sprints that will be created, with their dates;
- a new project, which only its team can see: you and the people its to-dos are assigned to.

**Customize** lets you change what Leantime set up:

- **Rows you imported before:** update them, or add them again.
- **Jira epics:** milestones or to-dos.
- **Sprints:** create them, or leave the to-dos out of sprints.
- **Empty values:** fill in one value for every row without one, like a due date. **Leave empty** keeps them as they are.

## Step 6: Import

Click the import button. It says how many items, like **Import 60 to-dos**.

**Done** shows what came in, for example "60 to-dos imported into Website Redesign" and "Also 3 milestones and 2 new sprints". From there, open the project or click **Import another file**. If you skipped questions, Done lists the to-dos to check.

## What happens when I import from Jira?

Leantime knows how Jira names its columns and values. It translates them for you, and you can undo each one on the **Check** step.

| Jira | In Leantime |
|---|---|
| To Do, Open, Backlog, Selected for Development | **New** |
| In Progress, In Review, Review | **In progress** |
| Done, Closed, Resolved | **Done** |
| Highest, Blocker | **Critical** priority |
| Major | **Medium** priority |
| Minor | **Low** priority |
| Trivial | **Lowest** priority |
| Improvement, New Feature | **Story** |
| Test, Epic, Sub-task | **Task** |
| Story points | **Effort** |
| Original and Remaining Estimate | **Planned Hours** and **Hours Left** |
| Labels and Components | **Tags** |
| Sprint | **Sprint** |
| Start date | **Work Start** |
| Due date | **Due Date** |

High, Medium and Low priorities stay as they are. Epics, stories and sub-tasks are put back together from Jira's Parent and Epic Link columns. Sub-tasks land under their parent's **Sub-tasks**.

A to-do has one sprint in Leantime. A Jira issue that was in several sprints goes into its last one.

### Which Jira columns can't be imported yet?

Reporter, Creator, Updated, Resolved, Time Spent, Comment, Watchers, Attachment, Fix versions and Rank. They're marked **Leantime can't import this yet**. Set them to **Keep in the description** to keep their text with each to-do.

## Why didn't everything import?

If some rows can't be saved, Done says how many came in and how many didn't. It lists the rows that failed. Fix those rows, then import only them.

Don't import the whole file again without checking. Rows Leantime recognises from the earlier import, by their source key like Jira's issue key or by a Leantime Id, are updated. Other rows come in a second time. The **Check** step says how many rows it recognises from before.

## Can I update items I already imported?

Yes. Leantime remembers where each row came from, like Jira's issue key. Import a newer export of the same file, and the **Check** step offers to update the to-dos you imported before. Leantime doesn't remember your earlier answers, so answer its questions again for the new file.

You can also update to-dos by their Leantime ID: put it in a column matched to **Id**. A row with an Id updates that to-do.

## What can I import?

| Import | Fields you can fill |
|---|---|
| To-Dos | Title, Description, Type, Assigned To, Priority, Status, Due Date, Work Start, Work End, Effort, Planned Hours, Hours Left, Sprint, Tags, Milestone, Project, Created On |
| Projects | Project Name, ClientId (the Id of a client, or `0` for none), Details, Start Date, End Date, Hour Budget, Dollar Budget, Assigned Users (email addresses), Permission Settings (`all`, `clients` or `restricted`) |
| Users | Email, First Name, Last Name, Role (`readonly`, `commenter`, `editor`, `manager`, `admin` or `owner`), ClientId, Job Title, Job Level, Department, Phone, Send Invite |
| Ideas | Title, Description, CanvasId (the Id of an idea board), Author, Status, MilestoneId |
| Goals | Title, CanvasId (the Id of a goal board), Start Value, Current Value, End Value, Metric, Metric Type, Status, Start Date, End Date, Assigned To |
| Milestones | Title, Description, Assigned To, Status, Work Start and Work End (the milestone's dates), Project |

An email that's already in Leantime updates that person instead of adding them again.

## Can an AI assistant do the move for me?

Yes, with the [MCP Server](/installation/leantime-mcp/). Ask your assistant to move your work from another tool. It can preview the import first, which saves nothing and shows what it would do. Then it imports with your answers. Like the page, it imports nothing while a row still needs a fix or a choice. Only administrators and owners can use it.

## Related

- [Users and roles](/using-leantime/user-management/): add your team before you import their to-dos.
- [Projects](/using-leantime/managing-projects/)
- [Export your data](/using-leantime/export-data/)
- [Move Leantime to a new server](/installation/move-server/)
