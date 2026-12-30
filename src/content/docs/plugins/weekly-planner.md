---
title: "Weekly Planner"
description: "What the Weekly Planner plugin adds to Leantime, whether you have it on Leantime Cloud, and how to install it on your own server from the marketplace."
head:
  - tag: title
    content: "Weekly Planner plugin: install it on self-hosted Leantime"
plugin:
  name: "Weekly Planner"
  url: "https://marketplace.leantime.io/product/weekly-planner/"
checked: "3.18"
glance:
  minutes: 10
  level: Beginner
  needs:
    - Leantime 3.17 or later
    - An administrator account
    - A Weekly Planner license key from the Leantime Marketplace
  where:
    - Leantime, under **Company → Plugins**
  result: The Weekly Planner under **My Work** for everyone in your Leantime.
---

The Weekly Planner plugin gives everyone in Leantime their own plan for the week. Each person picks the to-dos they'd like to get to. Then they put each one on the day they plan to work on it. Due dates never change.

On your own server? [Get Weekly Planner in the Leantime Marketplace](https://marketplace.leantime.io/product/weekly-planner/).

![Leantime's Weekly Planner: next week with to-dos on Monday to Friday, two with a set time, and three under Any time](/_images/plugins/leantime-weekly-planner-plugin.webp)

## What does it add?

A planning page for each person, and a Plan menu on to-dos:

- **A Weekly Planner page under My Work.** A column for each day of the week, plus **Any time** for to-dos without a day. See [How do I plan my week?](/using-leantime/weekly-planner/#how-do-i-plan-my-week)
- **Ideas for the week.** Quick wins, to-dos due this week and to-dos left from last week. They come from each person's own to-dos. See [Where do the ideas come from?](/using-leantime/weekly-planner/#where-do-the-ideas-come-from)
- **A Plan menu on to-dos.** Plan a to-do right from **My To-Dos** (**My ToDos** before Leantime 3.19): today, tomorrow, a day you pick or this week. See [How do I plan a to-do from My To-Dos?](/using-leantime/weekly-planner/#how-do-i-plan-a-to-do-from-my-to-dos)
- **This week and next week.** Plan ahead on a Sunday, or look back on Friday.

Planning a day sets the to-do's **Planned date**. The due date stays as it is (see [What does putting a to-do on a day change?](/using-leantime/weekly-planner/#what-does-putting-a-to-do-on-a-day-change)).

## Do I have it on Leantime Cloud?

Yes. The Weekly Planner is included in the Leantime Cloud trial and stays on with a paid plan. To start, see [How do I plan my week?](/using-leantime/weekly-planner/#how-do-i-plan-my-week)

## How do I install it on my own server?

Get a license on the Leantime Marketplace, then install it with the key:

- **Leantime version:** 3.17 or later. Leantime 3.18 adds a few touches: arrows to switch weeks and a highlighted today (see [What's different on Leantime 3.17?](/using-leantime/weekly-planner/#whats-different-on-leantime-317)). To check your version, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace it's called [Weekly Planner](https://marketplace.leantime.io/product/weekly-planner/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)).

There are no `.env` settings and no scheduled jobs. **Weekly Planner** shows in the **My Work** menu for everyone once it's on.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)).

## Who can use it?

Everyone can open the Weekly Planner. It shows only the to-dos each person can see, and never milestones.

- **Planning a day** needs edit rights in the to-do's project. That's the Editor role and up.
- **Adding a to-do to the week without a day** only needs view rights. Read Only and Commenter users can do that and order their list.
- **Adding a new to-do** from the planner needs the right to create to-dos in that project.

## What if something goes wrong?

Most problems come from the plugin being off or Leantime being too old:

- **There's no Weekly Planner under My Work:** check that the plugin is on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older). Your Leantime needs to be 3.17 or later.
- **The plugin shows "Not compatible":** your Leantime is older than 3.17. Update Leantime first (see [Upgrade guide](/installation/upgrade-guide/)).
- **The plugin switched itself off:** your Leantime has more users than the license allows. Or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/).

## Related

- [Weekly Planner: how to use it](/using-leantime/weekly-planner/)
- [My Work dashboard](/using-leantime/my-work-dashboard/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
