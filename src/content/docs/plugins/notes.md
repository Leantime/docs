---
title: "Notes"
description: "What the Notes plugin adds to Leantime, and how to install, license and update it on your own server. Already on in Leantime Cloud, for private notes."
head:
  - tag: title
    content: "Notes plugin: install it on self-hosted Leantime"
plugin:
  name: "Notes"
  url: "https://marketplace.leantime.io/product/leantime-notes/"
---

The Notes plugin gives everyone a private place for notes that don't belong in a project yet: a question for the city, ideas for an opening day, a list of people to thank.

On your own server? [Get Notes in the Leantime Marketplace](https://marketplace.leantime.io/product/leantime-notes/).

![Leantime's Notes page: three notes in the Quick Notes notebook, one open on the right, and the notebook switcher outlined](/_images/plugins/leantime-notes-notebooks.webp)

## What does it add?

- **Private notes** under **My Work → Notes**, with tags, search and pinning. See [Notes](/using-leantime/notes/).
- **Notebooks** with their own colors, to keep notes apart. See [How do I organize my notes?](/using-leantime/notes/#how-do-i-organize-my-notes)
- **A Notes widget** for the [My Work dashboard](/using-leantime/my-work-dashboard/), to start a note without leaving it.
- **Notes from your AI assistant,** from Notes 1.6.0 with the MCP Server plugin. It can read your notes and save new ones, for example from a photo of handwriting. They stay private to you. See [Save handwritten notes and a work log to your private Notes](/ai/notes-and-work-log/).

## Do I have it on Leantime Cloud?

Yes. Notes is already on in every Leantime Cloud workspace. To start, see [How do I write a note?](/using-leantime/notes/#how-do-i-write-a-note)

## How do I install it on my own server?

- **Leantime version:** 3.13 or later. To check yours, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace it's called [Notes](https://marketplace.leantime.io/product/leantime-notes/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)), or upload it by hand (see [Manual plugin installation](/installation/plugin-installation/#manual-plugin-installation)).
- **Nothing else to set up:** Notes has no settings in `.env` and no scheduled jobs.

After it's on, **Notes** shows in the left menu under **My Work**. The **Notes** widget shows in the Widget Manager.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). Before you update Leantime itself, check that your Notes version supports the new release (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

## Who can use it?

Notes is there for people with the Editor role or higher. Each person sees only their own notes. Even Administrators and Owners see only their own. There's no way to share them.

## What if something goes wrong?

- **There's no Notes under My Work:** check that the plugin is switched on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older), and that you have the Editor role or higher.
- **The plugin switched itself off:** your Leantime has more users than the license allows, or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows).

## Related

- [Save handwritten notes and a work log to your private Notes](/ai/notes-and-work-log/)
- [Notes](/using-leantime/notes/)
- [My Work Dashboard](/using-leantime/my-work-dashboard/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
