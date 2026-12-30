---
title: "Strategy Pro"
description: "What the Strategy Pro plugin adds to Leantime, and how to install, license and update it on your own server. Already on in Leantime Cloud."
head:
  - tag: title
    content: "Strategy Pro plugin: install it on self-hosted Leantime"
plugin:
  name: "Strategy Pro"
  url: "https://marketplace.leantime.io/product/leantime-strategies/"
---

Strategy Pro adds strategies to Leantime: a place above your programs and projects for what your organization is working toward, with goals you can measure and the work that moves them. The strategy and its execution stay in one place.

On your own server? [Get Strategy Pro (Leantime Strategies) in the Leantime Marketplace](https://marketplace.leantime.io/product/leantime-strategies/).

![Leantime's Strategy Overview: a card for each focus area with its goals, and the programs and projects under the strategy](/_images/plugins/leantime-strategy-overview.webp)

## What does it add?

- **Strategies** with focus areas, goals and the programs and projects that serve them. See [Strategies](/using-leantime/strategies/).
- **Goals that add up:** project and program goals report into the strategy's goals. Its numbers move as the work gets done. See [Can a project goal count toward a bigger goal?](/using-leantime/goals/#can-a-project-goal-count-toward-a-bigger-goal)
- **A Logic Model connected to the work:** build it from your programs, milestones and goals, rate how strong each link is, and turn it into milestones, to-dos and goals. See [Logic Model](/blueprints/logic-model/).
- **A strategy report** (in beta) for your board or funders. See [What's in a program or strategy report?](/using-leantime/reports/#whats-in-a-program-or-strategy-report)

## Do I have it on Leantime Cloud?

Yes. Strategy Pro is already on in every Leantime Cloud workspace. To start, see [How do I create a strategy?](/using-leantime/strategies/#how-do-i-create-a-strategy)

## How do I install it on my own server?

- **Leantime version:** 3.13 or later. To check yours, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace, Strategy Pro is called [Leantime Strategies](https://marketplace.leantime.io/product/leantime-strategies/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)), or upload it by hand (see [Manual plugin installation](/installation/plugin-installation/#manual-plugin-installation)). Leantime creates the plugin's tables when you install it.
- **Nothing else to set up:** Strategy Pro has no settings in `.env` and no scheduled jobs.
- **Install Programs too** if you use programs. The strategy report's **Resources & Coverage** tab adds up the programs' Resources plans. The Logic Model can also create a **New Program** from your activities. Both need the [Programs](/plugins/programs/) plugin.

After it's on, **Start something new** in the project menu offers **Create a Strategy**.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). Before you update Leantime itself, check that your Strategy Pro version supports the new release (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

## Who can use it?

Creating a strategy needs the Editor role or higher. Changing its settings or deleting it needs the Company Manager role or higher. Each strategy sets who can see it and who can change it (see [Who can see and change a strategy?](/using-leantime/strategies/#who-can-see-and-change-a-strategy)).

## What if something goes wrong?

- **There's no Create a Strategy:** check that Strategy Pro is switched on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older).
- **The plugin switched itself off:** your Leantime has more users than the license allows, or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows).

## Related

- [Strategies](/using-leantime/strategies/)
- [Programs](/plugins/programs/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
