---
title: "One-click installs"
description: "Installed Leantime from Coolify, Cloudron, YunoHost, TurnKey, Unraid or another one-click template? Check the version, secret key, storage, email and backups."
head:
  - tag: title
    content: "Leantime one-click installs: Coolify, Cloudron, Unraid and more"
edition: self-hosted
checked: "3.15"
---

Some hosting platforms and server tools install Leantime for you from a template of their own: Coolify, Dokploy, Easypanel, Cloudron, YunoHost, PikaPods, Elestio, TurnKey Linux, the Proxmox helper scripts, Unraid and others. This page lists what to check after such an install. Then your Leantime is safe, keeps its data and stays up to date.

:::caution[Warning]
Leantime doesn't maintain these templates and doesn't support them. Support comes from each platform. We can't guarantee that a template installs the latest Leantime version, or that every feature works on it. For Leantime that we run and support for you, see [Leantime Cloud](https://leantime.io/pricing/).
:::

Most Docker templates use the official [`leantime/leantime`](https://hub.docker.com/r/leantime/leantime) image. The ones on Coolify, Dokploy, Easypanel and Unraid do. Their settings are the same as in [Install Leantime with Docker](/installation/docker/). You change them where the platform shows the template's settings, often called environment variables.

Cloudron, YunoHost, PikaPods, Elestio, TurnKey Linux and the Proxmox helper scripts install Leantime their own way. Some of them handle updates, storage or email for you. Their sections below say what to check.

## What should I check after a one-click install?

1. **The Leantime version.** Open the help menu (the question mark icon at the top right). The version is under **System**, for example **Leantime V3.17.0**. Compare it with the [latest release](https://github.com/Leantime/leantime/releases). If it's older, update it. On a Docker template, change the image tag and redeploy, for example to `leantime/leantime:3.17.0`. On other platforms, update it the platform's way. Then open Leantime and click **Update Now!** if it asks (see [Upgrade Leantime](/installation/upgrade-guide/)). A template set to `latest` updates whenever the platform pulls the image again. Set a version number to update when you choose.
2. **The secret key, `LEAN_SESSION_PASSWORD`.** It has to be a long random value of your own. Set your own if the template doesn't set one or uses the value from Leantime's sample file. Make one with `openssl rand -base64 32`. Set it before your team starts: changing it later changes everyone's calendar (iCal) links.
3. **How long sign-ins last, `LEAN_SESSION_EXPIRATION`.** It's in minutes. 480 keeps people signed in for 8 hours without activity. Some templates set 28800, which is 20 days.
4. **The address, `LEAN_APP_URL`.** It has to be the `https://` address people open, so links in emails work. With HTTPS, also set `LEAN_SESSION_SECURE = true`.
5. **Volumes for your files** (Docker templates). Leantime keeps uploaded files in `/var/www/html/userfiles` and `/var/www/html/public/userfiles`, and plugins in `/var/www/html/app/Plugins`. Each needs a volume, or the files are gone when the platform redeploys the container. The database needs one too.
6. **Email.** Most templates don't set up email. Without it, Leantime can't send invitations, password resets or notifications. Cloudron and YunoHost set it up for you. Elsewhere, add your mail server's settings (see [Email configuration](/installation/email-configuration/)).
7. **Backups.** Check what the platform backs up. You need the database, the file volumes, and your settings with the secret key (see [Backup and restore](/installation/backup-restore/)).

Leantime's scheduled jobs (like sending notification emails) run inside the official image. There's nothing to set up for them. Templates that install Leantime without Docker need a cron job for them (see [How do I check that the jobs run?](/installation/scheduled-jobs-and-redis/#how-do-i-check-that-the-jobs-run)).

## What do I change on Coolify?

Coolify has Leantime in its services list. Its template sets up Leantime with MySQL and Redis, volumes for files and plugins, and its own secret key. Change two things:

- **The version:** the template installs a fixed Leantime version. It can be older than the latest release. Change the image tag of the Leantime service.
- **`SESSION_EXPIRATION`:** set it to `480`. The template's default, 28800, keeps people signed in for 20 days.

## What do I change on Dokploy?

Dokploy's Leantime template sets up Leantime with MariaDB, volumes for uploaded files, and its own secret key. Change three things:

- **The version:** the template uses `latest`. Set a version number, like `leantime/leantime:3.17.0`, so updates only happen when you choose.
- **`LEAN_APP_URL`:** the template sets an `http://` address. Change it to `https://` once your domain has a certificate.
- **A volume for plugins:** add one for `/var/www/html/app/Plugins`, or plugins you install are gone after a redeploy.

## What do I change on Easypanel?

Easypanel's Leantime template sets up Leantime with MySQL, but not the secret key or any volumes for files. Change three things:

- **The image:** when you create the app, Easypanel asks for the image. Enter the latest version, like `leantime/leantime:3.17.0`.
- **`LEAN_SESSION_PASSWORD`:** add it to the environment, with your own long random value.
- **Volumes:** add mounts for `/var/www/html/userfiles`, `/var/www/html/public/userfiles` and `/var/www/html/app/Plugins`. Without them, uploaded files and plugins are gone after a redeploy.

## What do I change on Cloudron?

Cloudron maintains its own Leantime app. It sets up the database and email, and installs a current version. Change one thing:

- **The admin password:** after the install, Cloudron shows a default admin account. Sign in and change its password right away.

For the app itself, ask in the [Cloudron forum](https://forum.cloudron.io/category/171/leantime).

## What do I change on YunoHost?

The YunoHost package installs a current version with MariaDB. It sends email through YunoHost's own mail server. Check two things:

- **The language:** the install form suggests French (`fr-FR`). Choose your own.
- **How long sign-ins last:** the package sets `LEAN_SESSION_EXPIRATION` to `28800`. Leantime counts minutes, so that's 20 days. Set it to `480` for 8 hours, in the app's `config/.env`.

The package also skips checking the mail server's certificate (`LEAN_EMAIL_SMTP_SSLNOVERIFY = true`). That's fine for YunoHost's own mail server. If you send through another one, set it to `false`.

## What do I change on PikaPods?

PikaPods runs Leantime for you and updates it, usually every week. Two things:

- **Finish the setup right away.** Whoever completes the install page first becomes the owner.
- **Turn on backups.** PikaPods can back up your pod every night to your own S3 storage. Switch it on in the pod's settings.

## What do I change on Elestio?

Elestio runs Leantime on a server it manages, with updates, backups and HTTPS. It uses its own image, `elestio/leantime`. Go through [What should I check after a one-click install?](#what-should-i-check-after-a-one-click-install), especially the version and email.

## What do I change on TurnKey Linux?

TurnKey Linux offers Leantime as a ready-made server image: an ISO, a virtual machine or a Proxmox template. TurnKey maintains it, not Leantime. Its updates often come months after ours. The current image installs Leantime 3.9.8.

- **Update Leantime after you install.** The image is a package installation, so follow [How do I upgrade with the command line updater?](/installation/upgrade-guide/#how-do-i-upgrade-with-the-command-line-updater) Read [What changed between versions?](/installation/upgrade-guide/#what-changed-between-versions) first. Several versions since 3.9 update the database.
- **Check the scheduled jobs** (see [How do I check that the jobs run?](/installation/scheduled-jobs-and-redis/#how-do-i-check-that-the-jobs-run)).

For the image itself, ask TurnKey's support.

## What do I change with the Proxmox helper scripts?

The community [Proxmox VE Helper-Scripts](https://community-scripts.org/scripts/leantime) have a Leantime script. A community member maintains it. It installs the newest release in a container without Docker, with Apache, PHP and MariaDB. Change three things:

- **Add the cron job.** The script doesn't add it. Without it, reminders and notification emails don't go out (see [How do I run the scheduled jobs?](/installation/scheduled-jobs-and-redis/#how-do-i-run-the-scheduled-jobs)).
- **Set the address and email.** `LEAN_APP_URL` and the email settings are empty. Set them in `/opt/leantime/config/.env`.
- **Use HTTPS.** Leantime runs on plain `http://`. Put a reverse proxy in front (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)).

## What do I change on a Simafri managed VPS?

Simafri has a [step-by-step guide](https://www.simafri.com/en/guides/self-host-leantime/) for Leantime on its managed VPS. It follows [Install Leantime with Docker](/installation/docker/), with MySQL and Caddy for HTTPS. It sets random passwords and its own `LEAN_SESSION_PASSWORD`, sets `LEAN_SESSION_EXPIRATION` to `480`, and keeps the volumes for files and plugins. The installer runs before the site is public, then `LEAN_APP_URL` gets the `https://` address, with `LEAN_SESSION_SECURE = true`. Change two things:

- **Email:** add your mail server's settings to `.env` (see [Email configuration](/installation/email-configuration/)), so Leantime can send invitations and password resets.
- **The version:** the guide sets `LEAN_VERSION` to `3.17.0`. To update, change it, pull the image and run the database update (see [Upgrade Leantime](/installation/upgrade-guide/)).

## What about Unraid and Portainer?

Both have their own pages, with the settings to change, updates and backups:

- [Install Leantime on Unraid](/installation/unraid/), from the **Apps** tab
- [Install Leantime with Portainer](/installation/portainer/), including what to change on a community template

## What about Hostinger, Railway and other platforms?

Hostinger offers Leantime on its VPS plans. Railway has several Leantime templates made by its community. Their templates can change, so go through [What should I check after a one-click install?](#what-should-i-check-after-a-one-click-install) after you install. Ask the platform's support if a setting isn't there.

## Where do I get help?

For the template, the platform's own settings and its servers, ask the platform's support. For Leantime itself, see [Common issues](/installation/common-issues/) and [Docker troubleshooting](/installation/docker-troubleshooting/), or ask in the [community chat](https://discord.gg/4zMzJtAq9z). Say which platform you installed from.

## Related

- [Install Leantime with Docker](/installation/docker/)
- [Install Leantime on Unraid](/installation/unraid/)
- [Install Leantime with Portainer](/installation/portainer/)
- [Other ways to install Leantime](/installation/other-methods/)
- [Upgrade Leantime](/installation/upgrade-guide/)
- [Backup and restore](/installation/backup-restore/)
