---
title: "What can Leantime do?"
description: "What Leantime does on Cloud and self-hosted: to-dos, milestones, goals, docs, time tracking, SSO, API and plugins, with yes-or-no answers to common questions."
head:
  - tag: title
    content: "Leantime features: what it can and can't do"
---

Leantime is a free, open source project management system you can host yourself. It covers to-dos, milestones, [goals](/using-leantime/goals/), docs, ideas, time tracking and reports. Plugins from the [Leantime Marketplace](https://marketplace.leantime.io/) add more. [Leantime Cloud](https://leantime.io/pricing/) runs everything for you.

This page lists what's included where. Then it answers the "Can Leantime…?" questions people ask most, each with a link to the how-to.

## What makes Leantime different?

Most project tools manage tasks. Leantime also keeps in view why the work matters:

- **The why stays next to the work.** Goals and milestones (and, with plugins, strategies and programs) connect to the to-dos that move them forward. You see what your work is for and how far it has come.
- **Built for how people actually work.** Leantime is designed with cognitive accessibility in mind, including for people with ADHD.
- **Project management without the jargon.** Proven practices like Kanban, Scrum and Lean are built in as simple steps. You don't need training to use them.
- **A shared plan for you and your AI agents.** Agents take work from it and report back into it. See [How Leantime works with your AI agents](/ai/agents/). AI is optional. Leantime works fully without it.

To set this up for your team, see [How should I organize my work?](/getting-started/organize-your-work/)

## Which edition is right for me?

There are three ways to run Leantime: the free open source version on your own server, the open source version with plugins, and Leantime Cloud, hosted by us. [Compare Leantime: self-hosted, with plugins, or Cloud](/getting-started/compare-open-source-and-cloud/) shows what each includes, what it costs and how to try the plugins in a Cloud trial.

Not sure yet? Install the open source edition with [Docker](/installation/docker/) in about 10 minutes, or start a [Cloud trial](https://accounts.leantime.io/accounts/register). You can move a self-hosted instance to Cloud later.

## Feature overview

"Core" means it's included in the free open source edition. "Plugin" means you add it from the marketplace on a self-hosted instance. For prices and a side-by-side view of every edition, see [Compare Leantime: self-hosted, with plugins, or Cloud](/getting-started/compare-open-source-and-cloud/).

Trying Leantime Cloud? The marketplace plugins are switched on there, so a Cloud workspace shows more than the open source edition has on its own. The exception is Advanced Authentication, which is for self-hosted servers. The **Open source** column below tells you which features are core and which come from a plugin.

### Plan and do the work

| Feature | Open source | Cloud |
|---|---|---|
| To-dos with Kanban, table and list views, subtasks and collaborators | Core | Yes |
| Milestones on a timeline (Gantt), with dependencies between milestones | Core | Yes |
| Sprints and backlog | Core | Yes |
| Goals and goal tracking | Core | Yes |
| [Weekly hours and employment type](/using-leantime/user-management/#how-do-i-set-how-many-hours-someone-works) on each person, for planning their time | Core | Yes |
| Ideas board, Retrospectives, and Blueprints (Lean Canvas, SWOT, [Logic Model](/blueprints/logic-model/) and more) | Core | Yes |
| Docs (project wiki) | Core | Yes |
| Reports (project status, burndown, cumulative flow) | Core | Yes |
| My Work dashboard and My Calendar | Core | Yes |
| [Recurring Tasks](https://marketplace.leantime.io/product/recurring-tasks/): repeat to-dos daily, weekly, monthly or yearly | Plugin | Yes |
| [Custom Fields](https://marketplace.leantime.io/product/leantime-customfields/): add your own fields to to-dos | Plugin | Yes |
| [Whiteboards](https://marketplace.leantime.io/product/leantime-whiteboards/): mind maps, sketches and wireframes | Plugin | Yes |
| [Notes](https://marketplace.leantime.io/product/leantime-notes/): private notes on your dashboard | Plugin | Yes |
| [Pomodoro Timer](https://marketplace.leantime.io/product/leantime-pomodoro/): focus sessions with breaks | Plugin | Yes |
| [Daily Intentions](/plugins/daily-intentions/): plan when you'll start a to-do and what the first step is | No, Leantime Cloud only | Yes |
| [Programs](/plugins/programs/): coordinate several projects as one program, and plan its people's hours, budget and partners | Plugin | Yes |
| [Strategy Pro](/plugins/strategy-pro/): connect projects to long-term strategy, with a Logic Model built from your work and a report for funders | Plugin | Yes |

### Time and calendars

| Feature | Open source | Cloud |
|---|---|---|
| Timers, timesheets, billable work types, invoiced and paid flags, CSV export | Core | Yes |
| Calendar feed (iCal) to subscribe from Google, Outlook or Apple Calendar | Core | Yes |
| Show an external iCal calendar inside Leantime (read-only) | Core | Yes |
| [CalDAV Calendar Sync](/plugins/caldav/): two-way sync with Nextcloud, ownCloud, Baikal, Radicale, Apple Calendar and Thunderbird | Free plugin | Yes |

### Sign-in and security

| Feature | Open source | Cloud |
|---|---|---|
| Six roles: Read Only, Commenter, Editor, Company Manager, Administrator, Owner | Core | Yes |
| Clients with access to their own projects | Core | Yes |
| Two-factor authentication (authenticator apps) | Core | Yes |
| Single sign-on with OpenID Connect (Keycloak, Authentik, Entra ID and others) | Core | No |
| LDAP and Active Directory | Core | No |
| [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/): SAML, ready-made sign-in with Google, Microsoft, GitHub, Okta and more, and signing in from the Leantime Mobile app | Plugin | No |

### Connect other tools

| Feature | Open source | Cloud |
|---|---|---|
| Project updates to Slack, Discord, Mattermost, Telegram and Zulip | Core | Yes |
| Personal webhook: your notifications as JSON to your own URL | Core | Yes |
| JSON-RPC API with API keys and personal access tokens | Core | Yes |
| CSV import of to-dos, projects, users, ideas, goals and milestones | Core | Yes |
| [MCP Server](https://marketplace.leantime.io/product/mcp-server/): let Claude, Cursor, VS Code and other AI assistants work in Leantime | Plugin | Yes |

### On your phone

| Feature | Open source | Cloud |
|---|---|---|
| [Leantime Mobile](#is-there-a-leantime-mobile-app) for [iPhone](https://apps.apple.com/app/leantime-mobile/id6773767264) and [Android](https://play.google.com/store/apps/details?id=io.leantime.mobile) | Needs the [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin: without it, you can't sign in from the app | Yes |

The app is the personal side of your workspace:

- **Today:** what's due, what's on your radar and a few quick wins, so you can pick your one thing.
- **Plan tomorrow:** a short list for the next day, so the morning starts with a decision already made.
- **Now:** a focus timer that logs the time to your timesheet.
- **Tasks:** browse, add, update and check off to-dos.
- **Notes:** capture a thought and keep it with your projects. On a self-hosted server, this also needs the [Notes](https://marketplace.leantime.io/product/leantime-notes/) plugin.
- Your calendar, timesheet, progress and notifications.
- **Phone notifications** when someone assigns you a to-do, mentions you or comments on your work. On a self-hosted server, an administrator [turns them on](/installation/mobile-app-setup/#how-do-i-turn-on-phone-notifications) first.

### AI

| Feature | Open source | Cloud |
|---|---|---|
| AI features (L.E.O.): to-do prioritization, task breakdown, status updates and reports | No, Leantime Cloud only | Yes |

### Hosting and administration

| Feature | Open source | Cloud |
|---|---|---|
| MySQL, MariaDB or PostgreSQL | Core | Managed for you |
| Docker image for amd64 and ARM | Core | Managed for you |
| S3-compatible file storage and Redis | Core | Managed for you |
| 44 languages, light and dark mode, color schemes, Atkinson Hyperlegible font | Core | Yes |
| Your logo and colors | Core | Yes |

## Can Leantime…?

### Hosting and setup

#### Is Leantime free?

Yes. The open source edition is free to download, use and host under the AGPLv3 license. There are no limits on users, projects or to-dos. Plugins and Leantime Cloud are paid.

#### Can Leantime run in Docker?

Yes. The official image `leantime/leantime` runs on amd64 and ARM. See [Install Leantime with Docker](/installation/docker/).

#### Does Leantime work with MariaDB?

Yes, MariaDB 10.6 or later. See [System requirements](/installation/system-requirements/).

#### Does Leantime work with PostgreSQL?

Yes, since Leantime 3.7. Set `LEAN_DB_DEFAULT_CONNECTION = 'pgsql'` before you install. See [Using PostgreSQL](/installation/system-requirements/#using-postgresql) and [Which setups does Leantime test?](/installation/system-requirements/#which-setups-does-leantime-test)

#### Can Leantime run on Windows or IIS?

Yes. Docker Desktop on Windows works. For IIS, Leantime ships URL Rewrite rules in `public/web.config`. Point the site at the `public` folder.

#### Can Leantime run on a Synology NAS or Raspberry Pi?

Yes. See [Synology NAS](/installation/synology/) and [Other installation methods](/installation/other-methods/).

#### Can Leantime store files in S3?

Yes, in Amazon S3 or any S3-compatible storage such as DigitalOcean Spaces or MinIO. See [S3 file storage](/installation/configuration/#s3-file-storage).

#### Can I move from self-hosted Leantime to Leantime Cloud?

Yes. Send us your database, and we move it into Leantime Cloud for you. There's a small fee. Write to support@leantime.io to ask about it (see [Export your data](/using-leantime/export-data/#can-i-move-from-my-own-server-to-leantime-cloud)).

#### Can I move from Leantime Cloud to my own server?

Yes. Write to support@leantime.io. We export your workspace's data so you can bring it into your own Leantime. There's a small fee (see [Export your data](/using-leantime/export-data/#can-i-move-from-leantime-cloud-to-my-own-server)).

### Planning and to-dos

#### Can Leantime remind me when something is due?

Yes, from Leantime 3.17. Each person gets a morning summary in the bell, by email and on their phone. It lists their to-dos due soon and milestones ending. Project managers also see projects ending. Each to-do's **Remind me** chooses how often it shows up. See [Reminders and the morning summary](/using-leantime/reminders/).

#### Can a to-do have more than one person assigned?

Yes. A to-do has one assignee, who owns it. It can also have any number of collaborators. Collaborators are notified and see the to-do in their work.

#### Does Leantime have subtasks?

Yes. Open a to-do and add subtasks. Each has its own status, assignee and dates.

#### Can I set dependencies between to-dos?

Between milestones, yes: the timeline (Gantt) shows when one milestone depends on another. Dependencies between individual to-dos aren't available.

#### Can I move a to-do to another project?

Yes. Open the to-do's menu and choose **Move To-Do**. You need edit rights in both projects.

#### Does Leantime have Kanban swimlanes?

Yes. On the [Kanban](/knowledge-base/kanban/) board, click **Group By** and choose assignee, milestone, sprint, priority, due date and more to get swimlanes. See [Kanban swimlanes](/using-leantime/swimlanes/).

#### Does Leantime have a Gantt chart?

Yes. **Milestones** shows your milestones on a timeline. You can show their to-dos too. See [Milestones](/using-leantime/roadmap-planning/).

#### Can I create recurring to-dos?

Yes, with the [Recurring Tasks](https://marketplace.leantime.io/product/recurring-tasks/) plugin. It creates to-dos daily, weekly, monthly or yearly, for example for stand-ups or monthly reviews. See [How do I make a to-do repeat?](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)

#### Can I add custom fields to to-dos?

Yes, with the [Custom Fields](https://marketplace.leantime.io/product/leantime-customfields/) plugin: text, numbers, a choice from a list, checkboxes, radio buttons and on/off. See [Custom Fields](/using-leantime/custom-fields/).

#### Does Leantime have a wiki?

Yes. Every project has **Docs** for project knowledge.

#### Does Leantime have whiteboards?

Yes, with the [Whiteboards](https://marketplace.leantime.io/product/leantime-whiteboards/) plugin. See [Whiteboards](/using-leantime/whiteboards/).

#### Can I manage several projects together?

Yes. **My Work** shows your to-dos across all projects. To run several projects as one program, use the [Programs](/plugins/programs/) plugin. It puts their to-dos on one board and their milestones on one timeline.

#### Can Leantime plan people's time across projects?

Yes. Give each person their **Weekly hours** on their profile in **User Management** (see [How do I set how many hours someone works?](/using-leantime/user-management/#how-do-i-set-how-many-hours-someone-works)). With the [Programs](/plugins/programs/) plugin, a program's **Resources** page books those hours on each project and flags anyone booked past them. See [How do I plan people's time with Resources?](/using-leantime/programs/#how-do-i-plan-peoples-time-with-resources)

#### Can Leantime track a grant or program budget?

Yes, with the [Programs](/plugins/programs/) plugin. The **Budget** tab on a program's **Resources** page has a line for each cost, with what's budgeted and what's spent. Lines that are almost used up are flagged. You enter the amounts yourself. Leantime isn't accounting software. See [How do I track the program's budget?](/using-leantime/programs/#how-do-i-track-the-programs-budget)

#### Can Leantime make a logic model?

Yes. Every project has a [Logic Model](/blueprints/logic-model/) board for inputs, activities, outputs, outcomes and impact. With the [Strategy Pro](/plugins/strategy-pro/) plugin, a strategy's Logic Model is built from your programs, milestones and goals. It can also turn into new work.

#### Can I search across all my projects?

Yes. Use the search box at the top of every page, or **⌘K** / **Ctrl+K**. It finds to-dos, projects, docs, ideas, goals, Blueprint cards, comments and files in every project you can see. You can filter by project, dates and your own work. See [Search](/using-leantime/search/).

### Time and calendars

#### Does Leantime have time tracking?

Yes. Start a timer from any to-do or log hours in **Timesheets**. Mark time as billable, invoiced and paid, and export it to CSV. See [Time tracking](/using-leantime/timesheets/).

#### Can I see Leantime in Google Calendar, Outlook or Apple Calendar?

Yes. In **My Calendar**, open **Integrate Calendar**, create your iCal URL and subscribe to it in your calendar app. For two-way sync with Nextcloud, Apple Calendar or Thunderbird, use the free [CalDAV Calendar Sync](/plugins/caldav/) plugin.

### Sign-in and security

#### Does Leantime support single sign-on (SSO)?

Yes, on self-hosted Leantime. OpenID Connect and LDAP / Active Directory are built in (see [Authentication](/installation/authentication-configuration/)). They aren't available on Leantime Cloud. The [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin adds SAML and ready-made sign-in with Google, Microsoft, GitHub, Okta and more (see [Advanced Auth](/plugins/advanced-authentication/)).

#### Does Leantime have two-factor authentication?

Yes. Each user can turn it on in **My Profile** with an authenticator app. See [How do I turn on two-factor authentication?](/using-leantime/account-settings/#how-do-i-turn-on-two-factor-authentication)

#### Which roles does Leantime have?

Read Only, Commenter, Editor, Company Manager, Administrator and Owner. Clients can be limited to their own projects. See [User management](/using-leantime/user-management/).

#### Can an administrator reset a user's password?

Not directly. Users reset their own password with **Forgot password**. It sends an email, so [set up email](/installation/email-configuration/) first.

### Integrations and data

#### Does Leantime integrate with Slack, Discord or Mattermost?

Yes, and with Telegram and Zulip. Each project can post updates to a channel. See [Project integrations](/using-leantime/integrations/). Microsoft Teams isn't supported.

#### Does Leantime integrate with GitHub or GitLab?

Not for code or issues. You can let people sign in with their GitHub or GitLab account using the [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin.

#### Does Leantime have webhooks?

Yes. Each user can send their notifications to their own HTTPS address under **My Profile → Webhooks**. Leantime sends a JSON POST request for each notification.

#### Does Leantime have an API?

Yes, a JSON-RPC API with API keys and personal access tokens. See [Use the Leantime API](/api/usage/).

#### Can I import from Jira, Trello or Asana?

Yes. Export your work from the other tool. Then in Leantime open **Integrations** (administrators only) and choose **CSV & Excel Import**. Leantime recognises exports from Jira, Trello, Asana, ClickUp, monday.com, Microsoft Planner and Microsoft To Do, and matches the columns for you. Any other CSV or Excel file works too. You can import to-dos, projects, users, ideas, goals and milestones. See [Import into Leantime](/using-leantime/import-csv/), [Move from Jira](/using-leantime/move-from-jira/) and [Move from Trello](/using-leantime/move-from-trello/).

#### Can I export my data?

Yes. To-do lists and timesheets export to CSV. Blueprint boards export to XML. Reports print to PDF from your browser (see [Export your data](/using-leantime/export-data/)). For a full copy of a self-hosted instance, [back up](/installation/backup-restore/) both the database and the uploaded files (`userfiles/` and `public/userfiles/`).

#### Does Leantime have an activity log?

Each to-do has a **History** tab. Docs show who changed what. There's no company-wide audit log.

### AI

#### Can I use Leantime with Claude, ChatGPT, Cursor or VS Code?

Yes, with the [MCP Server](https://marketplace.leantime.io/product/mcp-server/) plugin. It's included on Leantime Cloud. Your AI assistant can then find, create and update to-dos, log time and more, with your permissions. See [MCP server](/installation/leantime-mcp/).

#### Do I have to use AI?

No. Leantime works fully without AI, and the open source edition has no AI built in. Connecting an assistant is your choice.

#### Does Leantime have built-in AI?

Yes, in Leantime Cloud: to-do prioritization, task breakdown, status updates and status reports. These aren't part of the open source edition.

### Mobile

#### Is there a Leantime mobile app?

Yes. Leantime Mobile is available for [iPhone](https://apps.apple.com/app/leantime-mobile/id6773767264) and [Android](https://play.google.com/store/apps/details?id=io.leantime.mobile). It signs in to a workspace you already have:

- **Leantime Cloud:** enter your workspace name (as in yourteam.leantime.io). Everything in the app works.
- **Self-hosted:** your server needs the [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin. Without it, you can't sign in from the app at all. Notes in the app also needs the [Notes](https://marketplace.leantime.io/product/leantime-notes/) plugin.

It's the personal side of your workspace. **Today** shows what's worth your attention. **Plan tomorrow** sets a short list for the next day. **Now** is a focus timer that logs your time. **Tasks** and **Notes** keep your to-dos and thoughts with your projects. You also get your calendar, timesheet, progress and notifications.

To look around before you connect, tap **Explore the demo** on the app's first screen. It opens a sample workspace. You don't need an account or a server. In the EU with an iPhone? The App Store version is coming soon. For now, get the app through TestFlight, Apple's app for early versions: install TestFlight from the App Store, then open the [TestFlight beta](https://testflight.apple.com/join/nHF3AGwx) link on your iPhone. See [Leantime on your phone](/using-leantime/mobile-app/) for setup, sign-in and troubleshooting.

### Accessibility

#### Is Leantime accessible for people with ADHD, dyslexia or low vision?

Leantime is designed for neurodivergent people. It has light and dark mode, color schemes, and the Atkinson Hyperlegible font for readers with low vision. Each user chooses these in **My Profile → Theme** (see [How do I change how Leantime looks?](/using-leantime/account-settings/#how-do-i-change-how-leantime-looks)).

#### Which languages does Leantime support?

44 languages. Each user picks theirs in **My Profile → Settings** (see [How do I change my language, date format or time zone?](/using-leantime/account-settings/#how-do-i-change-my-language-date-format-or-time-zone)).
