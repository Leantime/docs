---
title: "Common issues"
description: "Fix common self-hosted Leantime problems: the login page reloads, /install shows 404 or loops, 500 errors, missing styles, failed uploads and unsent emails."
head:
  - tag: title
    content: "Leantime troubleshooting: login loops, 500 errors, no styles"
---

Fixes for the problems people most often hit when they install, update or run Leantime themselves. Find your symptom or error message below. If you run Leantime in Docker, also see [Docker troubleshooting](/installation/docker-troubleshooting/).

## Where do I find the error?

Leantime writes errors to the `storage/logs/` folder inside the Leantime folder, in `leantime.log` or a dated file such as `leantime-2026-11-12.log`. In Docker, run `docker compose logs leantime` or open a shell with `docker compose exec leantime sh` (the image has no bash).

By default only errors are logged. For more detail, set `LEAN_DEBUG = 1` in `config/.env`, try again, then set it back to `0`. Debug mode shows internal details, so don't leave it on.

:::tip
Stuck? Paste the error line into your AI assistant, with this page's Markdown copy. For the copy, end the address with `.md` instead of the slash. Remove passwords and secrets first.
:::

## Installing

### /install shows 404, 403, a blank page or loops

**404 or 403:** the web server isn't pointing at Leantime's `public/` folder, or URL rewriting is off.

- Point the site's document root at `public/`, not the Leantime folder itself.
- **Apache:** enable `mod_rewrite` and allow `.htaccess` files (`AllowOverride All`). On some shared hosts (for example IONOS) you also need `RewriteBase /` on the line after `RewriteEngine On` in `public/.htaccess`.
- **Nginx:** add `try_files $uri $uri/ /index.php?$args;` to `location /`. See [Install from the release package](/installation/package-installation/).
- **IIS:** install the IIS URL Rewrite module. Leantime ships the rules in `public/web.config`. Set `index.php` as the default document and give the IIS user write access to `storage/`, `bootstrap/cache/`, `userfiles/`, `public/userfiles/` and `app/Plugins/`.

**It keeps redirecting to /install:** set `LEAN_APP_URL` with the protocol. Include the port if you use one. Then empty `storage/framework/cache/` and `storage/framework/sessions/`. If this is a **new install with no data yet**, also start again with an empty database.

:::danger
Never empty the database of a Leantime that's already in use. An existing install that suddenly redirects to `/install` usually has wrong database settings in `.env`. Fix those instead. Back up before you change anything.
:::

**Note:** A log line like `Table 'leantime.zp_user' doesn't exist` before you've run the installer is expected. It means Leantime hasn't been installed yet.

<span id="install-database-connection"></span>

### Why can't the installer connect to the database?

Leantime can't reach your database with the settings it has. On Leantime 3.18 and older the installer only says "There was an error installing the database, please check the error log for more details". The log (see [Where do I find the error?](#where-do-i-find-the-error)) then shows a connection error, for example:

- `SQLSTATE[HY000] [2002] Connection refused` or `getaddrinfo failed`: the host or port is wrong, or the database server isn't running.
- `SQLSTATE[HY000] [1045] Access denied for user`: the user name or password is wrong.
- `SQLSTATE[HY000] [1049] Unknown database`: the database doesn't exist yet.

From Leantime 3.10.3 you can check the connection in a browser. Open your Leantime address with `/health` at the end, for example `https://projects.example.com/health`. It shows `{"status":"ok"}` when Leantime can reach the database, and `{"status":"error"}` when it can't.

1. **Check the database settings.** They're in `config/.env` in the Leantime folder: `LEAN_DB_HOST`, `LEAN_DB_DATABASE`, `LEAN_DB_USER` and `LEAN_DB_PASSWORD`. Put the port in `LEAN_DB_PORT`, not in the host. In Docker, they're in the `.env` file next to `docker-compose.yml`. With `docker run`, they're the `-e` options.
2. **Create the database first.** The installer creates tables, not the database. Create an empty database and a user with full rights on it (see [Get the files and the database ready](/installation/package-installation/#get-the-files-and-the-database-ready)).
3. **In Docker, use the database container's name as the host.** Inside a container, `localhost` is the Leantime container itself. With the official `docker-compose.yml`, the host is `leantime_db`. With `docker run`, use the name of your database container (for example `mysql_leantime`). The password in `LEAN_DB_PASSWORD` must match `MYSQL_PASSWORD`. Changed it after the first start? See [The database won't accept the password](/installation/docker-troubleshooting/#the-database-wont-accept-the-password-or-the-install-fails-with-a-database-error).
4. **On your own server, try `127.0.0.1` instead of `localhost`** (or the other way round). MySQL treats them as different hosts with different permissions.
5. **Apply the change.** In Docker, run `docker compose up -d`. It recreates the container with the new settings. Then open `/install` again.

### "There was an error installing the database"

The installer shows this when it can't create Leantime's tables. The real error is in the log (see [Where do I find the error?](#where-do-i-find-the-error)). It's usually one of these:

- **Leantime can't connect to the database.** See [Why can't the installer connect to the database?](#install-database-connection).
- **Tables from an earlier try are still there.** The installer creates every table from scratch, so leftover `zp_` tables make it fail. See [What if the install stopped halfway and every new try fails?](#install-incomplete).
- **The database user can't create tables,** or the database in `LEAN_DB_DATABASE` doesn't exist. Create the database, and give the user full rights on it (see [Get the files and the database ready](/installation/package-installation/#get-the-files-and-the-database-ready)).
- **The database server is too old.** Leantime needs MySQL 8.0+, MariaDB 10.6+ or PostgreSQL (see [Which setups does Leantime test?](/installation/system-requirements/#which-setups-does-leantime-test)).

<span id="install-incomplete"></span>

### What if the install stopped halfway and every new try fails?

If nobody has used this Leantime yet, empty the database and run the installer again.

An install that stops partway leaves some of Leantime's tables behind. The installer creates every table from scratch, so each new try then fails on the tables that are already there. You can tell by one of these, on a Leantime nobody has signed in to yet:

- Every try shows "There was an error installing the database". The log says a table already exists (`SQLSTATE[42S01]: Base table or view already exists`).
- Leantime shows "A new version has been installed. To use Leantime you will need to update your database." Then the update ends with "There was a problem updating your database." The install made the tables but not your account.

:::danger[Only for a brand new install with nothing in it]
The steps below delete everything in the database. Do them only if this Leantime has never been used. If anyone has signed in, made a project or added a to-do, stop here. The cause is something else, usually wrong database settings. See [Why does Leantime show the install page when it was already set up?](#install-has-data).
:::

1. **Check that it's the right database.** Look at `LEAN_DB_DATABASE` in `config/.env` (in Docker, in the `.env` file). Make sure no other app uses the same database.
2. **Empty the database.**
   - **Docker with the official `docker-compose.yml`:** in the folder with `docker-compose.yml`, run `docker compose down -v`. Then run `docker compose up -d`. `-v` deletes the database volume and the other volumes of this Leantime, so it starts completely fresh.
   - **Your own server:** delete the database and create it again with the same name. The user keeps its rights. In the commands below, replace `your_database` with the name in `LEAN_DB_DATABASE` from step 1. Check it twice: this deletes that database. In the MySQL command line:

     ```sql
     DROP DATABASE your_database;
     CREATE DATABASE your_database;
     ```

   - **Shared hosting:** open **phpMyAdmin** and select the database. Select **Check all** under the table list, then choose **Drop**.
3. **Clear Leantime's cache.** On your own server or shared hosting, empty `storage/framework/cache/` in the Leantime folder. Docker starts with an empty cache.
4. **Open `/install` again** and fill in the form.

Same error again? Find the first error in the log. That's usually why the first try stopped. A common cause is a database user that can't create tables (see [Why can't the installer connect to the database?](#install-database-connection)).

<span id="install-has-data"></span>

### Why does Leantime show the install page when it was already set up?

Leantime shows the install page when it can't read its table of user accounts, `zp_user`. On a Leantime that people use, it's usually looking at the wrong database. Sometimes that table is gone. Don't install again. A new install can't bring the old data back.

1. **Check the database settings.** Look at `LEAN_DB_HOST`, `LEAN_DB_DATABASE` and `LEAN_DB_USER` in `config/.env` (in Docker, in the `.env` file). A wrong or missing line makes Leantime open another database, or none. Fix it, then apply the change. On Docker, run `docker compose up -d`.
2. **On Docker, check the database volume.** Your data lives in the volume of the database container. Docker names volumes after the folder with `docker-compose.yml`. Renamed or moved that folder? Then Docker made a new volume, and it's empty. Run `docker volume ls` to find the old one.
3. **Check the tables.** Open the database in phpMyAdmin or the MySQL command line. Leantime's tables start with `zp_`. If they're there but `zp_user` is missing, restore the database from your last backup (see [Restore Database](/installation/backup-restore/#restore-database)).

Still stuck? Don't change anything else. [Back up the database](/installation/backup-restore/) and ask for help (see [Still stuck?](#still-stuck)).

### 500 Internal Server Error right after installing

- **The database settings are wrong.** Put the port in `LEAN_DB_PORT`, not in `LEAN_DB_HOST`. If `localhost` fails, try `127.0.0.1`: MySQL treats them as different hosts with different permissions.
- **PHP is too old, or an extension is missing.** Leantime needs PHP 8.2 or later and the extensions on the [System requirements](/installation/system-requirements/) page. Check what the web server actually runs, not just the command line: shared hosts often run a different PHP version for websites.
  - `Call to undefined method ReflectionFunction::isAnonymous()` means PHP older than 8.2 is running.
  - `A facade root has not been set` means Leantime failed very early, usually because of a missing extension.
- **`LEAN_SESSION_SECURE = true` over http.** See [the login section](/installation/common-issues/#the-login-page-just-reloads-or-im-logged-out-on-every-click).

### PHP Parse error: syntax error, unexpected '|'

The server runs PHP 7. Leantime needs PHP 8.2 or later. See [System requirements](/installation/system-requirements/).

### Folder 'vendor' cannot be found

You downloaded the source code instead of the release package. Use the release package `Leantime-vX.Y.Z.zip` (for example `Leantime-v3.14.0.zip`) from [GitHub releases](https://github.com/Leantime/leantime/releases), not the "Source code" download. Or build the source as described in [Local development setup](/installation/development/).

### Leantime looks unstyled after installing

If the pages show plain text without colors or layout, the stylesheets didn't load.

- **You installed from source:** the stylesheets have to be built first. See [Local development setup](/installation/development/), or use the release package instead.
- **You run Leantime in a subfolder or behind HTTPS:** set `LEAN_APP_URL` to the full address. A `https://` site with `LEAN_APP_URL` on `http://` (or empty) makes the browser block the stylesheets as mixed content. See [Run Leantime in a subfolder](/installation/subfolder/).

## Signing in

### The login page just reloads, or I'm logged out on every click

You enter the right email and password, and the login page comes back without an error. The address may show `?redirect=%2Fdashboard%2Fhome`. Check these, in order:

1. **`LEAN_SESSION_SECURE` doesn't match how you open Leantime.** With `true`, the browser only sends the login cookie over `https://`. Use `false` if people reach Leantime over plain `http://`, and `true` once it's on HTTPS.
2. **`LEAN_APP_URL` is missing or wrong.** Set it to the exact address in the browser's address bar, with `http://` or `https://`, for example `LEAN_APP_URL = 'https://projects.example.com'`.
3. **The session folder isn't writable.** The web server's PHP user (often `www-data`) must be able to write to `storage/` and everything in it, including `storage/framework/sessions`.
4. **A proxy or CDN on a public address sits in front.** Leantime trusts proxies on private networks (Docker, your LAN) automatically. For Cloudflare or another public proxy, list its addresses in `LEAN_TRUSTED_PROXIES` (see [Which proxies does Leantime trust?](/installation/reverse-proxy/#which-proxies-does-leantime-trust)).

After a change, clear your browser's cookies for the site and try again.

:::note
Upgrading from Leantime 3.1 or earlier and logged out on every click? Those versions tied a login to the visitor's IP address. This broke logins behind some proxies and with IPv6. Current versions don't, so updating fixes it.
:::

### I forgot the admin password and email doesn't work

You can create a new Owner account from the command line, or set a new password in the database. Both are in [I'm locked out. How do I reset the admin password?](/installation/frequently-asked-questions/#im-locked-out-how-do-i-reset-the-admin-password)

## After an update

### The login works but stops after an update

If a plugin isn't compatible with the new version, Leantime shows it as **Not compatible** on the **Manage** tab of the **Plugins** page (**My Apps** on 3.18 or older). It also turns the plugin off, so it can't block logins. On versions before 3.12, disable plugins before a major upgrade. If you're already locked out, move the plugin folders out of `app/Plugins/` and log in. Then click **Install again** next to each marketplace plugin on the **Manage** tab. For plugins you added by hand, copy in a version that supports your Leantime. On 3.18 or older, install them again in **My Apps** with your keys.

### mkdir(): No such file or directory after an update

An old version removed cache folders. Running the update as root then left the new ones owned by root. Create the missing folder, make `storage/` writable by the PHP user, and update to the latest version.

## Email, uploads and saving

### Emails aren't sent

1. **Use lowercase values.** `LEAN_EMAIL_SMTP_SECURE` must be `tls` (with port 587) or `ssl` (with port 465). Uppercase `SSL` makes Leantime connect without encryption and wait until it times out. This can show as `Gateway Timeout` or `SMTP connect() failed`. If one port doesn't work, try the other.
2. **Set `LEAN_APP_URL`.** Without it, Leantime doesn't send password reset and invitation emails, and the log says `the application URL is unknown`.
3. **Set the sender.** `LEAN_EMAIL_RETURN` is the From address and must be one your mail provider lets you send from. `LEAN_EMAIL_FROM_NAME` sets the name people see.
4. **Send a test email** from the Leantime folder:

   ```bash
   php bin/leantime email:testemail --address="you@example.com"
   ```

   With `LEAN_DEBUG = 1`, the conversation with the mail server is written to the log.

See [Email and SMTP configuration](/installation/email-configuration/) for provider examples. If only some people miss emails, their company's email filter may be holding them (see [Not getting emails from Leantime](/using-leantime/missing-emails/)).

### I can't upload files

- The PHP user must be able to write to `userfiles/` and `public/userfiles/`.
- Large files: raise `upload_max_filesize` and `post_max_size` in PHP. On Nginx, also raise `client_max_body_size`. If a reverse proxy sits in front, raise its limit too.

### Saving or editing returns 404 (PUT, PATCH or DELETE)

Your Apache or IIS configuration only allows GET and POST. Leantime uses all HTTP methods. On Apache, add this to `.htaccess` or the site configuration:

```apache
<Limit GET POST PUT OPTIONS DELETE PATCH HEAD>
    Require all granted
</Limit>
<LimitExcept GET POST PUT OPTIONS DELETE PATCH HEAD>
    Require all denied
</LimitExcept>
```

On IIS, allow the methods for PHP:

1. In IIS Manager, select the Leantime site and open **Handler Mappings**.
2. Open the PHP entry that the site uses and click **Request Restrictions…**.
3. On the **Verbs** tab, choose **One of the following verbs** and enter `GET,HEAD,POST,PUT,PATCH,DELETE,OPTIONS`.
4. Click **OK** in both windows. If IIS asks to create a FastCGI application, click **Yes**.

If the path to `php-cgi.exe` has a space in it, put it in double quotes in the **Executable** field. You may need to do these steps again after you update PHP.

### "Cross-site request blocked."

Leantime refused a form submission because it seemed to come from another site. This happens when the address in the browser doesn't match `LEAN_APP_URL`, for example `http://` versus `https://`, a different port, or a proxy that changes the host name. Fix `LEAN_APP_URL` (and the proxy's `Host` header).

## Speed

### Leantime is slow or pages hang

1. **Every page loads until it times out?** If you use Redis, set `LEAN_REDIS_SCHEME`. Without it, Leantime connects with TLS. A Redis without TLS never answers (see [How do I turn on Redis?](/installation/scheduled-jobs-and-redis/#how-do-i-turn-on-redis)).
2. **Update to Leantime 3.19 or later.** It makes the board, My Work and All Timesheets faster (see the [upgrade guide](/installation/upgrade-guide/)).
3. **Only big projects are slow?** Finished to-dos stay in the Table and List until they're archived. Archive the old ones (see [Keep Leantime fast](/using-leantime/keep-leantime-fast/)).

## Still stuck?

Search for your error message, then ask the community.

- Search [GitHub issues](https://github.com/Leantime/leantime/issues?q=is%3Aissue) for your error message.
- Ask in the [community chat](https://discord.gg/4zMzJtAq9z). Include your Leantime version, how you installed it, and the log lines.
- Need someone to fix it for you? See the [support and installation services](https://marketplace.leantime.io/) on the marketplace.
