---
title: "Move from Trello to Leantime"
description: "Move your Trello boards into Leantime: export a board and import it as a project, or let an AI assistant copy your boards through both MCP servers."
head:
  - tag: title
    content: "Move from Trello to Leantime: boards, cards and checklists"
checked: "3.19"
glance:
  minutes: 15
  maxMinutes: 45
  level: "Beginner"
  needs:
    - "An Administrator or Owner account in Leantime"
    - "Access to the Trello boards you want to move"
  where:
    - "Trello, to export each board or to connect it to your AI assistant"
    - "Leantime, under **Administration → Integrations → CSV & Excel Import**"
  result: "Your Trello board as a Leantime project, with its cards, checklists, lists, people, labels and due dates."
---

There are two ways to move a Trello board into Leantime:

| Way | Best for |
|---|---|
| [Export the board and import it](#how-do-i-import-a-trello-board-into-leantime) | Most boards. You see a preview before anything is saved. |
| [Let an AI assistant copy it](#can-an-ai-assistant-copy-my-trello-boards) | Many boards at once, or comments you want as comments |

Both ways work for any Trello board. They bring one board into one Leantime project. Start with your smallest board and check it. Then move the rest.

## How does a Trello board look in Leantime?

Each board becomes a project, and each card becomes a to-do:

| In Trello | In Leantime |
|---|---|
| Board | Project |
| List (To Do, Doing, Done) | Status on the [Kanban board](/knowledge-base/kanban/) |
| List (a phase, a quarter or a topic) | [Milestone](/using-leantime/roadmap-planning/) |
| Card | To-do |
| Card name and description | Title and description |
| Member | Assigned to (one person per to-do) |
| Label | [Tag](/using-leantime/tags/) |
| Due date | Due date |
| Checklist items | Subtasks |
| Archived card | To-do with the **Archived** status |

## What doesn't move from Trello?

Most of a board moves. These parts stay in Trello:

- **Automations and Power-Ups.** Trello's automations (Butler rules) and Power-Ups don't move to any other tool. Write down the ones you use. For cards that come back on a schedule, use [repeating to-dos](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat) in Leantime.
- **Attachments.** Files on Trello cards don't come across. Download the ones you need first.
- **Comments, unless you ask for them.** The import can keep their text in the to-do's description (see step 3 [below](#how-do-i-import-a-trello-board-into-leantime)). An AI assistant can copy comments as comments. Trello's export holds only the board's 1,000 most recent actions, and each comment is one of them. So on a busy or older board, the oldest comments can be missing.

## Before you start

- **Add your team to Leantime first.** To-dos are assigned by email address or full name. So people need an account first (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
- **You don't need to create the project.** The import offers to create one with the board's name. Its team is you and the people the cards are assigned to.

## How do I import a Trello board into Leantime?

1. **Export the board in Trello.** Open the board menu. Then choose **Print, Export, and Share** → **Export as JSON**. Every Trello plan has it (see [Trello's guide to exporting data](https://support.atlassian.com/trello/docs/exporting-data-from-trello/)).
2. **Open the import in Leantime.** In the company menu, open **Administration → Integrations**. Under **CSV & Excel Import**, click **Import CSV or Excel** and drop the file on the page. Leantime shows **Trello board** and the number of rows. Click **Next: match columns**.

   ![The File step for a Trello board: 14 rows, notes about 2 archived cards and 1 link card, To-Dos picked, and the first rows with a list, cards and checklist items](/_images/using-leantime/leantime-import-trello-file.webp)
3. **Match the columns.** Click **Match the columns for me**. Leantime says **Matched as an export from Trello** and fills in the columns. Want to keep the comments? Set **Comments** to **Keep in the description**. This keeps the comments in the file, which [may not be all of them](#what-doesnt-move-from-trello). Then click **Next: check rows**.
4. **Say what the lists are.** Leantime asks **What are this board's lists?** Choose **Steps the work moves through** for lists like To Do and Doing. Choose **Groups of work** for lists like a phase or a topic. If every list has a name Leantime knows, it doesn't ask.

   ![Question 1: What are this board's lists?, with Steps the work moves through and Groups of work](/_images/using-leantime/leantime-import-trello-lists.webp)
5. **Choose the project.** Leantime asks which project the board is. Create it, or pick one you have. If you have a project with the board's name, Leantime uses it without asking.
6. **Answer the other questions.** Pick a Leantime person for each Trello member Leantime doesn't know. For a list it doesn't know as a status, choose a status, or **New status**.
7. **Check Ready, then import.** Open each line to see your own cards as to-dos. Then click the import button, like **Import 10 to-dos**.

   ![The Café Website board in Leantime after the import: cards from Trello under New, In Progress, Waiting on the printer and Done, with their people, due dates and priorities](/_images/using-leantime/leantime-import-trello-board.webp)

Changed the board in Trello since? Export and import it again. Leantime updates the to-dos it imported before, so nothing comes in twice.

Each step and option is in [From Trello](/using-leantime/import-csv/#from-trello).

:::note[On Leantime 3.18]
The JSON import needs Leantime 3.19 or Leantime Cloud. Leantime 3.18 imports only Trello's CSV export, which isn't on every Trello plan. Create the project first. Then match **Members** to **Assigned To** and **List Name** to **Status** yourself. Checklists don't come along.
:::

## Can an AI assistant copy my Trello boards?

Yes. Trello has an official MCP server, and so does Leantime. Connect both to an AI assistant such as Claude or ChatGPT. It reads a Trello board and creates the same cards in Leantime. This works for any Trello board.

**You need:**

- **Leantime's MCP server.** It's included on Leantime Cloud. When you host Leantime yourself, it's the [MCP Server plugin](https://marketplace.leantime.io/product/mcp-server/). See [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/).
- **Trello's MCP server.** Follow [Trello's guide to connecting AI assistants](https://support.atlassian.com/trello/docs/connect-trello-to-ai-assistants-with-trello-mcp/).

1. **Connect both to your assistant.** In Claude, add both as connectors.
2. **Ask it to copy one board.** For example:

   > Read my Trello board "Website". Create a Leantime project with the same name. Add each card as a to-do with its description, due date and assignee. Make the labels tags and the checklist items subtasks. Use the Trello list as the status, and add a status for any list that doesn't have one. Show me the plan before you create anything.

3. **Check the plan, then let it start.** Adding statuses needs the Company Manager role or higher. On your own server, it also needs Leantime 3.18 and MCP Server 2.2.0 or later. If the assistant can't add them, add them yourself (see [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses)). Then ask it to move those to-dos. The assistant only sees and changes what your accounts can. Approve each step if your assistant asks.
4. **Check the copy.** Ask: "Compare the Trello board and the Leantime project. Which cards are missing or different?" Then open the project's [Kanban board](/knowledge-base/kanban/) and look for yourself.

**Tips:**

- **Big boards go in parts.** Ask for one list at a time if a board has hundreds of cards.
- **Comments are optional.** Ask the assistant to add a card's comments as comments on the to-do, if you need the history.
- **Everything at once.** Ask for a project per board: "Do the same for my other boards in the Marketing workspace."

## What should I do after the move?

- **Run both for a week.** Keep the Trello board open, but work only in Leantime. Close the Trello board when nobody needs it.
- **Invite the rest of the team** to the new project (see [How do I add people to a project?](/using-leantime/managing-projects/#how-do-i-add-people-to-a-project)).
- **Set up the plan around the board.** Leantime adds what Trello doesn't have: [milestones](/using-leantime/roadmap-planning/), [goals](/using-leantime/goals/) and a [weekly plan](/using-leantime/weekly-planner/).

## What if something goes wrong?

Most problems come from a row the import skipped or a connection that isn't set up:

- **Some rows didn't import.** See [Why didn't everything import?](/using-leantime/import-csv/#why-didnt-everything-import)
- **The assistant can't see Leantime or Trello.** Check both connections first. See [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/).

## Related

- [Import from Jira, Trello, Asana, ClickUp, monday.com, Excel or CSV](/using-leantime/import-csv/)
- [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/)
- [Free Trello alternatives: what to use when you hit Trello's limits](https://leantime.io/4-best-open-source-trello-alternatives-pricing-features-results/)
- [Trello vs Leantime for planning with ADHD](https://leantime.io/project-planning-task-management-for-adhd-trello-vs-leantime/)
