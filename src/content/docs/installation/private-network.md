---
title: "Run Leantime on a VPN or private network"
description: "Run self-hosted Leantime inside a VPN like Tailscale or WireGuard: what still connects out, licenses, the mobile app, notifications and tunnels."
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

You can self-host Leantime on a server that nobody can reach from the internet. For example, it can run only inside a VPN like Tailscale, WireGuard or OpenVPN. Or it can run only on your office network. People open it in their browser while they're on the VPN.

Nothing has to come in from the internet. A few features need the server to connect out, and this page lists them. It also covers plugin licenses, the mobile app and phone notifications.

## What still needs a connection to the internet?

Only Leantime's plugins and phone notifications. Your server connects out to these two addresses over HTTPS:

| Address | What for | Without it |
| --- | --- | --- |
| `marketplace.leantime.io` | Installing and updating plugins, and the daily license check | You can't install or update plugins. The license check is skipped, and your plugins stay on. |
| `accounts.leantime.io` | Phone notifications, if you turn them on | Phones get no notifications. The app still works on the VPN. |

The rest of what Leantime sends out is optional, like the daily usage summary and Leantime news. You can turn those off. The full list is in [What does Leantime send to the internet?](/installation/security-checklist/#what-does-leantime-send-to-the-internet)

## Are plugin licenses tied to my server's address?

No. Leantime knows your installation by a random ID in its database, not by its address. So you can change the address at any time. Afterwards, set `LEAN_APP_URL` to the new address.

Moving to a new server? Bring the database, the uploaded files, the `app/Plugins` folder and your `.env` file (see [Move Leantime to a new server](/installation/move-server/)). Your plugins and their keys come along. Each license key also works on up to 3 installations (see [Can I move a plugin license to another server?](/installation/plugin-licenses/#can-i-move-a-plugin-license-to-another-server)).

## Does the Leantime mobile app work on a VPN?

Yes. The Leantime app works while the phone is connected to the VPN. Your server needs three things:

- **The [Advanced Authentication](/plugins/advanced-authentication/) plugin.** The app signs in through it.
- **A certificate the phones trust.** Phones don't accept self-signed certificates. A certificate from a public authority works everywhere. Tailscale's HTTPS certificates for `ts.net` names come from Let's Encrypt, so they work.
- **The full address, with the port if it has one.** Enter it in the app, like `https://leantime.your-tailnet.ts.net:8443`. Set `LEAN_APP_URL` to the same address. Company logins and the links in notifications use it.

**On another VPN?** Use a domain you own and get a Let's Encrypt certificate with a DNS challenge. It works for a server the internet can't reach. You add a DNS record to prove the domain is yours. If your DNS provider has an API, renewals can run on their own (see Let's Encrypt's [challenge types](https://letsencrypt.org/docs/challenge-types/#dns-01-challenge)). Or use a certificate from your own authority, installed and trusted on each phone.

The rest of the setup is in [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/).

## Do phone notifications work on a VPN?

Yes. Leantime's phone notifications even arrive when the phone is off the VPN. Your server sends each notification out to Leantime's relay at `accounts.leantime.io`. The relay passes it on to the phone. Opening the details needs the VPN, because the app loads them from your server.

To turn them on, open **Company → Company Settings** and turn on **Send push notifications through Leantime's relay**. Then choose **What phone notifications show**.

Want no to-do names or comments to leave your server? Choose **Nothing**. The phone then only shows "New activity in Leantime. Open the app to see it." The relay still gets your server's address and the to-do's number. The app needs them to open the right place. See [What leaves my server?](/installation/mobile-app-setup/#what-leaves-my-server)

## Can Leantime connect to other servers on my VPN?

Yes, once you allow them. Leantime doesn't connect to private addresses on its own. That includes Tailscale addresses (`100.64.0.0/10`) and the `10.` and `192.168.` addresses most other VPNs use. This affects connected calendars, the [CalDAV Calendar Sync](/plugins/caldav/) plugin and webhooks.

To allow a server, list it in Leantime's `.env` file. Use host names, IP addresses or ranges, separated by commas:

```ini
LEAN_OUTBOUND_ALLOWED_HOSTS = 'nextcloud.your-tailnet.ts.net,192.168.1.0/24'
```

This needs Leantime 3.17 or later. In Docker, run `docker compose up -d` afterwards, because a restart keeps the old settings. List only the servers Leantime needs, not your whole network.

## Can AI assistants reach Leantime on the VPN?

Some can. Claude and ChatGPT connect from their own servers, not from your computer. So they can't reach a Leantime that's only on your VPN. Assistants that run on your computer connect from there, so they work while you're on the VPN. Examples are [Claude Code](/installation/leantime-mcp/#claude-code), Cursor and VS Code.

You can also run the AI yourself, with [LM Studio](/installation/leantime-mcp/#lm-studio) or [Open WebUI](/installation/leantime-mcp/#open-webui). In our test, that worked without an internet connection.

## What about a tunnel, like Cloudflare Tunnel or Tailscale Funnel?

A tunnel is the opposite of a VPN. It puts Leantime on the internet without opening ports on your server. Anyone with the address can reach your login page. So with a tunnel:

- The mobile app and phone notifications work without a VPN.
- Claude and ChatGPT can reach Leantime. Claude only connects on the standard HTTPS port, so use an address without a port like `:8443` (see [MCP troubleshooting](/installation/leantime-mcp/#troubleshooting)).
- Leantime needs the same care as any public server. Go through [Secure your Leantime server](/installation/security-checklist/): your own `LEAN_SESSION_PASSWORD`, two-factor authentication, sign-in limits and updates.

**To keep it private, put a sign-in wall like Cloudflare Access in front.** Without one, a tunnel only hides your server's address. The wall also stops the mobile app and AI assistants. Let their paths through (see [Let the mobile app and AI assistants through a sign-in wall](/installation/reverse-proxy/#let-the-mobile-app-and-ai-assistants-through-a-sign-in-wall)). Only Leantime's own sign-in protects those paths. That's one more reason to keep Leantime updated.

**Know who handles your traffic.** With Cloudflare Tunnel, all traffic flows through Cloudflare's network. Its caching and firewall work on it there. With Tailscale Funnel, your own device decrypts the traffic. Tailscale's relay can't read it.

**Pick an address that stays the same.** `LEAN_APP_URL` and the app's saved server both need it. To set up Cloudflare Tunnel, see [Use Cloudflare Tunnel instead](/installation/reverse-proxy/#use-cloudflare-tunnel-instead).

## Is there a Leantime desktop app?

No. On a computer, Leantime runs in the browser. Open it while you're on the VPN.

## Related

- [What does Leantime send to the internet?](/installation/security-checklist/#what-does-leantime-send-to-the-internet)
- [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/)
- [Plugin licenses, updates and problems](/installation/plugin-licenses/)
- [Move Leantime to a new server](/installation/move-server/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
