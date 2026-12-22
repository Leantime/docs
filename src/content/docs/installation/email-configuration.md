---
title: "Email and SMTP configuration"
description: "Set up email in self-hosted Leantime: SMTP settings for Gmail, Microsoft 365, SendGrid, Mailgun and Amazon SES, a test email, and why emails aren't sent."
head:
  - tag: title
    content: "Leantime email setup: SMTP for Gmail, Microsoft 365 and more"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "SMTP details from your email provider: server, port, username and password (an app password for Gmail with 2-Step Verification)"
    - "The address Leantime sends from"
  where:
    - "Your email provider's settings, for the SMTP details"
    - "Leantime's `config/.env` file, or the container's environment"
    - "A terminal on your server, to send a test email"
  result: "Leantime sending invitations, password resets and notifications through your mail server, confirmed with a test email."
---

Leantime uses email for user invitations, password resets, notifications, and project updates. This guide covers how to configure email correctly and troubleshoot common issues.

## Email Methods

Leantime supports two methods for sending email:

| Method | Pros | Cons |
|--------|------|------|
| **SMTP** (Recommended) | Better deliverability, more reliable, detailed error logging | Requires SMTP credentials |
| **PHP mail()** | Simpler setup, no credentials needed | Often blocked by hosts, poor deliverability |

## Quick Start: Common Provider Configurations

### Gmail / Google Workspace

```env
LEAN_EMAIL_RETURN='your-email@gmail.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='smtp.gmail.com'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='your-email@gmail.com'
LEAN_EMAIL_SMTP_PASSWORD='your-app-password'
LEAN_EMAIL_SMTP_AUTO_TLS=true
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

:::caution[Important]
Gmail requires an [App Password](https://support.google.com/accounts/answer/185833) if 2-Step Verification is enabled. Your regular password will not work.
:::

### Microsoft 365 / Outlook

```env
LEAN_EMAIL_RETURN='your-email@yourdomain.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='smtp.office365.com'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='your-email@yourdomain.com'
LEAN_EMAIL_SMTP_PASSWORD='your-password'
LEAN_EMAIL_SMTP_AUTO_TLS=true
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

### SendGrid

```env
LEAN_EMAIL_RETURN='noreply@yourdomain.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='smtp.sendgrid.net'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='apikey'
LEAN_EMAIL_SMTP_PASSWORD='your-sendgrid-api-key'
LEAN_EMAIL_SMTP_AUTO_TLS=true
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

### Mailgun

```env
LEAN_EMAIL_RETURN='noreply@yourdomain.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='smtp.mailgun.org'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='postmaster@yourdomain.com'
LEAN_EMAIL_SMTP_PASSWORD='your-mailgun-password'
LEAN_EMAIL_SMTP_AUTO_TLS=true
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

### Amazon SES

```env
LEAN_EMAIL_RETURN='noreply@yourdomain.com'
LEAN_EMAIL_USE_SMTP=true
LEAN_EMAIL_SMTP_HOSTS='email-smtp.us-east-1.amazonaws.com'
LEAN_EMAIL_SMTP_AUTH=true
LEAN_EMAIL_SMTP_USERNAME='your-ses-smtp-username'
LEAN_EMAIL_SMTP_PASSWORD='your-ses-smtp-password'
LEAN_EMAIL_SMTP_AUTO_TLS=true
LEAN_EMAIL_SMTP_SECURE='tls'
LEAN_EMAIL_SMTP_PORT='587'
```

:::note
Replace `us-east-1` with your SES region.
:::

## Port & Security Settings

This is the most common source of configuration issues. Use the following combinations:

| Port | Security Setting | Protocol | When to Use |
|------|-----------------|----------|-------------|
| **587** | `LEAN_EMAIL_SMTP_SECURE='tls'` | STARTTLS | Most modern providers (recommended) |
| **465** | `LEAN_EMAIL_SMTP_SECURE='ssl'` | Implicit SSL | Older providers, legacy systems |
| **25** | `LEAN_EMAIL_SMTP_SECURE=''` | None | Unencrypted (not recommended, often blocked) |
| **2525** | `LEAN_EMAIL_SMTP_SECURE='tls'` | STARTTLS | Alternative when 587 is blocked |

Both STARTTLS and SSL encrypt the connection. They only differ in when the encryption starts. Use the pair your provider names.

**Common mistake:** Using port 465 with `tls`, or port 587 with `ssl`. These are not interchangeable. Each port expects a specific security protocol.

## All Email Environment Variables

```env
## Required Settings
LEAN_EMAIL_RETURN='noreply@yourdomain.com'    # From address for all outgoing emails
LEAN_EMAIL_USE_SMTP=true                       # true = use SMTP, false = use PHP mail()

## SMTP Server Settings
LEAN_EMAIL_SMTP_HOSTS='smtp.example.com'       # Your SMTP server hostname
LEAN_EMAIL_SMTP_PORT='587'                     # Port number (see table above)
LEAN_EMAIL_SMTP_SECURE='tls'                   # Security: 'tls', 'ssl', or '' (none)

## Authentication
LEAN_EMAIL_SMTP_AUTH=true                      # Enable authentication (most servers require this)
LEAN_EMAIL_SMTP_USERNAME='your-username'       # Usually your full email address
LEAN_EMAIL_SMTP_PASSWORD='your-password'       # Password or app-specific password

## Optional Settings
LEAN_EMAIL_SMTP_AUTO_TLS=true                  # Auto-upgrade to TLS if available
LEAN_EMAIL_SMTP_SSLNOVERIFY=false              # Set to true only for self-signed certificates
```

:::caution[Security note]
Set `LEAN_EMAIL_SMTP_SSLNOVERIFY=true` only if you're using self-signed certificates in a development environment. For production, always use valid SSL certificates.
:::

## Testing Your Configuration

### Method 1: CLI Test Email

Use the built-in test command to verify your email configuration:

```bash
# For Docker installations
docker exec -it leantime php ./bin/leantime email:testemail --address="test@example.com"

# For package installations, as the web server user
cd /var/www/html  # or your Leantime directory
sudo -u www-data php ./bin/leantime email:testemail --address="test@example.com"
```

### Method 2: Invite a Test User

1. Go to **Company → User Management**
2. Click **Invite User**
3. Enter an email address you can access
4. Check if the invitation email arrives

## Troubleshooting

<span id="email-not-sent"></span>

### Why couldn't Leantime send an email?

Usually the email settings are wrong, or the change didn't take effect. Check them, apply them and send a test email.

Leantime 3.18 and older often don't tell you when an email fails. A password reset still says the email was sent, and notification emails only write the error to the log. Inviting someone is the exception: it says "The user was created, but the invitation email could not be sent."

1. **Check the settings** in `config/.env` (in Docker, the `.env` file next to `docker-compose.yml`):
   - `LEAN_EMAIL_USE_SMTP = true`. With `false`, Leantime uses the server's own mail program. Many servers and Docker containers don't have one.
   - `LEAN_EMAIL_SMTP_HOSTS`, `LEAN_EMAIL_SMTP_USERNAME` and `LEAN_EMAIL_SMTP_PASSWORD` from your email provider.
   - A port and security setting that belong together: 587 with `tls`, or 465 with `ssl`. See [Port & Security Settings](#port--security-settings).
   - `LEAN_EMAIL_RETURN`: an address your provider lets you send from.

   Your provider's values are under [Quick Start: Common Provider Configurations](#quick-start-common-provider-configurations).
2. **Apply the change.** In Docker, run `docker compose up -d`. On your own server, see [Configuration Changes Not Taking Effect](#configuration-changes-not-taking-effect).
3. **Send a test email** with `email:testemail` (see [Method 1: CLI Test Email](#method-1-cli-test-email)). It prints the conversation with your mail server. The last lines show the error, such as a wrong password or a blocked port. The command ends the same way whether the email went out or not. So read the output, and check the inbox.
4. **Look up the error** under [Common Issues and Solutions](#common-issues-and-solutions) below.

Emails arrive, but late? Notification emails go out with the scheduled jobs (see [Why do notification emails arrive late?](#why-do-notification-emails-arrive-late)).

### Enable Debug Mode

Add this to your `.env` file to see detailed email logs:

```env
LEAN_DEBUG=1
```

### Finding Log Files

- **Docker:** Run `docker logs leantime` or check inside container at `/var/www/html/storage/logs/`
- **Package install:** Check `/var/www/html/storage/logs/leantime-YYYY-MM-DD.log`

Watch logs in real-time while testing:

```bash
# Docker
docker exec -it leantime tail -f /var/www/html/storage/logs/leantime-$(date +%Y-%m-%d).log

# Package install
tail -f /var/www/html/storage/logs/leantime-$(date +%Y-%m-%d).log
```

### Common Issues and Solutions

#### "SMTP connect() failed"

**Possible causes:**
- Wrong port/security combination
- Firewall blocking outbound connections
- Incorrect hostname

**Solutions:**
1. Verify you're using the correct port and security combination (see table above)
2. Try switching from port 465/SSL to port 587/TLS (or vice versa)
3. Test if the port is reachable: `telnet smtp.example.com 587`

#### Emails Sent But Not Received

**Check:**
1. Recipient's spam/junk folder
2. Your domain's SPF and DKIM records. These are settings at your domain's DNS provider that prove your mail server may send email for your domain. Your email provider tells you what to add.
3. Whether the SMTP provider requires domain verification

#### "Connection timed out"

**Possible causes:**
- Firewall blocking the SMTP port
- Incorrect hostname
- VPS provider blocking SMTP (common with budget hosting)

**Solutions:**
1. Contact your hosting provider about SMTP restrictions
2. Use an external SMTP service (SendGrid, Mailgun, etc.)
3. Try port 2525 as an alternative

#### Configuration Changes Not Taking Effect

**For Docker installations:**

```bash
docker compose down
docker compose up -d
```

**For package installations:**

```bash
# Clear any cached configuration (as the web server user, so new cache files don't belong to root)
sudo -u www-data php ./bin/leantime cache:clearAll

# Restart PHP-FPM (adjust version as needed)
sudo systemctl restart php8.2-fpm
```

#### Verify Environment Variables Are Loaded

In Docker, list the email settings the container started with:

```bash
docker exec -it leantime printenv | grep LEAN_EMAIL
```

On a package install, Leantime reads `config/.env` itself, so the shell doesn't show these settings. Run the test email instead (see [Method 1: CLI Test Email](/installation/email-configuration/#method-1-cli-test-email)). It prints the whole conversation with your mail server, including the server name, port and any error.

## Shared Hosting Notes

Many shared hosting providers restrict or block SMTP connections. Options include:

1. **Use the host's built-in SMTP**: check your hosting control panel (cPanel, Plesk) for email routing settings
2. **Use an external SMTP service**: SendGrid, Mailgun, and Postmark offer free tiers that work around hosting restrictions
3. **Fall back to PHP mail()**: set `LEAN_EMAIL_USE_SMTP=false`. It's less reliable but may work.

## Why do notification emails arrive late?

Leantime puts notification emails in a queue. Its scheduled jobs send them every minute. Each person's **Email frequency** also collects changes into one email (see [Notifications](/using-leantime/notifications/)). If emails come late or not at all:

- **Check that the scheduled jobs run.** Set up the cron job in [How do I run the scheduled jobs?](/installation/scheduled-jobs-and-redis/#how-do-i-run-the-scheduled-jobs). Without it, emails only go out while someone has Leantime open. The official Docker image runs the jobs for you.
- **Check the queue with the scheduler:** `php ./bin/leantime schedule:list` shows `queue:emails` and when it runs next.

Test emails from `email:testemail` are sent right away, not queued.

## Need Help?

If you're still having issues after trying the troubleshooting steps above:

1. Check the [Common Problems](/installation/common-issues/) page
2. Search the [GitHub Issues](https://github.com/leantime/leantime/issues)
3. Ask in the [Discord Community](https://discord.gg/4zMzJtAq9z) #self-hosted channel

When asking for help, please include:
- Your email configuration (with passwords redacted)
- The error message from the logs
- Your hosting environment (Docker, shared hosting, VPS, etc.)
