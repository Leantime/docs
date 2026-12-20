---
title: "Run Leantime on a VPN or private network"
description: "Run self-hosted Leantime only inside a VPN like Tailscale: what still connects out, plugin licenses, the mobile app and phone notifications."
head:
  - tag: title
    content: "Self-host Leantime on a VPN or private network, like Tailscale"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "Leantime on a server inside your VPN or office network"
    - "Outgoing HTTPS from that server, for plugins and phone notifications"
  where:
    - "Your firewall or VPN settings"
    - "Leantime's `.env` file"
    - "**Company → Company Settings** in Leantime"
  result: "Leantime that only people on your VPN can open, with plugins, the mobile app and phone notifications still working."
---

You can self-host Leantime on a server that nobody can reach from the internet. For example, it can run only inside your Tailscale network or your office VPN. People open it in their browser while they're on the VPN.

Nothing has to come in from the internet. A few features need the server to connect out, and this page lists them. It also covers plugin licenses, the mobile app and phone notifications.

## What still needs a connection to the internet?

Only plugins and phone notifications. Your server connects out to these two addresses over HTTPS:

| Address | What for | Without it |
| --- | --- | --- |
| `marketplace.leantime.io` | Installing and updating plugins, and the daily license check | You can't install or update plugins. The license check is skipped, and your plugins stay on. |
| `accounts.leantime.io` | Phone notifications, if you turn them on | Phones get no notifications. The app still works on the VPN. |

The rest of what Leantime sends out is optional, like the daily usage summary and Leantime news. You can turn those off. The full list is in [What does Leantime send to the internet?](/installation/security-checklist/#what-does-leantime-send-to-the-internet)

## Are plugin licenses tied to my server's address?

No. Leantime knows your installation by a random ID in its database, not by its address. So you can change the address at any time. Afterwards, set `LEAN_APP_URL` to the new address.

Moving to a new server? Bring the database, the uploaded files, the `app/Plugins` folder and your `.env` file (see [Move Leantime to a new server](/installation/move-server/)). Your plugins and their keys come along. Each license key also works on up to 3 installations (see [Can I move a plugin license to another server?](/installation/plugin-licenses/#can-i-move-a-plugin-license-to-another-server)).

## Does the mobile app work on the VPN?

Yes, while the phone is connected to the VPN. Your server needs three things:

- **The [Advanced Authentication](/plugins/advanced-authentication/) plugin.** The app signs in through it.
- **A certificate from a public authority.** Phones don't accept self-signed certificates. Tailscale's HTTPS certificates for `ts.net` names come from Let's Encrypt, so they work.
- **The full address, with the port if it has one.** Enter it in the app, like `https://leantime.your-tailnet.ts.net:8443`. Set `LEAN_APP_URL` to the same address. Company logins and the links in notifications use it.

The rest of the setup is in [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/).

## Do phone notifications work on the VPN?

Yes. They even arrive when the phone is off the VPN. Your server sends each notification out to Leantime's relay at `accounts.leantime.io`. The relay passes it on to the phone. Opening the details needs the VPN, because the app loads them from your server.

To turn them on, open **Company → Company Settings** and turn on **Send push notifications through Leantime's relay**. Then choose **What phone notifications show**.

Want no to-do names or comments to leave your server? Choose **Nothing**. The phone then only shows "New activity in Leantime. Open the app to see it." The relay still gets your server's address and the to-do's number. The app needs them to open the right place. See [What leaves my server?](/installation/mobile-app-setup/#what-leaves-my-server)

## Can Leantime connect to other servers on my VPN?

Yes, once you allow them. Leantime doesn't connect to private addresses on its own. That includes Tailscale addresses (`100.64.0.0/10`). This affects connected calendars, the [CalDAV Calendar Sync](/plugins/caldav/) plugin and webhooks.

To allow a server, list it in Leantime's `.env` file. Use host names, IP addresses or ranges, separated by commas:

```ini
LEAN_OUTBOUND_ALLOWED_HOSTS = 'nextcloud.your-tailnet.ts.net,192.168.1.0/24'
```

This needs Leantime 3.17 or later. List only the servers Leantime needs, not your whole network.

## Can AI assistants reach Leantime on the VPN?

Some can. Claude and ChatGPT connect from their own servers, not from your computer. So they can't reach a Leantime that's only on your VPN. Assistants that run on your computer connect from there, so they work while you're on the VPN. Examples are [Claude Code](/installation/leantime-mcp/#claude-code), Cursor and VS Code.

## Is there a desktop app?

No. On a computer, Leantime runs in the browser. Open it while you're on the VPN.

## Related

- [What does Leantime send to the internet?](/installation/security-checklist/#what-does-leantime-send-to-the-internet)
- [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/)
- [Plugin licenses, updates and problems](/installation/plugin-licenses/)
- [Move Leantime to a new server](/installation/move-server/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
