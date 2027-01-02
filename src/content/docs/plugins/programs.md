---
title: "Programs"
description: "What the Programs (Program Plans) plugin adds to Leantime, and how to install, license and update it on your own server. Already on in Leantime Cloud."
head:
  - tag: title
    content: "Programs plugin: install it on self-hosted Leantime"
plugin:
  name: "Programs"
  url: "https://marketplace.leantime.io/product/leantime-program-plans/"
---

The Programs plugin adds program management to Leantime. A program is a group of projects that work toward the same result. Their to-dos, milestones, people and goals are in one place.

On your own server? [Get Program Plans in the Leantime Marketplace](https://marketplace.leantime.io/product/leantime-program-plans/).

On the Leantime Marketplace it's called **Program Plans**. With Programs 1.8.0 or older, some screens say "Plan" where they mean a program, like **Plan Settings**.

![A program's Projects page in Leantime: two pantry projects in the New column, with Add Project outlined](/_images/plugins/leantime-program-projects.webp)

## What does it add?

- **Programs** with their own dashboard, every project's to-dos on one board, every milestone on one timeline, and shared goals and sprints. See [Programs](/using-leantime/programs/).
- **Resources** (in beta): plan who works on which project and for how many hours a week, and see who's booked past their hours. Track the program's [budget](/using-leantime/programs/#how-do-i-track-the-programs-budget) and the [partners](/using-leantime/programs/#how-do-i-keep-track-of-partners-the-program-relies-on) it relies on. See [How do I plan people's time with Resources?](/using-leantime/programs/#how-do-i-plan-peoples-time-with-resources)
- **A program report** across all its projects, including people and capacity. See [What's in a program or strategy report?](/using-leantime/reports/#whats-in-a-program-or-strategy-report)

## Do I have it on Leantime Cloud?

Yes. Programs is already on in every Leantime Cloud workspace. To start, see [How do I create a program?](/using-leantime/programs/#how-do-i-create-a-program)

## How do I install it on my own server?

- **Leantime version:** 3.13 or later. To check yours, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license** from the [Leantime Marketplace](https://marketplace.leantime.io/product/leantime-program-plans/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)), or upload it by hand (see [Manual plugin installation](/installation/plugin-installation/#manual-plugin-installation)). Leantime creates the plugin's tables when you install it.
- **Nothing else to set up:** Programs has no settings in `.env` and no scheduled jobs.
- **For Resources,** give people their **Weekly hours** under **Company → User Management** (see [How do I set how many hours someone works?](/using-leantime/user-management/#how-do-i-set-how-many-hours-someone-works)). Without them, planners type each person's hours on the Resources page.
- **With [Strategy Pro](/plugins/strategy-pro/),** programs sit under strategies. The strategy report adds up their Resources plans.

After it's on, **Start something new** in the project menu offers **Create a Program**.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). Before you update Leantime itself, check that your Programs version supports the new release (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

## Who can use it?

Creating a program needs the Editor role or higher. Its **Program Settings** need the Company Manager role or higher. Who can see a program is set in its settings, like a project.

## What if something goes wrong?

- **There's no Create a Program:** check that Programs is switched on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older).
- **The plugin switched itself off:** your Leantime has more users than the license allows, or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows).

## Related

- [Programs](/using-leantime/programs/)
- [Strategy Pro](/plugins/strategy-pro/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
