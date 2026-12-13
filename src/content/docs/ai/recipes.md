---
title: "How to use AI for project management"
description: "AI for project management with Leantime: what Claude, ChatGPT or another assistant can do, requests to copy, and step-by-step recipes for real work."
head:
  - tag: title
    content: "AI for project management in Leantime: prompts and how-tos"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/?utm_source=docs&utm_medium=mcp-recipes&utm_campaign=mcp&utm_content=recipes"
checked: "3.17"
---

You can use AI for project management in Leantime without knowing anything about AI. You already know your work. This page shows how an AI assistant can take on parts of it: the notes, the reports, the emails and the time sheets.

It works with Claude, ChatGPT or any AI assistant that supports MCP, the standard way assistants connect to other tools. Once your assistant is connected to Leantime, you ask in plain words. It reads your projects and to-dos, and makes the changes you ask for.

Each recipe below is one job, start to finish: what to ask, what you get back and what to check. Copy the request and change the project names and people to yours.

## What can I ask?

Copy one of these into your assistant. Change the project names to yours.

```
What's due this week across my projects? Put the overdue ones first.
```

```
Turn these meeting notes into to-dos in the project "Website".
Give each one an owner and a due date. Show me the list first.
```

```
Write a short status update for the project "Website": what got done
this week, what's blocked and what's next.
```

```
Plan my day. Block time on my calendar for my three most important to-dos.
```

```
Log 45 minutes on #123 for today, billable.
```

```
Break the to-do "Launch the newsletter" into steps and add them as subtasks.
```

```
Which to-dos in the project "Client Requests" haven't changed in two weeks?
```

```
Add a goal to the project "Fundraising": raise 20,000 by March 31.
We're at 4,500 now.
```

For more short requests, see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/). To have a recipe run on its own every morning or week, see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/).

## AI for teams

Every recipe needs Leantime connected to your AI assistant (see [Connect your assistant](#connect-your-assistant)). **Also needs** says what else it needs.

| You want | Recipe | Also needs |
| --- | --- | --- |
| What's on your mind, or a meeting's action items, to become assigned to-dos | [Turn your notes into to-dos](/ai/meeting-notes-to-todos/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 1 min</span></span> | — |
| Your whiteboard, notebook page or sticky notes to become to-dos, without typing them again | [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 1 min</span></span> | <span class="lt-pill">Photos</span> |
| A plan you made in the chat to become one milestone, with an owner, a due date and a "you should see" for each step | [Turn a plan into a milestone you can track](/ai/plan-to-milestone/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| A short report every morning: what got done, what's in progress, what's blocked, and the time logged | [Get a standup report every morning](/ai/standup-report/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Schedule</span> |
| A weekly summary posted for the team, your manager or a client: done, blocked, coming up, milestones and decisions | [Get a weekly project summary](/ai/weekly-summary/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Schedule</span> |
| To log your time from a chat: work you already finished, a timer while you work, and your hours for the week | [Log your time and the work you already did](/ai/log-finished-work/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 2 min</span></span> | <span class="lt-pill">Gmail</span> |
| Customer emails to become tasks with an owner, a priority and a due date | [Turn emails into tasks](/ai/emails-to-tasks/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Gmail</span> |
| A project ready for a teammate: the project, its team and their first to-dos | [Set up a project for someone else](/ai/project-for-someone-else/) | — |
| An invoice from the billable time your team logged, and the time marked as invoiced | [Turn timesheets into an invoice](/ai/invoice-from-timesheets/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Files</span> |
| Goals with a number to move, the milestones behind them, and a check-in every week | [Set goals and check in on them every week](/ai/goals-check-in/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | <span class="lt-pill">Schedule</span> |

**Photos**, **Schedule** and **Files**: an assistant that can do that (see [Which assistant can do what?](#which-assistant-can-do-what)). **Gmail**: Gmail connected to your assistant. **Coding agent**: Claude Code or another coding agent. **Recurring Tasks** and **CalDAV** are plugins. Leantime Cloud includes them. If you host Leantime yourself, get them from the Marketplace (CalDAV is free). Each recipe says what to do without them.

## AI agent orchestration

For when AI agents do some of the work. They pick up the to-dos you tag for them, hand work to each other and leave a record of what they decided.

| You want | Recipe | Also needs |
| --- | --- | --- |
| A coding agent to pick up to-dos you tag for it, and hand them back for review | [Hand to-dos to a coding agent](/ai/coding-agent/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | <span class="lt-pill">Coding agent</span> |
| Several AI agents, each working through the to-dos tagged for it, in the order you set | [Give each AI agent its own to-do list](/ai/agent-todo-lists/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | — |
| Several AI chats or assistants that leave to-dos for each other, write down what they finished and wait for you on approvals | [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | — |
| Each decision written on the to-do it changed, with the why, and read back before new work starts | [Keep a decision log your AI assistant can read](/ai/decision-log/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 2 min</span></span> | — |

## AI for neurodivergent minds

For ADHD brains, other neurodivergent minds, and anyone who finds starting hard: when you work on your own, or a to-do is too big to start. Each one ends with a single step you can take today.

| You want | Recipe | Also needs |
| --- | --- | --- |
| Everything in your head sorted into a project with milestones and to-dos, and a first step for tomorrow | [Turn a brain dump into a project](/ai/brain-dump-to-project/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| A to-do you keep putting off broken into small steps, and the one that fits your energy right now | [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| Your week planned around the three things that matter most, with time blocked and room to breathe | [Plan your week with your AI assistant](/ai/set-up-my-week/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| A reason of your own to start the to-dos you keep avoiding, found by answering a few questions | [Find a reason to start a to-do you keep putting off](/ai/find-your-why/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |

## AI for nonprofits

For the reports and plans boards and funders ask for. Most of these use strategies and programs, which come with the Strategy Pro and Programs plugins. Both are on in Leantime Cloud. For an overview, see [How to use AI for nonprofit work with Leantime](/ai/ai-for-nonprofits/).

| You want | Recipe | Also needs |
| --- | --- | --- |
| Your impact or annual report drafted from the goals you reached, the milestones you finished and your team's own updates | [Build your impact report from the year's work](/ai/impact-report/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Strategy Pro</span> |
| Your strategic plan's goals on a strategy, with program goals that add up into them | [Set strategic plan goals that add up](/ai/strategic-plan-goals/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | <span class="lt-pill">Strategy Pro</span> <span class="lt-pill">Programs</span> |
| Who works on which program, last week's hours, and next week's to-dos spread so nobody goes past their hours | [Plan staff and volunteer hours across programs](/ai/staff-and-volunteer-hours/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Programs</span> |
| A one-page board report for the quarter, with the strategy report attached as a PDF | [Prepare a quarterly board report](/ai/board-report/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Strategy Pro</span> <span class="lt-pill">Programs</span> |
| Your theory of change as real work: milestones for outputs, to-dos for activities and goals for outcomes | [Turn your theory of change into a work plan](/ai/theory-of-change-to-work-plan/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Programs</span> |

## AI for grant writing

For the parts of a grant that take the longest: the logic model, the evaluation plan and the budget in the application, then the progress reports, tracking and effort reporting once it's funded.

| You want | Recipe | Also needs |
| --- | --- | --- |
| A logic model drafted from your grant proposal, its outcomes set up as goals with targets | [Fill in a logic model from your grant proposal](/ai/logic-model-from-grant-proposal/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | <span class="lt-pill">Strategy Pro</span> <span class="lt-pill">Programs</span> |
| An evaluation plan: each outcome's indicator, data source, timing and owner, plus rows that test your assumptions | [Draft an evaluation plan from your logic model](/ai/evaluation-plan/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Strategy Pro</span> |
| Your specific aims as goals with a number, milestones for each year and the first to-dos | [Turn your specific aims into milestones](/ai/specific-aims-to-milestones/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | — |
| The personnel rows of your funder's budget template filled from the hours your team logged | [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Files</span> <span class="lt-pill">Programs</span> |
| A progress report for your funder drafted from the grant's program, and posted once you approve | [Write a grant progress report from your program](/ai/grant-progress-report/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Programs</span> |
| Every grant's progress, milestones and hours in one table each month, next to the budget you check on each program | [Track every grant across your programs](/ai/grant-tracking/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Programs</span> |
| Each person's hours on a grant by month, and their share of all their hours, for effort reporting | [Report time and effort on a grant](/ai/time-and-effort-reporting/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">Files</span> |
| A grant with several work streams set up as one program, with a project, milestones and goals for each | [Set up several projects under one grant](/ai/projects-under-one-grant/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 15 min</span></span> | <span class="lt-pill">Programs</span> |

## AI for research

For theses, research projects and grant-funded studies, often run by one person with a deadline far away.

| You want | Recipe | Also needs |
| --- | --- | --- |
| A thesis plan or a grant's timeline as milestones in order, with the deadlines as to-dos and early reminders | [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| A number for your progress, like papers read or words written, updated from a chat | [Track research progress with a number](/ai/research-goal-numbers/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| Your advisor or funder meeting notes as to-dos, with what you promised marked and easy to find | [Turn advisor or funder meetings into to-dos](/ai/advisor-meeting-to-todos/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 2 min</span></span> | — |
| A short research update drafted from your own work, and posted on the project | [Draft a research update and post it to the project](/ai/research-update/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |

## AI for personal use

Leantime isn't only for work. The same assistant can plan a party, keep track of bills and run a home project.

| You want | Recipe | Also needs |
| --- | --- | --- |
| A birthday, holiday party or wedding planned back from the date, with reminders and the party on your calendar | [Plan a party or a wedding](/ai/plan-a-party/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| Bills, renewals and tax dates as to-dos, with a reminder before each one | [Keep track of bills and money dates](/ai/bills-and-money-dates/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | <span class="lt-pill">Recurring Tasks</span> |
| A renovation or build with phases and steps on your calendar, on your own or shared with your contractor | [Run a home project, on your own or with a contractor](/ai/home-project/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | — |
| One household project with your partner, the jobs split between you and each of you reminded | [Share home plans with your partner](/ai/share-with-your-partner/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 5 min</span></span> | — |
| What you plan in Leantime in Apple Calendar, Google Calendar or on your Android phone | [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/) <span class="lt-pills"><span class="lt-pill lt-pill-time">About 10 min</span></span> | <span class="lt-pill">CalDAV</span> |

## What can the assistant do in Leantime?

These are the tools the assistant uses. You don't need to name them. Ask in plain words, and the assistant picks the right one.

| You can ask it to | Tools it uses |
| --- | --- |
| Find to-dos by person, status, tag or date, open one with all its details, and pick what to work on next | `findTasks`, `getTicket`, `getNextWork` |
| Count to-dos per status, list a project's statuses, and add or rename one | `getTaskStatusSummary`, `getStatusLabels`, `getAllStatusLabelsByUserId`, `addStatus`, `renameStatus` |
| Add to-dos and subtasks, one at a time or many at once, with tags, priority and effort | `addTask`, `bulkAddTasks`, `addSubtask`, `createSubtasksForTask` |
| Change to-dos: status, owner, dates, milestone and tags | `editTask`, `bulkEditTasks`, `bulkScheduleTasks`, `changeTaskTags` |
| Attach a photo or a file, archive a to-do, or delete one after you confirm | `attachFile`, `archiveTask`, `deleteTask` |
| Make a to-do repeat, with the Recurring to-dos plugin | `getTaskRecurrence`, `setTaskRecurrence` |
| List, add and change milestones | `findMilestones`, `getMilestone`, `addMilestone`, `addMilestonesForProject`, `editMilestone` |
| Find projects with their progress and team | `getAllProjects`, `findProject`, `getProject`, `getFullProjectOverview`, `getProjectsAssignedToUser`, `getUsersAssignedToProject` |
| Add and change projects and their teams, and invite people, for Company Managers and above | `addProject`, `getClients`, `editProject`, `patchProject`, `addUserToProject`, `removeUserFromProject`, `inviteUser` |
| Get a project's standup or weekly summary, and your week ahead | `getStandup`, `getProjectUpdates`, `getWeekAhead` |
| Read goals and how they roll up | `getAllGoals`, `getGoal`, `getGoalsByMilestone`, `getChildGoals`, `getParentKPIs` |
| Add goals, update their numbers, and link them to milestones and parent goals | `createGoalboard`, `createGoal`, `editGoal`, `linkGoalToMilestone`, `unlinkGoalFromMilestone` |
| Read and add ideas and docs | `getIdeaBoards`, `getIdeas`, `createIdeaBoard`, `createIdea`, `editIdea`, `getDocs`, `getDoc`, `createDoc`, `appendToDoc` |
| Read and add to whiteboards, with the Whiteboards plugin | `getWhiteboards`, `getWhiteboardText`, `createWhiteboard`, `addWhiteboardNotes` |
| Read your calendar and get its subscribe link | `getCalendar`, `getICalUrl` |
| Add, change and delete your events | `addEvent`, `bulkAddEvents`, `editEvent`, `bulkEditEvents`, `deleteEvent` |
| Plan your day: block time for to-dos and split big ones into steps | `scheduleTaskOnCalendar`, `scheduleDay`, `breakdownTask` |
| See what's coming up and set reminders | `getComingUp`, `setTaskReminder`, `getReminderSettings`, `updateReminderSettings` |
| Read and add comments and replies, post project status updates, and keep a decision log | `getComments`, `pollComments`, `addComment`, `getAllProjectComments`, `addProjectStatusUpdate`, `logDecision`, `logWorkSummary`, `getDecisionLog` |
| Track time: start and stop your timer, and log hours | `startTimer`, `stopTimer`, `logTime` |
| Read timesheets and add up hours | `getUserTimesheets`, `getWeeklyTimesheets`, `getTimesheetSummary`, `getProjectTimesheets` |
| Search everything, like the search bar in Leantime | `search` |
| Import from another tool, for administrators and owners | `previewImport`, `importRows` |
| Create programs and manage their budget, people and partners, and read the program report, with the Programs plugin | `createProgram`, `getProgramResources`, `addBudgetLine`, `updateBudgetLine`, `setPersonAllocation`, `addDependency`, `updateDependency`, `removeResourceItem`, `seedResourcesFromProjects`, `getProgramReport` |
| Create strategies, fill and rate their Logic Model, and read the strategy report, with Strategy Pro | `createStrategy`, `getLogicModel`, `addLogicModelItems`, `linkLogicModelItem`, `rateLogicModelLink`, `getStrategyReport` |

The new tools need Leantime Cloud, or Leantime 3.18 or later with MCP Server plugin 2.2.0 or later.

The assistant can only do what your Leantime account can. The full list, with what each tool reads or changes, is in [What the assistant can do](/installation/leantime-mcp/#what-the-assistant-can-do).

## Do I need a plugin?

- **Leantime Cloud:** no. The MCP server is included and already on.
- **Your own server:** yes. Install the [MCP Server plugin](https://marketplace.leantime.io/product/mcp-server/?utm_source=docs&utm_medium=mcp-recipes&utm_campaign=mcp&utm_content=recipes) from the Leantime Marketplace (see [Install the plugin](/installation/leantime-mcp/#step-1-install-the-plugin-self-hosted-only)).

Some recipes also use another plugin, like Recurring Tasks, Programs or Strategy Pro. Leantime Cloud includes those too.

## Connect your assistant

Every recipe uses Leantime's [MCP server](/installation/leantime-mcp/). Check that your version supports signing in from your assistant (see [Before you start](/installation/leantime-mcp/#before-you-start)).

With **Claude, ChatGPT and Claude Code**, you connect by signing in: there's nothing to copy. **Cursor, VS Code, Windsurf and Codex** use a token you create in Leantime. The [MCP server page](/installation/leantime-mcp/#step-3-connect-your-ai-assistant) has the steps for each.

### Add Leantime as a connector in Claude

> These steps follow Claude's help pages, and Claude's menus can change. The Leantime side (signing in, **Allow access**, **Connected apps**) was tested.

1. In Claude on the web, open **Customize → Connectors**, click **+ Add** and choose **Add custom connector**.
2. Name it "Leantime", enter `https://your-leantime-url/mcp`, and click **Continue**.
3. Choose **Sign in now**, and **Register automatically** for the OAuth client. Leantime doesn't support **Use Claude's published identity** yet, even though Claude recommends it. Claude may have chosen these already.
4. Click **Add**, sign in to Leantime, and click **Allow access**. Leantime warns that it hasn't verified the app. That's expected for a connector you've just added (see [Why does Leantime say it hasn't verified the app?](/installation/leantime-mcp/#why-does-leantime-say-it-hasnt-verified-the-app)).

If your organization manages your Claude account, an owner may have to add the connector first. See [Claude's help on custom connectors](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp).

A connector you add in Claude works everywhere you use Claude: on the web, in Claude Desktop, in the phone apps and in scheduled tasks. If you sign in to Claude Code with the same Claude account, it works there too.

### Or connect Leantime in Claude Code

Run once in a terminal, with your Leantime address:

```bash
claude mcp add --transport http --scope user leantime https://your-leantime-url/mcp
```

Then type `/mcp` in Claude Code and choose **leantime**, then **Authenticate**. Sign in to Leantime in your browser. The [MCP server page](/installation/leantime-mcp/#claude-code) has the details, and how to use a token instead.

A Leantime connection you add this way stays on that computer. A scheduled task that runs in the cloud can't use it.

### Which apps are connected?

Apps you connected by signing in are listed under **My Profile → Personal Access Tokens → Connected apps**. Click **Disconnect** to remove one: it loses access right away.

## Which assistant can do what?

Most recipes work with any assistant that can connect to Leantime. Some need more: photos, a schedule, files, or working in your browser. We tested Claude with Leantime. The others are from their own help pages and aren't tested with Leantime yet.

| | Claude | ChatGPT | Gemini | Microsoft 365 Copilot |
| --- | --- | --- | --- | --- |
| **Connect Leantime** | Yes | Yes | Yes | Yes, your admin connects it |
| **Photos** | Yes | Yes | Yes | Yes |
| **Schedule, using Leantime** | Yes, tested | Not confirmed | Not confirmed | Not confirmed |
| **Works in your browser** | Yes | Yes | Yes | Yes, in Edge |
| **Files** (PDF, spreadsheet) | Yes | Documents and spreadsheets | Yes | Word, Excel, PowerPoint |

- **Not every plan has every feature.** Each assistant's own pages say what your plan includes: [Claude](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp), [ChatGPT](https://help.openai.com/en/articles/12584461), [Gemini](https://support.google.com/gemini/answer/17209137), [Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/set-up-custom-federated-connectors).
- **Not confirmed** means the assistant can run on a schedule, but its help pages don't say a scheduled run can use a connector like Leantime.
- **Coding agents** can connect Leantime too: Claude Code, Codex, Cursor, VS Code and others (see [MCP server: connect your own assistant](/installation/leantime-mcp/#step-3-connect-your-ai-assistant)).

## When the assistant has no tool for it

A few things in Leantime still have no assistant tool, like deleting a project or drawing on a whiteboard. Some tools also need a newer Leantime.

You can do these in Leantime yourself. Or use an assistant that works in your web browser, clicking and typing in Leantime the way you would:

- **Claude in Chrome**, a browser extension. Claude works in tabs of your own Chrome, where you're already signed in to Leantime.
- **A coding agent with a browser tool**, like Claude Code with the Playwright MCP server. It opens its own browser window. Sign in to Leantime in that window yourself.

We tested this by adding an idea with a pasted picture to an Ideas board.

Before you try it:

- **Sign in yourself.** Never give the assistant your password.
- **It acts as you.** It can click anything you can, including **Delete**. Ask it to tell you what it will do before it saves anything.
- **It's slower** than the assistant's Leantime tools. Use the tools for what they cover, and the browser for the rest.

## What are the limits?

- **The assistant works as you.** It sees and changes only what your Leantime account can. Everything it does shows your name. To have an assistant work under its own name, see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member).
- **Self-hosted Leantime needs the MCP Server plugin.** For Claude on the web and scheduled tasks, it also has to be reachable from the internet.
- **What you share goes to your AI provider.** The notes, emails and to-dos the assistant reads are part of your conversation with it. Check that this is allowed for your team.
- **It asks before it deletes.** From Leantime 3.18, the assistant can delete a to-do, but only after you confirm. Archiving keeps the to-do, so ask for that when you're not sure.
- **Check its work at first.** Ask it to show you what it will change before it changes many to-dos at once, until you trust the recipe.

## Related

- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/): shorter examples and routines
- [MCP server: connect your own assistant](/installation/leantime-mcp/): setup for every assistant, and the full list of what it can do
- [AI in Leantime Cloud (L.E.O.)](/ai/leantime-cloud-ai/): the assistant built into Leantime Cloud
