---
title: API reference
footer: false
---

# API reference

To create a key and make your first call, see [Use the Leantime API](api/usage.md).

Each section below is an area of Leantime. An area has one or more services: groups of related methods. Click a service to see its methods and their parameters.

Call a method as `leantime.rpc.{area}.{service}.{method}`, for example `leantime.rpc.Tickets.TicketHistory.getTicketHistory`. When the service has the same name as the area, leave it out: `leantime.rpc.Tickets.getTicket`.

The area and service can start with a small or a capital letter: `leantime.rpc.tickets.getTicket` works too. Write the rest as this reference shows it.


## `leantime.rpc.Api`

These services have no page of their own yet, so their methods are listed here.

| Available Services | Description |
|---    |---          |
| `Config` | `getSystemInfo()`: your Leantime version and the plugins that are on. Call it first to check which plugin methods you can use.|
| `Api` | Manage API keys: `getAPIKeys()`, `getApiKeyFormValues(id)`, `getProjectRelationIds(id)`, `createApiKeyWithProjects(values, projects)`, `updateApiKey(id, postValues, projects)` and `deleteApiKey(id)`. Needs a role that can manage API keys (Administrator or Owner). The service's other methods, like `setMainMenuState` or `generateFormToken`, are for Leantime's own screens.|
| `I18n` | `buildJsDictionary()`: the text of Leantime's screens in the caller's language, as JavaScript. Leantime's own pages use it.|

## `leantime.rpc.Auth`

These services have no page of their own yet, so their methods are listed here.

| Available Services | Description |
|---    |---          |
| `AccessToken` | `revokeCurrentToken()`: deletes the personal access token you sent with this call, so it stops working. Use it when someone signs out of your app. Returns `false` when the call didn't use a token.|
| `Auth` | `resetPassword(password, passwordConfirm, hash)`, `resolveSafeRedirect(redirect)`, `shouldHideLoginForm()` and `getLoginInputPlaceholder()`. These are for Leantime's own sign-in and password reset screens.|

## `leantime.rpc.Blueprints`


| Available Services | Description |
|---    |---          |
| [Blueprints](api/classes/Leantime/Domain/Blueprints/Services/Blueprints.md) | Blueprint boards, like SWOT or Lean Canvas: change a card, import a board, see a board's progress, and find the board changed last.|
| [BlueprintsExport](api/classes/Leantime/Domain/Blueprints/Services/BlueprintsExport.md) | Export a blueprint board as an XML file.|

## `leantime.rpc.Calendar`


| Available Services | Description |
|---    |---          |
| [Calendar](api/classes/Leantime/Domain/Calendar/Services/Calendar.md) | Your calendar: your events, the outside calendars you subscribe to, and the link to your iCal feed.|

## `leantime.rpc.Canvas`


| Available Services | Description |
|---    |---          |
| [Canvas](api/classes/Leantime/Domain/Canvas/Services/Canvas.md) | Older names for three Blueprints methods. It will be removed, so use Blueprints instead.|

## `leantime.rpc.Clients`


| Available Services | Description |
|---    |---          |
| [Clients](api/classes/Leantime/Domain/Clients/Services/Clients.md) | Clients: create, change and delete them, and list their users and projects.|

## `leantime.rpc.Comments`


| Available Services | Description |
|---    |---          |
| [Comments](api/classes/Leantime/Domain/Comments/Services/Comments.md) | Comments on to-dos, projects and other items: read, add, edit and delete them, get new ones since a given time, and add or remove reactions.|

## `leantime.rpc.Connector`

This service has no page of its own yet, so its methods are listed here.

| Available Services | Description |
|---    |---          |
| `Integrations` | The import connections Leantime keeps while someone imports data, for example from a CSV file: `get(id)`, `create(object)`, `patch(id, params)`, `getAvailableEntities()` (what you can import into, like to-dos or projects) and `getEntityFields(entity)` (the fields of one of those). Needs the Administrator or Owner role. `getAll`, `delete` and `updateTicket` don't do anything yet. The other methods are steps of Leantime's own import screens.|

## `leantime.rpc.CsvImport`

This service has no page of its own yet.

| Available Services | Description |
|---    |---          |
| `CsvImport` | `processUpload(file)` reads an uploaded CSV file for Leantime's import screen. It needs a file upload, so you can't call it with a JSON request.|

## `leantime.rpc.Dashboard`


| Available Services | Description |
|---    |---          |
| [Dashboard](api/classes/Leantime/Domain/Dashboard/Services/Dashboard.md) | The project dashboard: the comments and replies on a project, and whether you marked the project as a favorite.|

## `leantime.rpc.Files`


| Available Services | Description |
|---    |---          |
| [Files](api/classes/Leantime/Domain/Files/Services/Files.md) | Files on to-dos, projects and other items: list, upload and delete them, and get one file you can see.|

## `leantime.rpc.Goalcanvas`


| Available Services | Description |
|---    |---          |
| [Goalcanvas](api/classes/Leantime/Domain/Goalcanvas/Services/Goalcanvas.md) | Goals and goal boards: create and change them, link goals to milestones, and see how a goal's child goals add up.|

## `leantime.rpc.Ideas`


| Available Services | Description |
|---    |---          |
| [Ideas](api/classes/Leantime/Domain/Ideas/Services/Ideas.md) | Idea boards and ideas: create, change, sort and delete them, change their status, and comment on them.|

## `leantime.rpc.Modulemanager`

This service has no page of its own yet, so its methods are listed here.

| Available Services | Description |
|---    |---          |
| `Modulemanager` | The parts of Leantime that can be switched on or off in a project. `getProjectModules(projectId)` lists them and whether each is on. `saveProjectModules(projectId, modules)` switches them, for example `{"wiki": false}`. Modules you leave out stay as they are. Saving needs the Company Manager role or higher. The module IDs are `goalcanvas`, `ideas`, `blueprints`, `wiki`, `files`, `reports` and `timesheets`, plus any a plugin adds.|

## `leantime.rpc.Notifications`


| Available Services | Description |
|---    |---          |
| [Messengers](api/classes/Leantime/Domain/Notifications/Services/Messengers.md) | Sends project notifications to the chat webhooks a project has set up (Slack, Mattermost, Zulip, Discord, Telegram).|
| [News](api/classes/Leantime/Domain/Notifications/Services/News.md) | The Leantime news feed.|
| [Notifications](api/classes/Leantime/Domain/Notifications/Services/Notifications.md) | Your notifications: your inbox and unread count, marking them read or unread, and adding or removing a phone for push notifications.|

## `leantime.rpc.Oauth`


| Available Services | Description |
|---    |---          |
| [ConnectedApps](api/classes/Leantime/Domain/Oauth/Services/ConnectedApps.md) | The apps, like Claude or ChatGPT, that you connected to your Leantime account, and disconnecting them.|


## `leantime.rpc.Plugins`


| Available Services | Description |
|---    |---          |
| [Plugins](api/classes/Leantime/Domain/Plugins/Services/Plugins.md) | Plugins: list them, install, turn on, turn off, update and remove them, and switch automatic updates on or off.|

## `leantime.rpc.Projects`


| Available Services | Description |
|---    |---          |
| [Projects](api/classes/Leantime/Domain/Projects/Services/Projects.md) | Projects: create, read, change, copy and delete them, add and remove people, and set up a project's chat webhooks.|


## `leantime.rpc.Reactions`


| Available Services | Description |
|---    |---          |
| [Reactions](api/classes/Leantime/Domain/Reactions/Services/Reactions.md) | Reactions on comments and other items: add, remove and list them.|

## `leantime.rpc.Reminders`


| Available Services | Description |
|---    |---          |
| [Reminders](api/classes/Leantime/Domain/Reminders/Services/Reminders.md) | Your own reminders: your morning summary as data, your reminder settings, and the reminders on one to-do. Each method works only for the person calling, and the to-do methods check that you can see the to-do.|

## `leantime.rpc.Reports`


| Available Services | Description |
|---    |---          |
| [ReportEngine](api/classes/Leantime/Domain/Reports/Services/ReportEngine.md) | Report data for one or more projects over a period: milestones, goals, status updates, summaries and time spent.|
| [Reports](api/classes/Leantime/Domain/Reports/Services/Reports.md) | A project's report: the sprint burndown, the saved history of its to-do numbers, and the numbers right now.|

## `leantime.rpc.Search`


| Available Services | Description |
|---    |---          |
| [Search](api/classes/Leantime/Domain/Search/Services/Search.md) | Search across projects, to-dos and other items: a quick search with the top results of each kind, and a full search, page by page, for one kind.|

## `leantime.rpc.Setting`


| Available Services | Description |
|---    |---          |
| [Setting](api/classes/Leantime/Domain/Setting/Services/Setting.md) | Company settings: read and save them, get your company's ID, and read or rename the labels a project uses.|

## `leantime.rpc.Sprints`


| Available Services | Description |
|---    |---          |
| [Sprints](api/classes/Leantime/Domain/Sprints/Services/Sprints.md) | Sprints: create, change and delete them, find the current and upcoming sprints, and get burndown and cumulative chart data.|

## `leantime.rpc.Tags`


| Available Services | Description |
|---    |---          |
| [Tags](api/classes/Leantime/Domain/Tags/Services/Tags.md) | The tags already used in a project, as suggestions while someone types.|

## `leantime.rpc.Tickets`


| Available Services | Description |
|---    |---          |
| [OneThing](api/classes/Leantime/Domain/Tickets/Services/OneThing.md) | "Your one thing": the one to-do a person picks as the thing that matters most on a given day.|
| [Planning](api/classes/Leantime/Domain/Tickets/Services/Planning.md) | Plans a to-do for a day: the day someone chose to work on it, which they can move any time.|
| [Suggestions](api/classes/Leantime/Domain/Tickets/Services/Suggestions.md) | Suggestions for what to work on, from your own open to-dos: "Tasks to consider" and "Quick wins".|
| [TicketHistory](api/classes/Leantime/Domain/Tickets/Services/TicketHistory.md) | The change history of a to-do: which fields changed, when, and who changed them.|
| [Tickets](api/classes/Leantime/Domain/Tickets/Services/Tickets.md) | To-dos, subtasks and milestones: create, read, change, move, close and delete them, list them with filters, and read the status, priority, effort and type labels.|

## `leantime.rpc.Timesheets`


| Available Services | Description |
|---    |---          |
| [Timesheets](api/classes/Leantime/Domain/Timesheets/Services/Timesheets.md) | Time tracking: start and stop the timer, log, change and delete time, and read timesheets.|


## `leantime.rpc.Users`


| Available Services | Description |
|---    |---          |
| [Users](api/classes/Leantime/Domain/Users/Services/Users.md) | People: list, find, invite, add, change and delete users, and change your own profile, password and notification settings.|

## `leantime.rpc.Widgets`


| Available Services | Description |
|---    |---          |
| [Dashboard](api/classes/Leantime/Domain/Widgets/Services/Dashboard.md) | Data for the widgets on your home page, mainly the to-do widget: your to-dos, their order, and adding to-dos and subtasks.|
| [Widgets](api/classes/Leantime/Domain/Widgets/Services/Widgets.md) | The widgets on your home page: which ones exist, which are on, and where they sit.|

## `leantime.rpc.Wiki`


| Available Services | Description |
|---    |---          |
| [Wiki](api/classes/Leantime/Domain/Wiki/Services/Wiki.md) | Docs and their articles: create, read, change and delete them, and see an article's activity.|

## What isn't listed

The Help and Install areas have methods too, but only Leantime's own screens use them: the first-login steps and the installer. They aren't useful to an integration, so they aren't listed.

---
> The service pages are generated from source code comments on 2026-11-23 using [phpDocumentor](http://www.phpdoc.org/)
