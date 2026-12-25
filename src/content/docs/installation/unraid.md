---
title: "Install Leantime on Unraid"
description: "Install Leantime on Unraid from the Apps tab: the database it needs, the template settings to change, folder permissions, updates and backups."
head:
  - tag: title
    content: "Install Leantime on Unraid: template settings to change"
edition: self-hosted
checked: "3.17"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "Unraid with the **Apps** tab (Community Applications)"
    - "A MariaDB or MySQL container for Leantime's database"
    - "About 650 MB of free memory for Leantime and its database"
  where:
    - "Unraid: the **Apps** tab"
    - "Unraid: the **Terminal**, for the folder permissions"
    - "Your browser, at `http://<server address>:8080/install`"
  result: "Leantime running on Unraid, with its files in `/mnt/user/appdata/leantime`"
---

Unraid's **Apps** tab (Community Applications) has a Leantime template. It uses the official [`leantime/leantime`](https://hub.docker.com/r/leantime/leantime) image. A community member maintains the template, not Leantime, so a few of its settings need changing before you use it.

Leantime keeps its data in a database that the template doesn't include. You install that first.

## How do I install Leantime on Unraid?

1. **Install a database.** From the **Apps** tab, install MariaDB or MySQL. In its settings, create a database and a user for Leantime, with a strong password. Note the port it uses, usually 3306.
2. **Open the Leantime template.** Search the **Apps** tab for `leantime` and click **Install**.
3. **Change these settings** before you click **Apply**:

   | Setting | What to put there |
   | --- | --- |
   | **Repository** | A version number, like `leantime/leantime:3.17.0`. The template uses `latest`, which updates whenever Unraid pulls the image. |
   | `LEAN_DB_HOST` and `LEAN_DB_PORT` | Your Unraid server's IP address and the database's port |
   | `LEAN_DB_USER`, `LEAN_DB_PASSWORD`, `LEAN_DB_DATABASE` | The user, password and database from step 1. The template's password is `password`. |
   | `LEAN_APP_URL` | The address you open Leantime at, like `http://192.168.1.20:8080`. The template's example uses port 8000, which doesn't match. |
   | `LEAN_SESSION_PASSWORD` | Your own long random value. Make one with `openssl rand -base64 32`. The template comes with a public sample value. |
   | `LEAN_TRUSTED_PROXIES` | Leave it empty. A value that trusts every visitor lets anyone fake their address and get around the sign-in limits. When it's empty, Leantime trusts proxies on your own network. |
   | `LEAN_DEFAULT_TIMEZONE` | Your time zone, like `Europe/Berlin` |

4. **Give Leantime its folders.** The template's note says to make the folders writable for everyone (`chmod -R 777`). Give them to the user Leantime runs as instead. Open the **Terminal** and run:

   ```bash
   chown -R 1000:0 /mnt/user/appdata/leantime
   ```

   Leantime's image runs as user 1000. Without this, uploads, your logo and plugin installs fail.
5. **Run the installer.** Open `http://<server address>:8080/install`. Enter your email address, name and company name and click **Install**. Then set your password.

## What should I set up before my team starts?

- **Set up email.** The template has no email settings. Without them, Leantime can't send invitations, password resets or reminders. Edit the container and add each setting with **Add another Path, Port, Variable, Label or Device**, as a **Variable** (see [Email configuration](/installation/email-configuration/)).
- **Use HTTPS.** Put a reverse proxy in front of Leantime, like the ones from the **Apps** tab. Then set `LEAN_APP_URL` to the `https://` address and `LEAN_SESSION_SECURE` to `true` (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)).
- **Set your own secret key** before anyone uses Leantime. Changing `LEAN_SESSION_PASSWORD` later changes everyone's calendar (iCal) links.
- **Plan your backups** (see [How do I back up Leantime on Unraid?](#how-do-i-back-up-leantime-on-unraid)).

## How do I update Leantime on Unraid?

1. **Back up first.**
2. **Edit the container** on the **Docker** tab.
3. **Change the version** in **Repository** to the [newest release](https://github.com/Leantime/leantime/releases), and click **Apply**.
4. **Open Leantime** and click **Update Now!** if it asks (see [Upgrade Leantime](/installation/upgrade-guide/)).

## Where is my data?

- **The database** is in your MariaDB or MySQL container's appdata folder.
- **Leantime's files** are under `/mnt/user/appdata/leantime`: uploaded files, your logo, plugins and logs.

## How do I back up Leantime on Unraid?

Back up three things:

- **A database dump.** Copying the database's raw files while it runs may not restore. Take a dump with `mysqldump` (or `mariadb-dump`) from the database container's console instead (see [Backup and restore](/installation/backup-restore/)).
- **The appdata folder** `/mnt/user/appdata/leantime`, for example with an appdata backup plugin from the **Apps** tab.
- **The container's settings.** They aren't in appdata. Unraid keeps them on the USB flash drive, in a file named after the container, like `my-Leantime.xml`. It's in the folder `/boot/config/plugins/dockerMan/templates-user/`. Back up the flash drive from **Main → Flash → Flash Backup**, or copy that file. Keep it private. It holds the secret key and the passwords.

When you restore, use the same `LEAN_SESSION_PASSWORD`. Otherwise everyone's calendar (iCal) links change.

## How do I install plugins?

Install them on the **Plugins** page in Leantime as usual. The template maps the plugins folder to `appdata`, so plugins stay after updates (see [Install and configure plugins](/installation/plugin-installation/)).

## Can I use Docker Compose instead?

Yes. Unraid can run Compose files with a Compose plugin from the **Apps** tab. Then follow [Install Leantime with Docker](/installation/docker/). It includes the database, so you don't need a separate one.

## Can my phone or an AI assistant connect?

Yes, once Leantime has an HTTPS address that they can reach. The phone app also needs the Advanced Authentication plugin (see [Set up the mobile app](/installation/mobile-app-setup/)). For AI assistants, see [MCP server](/installation/leantime-mcp/).

## What if something goes wrong?

| What you see | Why | What to do |
| --- | --- | --- |
| Uploads, the logo or plugin installs fail | Leantime can't write to its folders | Run the `chown` from step 4 again. |
| "The database won't accept the password" | The settings don't match the database | Check `LEAN_DB_HOST`, the port, the user and the password. The host is your server's IP address, not `localhost`. |
| The page doesn't load | The port is mapped to something other than 8080 inside the container | The container port is 8080. Only change the host port. |
| Logged out right after logging in | `LEAN_SESSION_SECURE` is `true` over plain `http://`, or `LEAN_APP_URL` doesn't match the address you use | Match both to how you open Leantime. |
| The logo is gone after an update | The public files folder isn't mapped | Map `/var/www/html/public/userfiles` to a folder in `appdata`. |

To see what's wrong, click the Leantime icon on the **Docker** tab and choose **Logs**. More in [Docker troubleshooting](/installation/docker-troubleshooting/).

## Related

- [Install Leantime with Docker](/installation/docker/)
- [Install Leantime with Portainer](/installation/portainer/)
- [Synology NAS](/installation/synology/)
- [One-click installs](/installation/one-click-installs/)
