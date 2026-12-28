---
title: "Turn your notes into to-dos"
description: "Paste a brain dump or meeting notes into Claude or ChatGPT, connected to Leantime over MCP, and get assigned to-dos with due dates, priorities and a tag."
head:
  - tag: title
    content: "Turn meeting notes into tasks with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 1
  level: "Beginner"
  needs:
    - "Claude or ChatGPT connected to Leantime"
    - "For meeting notes, the people in the notes on the project's team"
  result: "Assigned to-dos with due dates, priorities and a tag, and for a meeting, a project update with the decisions"
---

Paste your notes into Claude or ChatGPT: a list of everything on your mind, the notes from a meeting, or the points from an email. Your assistant reaches Leantime through its MCP server. It turns each action item into a to-do in your project, with the person, the due date and a priority. It shows you the list first, and creates the to-dos once you say yes.

## Connect your assistant

You connect by signing in to Leantime from your assistant. There's no token to copy.

- **Claude on the web, Claude Desktop and the Claude phone apps:** add Leantime as a custom connector (see [Claude](/installation/leantime-mcp/#claude-claudeai-claude-desktop-and-the-phone-apps)). One connector works in all three.
- **ChatGPT:** add Leantime as a custom MCP server, with OAuth (see [ChatGPT](/installation/leantime-mcp/#chatgpt)).
- **Claude Code:** add the server with one command, and sign in (see [Claude Code](/installation/leantime-mcp/#claude-code)).

The MCP server is already on in Leantime Cloud. On your own server, install the MCP Server plugin first. Check that your version supports signing in from your assistant (see [Before you start](/installation/leantime-mcp/#before-you-start)).

## Turn what's on your mind into to-dos

Write it down the way it comes, and say which project it's for:

```
Here's everything on my mind for the Website Redesign project. Turn it
into to-dos assigned to me. Only add a due date when I mention one, and
set a priority from how urgent it sounds. Tag them all inbox.
Show me the list before you create anything.

- get quotes from 2 hosting companies before Friday
- the footer still has last year's address!!
- ask Chloe if the new logo files are final
- write alt text for the team photos
- maybe look at a cookie-free analytics tool, no rush
```

The assistant rewrites each line as a clear to-do. It lists them with their priorities and dates. Change anything in plain words ("make the analytics one Lowest"), and say yes. It creates them all in one go, assigned to you and tagged `inbox`:

![Five Leantime to-dos created by an AI assistant from a list of notes: each assigned to Ada, tagged inbox, with a High, Medium or Low priority, and one with a due date](/_images/ai/leantime-ai-notes-todos-brain-dump.webp)

Only the hosting quotes got a due date, because only that line mentioned one. The others show **Anytime**. Plan them when you're ready, for example from [My Work](/using-leantime/my-work-dashboard/).

## Turn meeting notes into to-dos

After a meeting, paste the notes as they are, bullet points and shorthand included. Ask for one to-do per action item, assigned to the person named, and for a project update with what was decided:

```
Here are the notes from today's launch check-in for the Website Redesign
project. Create a to-do for each action item, assigned to the person named,
with the due date and a priority. Tag them all launch-checkin.
Then post a project update with the decisions, the open questions and the
list of new to-dos, formatted as paragraphs and a bulleted list.
Show me the to-dos before you create them.

Launch check-in, 23 Nov. Ada, Ben, Chloe.
- Launch moves to 4 Dec, the photos aren't ready
- Ben: finish the product photo shoot by Fri
- Chloe: checkout error in Safari, has to be fixed by Wed, blocks launch
- Ada: draft the launch announcement email, Wed
- Cookie banner: do we need changes? Ben checks with legal before launch
```

The assistant lists the to-dos it would create, with who, when and how urgent. Check the people and the dates, correct anything in plain words ("make the cookie banner one Medium"), and say yes.

You get four to-dos in the project, each assigned, with a due date, a priority from how urgent the notes made it sound, and the `launch-checkin` tag:

![Leantime to-dos created by an AI assistant from meeting notes: four to-dos, each with an assignee and a priority](/_images/ai/leantime-ai-meeting-notes-todos.webp)

And a project update on the project's overview, under **Project Updates**, with the decision, the open question and the new to-dos:

![The project update the assistant posted: the meeting's decision, open question and the four new to-dos](/_images/ai/leantime-ai-meeting-notes-project-update.webp)

The people you assigned are told about their to-dos the same way as when you assign them yourself (see [Notifications](/using-leantime/notifications/)).

## Find the to-dos later

Because the to-dos carry a tag, you can bring them back together:

- **In Leantime:** on the project's To-Dos, click **Filter** and type the tag, like `launch-checkin`, as the **Search Term** (see [How do I filter or find to-dos?](/using-leantime/task-management/#how-do-i-filter-or-find-to-dos)).
- **From your assistant:** "Which launch-checkin to-dos are still open, and who has them?" Before the next check-in, that's your follow-up list. For your own list: "What's still open in my inbox to-dos?"

Use one tag per kind of meeting, like `launch-checkin` or `client-weekly`, rather than one per date. Then the follow-up question covers every check-in, and the to-dos' dates tell them apart.

## Tips

- **Check what your workplace allows.** Some workplaces don't allow pasting work notes into AI tools. If yours doesn't, add the to-dos in Leantime yourself (see [How do I add a to-do in Leantime?](/using-leantime/task-management/#how-do-i-add-a-to-do-in-leantime)).
- **Name the project.** The assistant doesn't have to guess. It checks that the people are on that project's team.
- **Use first names.** If two people share a name, or someone isn't on the team, the assistant asks. Add people to the team first. Leantime won't assign a to-do to someone who isn't on the project's team, unless they can see the project anyway (Administrators, Owners, or everyone the project's access setting lets in). The assistant can do that too (see [Add or remove people from a project's team](/ai/project-for-someone-else/#add-or-remove-people-from-a-projects-team)).
- **Relative dates are fine.** "Fri" or "by next week" become dates. The assistant shows them in the list so you can check.
- **Ask for paragraphs and a list in the update.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the update keeps the line breaks and bullet points. On older versions, they can run together into one paragraph. Asking for "paragraphs and a bulleted list" gives a readable update on any version.
- **Set the status of the update.** Add "status green" (On Track), "yellow" (At Risk) or "red" (Off Track). The project's overview and its [report](/using-leantime/reports/) show the status of the latest update.
- **Check the tags and priorities.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant sets them when it creates each to-do. On older versions, it sets them in a second step. If they're missing in the list, ask: "set the priority and the inbox tag on the to-dos you just created".

## Related

- [Turn retro notes into a board and to-dos](/ai/retro-from-notes/)
- [AI guides for Leantime](/ai/guides/): more guides
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [Turn a file attached to a to-do into to-dos](/ai/todos-from-attached-file/)
- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)
- [Get a standup report every morning](/ai/standup-report/)
- [To-dos](/using-leantime/task-management/)
- [Projects: what's on the project overview](/using-leantime/managing-projects/#whats-on-the-project-overview)
