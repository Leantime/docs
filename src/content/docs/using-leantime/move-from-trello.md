---
title: "Move from Trello to Leantime"
description: "Move your Trello boards into Leantime: export a CSV and import it, or let an AI assistant copy the boards through Trello's and Leantime's MCP servers."
head:
  - tag: title
    content: "Move from Trello to Leantime: boards, cards and checklists"
checked: "3.18"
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
  result: "Your Trello cards as to-dos in a Leantime project, with their lists, people, labels and due dates."
---

There are two ways to move a Trello board into Leantime:

| Way | Works for | Best for |
|---|---|---|
| [Export a CSV and import it](#move-a-board-with-a-csv-file) | Boards Trello can export as CSV | A few boards, and you want to check every column first |
| [Let an AI assistant copy it](#let-an-ai-assistant-copy-your-boards) | Any Trello board | Boards without a CSV export, many boards, or checklists you want as subtasks |

Both ways bring one board into one Leantime project. Start with your smallest board and check it. Then move the rest.

## How does a Trello board look in Leantime?

Each board becomes a project, and each card becomes a to-do:

| In Trello | In Leantime |
|---|---|
| Board | Project |
| List (To Do, Doing, Done) | Status on the [Kanban board](/knowledge-base/kanban/) |
| Card | To-do |
| Card name and description | Title and description |
| Member | Assigned to (one person per to-do) |
| Label | [Tag](/using-leantime/tags/) |
| Due date | Due date |
| Checklist | Subtasks (with an AI assistant) |

## What doesn't move from Trello?

Most of a board moves. These parts stay in Trello:

- **Automations and Power-Ups.** Trello's automations (Butler rules) and Power-Ups don't move to any other tool. Write down the ones you use. For cards that come back on a schedule, use [repeating to-dos](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat) in Leantime.
- **Attachments.** Files on Trello cards don't come across. Download the ones you need first.
- **Label colors, in a CSV.** Trello writes a label with its color, like **Design (purple)**. The tag keeps that name. Rename the tags afterwards if you like.
- **Archived cards, in a CSV.** Trello leaves archived cards out of its CSV export. Send the ones you need back to the board before you export.

## Before you start

- **Add your team to Leantime first.** To-dos are assigned by email address or full name. So people need an account first (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
- **For a CSV, create the project first.** Trello's CSV has no project column, so the import puts every card in a project you pick. Create one for the board (see [How do I create a project in Leantime?](/using-leantime/managing-projects/#how-do-i-create-a-project-in-leantime)). Then add the board's members to its team (see [How do I add people to a project?](/using-leantime/managing-projects/#how-do-i-add-people-to-a-project)). An AI assistant creates the project for you.

## Move a board with a CSV file

Trello's CSV export isn't on every Trello plan (see [Trello's guide to exporting data](https://support.atlassian.com/trello/docs/exporting-data-from-trello/)). Without it, Trello exports JSON. The Leantime import doesn't read JSON, so use an [AI assistant](#let-an-ai-assistant-copy-your-boards) instead.

1. **Export the board in Trello.** Open the board menu. Then choose **Print, export and share** → **Export as CSV**.
2. **Open the import in Leantime.** In the company menu, open **Administration → Integrations**. Under **CSV & Excel Import**, click **Import CSV or Excel** and drop the file on the page.
3. **Choose To-Dos** under **What is each row of this file?**
4. **Match the columns.** Click **Match the columns for me**. It matches **Card Name**, **Card Description**, **Labels**, **Due Date** and **Start Date**. Then choose these yourself:
   - Next to **Members**, choose **Assigned To**.
   - Next to **List Name**, choose **Status**.
   - Under **Project for these to-dos**, choose the project you made for this board.
5. **Pick a person for each Trello member.** Trello's **Members** column has Trello usernames, which Leantime doesn't know. So Leantime asks **Who are these people in Leantime?** Pick the Leantime person for each one. A card with several members shows them together. Pick one, since a to-do has one assignee.
6. **Pick a status for each list.** Leantime asks about lists that aren't a status of the project, like **To Do** or **Doing**. Choose one for each, then import.

Trello's CSV has no comments, so they stay in Trello. Every option on these steps is in [Import from Jira, Trello, Asana, Excel or CSV](/using-leantime/import-csv/).

## Let an AI assistant copy your boards

Trello has an official MCP server, and so does Leantime. Connect both to an AI assistant such as Claude or ChatGPT. It reads a Trello board and creates the same cards in Leantime. This works for any Trello board.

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

## After the move

- **Run both for a week.** Keep the Trello board open, but work only in Leantime. Close the Trello board when nobody needs it.
- **Invite the rest of the team** to the new project (see [How do I add people to a project?](/using-leantime/managing-projects/#how-do-i-add-people-to-a-project)).
- **Set up the plan around the board.** Leantime adds what Trello doesn't have: [milestones](/using-leantime/roadmap-planning/), [goals](/using-leantime/goals/) and a [weekly plan](/using-leantime/weekly-planner/).

## What if something goes wrong?

Most problems come from a row the import skipped or a connection that isn't set up:

- **Some rows didn't import.** See [Why didn't everything import?](/using-leantime/import-csv/#why-didnt-everything-import)
- **The assistant can't see Leantime or Trello.** Check both connections first. See [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/).

## Related

- [Import from Jira, Trello, Asana, Excel or CSV](/using-leantime/import-csv/)
- [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/)
- [Free Trello alternatives: what to use when you hit Trello's limits](https://leantime.io/4-best-open-source-trello-alternatives-pricing-features-results/)
