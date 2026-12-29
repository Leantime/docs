---
title: "Install from the release package (Apache or Nginx)"
description: "Install self-hosted Leantime from the release package on a Linux server with PHP 8.2 and MySQL or MariaDB, with Apache or Nginx config and the web installer."
head:
  - tag: title
    content: "Install Leantime on Linux with Apache or Nginx"
glance:
  minutes: 30
  maxMinutes: 60
  level: "Some experience"
  needs:
    - "A Linux server that meets the [system requirements](/installation/system-requirements/), with Apache or Nginx, PHP and MySQL or MariaDB"
    - "Administrator (sudo) rights on that server"
  where:
    - "A terminal on your server"
    - "Your web server's site configuration (Apache or Nginx)"
    - "Leantime's `config/.env` file"
    - "Your browser, at `<yourdomain.com>/install`"
  result: "Leantime running on your own web server, with its database set up and your first user account created."
---

<!-- These are the steps required to install Leantime. They work for most configurations. -->

To get started with Leantime, make sure you meet the [**system requirements and dependencies**](/installation/system-requirements/). Then follow the installation steps below either using **Apache** or **Nginx**:

## Get the files and the database ready

1. Download the latest [**release package**](https://github.com/Leantime/leantime/releases): under **Assets**, the file named `Leantime-vX.Y.Z.zip`. Don't use **Source code**. It has no `vendor` folder, and Leantime won't start without it (see [Folder 'vendor' cannot be found](/installation/common-issues/#folder-vendor-cannot-be-found)).

2. Create an empty database (MySQL 8.0+, MariaDB 10.6+ or PostgreSQL) and a database user that can use it. See [How should the database be set up?](/installation/system-requirements/#how-should-the-database-be-set-up) To choose a database, see [Which setups does Leantime test?](/installation/system-requirements/#which-setups-does-leantime-test)

3. Unzip the release package into a new `leantime` folder. The zip has no folder of its own, so `-d` puts its contents into the folder you name:

```bash
sudo mkdir -p /var/www/html/leantime
sudo unzip Leantime-vX.Y.Z.zip -d /var/www/html/leantime
```

4. Give the files to the web server user, now that they're in place. Files you copy or unzip with `sudo` belong to root. Leantime can't write to them:

```bash
cd /var/www/html/leantime
sudo chown -R www-data:www-data .   # the web server user becomes the owner
sudo chmod -R 755 .                 # the owner can change files, everyone else can only read them
```

On Debian and Ubuntu the web server user is `www-data`. On Red Hat, Rocky Linux and similar it's `apache`. Use that user in every command on this page. Leantime needs to write to `storage/`, `bootstrap/cache/`, `userfiles/`, `public/userfiles/` and `app/Plugins/`.

## Set up the web server

Leantime's `public/` folder is the only part people should reach from the web. Follow the steps for Apache or for Nginx.

### Apache Installation Process

1. Create a site configuration for Leantime:

```bash
cd /etc/apache2/sites-available/
sudo nano leantime.conf
```

2. Add the following code in `leantime.conf` and save it:

```apache
<VirtualHost *:80>
        ServerName <your domain>
        DocumentRoot /var/www/html/leantime/public

        # Leantime's public/.htaccess sends every request to index.php
        <Directory /var/www/html/leantime/public>
                AllowOverride All
                Require all granted
        </Directory>

        ErrorLog ${APACHE_LOG_DIR}/error.log
        CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

Replace `<your domain>` with the domain people will use, for example `leantime.example.com`. If Apache already serves another site on port 80 for that domain, use a different port: change `*:80` to that port and add `Listen <your port>` to `/etc/apache2/ports.conf`.

3. Enable the new site configuration and the rewrite module, then restart Apache:

```bash
sudo a2ensite leantime.conf
sudo a2enmod rewrite
sudo systemctl restart apache2
```

### Nginx Installation Process

1. Create a site configuration for Leantime:

```bash
cd /etc/nginx/sites-available/
sudo nano leantime
```

2. Add the following code in the `leantime` file and save it:

```nginx
server {
    listen 80;
    server_name <your domain>;
    root /var/www/html/leantime/public;
    index index.php index.html index.htm;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock; # match your PHP version (8.2 or later)
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    }

    location ~ /\.ht {
        deny all;
    }
}
```

**Note**: Make sure `PHP-FPM` is installed and running

3. Enable the new site, test the configuration and restart Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/leantime /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Install Leantime

1. Create your settings file from the sample. Make sure only the web server user can read it. It will hold your database password:

```bash
cd /var/www/html/leantime/config
sudo -u www-data cp sample.env .env   # the copy belongs to the web server user
sudo chmod 640 .env                   # the owner can change it, its group can read it, nobody else can
```

2. Open `.env` (for example with `sudo nano .env`) and fill in your database credentials (username, password, host, dbname), Leantime's address and your own `LEAN_SESSION_PASSWORD`:

```ini
LEAN_APP_URL=<the address people use, e.g. https://leantime.example.com>
LEAN_DB_HOST=<your host name>
LEAN_DB_USER=<your db_user name>
LEAN_DB_PASSWORD=<your db_user password>
LEAN_DB_DATABASE=<your db name. From step 2>
LEAN_DB_PORT='3306'                     # Database default port
LEAN_SESSION_PASSWORD=<a long random value of your own, e.g. from: openssl rand -base64 32>
```

`LEAN_APP_URL` is the address Leantime puts in links in emails, such as invitations and password resets. Without it, Leantime uses the address you run the installer on. It keeps using that address even when the address changes later, for example when you move to `https://`. Start it with `https://` or `http://`. For PostgreSQL, see [Using PostgreSQL](/installation/system-requirements/#using-postgresql).

3. Navigate to `<yourdomain.com>/install`. Enter your email address, name and company name and click **Install**. Leantime creates the database tables. Then set your password and click through the short welcome steps.

4. Set up the cron job. It sends notification emails and runs Leantime's daily jobs. Open the web server user's crontab with `sudo crontab -u www-data -e` and add this line:

```bash
* * * * * cd /var/www/html/leantime && php ./bin/leantime schedule:run >> /dev/null 2>&1
```

It runs Leantime's scheduled jobs every minute. Without it, emails wait until someone has Leantime open, and most daily jobs are skipped. See [Scheduled jobs, the queue and Redis](/installation/scheduled-jobs-and-redis/).

5. Set up email, so Leantime can send invitations, password resets and notifications. See [Email & SMTP Configuration](/installation/email-configuration/).

6. Before your team starts, go through [Secure your Leantime server](/installation/security-checklist/).

When you run Leantime's command line later, run it from the Leantime folder as the web server user, for example `cd /var/www/html/leantime && sudo -u www-data php bin/leantime db:migrate`. Otherwise files it creates belong to root, and Leantime can't change them.
