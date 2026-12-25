---
title: "Install Leantime with Portainer"
description: "Run Leantime in Portainer as a stack: a tested Compose file, the settings to change, how to update and back up, and what to change on a community template."
head:
  - tag: title
    content: "Install Leantime with Portainer: a tested stack"
edition: self-hosted
checked: "3.17"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "Portainer 2.x connected to a Docker environment"
    - "About 650 MB of free memory for Leantime and its database"
    - "A free port on the server, 8080 unless you choose another"
  where:
    - "Portainer: **Stacks → Add stack**"
    - "Your browser, at `http://<server address>:8080/install`"
  result: "Leantime and its database running as one Portainer stack, with your files kept in volumes"
---

Portainer is a web app for managing Docker. You can run Leantime in it as a **stack**: Leantime and its database, set up from one Docker Compose file. It's the same setup as [Install Leantime with Docker](/installation/docker/), clicked together in Portainer instead of typed in a terminal.

We tested these steps with Portainer Community Edition 2.21 and Leantime 3.17.0.

## How do I install Leantime with Portainer?

1. **Get the Compose file.** Copy the one in [Which Compose file do I use?](/installation/other-methods/#which-compose-file-do-i-use) and replace each value in angle brackets. Use the same database password in both places.
2. **Add a stack.** In Portainer, open your environment and go to **Stacks**. Click **Add stack** and name it `leantime`.
3. **Paste the file.** Under **Build method**, choose **Web editor** and paste your Compose file.
4. **Click Deploy the stack.** The first start takes a minute or more while the database sets itself up. On slow disks it can take a few minutes.
5. **Run the installer.** Open `http://<server address>:8080/install`. Enter your email address, name and company name and click **Install**. Then set your password.

Your settings are in the Compose file, so you don't need anything under **Environment variables**.

## Can I use the official docker-compose.yml and .env instead?

Yes. The [official files](https://github.com/Leantime/docker-leantime) work in Portainer with two changes:

1. **In `docker-compose.yml`, change `env_file: ./.env` to `env_file: stack.env`.** It's there twice. Portainer saves the settings you enter under **Environment variables** in a file called `stack.env`.
2. **Enter only the settings you need, one per line, without quotes or comments.** Put them in a text file and click **Load variables from .env file**:

   ```ini title="leantime.env"
   LEAN_VERSION=3.17.0
   LEAN_PORT=8080
   LEAN_APP_URL=http://<server address>:8080
   MYSQL_ROOT_PASSWORD=<database root password>
   MYSQL_DATABASE=leantime
   MYSQL_USER=leantime
   MYSQL_PASSWORD=<database password>
   LEAN_DB_HOST=mysql_leantime
   LEAN_DB_USER=leantime
   LEAN_DB_PASSWORD=<database password>
   LEAN_DB_DATABASE=leantime
   LEAN_DB_PORT=3306
   LEAN_SESSION_PASSWORD=<long random value>
   LEAN_SESSION_EXPIRATION=480
   LEAN_SESSION_SECURE=false
   LEAN_DEFAULT_TIMEZONE=America/New_York
   ```

Don't load the repository's `sample.env` as it is. Portainer keeps the quotes and the `# comments` as part of each value. The port, for example, becomes `'8080'   # The port to expose…`. One setting in that file also spans several lines. Portainer turns it into dozens of entries with broken names, and **Deploy the stack** stays greyed out.

## What should I set up before my team starts?

- **Pin a version.** Use a version number like `leantime/leantime:3.17.0`, not `latest`. Then Leantime only updates when you choose.
- **Set your own secret key** in `LEAN_SESSION_PASSWORD` before anyone uses Leantime. Changing it later changes everyone's calendar (iCal) links.
- **Use HTTPS.** Put a reverse proxy in front of the port. Then set `LEAN_APP_URL` to the `https://` address and `LEAN_SESSION_SECURE` to `true` (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)).
- **Set up email.** Without it, Leantime can't send invitations, password resets or reminders. Add your mail server's settings to the Compose file (see [Email configuration](/installation/email-configuration/)).
- **Plan your backups** (see [How do I back up Leantime in Portainer?](#how-do-i-back-up-leantime-in-portainer)).

## How do I update Leantime in Portainer?

1. **Back up first.**
2. **Open the stack** and click **Editor**.
3. **Change the version**, like `leantime/leantime:3.17.0`, to the [newest release](https://github.com/Leantime/leantime/releases). With the official files, change `LEAN_VERSION` under **Environment variables** instead.
4. **Click Update the stack.** Your data stays in the stack's volumes.
5. **Open Leantime** and click **Update Now!** if it asks (see [Upgrade Leantime](/installation/upgrade-guide/)).

## Where is my data?

In the stack's Docker volumes. You find them in Portainer under **Volumes**. Their names start with the stack name, like `leantime_userfiles`:

| Volume | What it holds |
| --- | --- |
| `leantime_db_data` | The database: projects, to-dos, users, everything you type |
| `leantime_userfiles` | Files people upload |
| `leantime_public_userfiles` | Your logo and other public images |
| `leantime_plugins` | Plugins you install |
| `leantime_logs` | Leantime's log |

Removing the stack keeps the volumes. Deleting the volumes deletes your data.

## How do I back up Leantime in Portainer?

Back up three things: the database, the files and the stack's settings. Run the commands in a terminal on the server. Portainer names the containers after the stack, like `leantime-leantime_db-1` and `leantime-leantime-1`. Check yours under **Containers**.

1. **The database:**

   ```bash
   docker exec leantime-leantime_db-1 sh -c 'exec mysqldump --no-tablespaces -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' > leantime_backup_$(date +%Y%m%d).sql
   ```

2. **The files:**

   ```bash
   docker cp leantime-leantime-1:/var/www/html/userfiles ./userfiles_backup
   docker cp leantime-leantime-1:/var/www/html/public/userfiles ./public_userfiles_backup
   docker cp leantime-leantime-1:/var/www/html/app/Plugins ./plugins_backup
   ```

3. **The settings.** Open the stack, click **Editor** and copy the Compose file. With the official files, also copy the settings under **Environment variables**. Keep the copy private. It holds the secret key and the passwords.

A restore needs the same secret key. Otherwise everyone's calendar (iCal) links change. For the restore steps, see [Backup and restore](/installation/backup-restore/). Where that page uses `docker compose exec` or `docker compose cp`, use `docker exec` or `docker cp` with your container names.

## How do I install plugins?

Install them on the **Plugins** page in Leantime as usual (**Leantime Apps** on 3.18 or older). They're saved in the plugins volume, so they stay after updates (see [Install and configure plugins](/installation/plugin-installation/)).

## Can my phone or an AI assistant connect?

Yes, once Leantime has an HTTPS address that they can reach. The phone app also needs the Advanced Authentication plugin (see [Set up the mobile app](/installation/mobile-app-setup/)). For AI assistants, see [MCP server](/installation/leantime-mcp/).

## I installed Leantime from a Portainer template. What should I change?

Some community template lists for Portainer include Leantime. Leantime doesn't maintain these templates. One that's often used was written for older versions. Check these things in yours:

- **The port.** Since Leantime 3.4 the container listens on port 8080. A template that maps to port 80, like `4805:80`, shows no page at all. Change it to `4805:8080`.
- **Volumes for files.** The stack needs volumes for `userfiles`, `public/userfiles` and `app/Plugins`. Without them, uploads, your logo and plugins are gone after an update.
- **The secret key.** Without `LEAN_SESSION_PASSWORD`, set your own long random value.
- **Passwords.** Replace any passwords written into the template.
- **The database version.** MySQL 5.7 no longer gets security fixes. The official setup uses MySQL 8.4.

The easiest fix is to move to the stack on this page.

## How do I move from a template to this setup?

It works like moving to a new server. Export the database and copy the files out of the old stack. Then deploy the new stack and bring them in. Follow [Move Leantime to a new server](/installation/move-server/#move-a-docker-installation), with these differences:

- **Use the same Leantime version** in the new stack as in the old one. Update afterwards. Versions before 3.4 listen on port 80. For those, map the port as `8080:80` for now. Change it to `8080:8080` once you update to 3.4 or later.
- **Copy the files out of the container** if the old stack has no volumes for them, before you change anything. For example: `docker cp leantime:/var/www/html/userfiles ./userfiles`. Do the same for `/var/www/html/public/userfiles` and `/var/www/html/app/Plugins`.
- **Don't run the installer** in the new stack. Import the database first.
- **Keep the old stack** stopped, not removed, until the new one works.

## What if something goes wrong?

| What you see | Why | What to do |
| --- | --- | --- |
| **Deploy the stack** stays greyed out | A setting has a broken name, often after loading `sample.env` | Use the short list above, without quotes or comments. |
| The page doesn't load at all | The port is mapped to 80 | Map it to 8080, like `8080:8080`. |
| "The database won't accept the password" | The two database passwords differ, or a value has quotes in it | See [The database won't accept the password](/installation/docker-troubleshooting/#the-database-wont-accept-the-password-or-the-install-fails-with-a-database-error). |
| Uploads or the logo are gone after an update | The stack has no volumes for them | Add the volumes from the Compose file above. |
| Logged out right after logging in | `LEAN_SESSION_SECURE` is `true` over plain `http://`, or `LEAN_APP_URL` doesn't match the address you use | Match both to how you open Leantime. |

To see what's wrong, open **Containers**, click the Leantime container and open **Logs**. More in [Docker troubleshooting](/installation/docker-troubleshooting/).

## Related

- [Install Leantime with Docker](/installation/docker/)
- [Install Leantime on Unraid](/installation/unraid/)
- [One-click installs](/installation/one-click-installs/)
- [Upgrade Leantime](/installation/upgrade-guide/)
