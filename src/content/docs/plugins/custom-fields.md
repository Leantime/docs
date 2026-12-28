---
title: "Custom Fields"
description: "What the Custom Fields plugin adds to Leantime, its field types, and how to install, license, update or remove it on your own server without losing data."
head:
  - tag: title
    content: "Custom Fields plugin: install it on self-hosted Leantime"
plugin:
  name: "Custom Fields"
  url: "https://marketplace.leantime.io/product/leantime-customfields/"
checked: "3.18"
---

The Custom Fields plugin lets you add your own fields to to-dos. They hold the details your team tracks that Leantime doesn't have a field for: a budget code, a cost estimate, which client contact asked for it.

On your own server? [Get Custom Fields in the Leantime Marketplace](https://marketplace.leantime.io/product/leantime-customfields/).

![A to-do's Custom Fields tab in Leantime, with a Food type choice and an Estimated cost of 850, and the Save button](/_images/plugins/leantime-custom-fields-todo.webp)

## What does it add?

- **Your own fields on to-dos:** short and long text, numbers, dropdowns, checkboxes, radio buttons and yes or no. See [Which field types can I use?](/using-leantime/custom-fields/#which-field-types-can-i-use)
- **Fields for every project or only some:** show a field in one project, all but one, or on one to-do. See [How do I show a field only on some to-dos?](/using-leantime/custom-fields/#how-do-i-show-a-field-only-on-some-to-dos)
- **A Custom Fields tab** on each to-do, where people fill them in. See [How do I fill in custom fields on a to-do?](/using-leantime/custom-fields/#how-do-i-fill-in-custom-fields-on-a-to-do)
- **Custom fields in the import,** from Leantime 3.18 and Custom Fields 1.7.0. Fill them from a column, or make a new field from one. See [Can I import custom field values?](/using-leantime/custom-fields/#can-i-import-custom-field-values)
- **Custom fields from your AI assistant,** from Custom Fields 1.8.0 with the MCP Server plugin. It can read and fill in a to-do's fields, and administrators can have it create fields. See [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/).

## Do I have it on Leantime Cloud?

Yes. Custom Fields is already on in every Leantime Cloud workspace. To start, see [How do I add a custom field?](/using-leantime/custom-fields/#how-do-i-add-a-custom-field)

## How do I install it on my own server?

- **Leantime version:** 3.15 or a later 3.x version. To check yours, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace it's called [Custom Fields](https://marketplace.leantime.io/product/leantime-customfields/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)), or upload it by hand (see [Manual plugin installation](/installation/plugin-installation/#manual-plugin-installation)).
- **Nothing else to set up:** Custom Fields has no settings in `.env` and no scheduled jobs. Leantime creates the plugin's tables when you install it.
- **Before you delete it:** **Delete** (**Remove** on 3.18 or older) removes the plugin's tables. Every field and everything people entered in them is gone. To stop using it for a while, turn it off instead (see [What's the difference between Turn off and Delete?](/installation/plugin-licenses/#whats-the-difference-between-turn-off-and-delete)).

After it's on, **Custom Fields** shows under **Company**, in the **Administration** menu.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)). Before you update Leantime itself, check that your Custom Fields version supports the new release (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

## Who can use it?

Setting up fields needs the Administrator or Owner role. Filling them in on a to-do needs the Editor role or higher in the project.

## What if something goes wrong?

- **There's no Custom Fields under Company:** check that the plugin is switched on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older), and that you're an Administrator or Owner.
- **A field doesn't show on a to-do:** check its rules under **Show on**. A field with no rules shows nowhere (see [How do I show a field only on some to-dos?](/using-leantime/custom-fields/#how-do-i-show-a-field-only-on-some-to-dos)).
- **There's no date field:** not yet. Custom Fields has Short text, Long text, Dropdown, Checkboxes, Radio buttons, Number and Yes or no fields (see [Which field types can I use?](/using-leantime/custom-fields/#which-field-types-can-i-use)).
- **The plugin switched itself off:** your Leantime has more users than the license allows, or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows).

## Related

- [Custom Fields](/using-leantime/custom-fields/)
- [To-Dos](/using-leantime/task-management/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
