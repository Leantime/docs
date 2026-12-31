---
title: "Local development setup"
description: "Run Leantime locally to work on the code: the Docker development environment with MySQL, mail and S3 servers, or a setup on your own machine."
glance:
  minutes: 20
  level: "Advanced"
  needs:
    - "`docker`, `docker compose`, `make`, `composer` and `npm` installed"
    - "PHP 8.2 or later on your computer, with the PHP extensions Leantime needs (`make run-dev` runs Composer there)"
    - "A copy (clone) of the Leantime repository"
  where:
    - "A terminal in the root of the Leantime repository"
    - "Your browser, to open Leantime and the test tools"
  result: "A local Leantime for development, with its own MySQL database, a mail catcher (MailDev), Redis and S3 test storage."
---

How to run Leantime from source to work on its code. To run Leantime for your team, use [Docker](/installation/docker/) or a [package installation](/installation/package-installation/) instead.

## Development using Docker

You need `git`, `docker` (with `docker compose`), `make`, `composer`, `npm`, and PHP 8.2 or later on your computer with the [PHP extensions Leantime needs](/installation/system-requirements/#which-php-extensions-does-leantime-need). `make run-dev` runs `composer install` on your computer before it starts the containers. Composer checks that PHP and those extensions are there.

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/Leantime/leantime.git
   cd leantime
   ```

2. Install the dependencies, build the JavaScript and CSS, and start the containers:

   ```bash
   make run-dev
   ```

3. Open [http://localhost:5080](http://localhost:5080) (or `https://localhost:5443`) and follow the installer.

The containers mount your repository folder, so code changes show up without a rebuild. After changing JavaScript or CSS, run `npx mix` again.

### What the development environment includes

| Service | What it's for | How to reach it |
|---------|---------------|-----------------|
| `leantime-dev` | Leantime, with Xdebug | `http://localhost:5080` |
| `leantime-db` | MySQL 8.4. Database, user and password are all `leantime` | From your computer: run `docker compose --file .dev/docker-compose.yaml port leantime-db 3306` for the port |
| `maildev` | Catches emails so you can read them | Web interface: run `docker compose --file .dev/docker-compose.yaml port maildev 8081` for the port |
| `leantime-redis` | Redis, for testing the Redis cache and sessions | Inside Docker as `leantime-redis` |
| `s3ninja` | A local S3 server, for testing S3 file storage | Inside Docker as `s3ninja` |

The database settings are set in `.dev/docker-compose.yaml`. Leantime doesn't send email to MailDev until you point it there in `config/.env`:

```ini
LEAN_EMAIL_USE_SMTP = true
LEAN_EMAIL_SMTP_HOSTS = 'maildev'
LEAN_EMAIL_SMTP_PORT = 465
LEAN_EMAIL_SMTP_AUTH = false
LEAN_EMAIL_SMTP_AUTO_TLS = false
```

### Xdebug

Xdebug is on and connects to port 9003 on your computer, with the IDE key `PHPSTORM`. Change the key in `.dev/xdebug.ini` if your IDE uses another one. Your firewall must allow incoming connections on port 9003, because connections from Docker to your computer count as external.

### Tests

```bash
make unit-test          # unit tests
make acceptance-test    # browser tests
```

Both use the development containers. They restart `leantime-dev` in test mode: with `.dev/test.env` as its configuration, the `leantime_test` database, and also on port 8002. To go back to development, run `make run-dev` again.

To run one group of browser tests, start the test mode with `make acceptance-test` once. Then name the group, like `api`, `ticket`, `timesheet`, `calendar` or `login`.

```bash
docker compose --file .dev/docker-compose.yaml --file .dev/docker-compose.tests.yaml exec leantime-dev php vendor/bin/codecept run -g api --steps
```

### Windows

Run the commands in Git Bash. If you installed PHP from a zip file, copy `php.ini-development` to `php.ini` in the PHP folder. Then turn on the [PHP extensions Leantime needs](/installation/system-requirements/#which-php-extensions-does-leantime-need): remove the `;` in front of each one, like `;extension=gd`.

## Development on your own machine

You need PHP 8.2 or later with the extensions in [System Requirements](/installation/system-requirements/), MySQL 8.0+ or MariaDB 10.6+, a web server, `composer` and `npm`.

1. Clone the repository and create an empty database.
2. Install the dependencies and build the JavaScript and CSS:

   ```bash
   make build-dev
   ```

   This runs `npm install`, `composer install` and `npx mix`.

3. Point your web server's document root at the `public/` folder.
4. Copy `config/sample.env` to `config/.env` and fill in your database settings (`LEAN_DB_HOST`, `LEAN_DB_USER`, `LEAN_DB_PASSWORD`, `LEAN_DB_DATABASE`).
5. Open `http://<your local domain>/install` and follow the installer.

## How do I run the scheduled jobs while developing?

Neither setup runs Leantime's [scheduled jobs](/installation/scheduled-jobs-and-redis/) on its own. They only run every 5 minutes while you're signed in with Leantime open. To test emails, reminders or the morning summary, keep the scheduler running in a second terminal:

```bash title="Terminal, in the leantime folder (Docker)"
docker compose --file .dev/docker-compose.yaml exec leantime-dev php bin/leantime schedule:work
```

```bash title="Terminal, in the leantime folder (your own machine)"
php bin/leantime schedule:work
```

Stop it with Ctrl+C.

Ready to send a change back? See [Contributing](/development/contributing/). To build a plugin, see [Plugin Development](/development/plugin-development/).
