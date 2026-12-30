---
title: "Whiteboards"
description: "What the Whiteboards plugin adds to Leantime, and how to install, license and update it on your own server, including the unpkg.com browser requirement."
head:
  - tag: title
    content: "Whiteboards plugin: install it on self-hosted Leantime"
plugin:
  name: "Whiteboards"
  url: "https://marketplace.leantime.io/product/leantime-whiteboards/"
---

The Whiteboards plugin adds a blank canvas to every project. It's for anything that's easier to draw than to write: a floor plan, a process, an org chart, a rough screen layout.

On your own server? [Get Whiteboards in the Leantime Marketplace](https://marketplace.leantime.io/product/leantime-whiteboards/).

![A Leantime whiteboard: a pantry floor plan from Intake desk through Dry goods and Fresh produce to Checkout, with the Library button outlined](/_images/plugins/leantime-whiteboard-editor.webp)

## What does it add?

- **Whiteboards in every project,** under **Make** in the project menu. You keep them in groups you name yourself. See [Whiteboards](/using-leantime/whiteboards/).
- **Excalidraw's drawing tools:** shapes, arrows that stay attached, freehand drawing, text and images. The drawing saves as you go. See [How do I draw on a whiteboard?](/using-leantime/whiteboards/#how-do-i-draw-on-a-whiteboard)
- **A Library of ready-made pieces:** sticky notes, org charts, decision flows, a Gantt chart, a customer journey map and wireframing kits. See [What's in the Library?](/using-leantime/whiteboards/#whats-in-the-library)
- **Diagrams from your AI assistant,** from version 1.7.0: describe a process and get a flowchart you can edit. See [Draw a flowchart by describing it](/ai/flowchart-from-description/).
- **Export** a whiteboard as an image or a file. See [Can I export a whiteboard?](/using-leantime/whiteboards/#can-i-export-a-whiteboard)

## Do I have it on Leantime Cloud?

Yes. Whiteboards is already on in every Leantime Cloud workspace. To start, see [How do I create a whiteboard?](/using-leantime/whiteboards/#how-do-i-create-a-whiteboard)

## How do I install it on my own server?

- **Leantime version:** 3.13 or later. Whiteboards 1.7.0 and later need Leantime 3.19 or later. To check yours, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace it's called [Whiteboards](https://marketplace.leantime.io/product/leantime-whiteboards/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)), or upload it by hand (see [Manual plugin installation](/installation/plugin-installation/#manual-plugin-installation)).
- **Nothing to set up on the server:** Whiteboards has no settings in `.env` and no scheduled jobs.
- **Before Whiteboards 1.7.0, people's browsers need to reach `unpkg.com`.** The whiteboard loads its drawing tools (Excalidraw) from there when it opens. A firewall, proxy or content filter on your network must allow it. From 1.7.0, the drawing tools come with the plugin. Nothing outside your server is needed.

After it's on, **Whiteboards** shows in each project's menu, under **Make**. Each project can switch it off under **Project Settings → Modules** (see [How do I switch features on or off for a project?](/using-leantime/managing-projects/#how-do-i-switch-features-on-or-off-for-a-project)).

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). Before you update Leantime itself, check that your Whiteboards version supports the new release (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

## Who can use it?

Whiteboards are for people with the Editor role or higher in the project.

## What if something goes wrong?

- **There's no Whiteboards in the project menu:** check that the plugin is switched on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older), that whiteboards are switched on for the project, and that you have the Editor role or higher.
- **A whiteboard opens blank:** the browser couldn't load the drawing tools from `unpkg.com`. Check that your network allows it. Also look in the browser's developer console for blocked requests. If you've added your own `Content-Security-Policy` in a reverse proxy, allow `unpkg.com` for scripts and fonts.
- **The plugin switched itself off:** your Leantime has more users than the license allows, or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows).

## Related

- [Whiteboards](/using-leantime/whiteboards/)
- [Blueprints](/using-leantime/blueprints/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
