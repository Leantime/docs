---
title: "Things your AI assistant can do in Leantime"
description: "Complete AI recipes for Leantime: notes to to-dos, a standup report, a coding agent, emails to tasks, and planning a party, bills or a home project."
head:
  - tag: title
    content: "AI recipes for Leantime: Claude, ChatGPT and coding agents"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
---

Once Leantime is connected to an AI assistant like Claude, you can hand it whole pieces of work, not just questions. Each page below is a complete recipe: what to ask, what you get, and what to check. Copy the request and adjust the project names and people to yours.

For shorter examples of what to ask, see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/). To have a recipe run on its own every morning or week, see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/).

## Pick an outcome

Every recipe needs Leantime connected to your AI assistant (see [Connect your assistant](#connect-your-assistant)). **Also needs** says what else it needs.

| You want | Recipe | Also needs |
| --- | --- | --- |
| What's on your mind, or a meeting's action items, to become assigned to-dos | [Turn your notes into to-dos](/ai/meeting-notes-to-todos/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 1 min</span></span> | — |
| Your whiteboard, notebook page or sticky notes to become to-dos, without typing them again | [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 1 min</span></span> | <span class="lt-pill">Photos</span> |
| A short report every morning: what got done, what's in progress, what's blocked, and the time logged | [Get a standup report every morning](/ai/standup-report/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Schedule</span> |
| A weekly summary posted for the team, your manager or a client: done, blocked, coming up, milestones and decisions | [Get a weekly project summary](/ai/weekly-summary/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Schedule</span> |
| A coding agent to pick up to-dos you tag for it, and hand them back for review | [Hand to-dos to a coding agent](/ai/coding-agent/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | <span class="lt-pill">Coding agent</span> |
| Several AI agents, each working through the to-dos tagged for it, in the order you set | [Give each AI agent its own to-do list](/ai/agent-todo-lists/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | — |
| Customer emails to become tasks with an owner, a priority and a due date | [Turn emails into tasks](/ai/emails-to-tasks/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Gmail</span> |
| A project ready for a teammate: the project, its team and their first to-dos | [Set up a project for someone else](/ai/project-for-someone-else/) | — |
| An invoice from the billable time your team logged, and the time marked as invoiced | [Turn timesheets into an invoice](/ai/invoice-from-timesheets/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Files</span> |
| Goals with a number to move, the milestones behind them, and a check-in every week | [Set goals and check in on them every week](/ai/goals-check-in/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | <span class="lt-pill">Schedule</span> |

**Photos**, **Schedule** and **Files**: an assistant that can do that (see [Which assistant can do what?](#which-assistant-can-do-what)). **Gmail**: Gmail connected to your assistant. **Coding agent**: Claude Code or another coding agent. **Recurring Tasks** and **CalDAV** are plugins: Leantime Cloud includes them, and if you host Leantime yourself you get them from the Marketplace (CalDAV is free). Each recipe says what to do without them.

## For your life outside work

Leantime isn't only for work. The same assistant can plan a party, keep track of bills and run a home project.

| You want | Recipe | Also needs |
| --- | --- | --- |
| A birthday, holiday party or wedding planned back from the date, with reminders and the party on your calendar | [Plan a party or a wedding](/ai/plan-a-party/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| Bills, renewals and tax dates as to-dos, with a reminder before each one | [Keep track of bills and money dates](/ai/bills-and-money-dates/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | <span class="lt-pill">Recurring Tasks</span> |
| A renovation or build with phases and steps on your calendar, on your own or shared with your contractor | [Run a home project, on your own or with a contractor](/ai/home-project/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | — |
| One household project with your partner, the jobs split between you and each of you reminded | [Share home plans with your partner](/ai/share-with-your-partner/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| What you plan in Leantime in Apple Calendar, Google Calendar or on your Android phone | [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">CalDAV</span> |

## Connect your assistant

Every recipe uses Leantime's [MCP server](/installation/leantime-mcp/). On Leantime Cloud it's already on. If you host Leantime yourself, install the MCP Server plugin first, and check that your version supports signing in from your assistant (see [Before you start](/installation/leantime-mcp/#before-you-start)).

With **Claude, ChatGPT and Claude Code**, you connect by signing in: there's nothing to copy. **Cursor, VS Code, Windsurf and Codex** use a token you create in Leantime. The [MCP server page](/installation/leantime-mcp/#step-3-connect-your-ai-assistant) has the steps for each.

### Add Leantime as a connector in Claude

> These steps follow Claude's help pages, and Claude's menus can change. The Leantime side (signing in, **Allow access**, **Connected apps**) was tested.

1. In Claude on the web, open **Customize → Connectors**, click **+ Add** and choose **Add custom connector**.
2. Name it "Leantime", enter `https://your-leantime-url/mcp`, and click **Continue**.
3. Choose **Sign in now**, and **Register automatically** for the OAuth client. Leantime doesn't support **Use Claude's published identity** yet, even though Claude recommends it. Claude may have chosen these already.
4. Click **Add**, sign in to Leantime, and click **Allow access**. Leantime warns that it hasn't verified the app; that's expected when you've just added the connector (see [Why does Leantime say it hasn't verified the app?](/installation/leantime-mcp/#why-does-leantime-say-it-hasnt-verified-the-app)).

On Claude Team and Enterprise, an owner adds the connector for the organization first, under **Organization settings → Connectors**; then each person connects their own Leantime account under **Customize → Connectors**. On the Free plan you can add one custom connector.

A connector you add in Claude works in Claude on the web, in Claude Desktop and in the phone apps, and in scheduled tasks. If you sign in to Claude Code with the same Claude account, it works there too.

### Or connect Leantime in Claude Code

Run once in a terminal, with your Leantime address:

```bash
claude mcp add --transport http --scope user leantime https://your-leantime-url/mcp
```

Then type `/mcp` in Claude Code, choose **leantime**, then **Authenticate**, and sign in to Leantime in your browser. The [MCP server page](/installation/leantime-mcp/#claude-code) has the details, and how to use a token instead.

A Leantime connection you add this way stays on that computer. A scheduled task that runs in the cloud can't use it.

### Which apps are connected?

Apps you connected by signing in are listed under **My Profile → Personal Access Tokens → Connected apps**. Click **Disconnect** to remove one: it loses access right away.

## Which assistant can do what?

Most recipes work with any assistant that can connect to Leantime. Some need more: photos, a schedule, files, or working in your browser. Here's what each assistant's own help pages say. We tested Claude with Leantime. The rest isn't tested with Leantime yet.

| | Claude | ChatGPT | Gemini | Microsoft 365 Copilot |
| --- | --- | --- | --- | --- |
| **Connect Leantime** | Every plan | Business, Enterprise, Edu | Personal accounts, US | Your admin connects it |
| **Photos** | Yes | Yes | Yes | Yes |
| **Schedule, using Leantime** | Yes, tested | Not confirmed | Not confirmed | Not confirmed |
| **Works in your browser** | Paid plans | Paid plans | Most countries | In Edge, if your admin allows it |
| **Files** (PDF, spreadsheet) | Yes | Documents and spreadsheets | Yes | Word, Excel, PowerPoint |

- **Claude Free** can have one custom connector.
- **ChatGPT Pro** can connect Leantime, but only to read.
- **Gemini** needs you to be 18 or over.
- **Not confirmed** means the assistant can run on a schedule, but its help pages don't say a scheduled run can use a connector like Leantime.
- **Coding agents**, like Claude Code, Codex, Cursor and VS Code, can all connect Leantime. Claude Code, Codex and Cursor can also run on a schedule.

Checked in December 2026. These change often, so check the assistant's own pages: [Claude](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp), [ChatGPT](https://help.openai.com/en/articles/12584461), [Gemini](https://support.google.com/gemini/answer/17209137), [Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/set-up-custom-federated-connectors), [Claude Code](https://code.claude.com/docs/en/mcp).

## When the assistant has no tool for it

Some things in Leantime have no assistant tool yet:
- ideas, whiteboards and Docs pages
- adding pictures and files
- inviting people
- making a to-do repeat
- deleting to-dos

You can do these in Leantime yourself. Or use an assistant that works in your web browser, clicking and typing in Leantime the way you would:

- **Claude in Chrome**, a browser extension. Claude works in tabs of your own Chrome, where you're already signed in to Leantime.
- **A coding agent with a browser tool**, like Claude Code with the Playwright MCP server. It opens its own browser window. Sign in to Leantime in that window yourself.

We tested this by adding an idea with a pasted picture to an Ideas board.

Before you try it:

- **Sign in yourself.** Never give the assistant your password.
- **It acts as you.** It can click anything you can, including **Delete**. Ask it to tell you what it will do before it saves anything.
- **It's slower** than the assistant's Leantime tools. Use the tools for what they cover, and the browser for the rest.

## What are the limits?

- **The assistant works as you.** It sees and changes only what your Leantime account can, with your role, and everything it does shows your name. To have an assistant work under its own name, see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member).
- **Self-hosted Leantime needs the MCP Server plugin,** and has to be reachable from the internet for Claude on the web and for scheduled tasks.
- **What you share goes to your AI provider.** The notes, emails and to-dos the assistant reads are part of your conversation with it. Check that this is allowed for your team.
- **It can't delete to-dos.** If it created to-dos you don't want, delete them in Leantime, or see [When the assistant has no tool for it](#when-the-assistant-has-no-tool-for-it).
- **Check its work at first.** Ask it to show you what it will change before it changes many to-dos at once, until you trust the recipe.

## Related

- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/): shorter examples and routines
- [MCP server: connect your own assistant](/installation/leantime-mcp/): setup for every assistant, and the full list of what it can do
- [AI in Leantime Cloud (L.E.O.)](/ai/leantime-cloud-ai/): the assistant built into Leantime Cloud
