---
title: "Use Leantime with Nextcloud"
description: "Self-host Leantime next to Nextcloud for projects, to-dos, goals and time tracking. Run both behind one reverse proxy and sync your calendars both ways."
head:
  - tag: title
    content: "Nextcloud project management: run Leantime next to Nextcloud"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 30
  level: "Some experience"
  needs:
    - "Nextcloud running on your own server"
    - "Docker on the same server, or another way to install Leantime"
    - "A domain for each app, like `projects.example.com` and `cloud.example.com`"
  where:
    - "Your reverse proxy's configuration"
    - "Leantime's `.env` file"
    - "**My Calendar → Calendar Settings** in Leantime"
  result: "Leantime and Nextcloud on your own server, each on its own address, with your events in both calendars."
---

Nextcloud keeps your files, contacts and calendars on your own server. Leantime adds project management next to it: projects, to-dos, milestones, goals and time tracking. Its calendar shows when your to-dos are due and when you plan to work on them. Both are open source, and both run on your own server.

With the free [CalDAV Calendar Sync](/plugins/caldav/) plugin, events sync both ways between Leantime and your Nextcloud calendar.

## What goes where?

Nextcloud keeps your files and Leantime keeps your projects. Your events can be in both.

| What | Where it lives |
| --- | --- |
| Files, contacts and calendars | Nextcloud |
| Projects, to-dos, milestones, goals and time tracking | Leantime |
| Your events | Both. The CalDAV plugin keeps them in step. |
| Due to-dos and planned work | Leantime. Nextcloud can show them read-only (see [Can I see my Leantime to-dos in my Nextcloud calendar?](#can-i-see-my-leantime-to-dos-in-my-nextcloud-calendar)). |

## How do I run Leantime and Nextcloud side by side?

Give Leantime and Nextcloud each their own subdomain, like `projects.example.com` for Leantime and `cloud.example.com` for Nextcloud. One reverse proxy in front of both holds the certificates. It sends each address to the right app.

1. **Install Leantime with Docker,** as in [Install Leantime with Docker](/installation/docker/). Nextcloud has its own Docker images, so both can run on the same server.
2. **Point your reverse proxy at both apps.** With Caddy in the same Docker Compose project, for example:

   ```text
   projects.example.com {
   	reverse_proxy leantime:8080
   }

   cloud.example.com {
   	reverse_proxy nextcloud:80
   }
   ```

   The Leantime container listens on port 8080. Nextcloud's `nextcloud` image (Apache) listens on port 80. Caddy has to be on the same Docker network as both apps. The official Leantime setup uses the `leantime-net` network. Add Caddy to it and to Nextcloud's network. Configurations for nginx, Apache, Traefik and Cloudflare are in [Run Leantime behind a reverse proxy](/installation/reverse-proxy/).
3. **Tell Leantime its address.** Set `LEAN_APP_URL = 'https://projects.example.com'` and `LEAN_SESSION_SECURE = true` (see [Which Leantime settings go with it?](/installation/reverse-proxy/#which-leantime-settings-go-with-it)).
4. **Set up Nextcloud's side of the proxy** with Nextcloud's own [reverse proxy guide](https://docs.nextcloud.com/server/latest/admin_manual/configuration_server/reverse_proxy_configuration.html). Nextcloud All-in-One has [a guide of its own](https://github.com/nextcloud/all-in-one/blob/main/reverse-proxy.md).

## How do I sync my calendar with Nextcloud?

The free [CalDAV Calendar Sync](/plugins/caldav/) plugin syncs your Leantime events both ways with a Nextcloud calendar. The short version:

1. **Check your Leantime version.** You need 3.13.3 or later. Click the **?** (help) icon at the top right. The version is under **System**.
2. **Get the plugin** from the Leantime Marketplace, as [CalDAV Calendar Sync](https://marketplace.leantime.io/product/caldav-calendar-sync/). Install it under **Company → Plugins** with the license key you get by email. Then click **Turn on** when it asks. On Leantime 3.18 or older, install it under **Company → Leantime Apps**, then click **Enable** in **My Apps**.
3. **Connect your Nextcloud calendar.** Open **My Calendar → Calendar Settings → CalDAV Accounts** and click **Add CalDAV Account**. Enter your Nextcloud address, the calendar's address and your Nextcloud username. If you use two-factor authentication in Nextcloud, use an app password from Nextcloud.

Every field is explained in [How do I sync with Nextcloud or another calendar server?](/using-leantime/calendars/#how-do-i-sync-with-nextcloud-or-another-calendar-server)

Changes you make in Leantime go to Nextcloud right away. Leantime checks Nextcloud for changes every 15 minutes, as one of its scheduled jobs. The official Docker image runs these jobs by itself. On a server you set up yourself, add the [cron job](/installation/scheduled-jobs-and-redis/#how-do-i-run-the-scheduled-jobs). Without it, the check only runs while someone is using Leantime.

### Is Nextcloud on your own network?

Leantime only connects to public addresses unless you allow others. That keeps requests out of your network. If Leantime reaches Nextcloud at a private address, allow it in Leantime's `.env` file. Private addresses are, for example:

- a local name like `nextcloud.lan`
- an address like `192.168.1.20`
- a Docker container name like `nextcloud`
- a Tailscale address

List host names, IP addresses or ranges, separated by commas:

```ini
LEAN_OUTBOUND_ALLOWED_HOSTS = 'nextcloud.lan,192.168.1.0/24'
```

This needs Leantime 3.17 or later. In Docker, recreate the container afterwards with `docker compose up -d`. If `cloud.example.com` points to a public address, you don't need this setting.

## Frequently asked questions

### Does Leantime work with Nextcloud?

Yes. Leantime runs next to Nextcloud on your own server, each on its own address. With the free CalDAV Calendar Sync plugin, your events sync both ways between Leantime and your Nextcloud calendar.

### Can I see my Leantime to-dos in my Nextcloud calendar?

Yes, read-only. The sync carries events only, not to-dos. To see your due to-dos and planned work in Nextcloud too, subscribe to your Leantime calendar there:

1. **In Leantime,** open **My Calendar**, click **Export**, then **Generate iCal URL**. Copy the address.
2. **In Nextcloud Calendar,** click **+ New calendar**, then **+ New subscription from link (read-only)**. Paste the address.

The subscription also has your Leantime events. If you sync events too, they show in both calendars. Nextcloud refreshes subscriptions on its own schedule, so changes can take a while to show up. Nextcloud doesn't subscribe to addresses on your own network unless its administrator allows them (see Nextcloud's [calendar administration guide](https://docs.nextcloud.com/server/latest/admin_manual/groupware/calendar.html)).

### Can my team sign in to Leantime with their Nextcloud accounts?

Yes. With Nextcloud's OIDC Identity Provider app, Nextcloud becomes the sign-in provider for Leantime. It takes two settings in the app. See [Sign in to Leantime with Nextcloud](/installation/nextcloud-sso/).

### Is the CalDAV Calendar Sync plugin free?

Yes. It costs nothing on the Leantime Marketplace. You still choose a size for your number of active users (see [What does "up to 3 users" mean?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)). Then you get a license key by email.

### Does the CalDAV plugin work with other calendar servers?

Yes. Leantime's CalDAV plugin works with any CalDAV server, such as ownCloud, Baikal or Radicale. Calendar apps can also connect to Leantime directly (see [How do I see Leantime in my calendar app?](/using-leantime/calendars/#how-do-i-see-leantime-in-my-calendar-app-with-caldav)).

## Related

- [CalDAV Calendar Sync](/plugins/caldav/)
- [Calendar](/using-leantime/calendars/)
- [Install Leantime with Docker](/installation/docker/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
- [Scheduled jobs and Redis](/installation/scheduled-jobs-and-redis/)
- [Sign in to Leantime with Nextcloud](/installation/nextcloud-sso/)
