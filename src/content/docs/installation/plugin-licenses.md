---
title: "Plugin Licenses, Updates and Problems"
description: "Leantime plugin licenses: what up to 3 users means, which size to buy, installations vs users, bundles, license keys, updates and disabled plugins."
head:
  - tag: title
    content: "Leantime plugin licenses, updates and problems"
---

Answers for administrators who run marketplace plugins on their own Leantime server. It covers which license size you need, where your key is and what Leantime does when a plugin stops working. To install a plugin for the first time, follow [Plugin Installation](/installation/plugin-installation/).

This page is for the self-hosted open source edition.

## Users and installations

A license has two numbers. They mean different things:

- **Users:** how many people have an active account in your Leantime. You choose this when you buy.
- **Installations:** how many Leantime servers one license key works on. It's 3 for every key.

### What does "up to 3 users" mean?

<span id="what-counts-as-a-user-for-a-plugin-license"></span>

Everyone with an active account in your whole Leantime. Not only the people who use the plugin. A license for up to 3 users covers 3 active accounts in total.

Every user whose status is **Active** counts. Invited users, deactivated users and API keys don't count. An invited user is someone who hasn't accepted their invitation yet. You can see each user's status under **Company → Management → User Management**.

### What are installations?

Each license key works on up to 3 Leantime installations. An installation is one Leantime server. You need this when you move to a new server, for example. It has nothing to do with how many users you have. See [Can I move a plugin license to another server?](#can-i-move-a-plugin-license-to-another-server)

### Which size do I need?

Count the active users in your Leantime. Then buy the size that covers them:

| Your team (active users) | Buy |
| --- | --- |
| 1–3 | Up to 3 users (Personal) |
| 4–10 | Up to 10 users (Starter) |
| 11–25 | Up to 25 users (Small Team) |
| 26–50 | Up to 50 users (Growth Team) |
| 51–100 | Up to 100 users (Business) |
| 101–250 | Up to 250 users (Enterprise) |

More than 250 users? [Contact us](https://marketplace.leantime.io/contact/).

### My team grew. What happens?

Leantime checks the license once a day. If you have more active users than the license allows, the plugin switches off. Nothing is deleted. To get it back:

1. Move to a bigger size with **Change plan** on the marketplace, or deactivate users who left. See [How do I add users or move to a bigger size?](/installation/buy-plugins/#how-do-i-add-users-or-move-to-a-bigger-size)
2. Click **Turn on** next to the plugin on the **Manage** tab of the **Plugins** page.

For the details, see [What happens when we have more users than the license allows?](#what-happens-when-we-have-more-users-than-the-license-allows)

### I use 4 or more plugins. Should I buy a bundle?

Usually yes. A bundle has all the plugins, including new ones like [Custom Roles](/plugins/custom-roles/) and the [Weekly Planner](/plugins/weekly-planner/). It often costs less than single plugins. Plugins we add later come with it while your updates plan is active. See [Do new plugins get added to my bundle?](/installation/buy-plugins/#do-new-plugins-get-added-to-my-bundle) The biggest bundle is for up to 100 users. For more than 100 users, buy single plugins.

Your bundle key installs every plugin in the bundle (see [I bought a bundle. Is there one key for all the plugins?](#i-bought-a-bundle-is-there-one-key-for-all-the-plugins)).

### I bought single plugins. Can I switch to a bundle?

Not from your account. [Contact us](https://marketplace.leantime.io/contact/) and we'll credit what you paid.

### Can I give a plugin to only some people?

Not yet. A plugin is on for everyone in your Leantime. [Custom Roles](/plugins/custom-roles/) controls what each role can do in Leantime. It doesn't control single plugin features yet.

## Your license key

### Where do I find my license key?

In two places:

- **In your email.** After you buy, the marketplace sends an email with the subject "Your plugin is ready. Your key is inside." A separate "We got your order" email arrives at the same time.
- **In your marketplace account.** Sign in at [marketplace.leantime.io](https://marketplace.leantime.io/) and open **My Account** → **License keys**. Each key has a copy button.

Bought a bundle? Your bundle key is at the top. The keys for single plugins are below it. You can skip the ones marked **In your bundle**, because your bundle key covers them.

![License keys on the Leantime Marketplace: the bundle key at the top with a Copy key button, and single plugin keys below, marked In your bundle](/_images/installation/marketplace-license-keys.webp)

Can't sign in, or can't find the email? Enter the email address you bought with on the [Lost License](https://marketplace.leantime.io/lost-license/) page. The marketplace sends the key and receipt again.

### I bought a bundle. Is there one key for all the plugins?

Yes. Your bundle key works for every plugin in the bundle. Each plugin also has its own key. Use either one. Bundles bought before November 2026 may need each plugin's own key. On Leantime 3.19.1 or later, **Install all** installs them in one go. On older versions, you install each plugin on its own (see [I bought a bundle. Which key do I use?](/installation/buy-plugins/#i-bought-a-bundle-which-key-do-i-use)).

### Where do I enter the license key?

Next to the plugin, inside Leantime:

1. Sign in as an Owner or Administrator.
2. Open **Company** in the top menu, then **Plugins** under **Administration** in the left menu.
3. Open the **Manage** tab. Paste the key into the **License key** box next to the plugin and click **Install**.
4. When it's installed, click **Turn on** in its row.

To change the key of an installed plugin, click its name and then **Change key**. On Leantime 3.18 or older, see [On Leantime 3.18 or older](/installation/plugin-installation/#on-leantime-318-or-older).

Leantime stores the key with the plugin. Updates reuse it, so you won't need to enter it again.

### Can I move a plugin license to another server?

Yes. Each license key works on up to 3 installations (servers). So you can install the plugin with the same key on your new server. After the third installation, [contact us](https://marketplace.leantime.io/contact/) and we'll make the key work again.

When you move Leantime with its database and its `app/Plugins/` folder (see [Backup & Restore](/installation/backup-restore/)), your installed plugins and their keys move with it.

## License checks

### What happens when we have more users than the license allows?

Leantime switches the plugin off at its next daily license check. Every Owner and Administrator gets a notification: "The plugin '…' has been disabled due to license validation failure." Nothing is deleted. The plugin's data stays in the database and comes back when the plugin is on again.

To turn it back on, do one of these, then click **Turn on** next to the plugin on the **Manage** tab (Leantime checks the license again when you turn it on):

- **Deactivate users who no longer need access.** Deactivated users don't count.
- **Move to a bigger size.** On the marketplace, open **My Account** → **My plans**, open the plan and click **Change plan**. You only pay the difference. See [How do I add users or move to a bigger size?](/installation/buy-plugins/#how-do-i-add-users-or-move-to-a-bigger-size)

The same count is checked when you install or update a plugin. If you're over the limit, the install screen shows the marketplace's error and nothing is installed.

### When does Leantime check licenses?

Once a day, together with the other scheduled jobs. They need a cron job on your server. If you use the official Docker image, it runs them for you. Without one, the daily checks are often skipped (see [What happens without a cron job?](/installation/scheduled-jobs-and-redis/#what-happens-without-a-cron-job)).

If Leantime can't reach marketplace.leantime.io during a check (a firewall, a proxy or an outage), it skips that check and the plugin stays on. Installing and updating plugins does need an HTTPS connection to marketplace.leantime.io.

## Updates

### What happens to plugins when I update Leantime?

Each plugin says which Leantime versions it supports. If you update Leantime to a version a plugin doesn't support, Leantime stops loading that plugin instead of letting it break pages:

- The **Manage** tab shows the plugin as **Not compatible**, with the Leantime version it needs.
- Owners and Administrators get one notification per plugin.
- The plugin stays switched on, and its data stays. It loads again as soon as you install a version that supports your Leantime version.

Before you update, the command line updater (`php bin/leantime system:update`) lists the enabled plugins that don't support the new version. On Leantime 3.18 or older, each plugin's **Learn More** screen has a **Compatibility** tab with the Leantime versions each plugin version supports.

### How do plugin updates work?

Leantime asks the marketplace for new plugin versions once a day. You can also click **Check for updates** in the menu at the top right of the **Plugins** page. Only versions that support your Leantime version are offered.

When there's an update, the **Manage** tab shows an **Update to** button next to the plugin. For example: **Update to 1.4.0**. Owners and Administrators get a notification. Click the button to install it. On Leantime 3.18 or older, **My Apps** shows "v1.4.0 available" and an **Update** button. Leantime uses the license key the plugin was installed with. What each version changes, with security fixes first: [What's new in Leantime plugins](/plugins/whats-new/).

Before updating, Leantime keeps a copy of the current version. If the new version doesn't load, Leantime puts the previous version back and tells you.

Your purchase includes updates for one year. After that, the plugin keeps working on the versions it supports. To get newer versions, renew your plan on the marketplace (see [How do I renew, cancel or restart my plan?](/installation/buy-plugins/#how-do-i-renew-cancel-or-restart-my-plan)).

### Can plugins update automatically?

Yes. Open the menu at the top right of the **Plugins** page and click **Plugin settings**. Turn on **Update plugins automatically** and click **Save**. It's off until you turn it on.

With it on, the daily check installs new minor and patch versions (for example, 1.4.0 to 1.4.1 or 1.5.0). New major versions (for example, 2.0.0) wait for you to click **Update to**, because they can change how the plugin works. Each automatic update is reported to Owners and Administrators. One that doesn't load is rolled back.

## Turning plugins off

<span id="whats-the-difference-between-disable-and-remove"></span>

### What's the difference between Turn off and Delete?

Both are in the plugin's menu (the three dots) on the **Manage** tab. On Leantime 3.18 or older, they're called **Disable** and **Remove**.

- **Turn off** switches the plugin off and keeps its data. Click **Turn on** to get everything back.
- **Delete** uninstalls the plugin. Some plugins delete their data when they're deleted. Custom Fields, for example, deletes all your fields and their values. Back up your database before you delete a plugin you might want back.

From Leantime 3.19, **Delete** also deletes the plugin's files. On 3.18 or older, **Remove** leaves its folder in `app/Plugins/`. Either way, Leantime forgets the license key. To use a marketplace plugin again, [install it with its key](#where-do-i-enter-the-license-key) as before.

### What happens when a plugin crashes?

If one plugin causes 5 errors that break a page within 10 minutes, Leantime switches that plugin off so the rest of Leantime keeps working. Every Owner and Administrator gets a notification that names the plugin and the last error.

Only real failures count: a server error, or an error inside the plugin's own code. "Page not found", "no permission" and form validation messages don't.

The license stays active, so you don't need the key again. To get the plugin back:

1. Check `storage/logs/` for the full error.
2. Install the plugin's latest version if there is one (see [How do plugin updates work?](#how-do-plugin-updates-work)).
3. Click **Turn on** next to the plugin on the **Manage** tab. If the plugin keeps failing, Leantime switches it off again. You can then [ask for help](#where-can-i-get-help-with-a-plugin).

Plugins you load with `LEAN_PLUGINS` in your configuration (system plugins) are never switched off this way. Your deployment controls those.

### How do I switch a plugin off when Leantime won't load?

From the server, in the Leantime folder:

```bash
# Shows each plugin's name and whether it's enabled
php bin/leantime plugin:list

# Use the name exactly as the list shows it
php bin/leantime plugin:disable "<plugin name>"
```

If the command line doesn't work either, switch it off in the database:

```sql
UPDATE zp_plugins SET enabled = 0 WHERE foldername = '<PluginFolder>';
```

Leantime keeps its list of enabled plugins in a file cache. After the database change, delete everything inside `storage/framework/cache/installation/data/` in the Leantime folder. Leantime rebuilds it on the next page load. With Docker, run `docker compose exec leantime sh -c 'rm -rf /var/www/html/storage/framework/cache/installation/data/*'`.

## Where can I get help with a plugin?

- **Plugin support:** paid plugins include email support through [marketplace.leantime.io](https://marketplace.leantime.io/contact/).
- **Community:** [Discord](https://discord.gg/4zMzJtAq9z) and [GitHub Discussions](https://github.com/Leantime/leantime/discussions).
- **Errors:** include the plugin's name and version, your Leantime version and the error from `storage/logs/`.
