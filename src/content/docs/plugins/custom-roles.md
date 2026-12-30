---
title: "Custom Roles"
description: "What the Custom Roles plugin adds to Leantime, whether you have it on Leantime Cloud, and how to install it on your own server from the marketplace."
head:
  - tag: title
    content: "Custom Roles plugin: install it on self-hosted Leantime"
plugin:
  name: "Custom Roles"
  url: "https://marketplace.leantime.io/product/custom-roles/"
checked: "3.18"
glance:
  minutes: 10
  level: Beginner
  needs:
    - Leantime 3.17 or later
    - An administrator account
    - A Custom Roles license key from the Leantime Marketplace
  where:
    - Leantime, under **Company → Plugins**
  result: A **Roles & Permissions** page under **Company → Administration**.
---

The Custom Roles plugin lets administrators make their own roles in Leantime and choose exactly what each role can do. It's for teams where the six built-in roles are almost right, but not quite.

On your own server? [Get Custom Roles in the Leantime Marketplace](https://marketplace.leantime.io/product/custom-roles/).

![Leantime's Roles & Permissions page: the built-in roles and three custom roles with what they're based on and who has them, and Recent changes on the right](/_images/plugins/leantime-custom-roles-plugin.webp)

## What does it add?

Roles you design yourself, and the tools to manage them safely:

- **Your own roles,** started from a built-in role or cloned from another custom role. See [How do I create a role?](/using-leantime/custom-roles/#how-do-i-create-a-role)
- **One permissions table** per role, grouped by area. It marks what differs from the base role. See [How do I choose what a role can do?](/using-leantime/custom-roles/#how-do-i-choose-what-a-role-can-do)
- **Custom roles everywhere you pick a role:** for users, API keys and project teams. See [How do I give a role to someone?](/using-leantime/custom-roles/#how-do-i-give-a-role-to-someone)
- **Safe deletes** that move a role's people to another role first. See [How do I delete a role?](/using-leantime/custom-roles/#how-do-i-delete-a-role)
- **A full change history,** with who changed what and when. See [Where do I see what changed?](/using-leantime/custom-roles/#where-do-i-see-what-changed)
- **Safeguards,** so nobody grants what they don't hold. See [What can't I do?](/using-leantime/custom-roles/#what-cant-i-do)

## Do I have it on Leantime Cloud?

Yes. Custom Roles is included in the Leantime Cloud trial and stays on with a paid plan. To start, see [How do I create a role?](/using-leantime/custom-roles/#how-do-i-create-a-role)

## How do I install it on my own server?

Get a license on the Leantime Marketplace, then install it with the key:

- **Leantime version:** 3.17.0 or later. To check your version, click the **?** (help) icon at the top right. The version is under **System**.
- **Get a license:** on the Leantime Marketplace it's called [Custom Roles](https://marketplace.leantime.io/product/custom-roles/). The license is sized by the number of users in your Leantime (see [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)).
- **Install it** from **Company → Plugins** (**Leantime Apps** on 3.18 or older) with the license key (see [Installing from the Marketplace](/installation/plugin-installation/#installing-from-the-marketplace)).

There are no `.env` settings and no scheduled jobs. **Roles & Permissions** shows under **Company → Administration** once it's on.

## How do I keep it up to date?

Leantime checks the marketplace for plugin updates every day and tells administrators. To have minor updates installed for you, turn on **Update plugins automatically** under **Plugin settings** on the **Plugins** page, or in **My Apps** on 3.18 or older (see [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)).

## Who can use it?

Administrators and Owners, by default. They have **Manage roles and permissions**. You can give that permission to a custom role too. Nobody can work with roles ranked above their own.

## What happens if it's switched off?

Custom roles are ordinary Leantime roles. They keep working and stay with the people, API keys and project teams that have them. Only the **Roles & Permissions** pages go away. Switch the plugin on again to change them.

That's true however it gets switched off. You may switch it off yourself. Or Leantime switches it off when you have more users than the license allows.

The license itself doesn't run out. Ending the yearly updates and support plan only stops updates. The plugin keeps working on the Leantime versions it supports (see [Do I have to pay every year?](/installation/buy-plugins/#do-i-have-to-pay-every-year)).

## What if something goes wrong?

Most problems come from the plugin being off, Leantime being too old, or a missing permission:

- **There's no Roles & Permissions under Company:** check three things. The plugin is on under **Company → Plugins → Manage** (**Company → Leantime Apps → My Apps** on 3.18 or older). Your Leantime is 3.17.0 or later. Your role has **Manage roles and permissions**.
- **The plugin shows "Not compatible":** your Leantime is older than 3.17.0. Update Leantime first (see [Upgrade guide](/installation/upgrade-guide/)).
- **A permission is locked:** you don't hold it yourself, so you can't give it to a role.
- **The plugin switched itself off:** your Leantime has more users than the license allows. Or the plugin kept causing errors. See [Plugin licenses, updates and problems](/installation/plugin-licenses/). Your custom roles keep working in the meantime.

## Related

- [Custom roles: how to use them](/using-leantime/custom-roles/)
- [Users and roles](/using-leantime/user-management/)
- [Installing plugins](/installation/plugin-installation/)
- [All plugins](/installation/using-plugins/)
