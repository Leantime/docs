---
title: "Mobile app features by Leantime version"
description: "Which Leantime mobile app features work on your self-hosted Leantime: sign-in, planning, reminders, phone notifications and notes, version by version."
head:
  - tag: title
    content: "Leantime mobile app: what works on your Leantime version"
glance:
  minutes: 5
  level: "Some experience"
  needs:
    - "Your server's Leantime version. In the app it's under **You → Settings → About**."
  result: "You know which app features your server has, and which Leantime update adds the rest."
---

This page is for people who use the [Leantime mobile app](/using-leantime/mobile-app/) with a self-hosted Leantime. Leantime Cloud is always up to date, so everything works there.

## What works on my Leantime version?

Leantime 3.18 and later have every feature. The best choice is 3.19.1 or later, because dates and phone notifications work better there (see [what each version adds](#which-leantime-update-adds-the-most)). With 3.17, almost everything works. With 3.10.2 to 3.16, the everyday parts work. The app leaves out or changes the parts in the tables below.

- **Find your version** in the app under **You → Settings → About**. Below 3.17 it also says "Some features need Leantime 3.17 or newer. Your Leantime admin can update it."
- **Your server needs the Advanced Authentication plugin** before the app can sign in. See [Which plugin versions do I need?](#which-plugin-versions-do-i-need)
- **"App update"** in the last column means the feature came after app version 1.1.0. It came as a download inside the app. To get it, open the app and close it fully. Then open it again.

## Which sign-in options need a newer Leantime?

Email and password work on every version from 3.10.2, also with a two-factor code. Company logins (SSO) need more.

| Feature | Needs Leantime | Plugin | On an older version | Came with |
|---|---|---|---|---|
| Connecting at all | 3.9.5. In practice 3.10.2, because the plugin needs it | Advanced Authentication | The app stops before sign-in: "This Leantime instance is on version *your version*, but the mobile app requires at least 3.9.5. Ask your admin to update." | App 1.1.0 |
| **Sign in with SSO** (your own OpenID Connect provider) | 3.10.2 | Advanced Authentication | Sign in with email and password. | App 1.1.0 |
| **Sign in with SSO** when Leantime runs in a folder, like `example.com/leantime` | 3.15.1 | Advanced Authentication | The button opens a page that doesn't exist. Sign in with email and password. | App 1.1.0 |
| Google, Microsoft, GitHub and similar buttons, also in a folder | 3.10.2 | Advanced Authentication 1.4.0 or newer | With an older plugin there are no buttons. Sign in with email and password. | App 1.1.0 |
| SSO when your account also uses a two-factor code. From 3.19.1 with Advanced Authentication 1.6.1, the app doesn't ask for Leantime's code after a company login. | 3.13.0 | As in the rows above | Sign in with email, password and your code. The Google, Microsoft and similar buttons say: "This account uses a sign-in code. Sign in with your email and password instead, or ask your admin to update Leantime." | App 1.1.0 |
| Deactivating a person signs them out of the app | 3.15.1 | – | The person stays signed in. From 3.15.1 they see "Session Expired": "Your session has expired. Please sign in again." | App 1.1.0 |

## Which planning features need a newer Leantime?

Planning a to-do for a day without changing its due date needs 3.17. On older versions, your one thing and Plan Tomorrow change due dates instead.

| Feature | Needs Leantime | Plugin | On an older version | Came with |
|---|---|---|---|---|
| Choose your one thing (today's must-do) | 3.10.2 | – | It works. On 3.16 and older the to-do **becomes due today**, unless it already is or it has a set time. | App update |
| Your one thing keeps its due date | 3.17 | – | See the row above. | App update |
| Your one thing on your other phones too | 3.17 | – | It stays on the phone you chose it on. | App update |
| Your one thing on the web | 3.17 | Weekly Planner 1.0.0 or newer | It doesn't show on the web. | App update |
| Plan Tomorrow keeps due dates | 3.17 | – | It works. On 3.16 and older the to-dos you pick **become due tomorrow**. The app says so first: "Pick a few tasks to work on tomorrow. Their due date will change to tomorrow." | App 1.1.0. Keeping due dates came with an app update |
| Plan a to-do for a day (**Planned** on the to-do) | 3.17 | Weekly Planner, to see the day there too | The row is there, but nothing is saved: "Planning needs a newer Leantime version on your server." | App update |
| **See everything coming up** | 3.17 | – | The link is hidden. | App update |
| **Done Today** counts only your own work, on your own day | 3.18 | – | It can also list to-dos a teammate finished when you were a collaborator. Work you finish late in your day can land on another day. The same goes for **This week** and **This month** in Progress. | App 1.1.0 |

## Which reminders and notifications need a newer Leantime?

Phone notifications need 3.13 or later. Use 3.16 or later, so people only get what involves them. An administrator also has to [turn phone notifications on](/installation/mobile-app-setup/#how-do-i-turn-on-phone-notifications).

| Feature | Needs Leantime | Plugin | On an older version | Came with |
|---|---|---|---|---|
| Phone notifications | 3.13.0. **3.16 or newer is better** | Advanced Authentication | Before 3.13, none arrive. On 3.13 to 3.15 you get one for every change in your projects, unless you choose **My work** or **Muted**. From 3.16 you get only what involves you. | App update |
| The app tells you when your server doesn't send phone notifications | Any | Advanced Authentication 1.5.0 or newer | With an older plugin, the app can say "On for this phone" when nothing will arrive. With 1.5.0 it says: "Your server doesn't send phone notifications yet. Ask your admin to turn them on." | App update |
| **Reply**, **Mark done** and **Start timer** on a notification | 3.13.0 | As for phone notifications | No notifications, so no buttons. | App update |
| Turn phone notifications off for all your phones at once, in your profile on the web | 3.13.0 | – | Turn them off on each phone. | App update. The app then says "Turned off for your account" |
| "Assigned to you" in the inbox | 3.13.0 | – | You don't get one. | App 1.1.0 |
| Comments on your own work when a project is set to **My work** | 3.16 | – | They don't reach you, unless you're mentioned or a collaborator. | App 1.1.0 |
| "Added you to a project" | 3.16 | – | You don't get one. | App update, for opening the project in the app |
| Morning summary from Leantime, on the phone, by email and in the inbox | 3.17, with Leantime's [scheduled jobs](/installation/scheduled-jobs-and-redis/) running | For the phone part, as for phone notifications | The phone gives its own reminder instead: **Morning cue**, "A morning nudge to choose your one thing". | App update |
| Today's summary pinned at the top of the inbox | 3.17 | – | No summary. | App update |
| **Remind me** (how often one to-do reminds you) | 3.17 | – | The menu is hidden. | App update |
| A note when your phone and Leantime use different time zones | 3.17 | – | Hidden. | App update |
| The weekly summary opens **This week** in the app | 3.18 | – | No weekly summary is sent. | App update |

## Which project, docs and notes features need a newer Leantime?

Notes needs the Notes plugin. Everything else here works from 3.10.2, with small differences.

| Feature | Needs Leantime | Plugin | On an older version | Came with |
|---|---|---|---|---|
| Notes and notebooks | 3.10.2 | Notes. See [the plugin versions](#which-plugin-versions-do-i-need). | Without the plugin: "The Notes plugin isn't installed" and "Notes will be available with the Leantime Notes plugin. To find out if you'll have it, check with your workspace administrator." | App 1.1.0 |
| **Your Projects** loads in one step | 3.15.1 | – | The same screen, but it loads each project on its own, so it can be slower. | App 1.1.0 |
| Docs made from a template show in the list | 3.15.2 | – | Those pages are missing from the list. Other docs work. | App update |
| A clear message when time tracking is off for a project | 3.13.0 added the switch | – | Before 3.13 there's no switch, so time tracking is always on. From 3.13 the app says: "Time tracking is off for this project. An admin can turn it on. Your time is saved on this phone and will be sent after that." | App update, for this message |

## What works the same from 3.10.2 up?

These parts of the app work the same on every version from 3.10.2:

- **Sign-in:** email and password, with or without a two-factor code, also when Leantime runs in a folder.
- **Today:** the main to-do at the top, Quick Wins and the other lists.
- **Tasks:** lists, search and filters, details, due dates, status, priority, effort, milestones, people, tags, comments and comment reactions. Files open in your browser.
- **Projects:** **Your Projects**, stars, progress, the team, every open to-do and assigning people.
- **Docs:** reading pages, and who changed a page last. Pages made from a template need 3.15.2 (see above).
- **Calendar:** your events, to-dos and connected calendars. **Manage** opens Connect Calendar on the web.
- **Time:** the timer, the timesheet and time you log offline. The phone saves it and sends it later.
- **Progress:** now, **This week** by project and **This month** by project.
- **Inbox:** read, unread and mark all read.
- **Notification settings:** on or off, what you hear about, and each project's level.

These came as app updates: comment reactions, tags, project docs, This week and This month by project, and loading the calendar a month at a time. The rest is in app 1.1.0.

## What isn't in the app yet?

These aren't in the app on any Leantime version:

- SAML sign-in. Sign in with email and password if your account has one.
- Staying signed in to more than one workspace. To switch, sign out and connect to the other one.
- The list of subtasks inside a to-do. Subtasks assigned to you show in your own lists.
- Adding or changing calendar events and docs. Use Leantime on the web.
- A tablet layout.

## Which plugin versions do I need?

The app needs Advanced Authentication on every self-hosted server. Notes and the Weekly Planner are only for their own features.

| Plugin | Version | Works with Leantime |
|---|---|---|
| [Advanced Authentication](/plugins/advanced-authentication/) | 1.6.1 | 3.19.1 and up |
| | 1.6.0 | 3.18 and 3.19.0 |
| | 1.5.0 | 3.10.2 to 3.17 |
| [Notes](/plugins/notes/) | 1.6.0 and newer | 3.19 and up |
| | 1.5.0 | 3.13 to 3.18 |
| | 1.4.5 | 3.10.2 to 3.12 |
| [Weekly Planner](/plugins/weekly-planner/) | 1.0.2 and newer | 3.19 and up |
| | 1.0.0 | 3.17 and 3.18 |

When you add or update a plugin, Leantime asks for a version that fits your Leantime.

## Which Leantime update adds the most?

Update to the newest Leantime you can (see [Upgrade Leantime](/installation/upgrade-guide/)). If you have to pick, this is what each version adds to the app:

- **3.13:** the first version with phone notifications, and SSO with a two-factor code.
- **3.15.1:** SSO when Leantime runs in a folder. Deactivated people are signed out.
- **3.16:** phone notifications only for what involves you.
- **3.17:** planning without changing due dates, the morning summary, **Remind me** and **See everything coming up**.
- **3.18:** the weekly summary, and **Done Today** counts only your own work.
- **3.19:** phone notifications also work on servers first installed with 3.9 to 3.12.
- **3.19.1:** a date you pick in the app is always saved on that day, in every time zone. The app doesn't ask for Leantime's two-factor code after a company login (with Advanced Authentication 1.6.1).

This page is based on the app's code and each Leantime release. Not every older version was tried on a real server.

## Related

- [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/)
- [Leantime on your phone](/using-leantime/mobile-app/)
- [Everyday tasks in the app](/using-leantime/mobile-app-how-to/)
- [What's new in Leantime](/whats-new/)
