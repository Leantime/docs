---
title: "Backup and restore"
description: "Back up self-hosted Leantime: the MySQL or MariaDB database, uploaded files and config/.env, for Docker and server installs, with a script and restore steps."
head:
  - tag: title
    content: "Back up and restore Leantime (database and files)"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "Your database name, user and password (they're in `config/.env`)"
    - "Somewhere safe to keep the backup, away from the Leantime server"
  where:
    - "A terminal on your server (on shared hosting: cPanel's **phpMyAdmin** and **File Manager**)"
  result: "A copy of your database and of `config/.env`, `userfiles/` and `app/Plugins/` that you can restore from."
---

Regular backups are essential to protect your Leantime data. This guide covers what to backup, how to create backups, and how to restore.

## What to Backup

| Component | Location | Contains |
|-----------|----------|----------|
| **Database** | MySQL/MariaDB/PostgreSQL | Projects, tasks, users, comments, timesheets |
| **User Files** | `userfiles/` | Uploaded attachments, documents, images |
| **Public Files** | `public/userfiles/` | Your company logo and other files Leantime shows publicly |
| **Configuration** | `config/.env` | Database credentials, SMTP, OIDC settings |
| **Plugins** | `app/Plugins/` | Marketplace and custom plugins |

## Database Backup

### MySQL/MariaDB

```bash
# Basic backup
mysqldump --no-tablespaces -u leantime -p leantime > leantime_backup_$(date +%Y%m%d).sql

# With compression
mysqldump --no-tablespaces -u leantime -p leantime | gzip > leantime_backup_$(date +%Y%m%d).sql.gz
```

`--no-tablespaces` lets a database user without the `PROCESS` privilege make the backup. Without it, MySQL 8 shows "Access denied; you need (at least one of) the PROCESS privilege(s)".

### Docker

Run this in the folder with your `docker-compose.yml`. It uses the database name, user and password from the `.env` file of the [official Docker setup](/installation/docker/), so you don't need to type them:

```bash
docker compose exec -T leantime_db sh -c 'exec mysqldump --no-tablespaces -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' > leantime_backup_$(date +%Y%m%d).sql
```

`leantime_db` is the database service's name in the official `docker-compose.yml`. If you named it differently, use your name.

### PostgreSQL

```bash
pg_dump -U leantime leantime > leantime_backup_$(date +%Y%m%d).sql
```

### Shared Hosting (cPanel)

If you don't have SSH access:

1. Log into **cPanel** → **phpMyAdmin**
2. Select your Leantime database
3. Click **Export** → **Quick** → **Go**
4. Save the `.sql` file to your computer

For larger databases, use **Custom** export with compression enabled.

## File Backup

### Package Installation

```bash
tar -czvf leantime_files_$(date +%Y%m%d).tar.gz \
    config/.env \
    userfiles/ \
    public/userfiles/ \
    app/Plugins/
chmod 600 leantime_files_*.tar.gz
```

The archive holds `config/.env` with your passwords. The database dump holds all your data. `chmod 600` makes the archive readable only by you. Do the same for the `.sql` file.

### Docker

The official setup keeps files in Docker volumes. Copy them out of the `leantime` service:

```bash
docker compose cp leantime:/var/www/html/userfiles ./userfiles_backup
docker compose cp leantime:/var/www/html/public/userfiles ./public_userfiles_backup
docker compose cp leantime:/var/www/html/app/Plugins ./plugins_backup
cp .env ./env_backup
chmod 600 ./env_backup
```

`chmod 600` makes the copy of your settings readable only by you. Do the same for the database dump (`.sql` file).

### Shared Hosting (cPanel)

1. Open **cPanel** → **File Manager**
2. Navigate to your Leantime directory
3. Select and compress these folders:
   - `userfiles/`
   - `public/userfiles/`
   - `config/` (contains `.env`)
   - `app/Plugins/` (if you use plugins)
4. Download the zip file

## Automated Backup Script

This script backs up a package installation with MySQL or MariaDB. Save it as `backup_leantime.sh`. Change `LEANTIME_DIR` to your Leantime folder:

```bash
#!/bin/bash
# New files are readable only by the user who runs the script: they hold passwords and all your data
umask 077
LEANTIME_DIR="/var/www/leantime"
BACKUP_DIR="/backups/leantime"
DATE=$(date +%Y%m%d)

# Work in the Leantime folder, so the file paths below are found
cd "$LEANTIME_DIR" || exit 1
mkdir -p "$BACKUP_DIR/$DATE"

# Database (the user name and password come from ~/.my.cnf)
mysqldump --no-tablespaces leantime | gzip > "$BACKUP_DIR/$DATE/db.sql.gz"

# Files
tar -czf "$BACKUP_DIR/$DATE/files.tar.gz" config/.env userfiles/ public/userfiles/ app/Plugins/

# Delete backups older than 30 days
find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -mtime +30 -exec rm -rf {} +
```

Keep the database password out of the script. Put it in a `.my.cnf` file in the home folder of the user who runs the script. Make that file readable only by them (`chmod 600 ~/.my.cnf`):

```ini
[mysqldump]
user=leantime
password=your-database-password
```

Make the script executable (`chmod +x backup_leantime.sh`) and add it to that user's crontab (`crontab -e`) to back up every night at 2:00:

```bash
0 2 * * * /path/to/backup_leantime.sh
```

## Restore Procedures

### Restore Database

```bash
# Stop web server
sudo systemctl stop apache2

# MySQL/MariaDB
mysql -u leantime -p leantime < backup.sql

# From compressed
gunzip < backup.sql.gz | mysql -u leantime -p leantime

# PostgreSQL (into an empty database)
psql -U leantime leantime < backup.sql
```

### Restore Files

```bash
# Extract backup
tar -xzvf files.tar.gz -C /var/www/leantime/

# Fix permissions
chown -R www-data:www-data /var/www/leantime/userfiles
chown -R www-data:www-data /var/www/leantime/public/userfiles
chown -R www-data:www-data /var/www/leantime/app/Plugins

# Settings: only the web server user can read them
chown www-data:www-data /var/www/leantime/config/.env
chmod 640 /var/www/leantime/config/.env
```

### Restore a Docker installation

This restores the Docker backup above: the database dump, the three copied folders and `env_backup`. Run each step in the folder with your `docker-compose.yml`.

1. **Put your settings back.** `env_backup` holds your database password, email, login and other settings:

   ```bash
   cp ./env_backup .env
   ```

   MySQL reads the database name, user and password from `.env` only when it creates a new, empty database volume. On a new server, restoring `.env` first keeps them the same as in your backup. If the new installation has already started with other database settings, keep its `MYSQL_*` and `LEAN_DB_*` lines and copy your other settings over from `env_backup`.

2. **Stop Leantime** if it's running, so nothing writes to the database while you restore. Leantime stays stopped until step 7:

   ```bash
   docker compose stop leantime
   ```

3. **Start the database** and wait until it's ready:

   ```bash
   docker compose up -d --wait leantime_db
   ```

4. **Import the database:**

   ```bash
   docker compose exec -T leantime_db sh -c 'exec mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' < leantime_backup_YYYYMMDD.sql
   ```

5. **Copy the files back** and give them to the web server user. If the Leantime container and its volumes don't exist yet, `docker compose create` makes them without starting the container. Files you copy in are owned by your own user. Leantime can't change or delete them until the `chown` line runs:

   ```bash
   docker compose create leantime
   docker compose cp ./userfiles_backup/. leantime:/var/www/html/userfiles
   docker compose cp ./public_userfiles_backup/. leantime:/var/www/html/public/userfiles
   docker compose cp ./plugins_backup/. leantime:/var/www/html/app/Plugins
   docker compose run --rm --no-deps -u root --entrypoint chown leantime -R www-data:www-data /var/www/html/userfiles /var/www/html/public/userfiles /var/www/html/app/Plugins
   ```

6. **Update the database**, in case the backup came from an older Leantime version. This runs in a temporary container, so Leantime itself stays stopped:

   ```bash
   docker compose run --rm --no-deps --entrypoint php leantime bin/leantime db:migrate
   ```

7. **Start Leantime** with a fresh container. It also picks up the settings from step 1 and starts with an empty cache:

   ```bash
   docker compose up -d --force-recreate leantime
   ```

8. Open Leantime and log in with an existing account.

### Post-Restore

Run Leantime's commands as the web server user, so the files they create belong to it and not to root:

```bash
# Clear cache
sudo -u www-data php ./bin/leantime cache:clearAll

# Check migrations
sudo -u www-data php ./bin/leantime db:migrate

# Start web server
sudo systemctl start apache2
```

## Moving to a new server

To move Leantime to another server, follow [Move Leantime to a new server](/installation/move-server/). It uses the backup above. It has the steps for Docker and package installations, and what to check afterwards. Two rules matter most:

- **Install the same Leantime version** on the new server (see [installation options](/installation/installation-types/)). Move first, upgrade afterwards.
- **Don't run the web installer** (`/install`) on the new server. It sets up a new, empty database. Restore your backup instead.

## Before you upgrade

Back up the database, `config/.env` and your files before every upgrade. [Upgrade Leantime](/installation/upgrade-guide/) lists what to check first, and how to go back to the old version if something goes wrong.

<span id="backup-before-update-failed"></span>

## What if the backup before an update failed?

Don't update until you have a backup that works. Some database changes in an update can't be undone, and a backup is the only way back.

The command line updater (`php bin/leantime system:update`) makes a backup with `php bin/leantime db:backup` first. That backup can fail:

- **From Leantime VERSION_TBD,** the updater stops when the backup fails, and nothing is updated. It shows the backup tool's error. `db:backup` works with MySQL's and MariaDB's `mysqldump`, and deletes an empty or cut-off file instead of keeping it.
- **On Leantime 3.18 and older,** the updater carries on without a backup when this step fails. `db:backup` needs MySQL's `mysqldump`. The official Docker image has MariaDB's version. With that one, it can stop without a message and leave an empty file.
- **`db:backup` doesn't back up PostgreSQL.** Use `pg_dump`, then run `php bin/leantime system:update --skipDbBackup`.

1. **Make a backup by hand** with the steps for your setup: [your own server](#mysqlmariadb), [Docker](#docker), [PostgreSQL](#postgresql) or [shared hosting](#shared-hosting-cpanel). Also back up `config/.env` and your files (see [File Backup](#file-backup)).
2. **Check that the backup is complete.** A file of 0 bytes is not a backup. Then check its end. What you look for depends on how you made it:
   - **`mysqldump`, a `.sql` file:** the last line looks like `-- Dump completed on 2026-12-22 10:15:01`.

     ```bash
     ls -lh leantime_backup_20261222.sql
     tail -n 1 leantime_backup_20261222.sql
     ```

   - **`mysqldump`, a `.sql.gz` file:** run `gunzip -c leantime_backup_20261222.sql.gz | tail -n 1`. You should see the same line.
   - **`pg_dump`:** run `tail -n 5` on the file. One of the lines says `-- PostgreSQL database dump complete`.
   - **phpMyAdmin:** its export has no fixed last line. Open the file in a text editor and search for `zp_user`.

   The surest check is to restore the backup into a spare, empty database. If the check fails, look at the error the backup command printed and fix it first. "Access denied" has its own [fix below](#access-denied-during-backup).
3. **Keep a copy somewhere else,** not only on the server you're updating.
4. **Then update.** If the update goes wrong, follow [How do I go back to the old version?](/installation/upgrade-guide/#how-do-i-go-back-to-the-old-version) in its order. Stop Leantime and put the old version back first. Then restore the database from this file. If the new version is still running, it may update the restored database again.

## Best Practices

- **3-2-1 Rule**: Keep 3 copies of your data, on 2 different media types, with 1 stored offsite
- **Test restores regularly**: A backup you can't restore is worthless
- **Encrypt backups** containing sensitive data
- **Monitor backup jobs** for failures
- **Document your process**: Note credentials and paths somewhere secure

## Offsite Backup

```bash
# Sync to remote server
rsync -avz /backups/ user@remote:/backups/leantime/

# Upload to S3
aws s3 sync /backups/ s3://bucket/leantime-backups/
```

## Troubleshooting

### Access denied during backup

If the message mentions the `PROCESS` privilege, add `--no-tablespaces` to the `mysqldump` command. Otherwise, give the user the privileges a backup needs:

```sql
GRANT SELECT, LOCK TABLES, SHOW VIEW, TRIGGER ON leantime.* TO 'leantime'@'localhost';
```

### Permission denied after restore

```bash
chown -R www-data:www-data /var/www/leantime
chmod -R 755 /var/www/leantime
chmod -R 775 /var/www/leantime/userfiles
chmod 640 /var/www/leantime/config/.env   # your passwords: not readable by other users
```

### Database import fails with "too large"

For large databases, import in chunks or increase MySQL limits:

```bash
mysql -u leantime -p --max_allowed_packet=512M leantime < backup.sql
```

### Files missing after restore

Check that both file folders are restored:
- `userfiles/`: attachments and documents
- `public/userfiles/`: your logo and other public files

## Getting Help

1. Check [Common Problems](/installation/common-issues/)
2. Search [GitHub Issues](https://github.com/Leantime/leantime/issues)
3. Ask in [Discord](https://discord.gg/4zMzJtAq9z) #self-hosted
