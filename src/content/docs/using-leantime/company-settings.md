---
title: "Company Settings"
description: "Set your Leantime company name, language, logo and notification defaults, create API keys, and see exactly what telemetry sends and how to turn it off."
head:
  - tag: title
    content: "Company Settings in Leantime: logo, defaults, API keys"
---

Company Settings holds what applies to your whole Leantime: its language and name, the logo, idle sign-out, defaults for notifications, phone notifications, usage statistics (telemetry) and API keys. Administrators and Owners can open it.

![Leantime's Company Settings, Details tab: language, company name, default email frequency and the logo upload](/_images/using-leantime/leantime-company-settings.webp)

## How do I open Company Settings?

Click **Company** at the top, then **Company Settings** under **Administration** in the left menu. You need the Administrator or Owner role.

**Company** has other pages too. Under **Management**: **All Timesheets**, **All Projects**, **All Clients** and [User Management](/using-leantime/user-management/). Under **Administration**: **Plugins** ([plugins](/installation/using-plugins/), called **Leantime Apps** on Leantime 3.18 or older) and [Integrations](/using-leantime/import-csv/) (for imports). Some plugins add their own, like [Custom Fields](/using-leantime/custom-fields/). [Advanced Authentication](/plugins/advanced-authentication/) adds an **Authentication Settings** tab here.

## What can I set on the Details tab?

The company's name and language, notification defaults and a few company-wide switches:

| Setting | What it does |
| --- | --- |
| **Language** | The language for everyone who hasn't chosen their own under **My Profile → Settings** |
| **Company Name** | Shown in the browser tab and in emails |
| **Default client** | New projects go under this client when none is picked. That includes projects an AI assistant or an import creates. Choose **None** for no client. Leantime 3.18 and later |
| **Help make Leantime better!** | Sends a daily usage summary to Leantime (see [Telemetry](#telemetry)) |
| **Email frequency** | The shortest wait between two update emails, for everyone. Each person can choose a longer wait, not a shorter one (see [Notifications](/using-leantime/notifications/)) |
| **Send morning summaries** (under **Reminders**, with its own **Save**) | Turns the daily morning summary and to-do reminders on or off for everyone. Leantime 3.17 and later (see [Reminders and the morning summary](/using-leantime/reminders/)) |
| **Sign out when idle** (under **Security**) | Signs people out of the web app after a time without activity. Off by default. Leantime 3.19 and later (see [How do I sign people out when they're idle?](#how-do-i-sign-people-out-when-theyre-idle)) |
| **Default notification types for new users** | Which kinds of changes people hear about until they save their own choice: Tasks & Milestones, Comments, Goals, Ideas, Project Updates, and Boards & Whiteboards |
| **Default notification level** | **All Activity** or **My Work Only**, for people who haven't chosen their own |
| **Mobile push notifications** | On your own server only: send notifications to the Leantime mobile app through Leantime's relay (see [Set up the mobile app](/installation/mobile-app-setup/#how-do-i-turn-on-phone-notifications)) |
| **Emoji suggestions** (under **Text editor**) | Typing **:** in the editor opens a list of emojis. Switch it off to stop that for everyone. Leantime 3.18 and later |

Click **Save** at the bottom. **Company Name** and **Language** both need a value, or the other settings aren't saved.

On your own server, the **Language** and **Company Name** saved here win over `LEAN_LANGUAGE` and `LEAN_SITENAME` in your `.env` file.

## How do I sign people out when they're idle?

Many security policies ask for this. It's on the **Details** tab, from Leantime 3.19:

1. **Find Security** on the **Details** tab.
2. **Choose a time under Sign out when idle:** 10, 15, 20 or 30 minutes, or 1, 2, 4 or 8 hours. **Off** keeps people signed in as before.
3. **Click Save** at the bottom.

![The Security section of Leantime's Company Settings: Sign out when idle, set to Off, signs people out of the web app after a time without activity](/_images/using-leantime/leantime-sign-out-when-idle.webp)

What people see:

- **A minute before,** a notice says they'll be signed out. **Stay signed in** keeps them in.
- **After the time is up,** Leantime signs them out. The sign-in page says why.

Moving the mouse, typing, tapping and opening a page all count as activity. A page left open on its own doesn't, even when parts of it refresh. Open tabs share one timer, so working in one tab keeps the others signed in.

It only applies to the web app. API keys and access tokens aren't affected, so AI assistants and other connections keep working. On your own server, `LEAN_SESSION_EXPIRATION` still applies too. Whichever is shorter signs people out first (see [How long do sign-ins last?](/installation/security-checklist/#how-long-do-sign-ins-last)).

## How do I change the logo?

1. **On the Details tab, click Select File** under **Upload a new logo (220px x 40px)** and choose an image.
2. **Crop it** to the frame.
3. **Click Save.**

The logo replaces the Leantime logo at the top left of every page. **Reset Logo** brings the Leantime logo back.

## Can I change the company colors?

Not on this page. Each person chooses their own theme and colors under **My Profile → Theme**.

On your own server, set your brand colors as `LEAN_PRIMARY_COLOR` and `LEAN_SECONDARY_COLOR` in your `.env` file (see [Configuration](/installation/configuration/)). People then find them as **Company Colors** under **Color Scheme** in their theme settings.

## How do I create an API key?

API keys let other tools work with your Leantime through its [API](/api/usage/). Each key acts as its own user, with a role and the projects it can reach.

1. **Open the API Keys tab** and click **Generate API Key**.
2. **Enter a Key Name**, so you'll know later what uses it.
3. **Choose a Role.** You can give a key your own role or a lower one. Read Only is enough for tools that only read.
4. **Under Project Access, tick the projects** the key can use.
5. **Click Save**, then **copy the key** that appears. It starts with `lt_`. This is the only time you see all of it.

![The New API Key dialog: name, a Read Only role, Active status, and access to one project](/_images/using-leantime/leantime-api-key-new.webp)

Each key shows on the tab with when it was created and last used. Its menu has **Edit Key** and **Delete Key**. **Edit Key** changes its role, projects or **Status** (set **Deactivated** to pause it).

API keys belong to the company. To connect a tool as yourself, with your own access, use a personal access token under **My Profile → Personal Access Tokens** instead.

## Telemetry

If **Help make Leantime better!** is on, your Leantime sends Leantime a usage summary once a day. The summary contains counts and version information. It doesn't contain names, email addresses, project titles or anything people wrote.

**What's in it:**

- **About your installation:** a random ID made for your installation (not linked to your company name), the date, the Leantime version, whether it's open source or Cloud, and the default language.
- **Counts:** users (all, and active in the last 7 and 30 days), projects (and how many are green, yellow, red or without a status), clients, strategies, programs, comments, milestones, to-dos, hours logged, ideas, research and retrospective boards, goals, docs and the cards on each kind of board, reactions on to-dos, and the date of the most recent sign-in.
- **About the server:** the web server and PHP version, the operating system, the database, cache, session and queue drivers, and whether it runs in Docker.
- **Plugins:** the names of the marketplace plugins you've installed, and how many other plugins you have.

**Where it goes:** to `telemetry.leantime.io`. It's sent at most once a day, when Leantime's scheduled jobs run or someone opens the dashboard.

**How do I turn it off?** Switch off **Help make Leantime better!** and click **Save**. Leantime sends one last message saying you've opted out, then nothing more. On your own server, `LEAN_ALLOW_TELEMETRY=false` in your `.env` file stops it completely and hides the switch.

## What else is set outside this page?

On your own server, some company-wide settings live in your `.env` file instead:

- **Email (SMTP):** see [Email configuration](/installation/email-configuration/).
- **Sign-in with LDAP or single sign-on:** see [Authentication](/installation/authentication-configuration/).
- **Brand colors:** see [Can I change the company colors?](#can-i-change-the-company-colors)

## What if something goes wrong?

- **Save doesn't change anything:** check that **Company Name** has a value.
- **The colors in `.env` don't show up:** if you set colors in Company Settings in an older version of Leantime, those saved colors still win. Remove them from the database, then clear the cache with the [Leantime CLI](/development/commandline/):

  ```sql
  DELETE FROM zp_settings WHERE `key` IN ('companysettings.primarycolor', 'companysettings.secondarycolor');
  ```

  ```bash
  php bin/leantime cache:clearAll
  ```

- **Phone notifications are on, but nothing arrives:** the relay needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin with an active license. See [Set up the mobile app](/installation/mobile-app-setup/).
- **There's no Help make Leantime better! switch:** `LEAN_ALLOW_TELEMETRY` is set to `false` on your server, so nothing is sent.

## Related

- [User Management](/using-leantime/user-management/)
- [Notifications](/using-leantime/notifications/)
- [Connect to the API](/api/usage/)
- [Configuration](/installation/configuration/)
