---
title: "Set up the mobile app on a self-hosted server"
description: "Mobile sign-in isn't set up? Get your self-hosted Leantime ready for the mobile app: the paid Advanced Authentication plugin, HTTPS and phone notifications."
plugin:
  name: "Advanced Authentication"
  url: "/plugins/advanced-authentication/"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "An administrator account on a self-hosted Leantime, 3.10.2 or later (3.16.0 or later for phone notifications)"
    - "A license for the paid [Advanced Authentication](/plugins/advanced-authentication/) plugin"
    - "HTTPS with a certificate from a public authority"
  where:
    - "Leantime, under **Company → Plugins**, to install the plugin"
    - "Leantime, under **Company → Company Settings**, to turn on phone notifications"
    - "The app, under **You → Settings → Notification settings**"
  result: "Your team signs in to Leantime on their phones and gets notifications there."
---

The [Leantime mobile app](/using-leantime/mobile-app/) works with a self-hosted Leantime once your server is ready for it. This page is for the administrator: what the server needs so your team can sign in from their phones, and how to turn on phone notifications.

On your own server, the app needs the paid [Advanced Authentication](/plugins/advanced-authentication/) plugin. [Get it on the marketplace](https://marketplace.leantime.io/product/advanced-auth/). An administrator installs it once for everyone. To try the app first, open it and choose **Explore the demo**.

On Leantime Cloud there's nothing to set up: the app and its notifications work out of the box.

**In the EU with an iPhone?** The App Store version is coming soon. For now, get the app through TestFlight, Apple's app for early versions: install TestFlight from the App Store, then open the [Leantime Mobile beta](https://testflight.apple.com/join/nHF3AGwx) on the iPhone. The app connects to your server the same way.

## Mobile sign-in isn't set up?

When the app says **Mobile sign-in isn't set up on** your server, it reached your server, but the server isn't ready for phones yet. If you're the administrator:

1. **Check your Leantime version.** Click the **?** (help) icon at the top right of Leantime. The version is at the bottom, under **System**. You need 3.10.2 or later, because Advanced Authentication needs it. If yours is older, [update Leantime](/installation/upgrade-guide/) first.
2. **Install and enable the Advanced Authentication plugin** with its license key. The steps are in [How do I install Advanced Authentication on my own server?](/plugins/advanced-authentication/#how-do-i-install-it-on-my-own-server) For the app, you don't need to set up any sign-in providers: people can sign in with their Leantime email and password. If the plugin is already installed, check that it's enabled and its license is current. Bought a bundle? Installing isn't enough: **Turn on all** leaves Advanced Authentication off. In **Company → Plugins → Manage**, click **Turn on** next to it. Until then, the app can't sign in.
3. **Check that it worked.** In the app, choose **Your own server**, or tap **Use a different server** if the message is still showing. Enter the same address and tap **Continue**. When the sign-in screen appears, mobile sign-in is set up.

Still not working? Find the app's message in [What does the app's error message mean?](/using-leantime/mobile-app/#what-does-the-apps-error-message-mean) The rest of this page has the details, such as company logins and phone notifications.

## What does the server need?

| You need | For | Why |
| --- | --- | --- |
| **Leantime 3.10.2 or later** | Everything in the app | Advanced Authentication needs it. |
| **Leantime 3.16.0 or later** | Phone notifications | They start in 3.13.0, but 3.13 to 3.15 send every change in a project to everyone on it. |
| **The paid [Advanced Authentication](/plugins/advanced-authentication/) plugin, enabled, with a valid license** | Everything in the app | It signs the app in with its own token, so the app never stores anyone's password. Access can be revoked without changing the password. The relay for phone notifications checks the same license. See [installing a plugin](/installation/plugin-installation/). |
| **HTTPS with a certificate from a public authority,** such as Let's Encrypt, at an address phones can reach | Signing in | Phones don't accept self-signed certificates. A certificate from your own authority works only once it's installed and trusted on each phone. |
| **Outgoing HTTPS to `accounts.leantime.io`** | Phone notifications | Your server sends notifications through Leantime's relay (see below). |
| **The paid [Notes](/plugins/notes/) plugin** (optional) | The app's Notes tab | Without it, the app tells you instead of showing an empty tab. The tab is for the Editor role or higher. |

To check your version, click the **?** (help) icon at the top right of Leantime. The version is at the bottom, under **System**. To see which app features work on your version, see [Mobile app features by Leantime version](/installation/mobile-app-versions/).

## How does my team sign in?

Once Advanced Authentication is enabled, people tap **Your own server** in the app, enter the address they use in the browser, and sign in. The steps for them are on [Leantime on your phone](/using-leantime/mobile-app/#how-do-i-connect-the-app-to-my-self-hosted-leantime).

They can sign in with their Leantime email and password, or with a company login:

- **Sign in with SSO** shows when your server uses Leantime's built-in OpenID Connect login (see [Authentication](/installation/authentication-configuration/)). It works with providers like Keycloak, Okta, Microsoft Entra ID, Authentik and [Pocket ID](/installation/pocket-id-sso/).
- **A button per provider** shows for each provider you've set up in Advanced Authentication 1.4.0 or later, such as Google, Microsoft or GitHub.

There's nothing extra to register with your login provider: the app uses the same callback address as the browser. From Leantime 3.19.1 with Advanced Authentication 1.6.1, the app doesn't ask for Leantime's two-factor code after the company login. Turn on a second step at your login provider instead. Older versions ask for the code. This needs Leantime 3.13.0 and app version 1.1.0 or later. SAML 2.0 logins don't work in the app yet.

**Leantime in a folder?** If Leantime runs in a folder, like `https://example.com/leantime`, **Sign in with SSO** needs Leantime 3.15.1 or later, and `LEAN_APP_URL` must include the folder (see [Subfolder installation](/installation/subfolder/)). On older versions the button opens the address without the folder and fails. Advanced Authentication's provider buttons include the folder, so use those instead.

**Something in front of Leantime?** A [reverse proxy](/installation/reverse-proxy/), a sign-in wall like Cloudflare Access, or a firewall must let the app through to Leantime: everything under `/advancedAuth/`, `/api/`, `/oidc/` and `/status`, with the `Authorization` header passed on to PHP. When the app can't sign in, it says why. Each message and its fix is in [What does the app's error message mean?](/using-leantime/mobile-app/#what-does-the-apps-error-message-mean)

## How do I turn on phone notifications?

The app can tell people on their phones when someone assigns them a to-do, mentions them, or comments on their work. On a self-hosted server it's off until you turn it on.

> **Update to Leantime 3.16.0 first.** The switch below is already in 3.13. But 3.13 to 3.15 send every change in a project to everyone on it, not only what involves them.

1. **Sign in as an administrator.**
2. **Open Company → Company Settings.** The **Mobile push notifications** section is on the **Details** tab.
3. **Turn on Send push notifications through Leantime's relay.**
4. **Under What phone notifications show,** choose **Everything**, **Names only** or **Nothing** (see the next section).
5. **Click Save.**

If the section is grayed out, Advanced Authentication isn't enabled. Enable it first. The section links to the plugin in the marketplace. (Before Leantime 3.16.0, the section isn't grayed out, and without Advanced Authentication you can turn the switch on but nothing is sent.)

Then each person turns notifications on for their phone, in the app: **You → Settings → Notification settings → Phone notifications**. It needs the latest version of the app. What they get follows their [notification settings](/using-leantime/notifications/). Projects they've muted and kinds of changes they've switched off stay quiet on the phone too. The exceptions are @mentions and changes to to-dos they're a collaborator on.

## What leaves my server?

Your server can't send to phones directly, because a phone's notification address belongs to the Leantime app. So your server sends each notification to Leantime's relay at `accounts.leantime.io`. The relay passes it to Google's Firebase Cloud Messaging. Firebase delivers it to Android phones, and hands it to Apple to deliver to iPhones. The relay stores nothing: no users, no devices, no content.

You choose how much each notification carries:

| Setting | What the phone shows | Example |
| --- | --- | --- |
| **Everything** (the default) | Who did what, the to-do's name and comment text | **Pantry open** · Ben: Can we open at 9 on Saturday? |
| **Names only** | Who did what and the to-do's name, but no comment text | **Pantry open** · Ben commented · Open the Eastside pantry |
| **Nothing** | Only "New activity in Leantime. Open the app to see it." | **Leantime** · New activity in Leantime. Open the app to see it. |

With **Nothing**, to-do names, comments and people's names stay on your server. Tapping the notification still opens the right place in the app. The app loads the details from your server.

> **On Leantime 3.15,** this setting is called **What the relay receives**, with two choices: **Full message** (like Everything) and **Content-free** (like Nothing). **Names only** needs 3.16.0 or later.

If your team works with health, legal or other sensitive information, choose **Nothing**. Everything else passes through Leantime and Google, and through Apple for iPhones. It can also show on the phone's lock screen. **Names only** isn't enough there: the to-do's name is often the sensitive part.

## How do I turn phone notifications off?

Turn off **Send push notifications through Leantime's relay** in [Company Settings](/using-leantime/company-settings/) and click **Save**. Phones stop getting notifications from your server right away. People still get their notifications in Leantime and by email.

## What if phone notifications don't arrive?

- **Check the switch** in Company Settings. If the section is grayed out, enable Advanced Authentication first.
- **Check the Advanced Authentication license.** If the switch is on and nothing arrives, the relay may be refusing the license. Your server's log says so.
- **Check that your server can reach `accounts.leantime.io`** over HTTPS, through any firewall or proxy.
- **Check the person's settings.** **Phone notifications** must be on in the app, and **Receive push notifications on your phone** in their [notification settings](/using-leantime/notifications/) in the browser. The app offers to turn the second one on if it's off.
- **Turn Phone notifications off and on again** in the app. That sends the phone's address to your server again.
- **Check the phone's own settings:** notifications for Leantime must be allowed, under **Settings → Notifications → Leantime**.

## Related

- [Leantime on your phone](/using-leantime/mobile-app/)
- [Notifications](/using-leantime/notifications/)
- [Advanced Authentication plugin](/plugins/advanced-authentication/)
- [Authentication](/installation/authentication-configuration/)
- [Set up Kanidm single sign-on](/installation/kanidm-sso/)
- [Run Leantime on a VPN or private network](/installation/private-network/)
