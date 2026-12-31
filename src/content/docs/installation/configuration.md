---
title: "Configuration reference"
description: "Every setting for self-hosted Leantime in config/.env or Docker environment variables: database, app URL, S3, email, SSO, sessions, cron and debug mode."
head:
  - tag: title
    content: "Leantime configuration reference: .env variables"
---

You set up Leantime with settings in its `config/.env` file. In Docker or Kubernetes, you can pass the same settings as environment variables instead. This page covers file storage, email, sign-in, the look of Leantime, scheduled jobs, usage statistics, sessions and debug mode. For the database settings, see [How should the database be set up?](/installation/system-requirements/#how-should-the-database-be-set-up)

## S3 File Storage

Leantime supports local file storage (default) or Amazon S3 / S3-compatible storage for uploads.

**Prerequisites:**
- An S3 bucket in your preferred region
- AWS credentials with write permissions to the bucket

Add these settings to your `.env` file:

```env
## S3 File Uploads
LEAN_USE_S3=true                              # Enable S3 storage
LEAN_S3_KEY=''                                # AWS Access Key ID
LEAN_S3_SECRET=''                             # AWS Secret Access Key
LEAN_S3_BUCKET=''                             # Bucket name
LEAN_S3_REGION=''                             # AWS region (e.g., us-east-1)
LEAN_S3_FOLDER_NAME=''                        # Optional subfolder within bucket
LEAN_S3_END_POINT=''                          # Custom endpoint for S3-compatible services
LEAN_S3_USE_PATH_STYLE_ENDPOINT=true          # Endpoint style:
                                              # false → https://[bucket].[endpoint]
                                              # true  → https://[endpoint]/[bucket]
```

**Notes:**
- `LEAN_S3_FOLDER_NAME` is optional but useful if sharing a bucket with other applications
- After switching to S3, files previously uploaded locally will remain on the server but won't be accessible through Leantime
- For S3-compatible services (MinIO, DigitalOcean Spaces, Backblaze B2), set `LEAN_S3_END_POINT` to your provider's endpoint

---

## Email Configuration

Leantime uses email for user invitations, password resets, notifications, and project updates. SMTP is recommended for reliable delivery.

**→ See the [Email Configuration Guide](/installation/email-configuration/)** for complete setup instructions including:
- Provider-specific configurations (Gmail, Microsoft 365, SendGrid, Mailgun, Amazon SES)
- Port and security settings
- Testing and troubleshooting
- Email queue configuration

### Quick Reference

```env
LEAN_EMAIL_RETURN='noreply@yourdomain.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='smtp.example.com'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='your-email'
LEAN_EMAIL_SMTP_PASSWORD='your-password'
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

**Test email configuration** (run it as the web server user, from the Leantime folder):
```bash
sudo -u www-data php ./bin/leantime email:testemail --address="test@example.com"
```

---

## Authentication (OIDC & LDAP)

Leantime supports single sign-on via OpenID Connect and enterprise directory integration via LDAP/Active Directory.

**→ See the [Authentication Configuration Guide](/installation/authentication-configuration/)** for complete setup including:
- OIDC provider examples (Keycloak, Authentik, Google, GitHub, Azure AD)
- LDAP/Active Directory configuration, with a step-by-step [guide for lldap and OpenLDAP](/installation/ldap-sso/)
- Field mapping and group role assignment
- Troubleshooting common issues

### Quick Reference

**OIDC:**
```env
LEAN_OIDC_ENABLE=true
LEAN_OIDC_PROVIDER_URL=https://your-provider.com/
LEAN_OIDC_CLIENT_ID=your-client-id
LEAN_OIDC_CLIENT_SECRET=your-client-secret
```

Callback URL: `https://your-domain.com/oidc/callback`

**LDAP:**
```env
LEAN_LDAP_USE_LDAP=true
LEAN_LDAP_LDAP_TYPE=OL          # OL = OpenLDAP, AD = Active Directory
LEAN_LDAP_HOST=ldap.example.com
LEAN_LDAP_PORT=389
LEAN_LDAP_DN=CN=users,DC=example,DC=com
```

---

## Project Integrations (Webhooks & Messaging)

Leantime supports real-time project notifications to team communication platforms including **Telegram**, **Discord**, **Slack**, **Mattermost**, and **Zulip**.

Each project sets these up itself, under **Project Settings → Integrations**. See [Project integrations](/using-leantime/integrations/) for the steps. To let Leantime post to a chat server on your own network, see [If you host Leantime yourself](/using-leantime/integrations/#if-you-host-leantime-yourself).

---

## Theme Configuration

Customize Leantime's appearance with custom colors and logos:

```env
LEAN_LOGO_PATH='/dist/images/logo.svg'        # Main logo (SVG recommended)
LEAN_PRINT_LOGO_URL='/dist/images/logo.jpg'   # Print logo (must be JPG or PNG)
LEAN_DEFAULT_THEME='default'                  # Theme name
LEAN_PRIMARY_COLOR='#1b75bb'                  # Primary brand color
LEAN_SECONDARY_COLOR='#81B1A8'                # Secondary accent color
```

These colors are examples. Put in your own brand colors, or leave out both color lines to keep Leantime's colors.

**Note:** Each person chooses light or dark mode, the font and a color scheme under **My Profile → Theme**. Your primary and secondary colors appear there as **Company Colors** (see [How do I change how Leantime looks?](/using-leantime/account-settings/#how-do-i-change-how-leantime-looks)).

---

## Site Name, Language & Timezone

Configure basic site settings:

```env
LEAN_SITENAME='Leantime'                      # Displayed in browser title and emails
LEAN_LANGUAGE='en-US'                         # Default language
LEAN_DEFAULT_TIMEZONE='America/Los_Angeles'   # Default timezone for dates/times
```

**Available languages:** Check the `app/Language/` directory for supported locales.

---

## Cron Jobs

Leantime's scheduled jobs send notification emails and webhooks, take daily report snapshots, and check plugin licenses and updates. The official Docker image runs them for you. On your own server, add this line to the web server user's crontab (`sudo crontab -u www-data -e`):

```bash
* * * * * cd /var/www/leantime && php ./bin/leantime schedule:run >> /dev/null 2>&1
```

Set `LEAN_APP_URL` too, so links in emails work. What each job does, what happens without cron, and when Redis helps: see [Scheduled jobs, the queue and Redis](/installation/scheduled-jobs-and-redis/).

---

## Plesk Nginx Configuration

Set the domain's **Document root** to Leantime's `public` folder.

Leantime sends every address that isn't a real file to `public/index.php`. When Apache serves Leantime (nginx in front of it as a proxy), Apache reads this rule from Leantime's `public/.htaccess`. There's nothing to add. When nginx serves Leantime on its own, add this to **Additional nginx directives** under **Apache & nginx Settings**:

```nginx
# Send http:// requests to https://
if ($ssl_protocol = "") {
    rewrite ^/(.*) https://$server_name/$1 permanent;
}

# Send every address that isn't a file to Leantime
location / {
    try_files $uri $uri/ /index.php?$query_string;
}
```

The `location` block is the same rule Leantime's own Docker image uses. Older guides show rules with `index.php?act=…`: those are for Leantime 2 and break Leantime 3.

---

## Telemetry

Unless you turn it off, Leantime sends a short usage summary to `telemetry.leantime.io` once a day. It holds counts and version information. It doesn't send names, email addresses, project titles or anything people wrote.

**What's in it:**
- **About your installation:** a random ID made for your installation, the date, the Leantime version, and the default language.
- **Counts:** users (all, and active in the last 7 and 30 days), projects (and how many are green, yellow, red or without a status), strategies, programs, clients, comments, milestones, to-dos, hours logged, ideas, the boards of each kind and their cards, reactions on to-dos, and the date of the most recent sign-in.
- **About the server:** the web server software, the PHP version, the operating system, whether Leantime runs in Docker, and the database, cache, session and queue drivers.
- **Plugins:** the names of the marketplace plugins that are switched on, and how many other plugins you have.

**How do I turn it off?**
- In Leantime: an Administrator or Owner switches off **Help make Leantime better!** in **Company Settings** and clicks **Save**. Leantime sends one last message with the installation's ID, the Leantime version and the fact that you opted out. Then it sends nothing more.
- For the whole server: add this to `config/.env`. Leantime then sends nothing at all, not even the opt-out message. It also hides the switch in Company Settings.

```env
LEAN_ALLOW_TELEMETRY=false
```

Turning it off stops the summaries. Your installation keeps its ID. The same ID goes to the marketplace if you use marketplace plugins (see [What does Leantime send to the internet?](/installation/security-checklist/#what-does-leantime-send-to-the-internet)). More about the switch: [Telemetry in Company Settings](/using-leantime/company-settings/#telemetry).

---

## Session Configuration

Configure session handling for security and compatibility:

```env
LEAN_SESSION_PASSWORD='your-secret-key'       # Leantime's secret key: a long random value of your own
LEAN_SESSION_EXPIRATION=480                   # Minutes without activity before sign-out (480 = 8 hours)
LEAN_SESSION_SECURE=true                      # Require HTTPS for session cookies
```

**Important:** Set `LEAN_SESSION_SECURE=true` when running over HTTPS. Set it to `false` only for local development over HTTP. For what to check before people use your server, see [Secure your Leantime server](/installation/security-checklist/).

---

## Debug Mode

Enable detailed error logging for troubleshooting:

```env
LEAN_DEBUG=1
```

Logs are written to `storage/logs/leantime-YYYY-MM-DD.log`. Leantime keeps the last 5 days of logs.

**Warning:** Do not enable debug mode in production. It may expose sensitive information.

---

## All Environment Variables Reference

For a complete list of all available environment variables, see the [sample.env](https://github.com/Leantime/leantime/blob/master/config/sample.env) file in the Leantime repository.
