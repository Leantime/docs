---
title: "Upgrade Leantime"
description: "Upgrade self-hosted Leantime: why it matters, what to check from 3.9, the steps with Docker, the updater or by hand, and what changed in each version."
head:
  - tag: title
    content: "Upgrade Leantime: new version and database update"
edition: self-hosted
checked: "3.19"
glance:
  minutes: 15
  maxMinutes: 45
  level: "Some experience"
  needs:
    - "A fresh backup of your database and files (see [Backup and restore](/installation/backup-restore/))"
    - "The version you run now (help menu → **System**)"
  where:
    - "A terminal on your server (on shared hosting: your control panel's File Manager or FTP)"
    - "Leantime in your browser, to run the database update"
  result: "Leantime on the new version, with your data, files and plugins."
---

This guide is for self-hosted Leantime. Leantime Cloud is upgraded for you.

An upgrade has two parts. First you replace Leantime's files with the new version: a new Docker image, the command line updater, or a release package. Then Leantime updates your database. Your projects, files, settings and plugins stay.

## Why should I upgrade?

Most releases fix security or privacy problems, not only add features. An older version keeps those problems open. Since 3.9, the fixes include:

- **3.10:** closes a way for any signed-in user to take over another account, and hardens sign-in, single sign-on and forms.
- **3.15:** deactivating someone ends their sessions and stops their API keys. Your calendar shows only your own personal events, and comment feeds for AI tools respect project access.
- **3.17:** to-dos can only be assigned to people who can see the project.
- **3.18:** the API and AI assistants check permissions in one shared place, the same way for both.

To see everything you'd get, pick your version on [What's new in Leantime](/whats-new/). One upgrade takes you straight to the latest version. You don't need the versions in between.

## What should I do before I upgrade?

Make a backup and note your current version first:

1. **Back up your database and files.** Follow [Backup and restore](/installation/backup-restore/). Some database changes can't be undone, so a backup is the only way back.
2. **Find the version you run now.** In Leantime, open the help menu (the question mark icon at the top right). The version is under **System**, for example **Leantime V3.12.0**.
3. **Read the notes for every version between yours and the new one.** Start with [What changed between versions?](#what-changed-between-versions) below, then the [release notes](https://github.com/Leantime/leantime/releases).
4. **Check your plugins.** Leantime skips a plugin that says it doesn't support the new version. The plugin shows **Not compatible** on the **Manage** tab of the **Plugins** page (**My Apps** on 3.18 or older) until you update it. Update Leantime first, then update the plugins. Two kinds of plugin aren't checked, so check them yourself before you upgrade:
   - plugins you turn on with `LEAN_PLUGINS` in your configuration
   - plugins that don't say which versions they support. Leantime assumes they work with every 3.x version.
5. **Pick a quiet time.** After an upgrade, people usually have to sign in again.

You don't have to upgrade one version at a time. Leantime runs every database change between your version and the new one. Read the notes for all the versions you skip.

## I'm on 3.9 or older. What do I need to check?

3.10 changed more than any version since. Check these three things before you upgrade, and the rest is the same as any upgrade:

1. **Set `LEAN_APP_URL`** to your public address, like `https://projects.example.com`. Without it, two things can go wrong. If a reverse proxy changes the host name, Leantime refuses forms. And Leantime holds back password reset and invite emails until an owner or admin signs in.
2. **Expect everyone to sign in again once.** Password reset links sent before the upgrade stop working.
3. **Check times after the upgrade.** The server now always runs in UTC. People who never chose a time zone get `LEAN_DEFAULT_TIMEZONE`. Times saved before 3.10 in another time zone can show shifted.

If your proxy or CDN connects from a public address, or you sign in with OpenID Connect, see [3.10](#310) for two more settings.

## What happens during the database update?

Many new versions change the database: they add tables or columns, or move data into a new shape. Leantime does this in its database update, which runs after you replace the files.

- Until the update runs, Leantime shows the **Update Database** page instead of any other page. Scheduled jobs wait until then too. Run the update straight after you replace the files.
- You start it with **Update Now!** in the browser, or `php bin/leantime db:migrate` in the terminal. Both do the same thing.
- It can take a few minutes on a large database. Don't stop it or close the server while it runs.
- It can't be undone. To go back, you restore the backup you made before the upgrade.
- Versions without database changes skip this step: Leantime opens as usual. [What changed between versions?](#what-changed-between-versions) says which versions have database changes.

## How do I upgrade with Docker?

These steps are for the [Docker Compose setup](/installation/docker/). Your data is in Docker volumes, so it stays when the container is replaced.

1. Go to the folder with your `docker-compose.yml` and `.env` files.
2. Choose the version. The image is `leantime/leantime:${LEAN_VERSION:-latest}`:
   - To get a specific version, set it in `.env`, for example `LEAN_VERSION=3.19.1`.
   - Without `LEAN_VERSION`, Docker uses `latest`.
3. Download the new image and replace the container:

   ```bash
   docker compose pull
   docker compose up -d
   ```

4. Open Leantime in your browser. If the new version has database changes, you see **Update Database**. Select **Update Now!**

   ![Leantime's Update Database page with the Update Now! button](/_images/installation/leantime-upgrade-update-database.webp)

5. Sign in again.

You can also run the database update from the terminal instead of the browser:

```bash
docker compose exec leantime php bin/leantime db:migrate
```

:::tip
Set `LEAN_VERSION` to a version number instead of using `latest`. Then you choose when to upgrade. Moving back to the old version is one change in `.env`.
:::

If you started Leantime with `docker run`, stop and remove the container, then run the same `docker run` command with the new image tag. Keep the same volumes and environment settings.

Don't use the command line updater (`system:update`) in Docker. When the container is replaced, the files from the image come back.

## How do I upgrade with the command line updater?

On a server where you installed the release package, Leantime can upgrade itself. Run the updater as the user your web server runs as, so the new files have the right owner:

```bash
cd /var/www/leantime
sudo -u www-data php bin/leantime system:update
```

The updater:

1. Checks GitHub for the latest version. It always installs the latest release. You can't choose a version.
2. Lists your enabled plugins that don't support the new version, and asks if you want to continue.
3. Backs up the database with `db:backup` to the folder in `LEAN_DB_BACKUP_PATH` (`backupdb/` in the sample configuration). From Leantime 3.19, it stops if the backup fails. Nothing is updated.
4. Downloads the release, turns your plugins off and copies the new files over the old ones.
5. Clears the caches and signs everyone out.
6. Turns your plugins back on. A plugin that doesn't support the new version stays off until you update it.

The updater doesn't update the database. When it's done, open Leantime and select **Update Now!**, or run:

```bash
sudo -u www-data php bin/leantime db:migrate
```

The updater needs the PHP `zip` extension. From Leantime 3.19, a failed backup stops the update with "The update stopped, because the database backup failed. Nothing was updated." Fix the reason it shows, then run `system:update` again. Or make a backup yourself and run `php bin/leantime system:update --skipDbBackup`. On 3.18 and older, the updater carried on without a backup (see [What if the backup before an update failed?](/installation/backup-restore/#backup-before-update-failed)). Make your own backup first either way.

## How do I upgrade by hand?

Use these steps if you can't use Docker or the updater, for example on shared hosting.

1. Download `Leantime-vX.Y.Z.zip` for the new version from the [releases page](https://github.com/Leantime/leantime/releases).
2. Unzip it into a new, empty folder. The zip has no folder of its own, so name one:

   ```bash
   unzip Leantime-v3.19.1.zip -d /var/www/leantime-new
   ```

3. Stop changes to your data while you copy it. Stop the web server, and pause the [cron job](/installation/configuration/#cron-jobs) that runs Leantime's scheduled jobs. Otherwise a file someone uploads now stays behind in the old folder. You can't stop the web server on shared hosting. There, upgrade when nobody is using Leantime.
4. Copy these from your current Leantime folder into the new one:
   - `config/.env` (or `config/configuration.php` on old installs)
   - `userfiles/`
   - `public/userfiles/`
   - `app/Plugins/`
   - your database backup folder, if it's inside the Leantime folder (`backupdb/` in the sample configuration)
5. If you changed `public/.htaccess`, make the same change in the new version's file. For example, some shared hosts need `RewriteBase /` (see [Common issues](/installation/common-issues/)). Don't copy the old file over the new one: new versions can change its rules.
6. Give the new folder to the web server user, and let it write to `storage/`, `userfiles/` and `public/userfiles/`:

   ```bash
   sudo chown -R www-data:www-data /var/www/leantime-new
   ```

7. Swap the folders. Keep the old one until you know the upgrade worked:

   ```bash
   sudo mv /var/www/leantime /var/www/leantime-old
   sudo mv /var/www/leantime-new /var/www/leantime
   ```

8. Start the web server. Open Leantime and select **Update Now!**, or run `php bin/leantime db:migrate` in the Leantime folder.
9. Turn the cron job back on.

On shared hosting, do the same with your control panel's **File Manager** or FTP: upload the new files into a new folder, copy the items from step 4 into it, then rename the folders. See [Shared hosting](/installation/shared-hosting/).

Installed from git? After you pull the new version, run `composer install`. New versions can add dependencies.

## How do I know when a new version is out?

If you set a version number for Docker, or install by hand, Leantime doesn't update by itself. To hear about each release:

- **Follow the [What's new RSS feed](/whats-new/rss.xml)** in a feed reader, Slack or Discord.
- **Watch the repository on GitHub:** on [Leantime/leantime](https://github.com/Leantime/leantime), click **Watch → Custom → Releases**. GitHub then emails you each release.

## What changed between versions?

The notes below are the changes that affect an upgrade. Changes for plugin developers are in the [release notes](https://github.com/Leantime/leantime/releases).

### 3.19

- **Make a backup first and plan a quiet moment (3.19.0).** The database update copies some large tables once on MySQL and MariaDB, so it needs free disk space. If the backup before the update fails, the update stops. Fix the reason it shows, or make your own backup and update with `--skipDbBackup`.
- **Email addresses with accents (3.19.1, MySQL and MariaDB).** é and e are now different letters in an email address, as on PostgreSQL. To find addresses with accents first, run `SELECT id, username FROM zp_user WHERE username <> CONVERT(username USING ascii);`. No rows means no address saved in Leantime has an accent. People with an accent in their address type it when they sign in. With a sign-in provider, check its addresses either way: it may send an accent that Leantime's saved address doesn't have. If it doesn't, the sign-in fails with a message. An administrator then changes the address under **Users**.
- **Sign-in providers and two-factor codes (3.19.1).** Sign-ins through a provider no longer ask for Leantime's two-factor code. OIDC changes when you update Leantime. Google, Microsoft, SAML and the others change with Advanced Authentication 1.6.1. If your provider doesn't ask for a second step, turn that on there before you update.
- **The weekly summary comes with the morning summary (3.19.0).** On its day, both arrive as one message at the morning summary's time. The weekly summary's own time only counts when the morning summary is off (see [Reminders](/using-leantime/reminders/#do-i-get-two-messages-that-day)).
- **Plugins:** with 3.19.0, update MCP Server 2.3.0, Custom Fields 1.8.0, Notes 1.6.0, Programs 1.8.0, Strategy Pro 1.8.0 and Whiteboards 1.7.0. With 3.19.1, update Strategy Pro 1.8.1, Programs 1.8.1, Weekly Planner 1.0.3, Advanced Authentication 1.6.1, Notes 1.6.1, Custom Fields 1.8.1 and Recurring Tasks 1.5.2.

### 3.18

- **The database changes.** Open Leantime and click **Update Now!**, or run `php bin/leantime db:migrate`. The command line updater doesn't run this update. Until it's done, AI assistants connected through MCP and the mobile app can't reach Leantime.
- **Weekly summaries start for everyone.** Each person gets one message a week, on Monday at 08:00 in their time zone, when there's something to show. People change the day or turn it off under **My Profile → Notifications** (see [Reminders](/using-leantime/reminders/#whats-in-my-weekly-summary)). The **Send morning summaries** switch in **Company Settings** turns both off.
- **The scheduled jobs also run Leantime's job queue.** Every minute, they work through queued jobs, like the summaries, for up to four minutes. Keep the cron job running `php bin/leantime schedule:run`, or run `schedule:work` (see [Scheduled jobs](/installation/scheduled-jobs-and-redis/)). The official Docker image does this for you.
- **CalDAV Calendar Sync:** update to 1.1.1 if you installed it from the marketplace. Earlier marketplace packages didn't load.
- **MCP Server:** update to 2.2.0 for the new tools and prompts (see [What the assistant can do](/installation/leantime-mcp/#what-the-assistant-can-do)).
- **Programs and Strategy Pro 1.7.0:** creating a program or strategy needs the right to create projects. That's Company Manager and up, unless you change it with the Custom Roles plugin.
- **Advanced Authentication 1.6.0** needs Leantime 3.18.

### 3.17

- **The database changes.** Open Leantime and click **Update Now!**, or run `php bin/leantime db:migrate`.
- **Morning summaries start for everyone.** Each person gets one message a day, at 08:00 in their time zone, when something they own is coming up: due to-dos, milestones ending and, for project managers, projects ending. People change the time or turn it off under **My Profile → Notifications**. Administrators can turn it off for everyone in **Company Settings**. It's sent by Leantime's [scheduled jobs](/installation/scheduled-jobs-and-redis/), so it needs the cron job on your own server.
- **Calendar servers on your own network.** Leantime only connects to public addresses. To let it reach a calendar server, iCal feed or webhook on your network, list it in `LEAN_OUTBOUND_ALLOWED_HOSTS`, for example `'nextcloud.lan,192.168.1.0/24'`.
- **CalDAV Calendar Sync:** update the plugin to 1.1.0. People who use two-factor authentication or single sign-on connect calendar apps with an app password.
- **MCP Server:** the reminder tools need plugin 2.1.0 or later.
- **Access:** to-dos can only be assigned to people who can see the project. A changed role takes effect on the person's next click instead of their next sign-in.

### 3.16

- **The database changes.** Open Leantime and click **Update Now!**, or run `php bin/leantime db:migrate`. The command line updater doesn't run this update.
- **AI assistants can sign in.** Claude, ChatGPT and other apps connect to Leantime's MCP server by signing in, with no API key. It's on by default. Set `LEAN_OAUTH_ENABLED=false` to switch it off (see [MCP server](/installation/leantime-mcp/)).
- **Update Advanced Authentication to 1.5.0** if you use it. Then signing in with a provider also works when an AI assistant connects, and the mobile app can tell whether your server sends phone notifications.
- **Phone notifications** have a new setting in **Company Settings**: what they show on lock screens. It starts at **Everything** (see [Notifications](/using-leantime/notifications/#how-do-administrators-set-the-defaults)).

### 3.15

- **3.15.1:** Users and API keys that aren't active can't sign in or use the API any more, even with an open session or an existing token. Deleting a client that has projects now also needs permission to delete projects.
- **3.15.2:** LDAP and OpenID Connect sign-ins are refused for deactivated users and for people who haven't accepted their invite yet, the same as a password sign-in.
- No database changes.

### 3.14

- **Custom Fields** versions before 1.6.0 don't load. Update Custom Fields in **My Apps** (from 3.19: the **Manage** tab of the **Plugins** page).
- No database changes.

### 3.13

- **Database update.** Adds the per-project feature switches.
- **3.13.2:** Database update.
- Leantime runs on Laravel 12. PHP 8.2 is still the minimum. The Docker images use PHP 8.4.
- **MCP Server plugin:** update to version 2.0. Version 1.x doesn't run on 3.13.
- The 3.13 releases of Custom Fields, Notes, Programs (PgmPro), Strategy Pro (StrategyPro) and Whiteboards need Leantime 3.13. Update Leantime first, then the plugins.

### 3.12

- **Database update.** Merges duplicate plugin rows that older plugin updates left behind.
- Leantime checks which versions each plugin supports. It skips plugins that don't support yours. It doesn't check plugins set in `LEAN_PLUGINS`. It assumes plugins that don't say which versions they support work with every 3.x version.
- A plugin that causes 5 errors in 10 minutes is turned off. Admins get a notification. Its license stays active.

### 3.11

- **Database update.** On MySQL and MariaDB it builds the indexes for search. On a large database this takes about 30 seconds per million rows. Don't stop it.

### 3.10

- **3.10.0:** Database update.
- **3.10.1:** Database update. The server always runs in UTC. `LEAN_DEFAULT_TIMEZONE` is now only the default for users who haven't chosen a timezone. Times saved before this release in another timezone aren't converted and can show shifted.
- **3.10.2 (security release):** Everyone is signed out once. Password reset links sent before the upgrade stop working.
  - Set `LEAN_APP_URL` to your public address. If a reverse proxy changes the host name, forms are refused without it.
  - Leantime now only trusts proxies on private networks. If your proxy or CDN connects from a public address, add it to `LEAN_TRUSTED_PROXIES`.
  - OpenID Connect sign-ins need a verified email address. For providers that don't verify email, set `LEAN_OIDC_REQUIRE_VERIFIED_EMAIL=false`.
- **3.10.3:** Password reset and invite emails only use a trusted address. If `LEAN_APP_URL` isn't set, Leantime doesn't send them until an owner or admin signs in. Plugin scheduled jobs (like Recurring Tasks and calendar sync) now run, so the first run after the upgrade can catch up on missed work.

### 3.9

- **Database update** (3.9.0 and 3.9.6).

### 3.7

- The text editor changed. Your content stays the same. Custom extensions for the old editor (TinyMCE) don't work any more.

### 3.6

- Skip 3.6.0 and 3.6.1. Upgrade straight to 3.6.2 or later.

### 3.2

- PHP 8.2 or later is required.
- Turn off all plugins before you upgrade, and make sure `storage/framework/sessions/` exists and the web server can write to it.

### From 2.x to 3.x

- Turn off all plugins in 2.x first.
- Replace all files with the new version. Don't merge old and new files.
- Leantime still reads `config/configuration.php`, but new settings only exist in `config/sample.env`. Move your settings to `config/.env` when you can.
- From 2.1 or older, you can also install the latest version fresh, import your database and copy `userfiles/` across. The database update then runs all the changes in between.

## What if something goes wrong?

**First, look at the log.** It's in `storage/logs/` in the Leantime folder. In Docker, the `logs` volume holds it. You can also run `docker compose logs leantime`.

**The Update Database page shows "There was a problem updating your database".** See [What if a database update step fails?](#database-update-failed)

**A plugin shows Not compatible.** Update it on the **Manage** tab of the **Plugins** page (**My Apps** on 3.18 or older). Leantime skipped it, so it doesn't stop the rest of Leantime.

**Pages show an error 500.** Check the log, then clear the caches:

```bash
php bin/leantime cache:clearAll
```

On package installs, also check that the server runs PHP 8.2 or later.

**Forms are refused or you can't sign in after 3.10.2.** Set `LEAN_APP_URL` to the address people use to open Leantime, including `https://`.

**Still stuck?** Ask the [Leantime community on Discord](https://discord.gg/4zMzJtAq9z). The Leantime team also offers [paid services](https://marketplace.leantime.io/product-category/services/), such as installation and managed hosting.

:::caution[Warning]
Only use `db:migrate` for database updates. The `migrate:` commands that Leantime's command line also lists come from Laravel. `migrate:fresh` deletes every table.
:::

<span id="database-update-failed"></span>

## What if a database update step fails?

Find the error, fix the cause and run the update again.

The database update runs in steps, one for each version with database changes. When a step fails, the update stops there. The steps before it stay done, so the next try starts at the step that failed.

In the browser, the Update Database page shows "There was a problem updating your database. Please check your error logs to verify your database is up to date." It doesn't say which step failed. The log and the terminal do.

1. **Find the error.** Run the update in the terminal, in the Leantime folder:

   ```bash
   php bin/leantime db:migrate
   ```

   In Docker: `docker compose exec leantime php bin/leantime db:migrate`. A failed step shows "Migration Failed" and the error under it. The log in `storage/logs/` has the same error, often with more detail. In Docker, also look at `docker compose logs leantime`.
2. **Fix the cause.** Common ones:
   - **The database user isn't allowed to change tables.** It needs the rights to create, change and drop tables and indexes in Leantime's database.
   - **The disk or the database server is full.** Free up space.
   - **The email queue table (`zp_queue`).** From 3.10.1, Leantime rebuilds this table as InnoDB with `ROW_FORMAT=DYNAMIC`. It does this when the table uses another engine (such as MyISAM) or an older InnoDB row format (`COMPACT` or `REDUNDANT`). The error starts with `Migration 30527`. Make sure your MySQL or MariaDB server can create InnoDB tables with `ROW_FORMAT=DYNAMIC`.
   - **In Docker**, see also [The update gets stuck on "Update Database"](/installation/docker-troubleshooting/#the-update-gets-stuck-on-update-database).
3. **Try again** with `php bin/leantime db:migrate` or **Update Now!** in the browser. It continues at the step that failed.
4. **Still failing? Go back to the old version.** Follow [How do I go back to the old version?](#how-do-i-go-back-to-the-old-version) in its order. Stop Leantime and put the old version back first. Then restore the database backup you made before the update. If the new version is still running, it may run the failed update again. Don't keep using a database that stopped halfway with the old version.

**Asking for help?** Include:

- the version you came from and the version you're updating to
- how you run Leantime: Docker, your own server or shared hosting
- your database and its version, for example MySQL 8.4 or MariaDB 10.11
- the full output of `php bin/leantime db:migrate` and the error lines from the log

Remove passwords, keys and email addresses first. Then ask the [Leantime community on Discord](https://discord.gg/4zMzJtAq9z), or [report a bug on GitHub](https://github.com/Leantime/leantime/issues).

## How do I go back to the old version?

Restore your backup and run the old version again:

1. **Stop Leantime,** so nobody changes data while you restore it.
   - **Docker:** `docker compose stop leantime`. The database container keeps running.
   - **Server:** stop the web server and pause the cron job.
2. **Put the old files back.**
   - **Docker:** set `LEAN_VERSION` in `.env` to your old version. Don't start the container yet.
   - **By hand:** move the old folder (`leantime-old`) back into place.
   - **Updater:** the updater copies the new files over the old ones, so there's no old folder. Download the zip of your old version from the [releases page](https://github.com/Leantime/leantime/releases). Then follow steps 2 and 4 to 7 of [How do I upgrade by hand?](#how-do-i-upgrade-by-hand): unzip it into a new folder, copy your configuration, files and plugins into it, and swap the folders.
3. **Restore the database backup** you made before the upgrade. The old version can't use a database that the new version changed. See [Backup and restore](/installation/backup-restore/).
4. **Start Leantime again.**
   - **Docker:** `docker compose up -d`.
   - **Server:** start the web server and turn the cron job back on.

## Related

- [Backup and restore](/installation/backup-restore/)
- [Install with Docker](/installation/docker/)
- [Common issues](/installation/common-issues/)
- [Plugin licenses and updates](/installation/plugin-licenses/)
- [Command line](/development/commandline/)
