---
title: "System requirements"
description: "What self-hosted Leantime needs: PHP 8.2+ and its extensions, MySQL 8 or MariaDB 10.6+, Apache or Nginx and writable folders, or just a Docker host."
head:
  - tag: title
    content: "Leantime system requirements: PHP, MySQL and Docker"
---

Leantime needs **PHP 8.2 or later** and a database (**MySQL 8.0+**, **MariaDB 10.6+** or **PostgreSQL**), or a machine that runs **Docker**. These requirements apply to Leantime 3.2 and later. PostgreSQL works from Leantime 3.7.

**For the phone app**, your server also needs the paid Advanced Authentication plugin. See [Set up the mobile app](/installation/mobile-app-setup/).

## What do I need to run Leantime with Docker?

- **Docker with Docker Compose.** The official image [`leantime/leantime`](https://hub.docker.com/r/leantime/leantime) already contains PHP, the web server and every PHP extension Leantime needs. It runs on amd64 and ARM (arm64 and 32-bit arm), so it works on Raspberry Pi, Apple Silicon and ARM cloud servers.
- **A database:** MySQL 8.0+, MariaDB 10.6+ or PostgreSQL. The example Docker Compose file starts MySQL 8.4 for you. The image already includes the PostgreSQL driver.

See [Docker based installation](/installation/docker/).

## What do I need for a package installation?

| Component | Requirement |
|---|---|
| PHP | 8.2 or later. The official Docker image uses PHP 8.4. |
| Database | MySQL 8.0 or later (8.4 LTS recommended), MariaDB 10.6 or later, or PostgreSQL (Leantime 3.7 and later) |
| Web server | Apache 2.4 with `mod_rewrite`, or Nginx with PHP-FPM. IIS works with some changes (see [IIS](/installation/common-issues/#install-shows-404-403-a-blank-page-or-loops)). |
| Scheduled jobs | A cron job that runs every minute, or `php bin/leantime schedule:work` kept running as a service. They send notification emails and run the daily jobs. See [Scheduled jobs, the queue and Redis](/installation/scheduled-jobs-and-redis/). |
| Operating system | Any Linux distribution that provides PHP 8.2+. Ubuntu 24.04 LTS ships PHP 8.3 and Debian 12 ships PHP 8.2. Ubuntu 22.04 ships PHP 8.1, which is too old. Install a newer PHP from a third-party repository. |

See [Package based installation](/installation/package-installation/).

## Which setups does Leantime test?

Our automatic tests run on MySQL, and we also support MariaDB and PostgreSQL.

| Setup | What to expect |
|---|---|
| MySQL 8.0 or later | Our automatic tests run on MySQL. This is the safest choice. |
| MariaDB 10.6 or later | Supported. We test it less, so try updates on a copy first. |
| PostgreSQL (Leantime 3.7 and later) | Supported. We test it less, so try updates on a copy first. Some plugins need MySQL or MariaDB. |
| Anything else | It may work. Tell us what you find. |

- **Before you update,** make a backup. See [Backup and restore](/installation/backup-restore/).
- **Before you buy a plugin for PostgreSQL,** check that it works there. See [Your database is PostgreSQL](/installation/plugin-installation/#your-database-is-postgresql).

**Did something break?** [Open an issue on GitHub](https://github.com/Leantime/leantime/issues/new/choose) and send us:

- **Your Leantime version.** It's in the help menu (the **?** at the top right), under **System**.
- **Your database and its version,** like MySQL 8.4. Run `SELECT VERSION();` in the database to see it.
- **Your PHP version.** Run `php -v` on the server.
- **How you run Leantime:** with Docker or on your own server.
- **The error log.** See [Where do I find the error?](/installation/common-issues/#where-do-i-find-the-error) Remove passwords and keys before you send it.

## Which PHP extensions does Leantime need?

All of these must be enabled:

- BC Math (`bcmath`)
- Ctype
- cURL
- DOM
- Exif
- Fileinfo
- Filter
- GD
- Hash
- LDAP
- Multibyte String (`mbstring`)
- MySQL (`mysqli` and `pdo_mysql`)
- PostgreSQL (`pdo_pgsql`), only if you use PostgreSQL
- OPcache
- OpenSSL
- PCNTL
- PCRE
- PDO
- Phar
- POSIX
- Session
- SimpleXML
- Tokenizer
- Zip (`zip`), to install and update plugins

Run `php -m` on the server to list the extensions that are enabled.

## How should the database be set up?

- Create an empty database and a user with full rights on it. The installer at `/install` creates the tables.
- On MySQL and MariaDB, use the `utf8mb4` character set with the `utf8mb4_unicode_ci` collation. Leantime uses these by default (`LEAN_DB_CHARSET`, `LEAN_DB_COLLATION`).
- You don't need to change the server's SQL mode. Leantime sets its own SQL mode for its connections.

### Using PostgreSQL

MySQL is the default. To use PostgreSQL, add these to your configuration before you run the installer:

```ini
LEAN_DB_DEFAULT_CONNECTION = 'pgsql'
LEAN_DB_PORT = '5432'
# Optional
LEAN_DB_SCHEMA = 'public'
LEAN_DB_SSLMODE = 'prefer'
LEAN_DB_DISABLE_PREPARES = false
```

- **`LEAN_DB_SCHEMA`** is the schema Leantime keeps its tables in. Create the schema before you install. To change it later, move the tables to the new schema first. Before Leantime 3.19, the installer put the tables in `public` whatever this said. The site then sent you back to the installer.
- **`LEAN_DB_DISABLE_PREPARES = true`** is for a connection pooler such as PgBouncer. Without it, queries can fail with `prepared statement "pdo_stmt_..." does not exist`. Queries stay just as safe. MySQL ignores it. Leantime 3.19 and later.

To see what to expect on PostgreSQL and what to send us when something breaks, see [Which setups does Leantime test?](#which-setups-does-leantime-test)

## Which folders must be writable?

The web server user (usually `www-data` or `apache`) must be able to write to `storage/`, `bootstrap/cache/`, `userfiles/`, `public/userfiles/` and `app/Plugins/`. See [Common issues](/installation/common-issues/) if logins or uploads fail after installation.

## Can I run Leantime on an older PHP version?

No. Leantime 3.2 and later need PHP 8.2. Only Leantime 3.0 and 3.1 ran on PHP 8.1. Older releases don't get security fixes, so upgrade PHP rather than stay on an old Leantime version. See the [upgrade guide](/installation/upgrade-guide/).
