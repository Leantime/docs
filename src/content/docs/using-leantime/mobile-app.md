---
title: "Leantime on your phone"
description: "Use Leantime on your phone: get the app, connect it to Leantime Cloud or your own server, sign in with SSO, turn on notifications, and fix sign-in errors."
head:
  - tag: title
    content: "Leantime mobile app for iPhone and Android"
---

Leantime Mobile is the free app for iPhone and Android that connects to the Leantime workspace you already have. On Leantime Cloud you sign in with your workspace name. On a self-hosted server, the server needs the [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin. Without it, the app can't sign in.

The app is for your own day, not for setting up projects. Use it to see what's due, plan tomorrow, focus on one to-do, track time and keep notes. Project setup and administration stay in the browser.

![The Leantime mobile app's first screen, Welcome to Leantime: Leantime Cloud, Your own server, and Explore the demo](/_images/using-leantime/leantime-mobile-app-welcome.webp)

## How do I get the Leantime mobile app?

Download it from your phone's app store. To see what it does first, visit [Leantime Mobile](https://leantime.io/mobile/) on leantime.io.

- **iPhone:** [Leantime Mobile on the App Store](https://apps.apple.com/app/leantime-mobile/id6773767264). In the EU with an iPhone? The App Store version is coming soon. For now, get the app through TestFlight, Apple's app for early versions: install TestFlight from the App Store first, then open the [TestFlight beta](https://testflight.apple.com/join/nHF3AGwx) link on your iPhone. TestFlight builds expire after 90 days and update as new versions come out.
- **Android:** [Leantime Mobile on Google Play](https://play.google.com/store/apps/details?id=io.leantime.mobile).

The app is for phones. There's no tablet layout yet. It's free. On Leantime Cloud it works with your plan at no extra cost, trials included. On a self-hosted server it needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin. It's a paid plugin from the marketplace.

**Just looking?** Tap **Explore the demo** on the first screen. It opens a sample workspace with a pretend team. You don't need an account, and nothing you do is saved.

**Does your first screen look different from the picture?** Close the app and open it again. A new install gets the latest screens the second time you open it.

## Can I use Leantime in my phone's browser?

Yes. Open your Leantime address in your phone's browser and sign in, as on a computer. The pages fit a phone screen. The menu is hidden behind the **☰** button at the top left. Tap it to open the menu, and tap outside the menu to close it.

The browser has everything, including project setup. The app is quicker for your own day.

## How do I connect the app to Leantime Cloud?

1. **Tap Leantime Cloud** on the first screen.
2. **Enter your workspace name:** the first part of the address you open in your browser. If your workspace is `acme.leantime.io`, enter `acme`. Then tap **Continue**.
3. **Sign in** with the email and password you use in the browser. The workspace you're signing in to is shown at the top. Tap **Change** if it's the wrong one.
4. **Enter your code** if your account uses two-factor authentication. Codes change every 30 seconds, so use the current one.

![The Leantime Cloud screen: Workspace name ending in .leantime.io, Continue, and My team runs its own server](/_images/using-leantime/leantime-mobile-app-cloud-sign-in.webp)

If the app says there's no workspace at that address, check the spelling. Your workspace name is in your invite email. It's also in the address bar when you use Leantime in a browser: the part before `.leantime.io`.

Everything in the app works on Leantime Cloud, with no plugins or setup.

## How do I connect the app to my self-hosted Leantime?

Your Leantime administrator sets up the server first: it needs Leantime 3.10.2 or later, the paid [Advanced Authentication](https://marketplace.leantime.io/product/advanced-auth/) plugin and an HTTPS certificate from a public authority. The details for administrators are in [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/). Some app features need a newer Leantime. See [Mobile app features by Leantime version](/installation/mobile-app-versions/).

Then, in the app:

1. **Tap Your own server** on the first screen.
2. **Enter the server address:** the full address you open Leantime at in your browser. Include any port or folder, for example `https://leantime.example.com` or `https://example.com/leantime`. Then tap **Continue**.
3. **Sign in** with your Leantime email and password, or with your company login (see the next section).
4. **Enter your code** if your account uses two-factor authentication.

![The Your own server screen on Android: Server address, Continue, My address ends in .leantime.io, and a note that mobile sign-in needs a paid plugin](/_images/using-leantime/leantime-mobile-app-self-hosted.webp)

The note under the button links back to this section. On iPhone it says your admin sets up mobile sign-in first.

Typed your own server's address on the Cloud screen? The app notices: it says **This is your own server's address** and offers **Connect to your own server**. Each screen also links to the other one: **My team runs its own server** and **My address ends in .leantime.io**.

**Quick test:** open the same address in your phone's browser. If Leantime's login page loads and you can sign in there, your phone can reach the server. If the app still can't sign in, the server may be missing Advanced Authentication or dropping the app's sign-in token. See [What does the app's error message mean?](#what-does-the-apps-error-message-mean).

The **Notes** tab is for people with the Editor role or higher, as in the browser. It also needs the paid [Notes](https://marketplace.leantime.io/product/leantime-notes/) plugin on your server. Without it, the app tells you instead of showing an empty tab.

## Can I sign in with my company login (SSO)?

Yes, on a self-hosted server that offers one. The app's sign-in screen shows **Sign in with SSO**, or a button for your provider, such as Google, Microsoft or GitHub. Tap it and sign in on your company's page the way you always do. Then you're sent back to the app.

Your company's login may ask for its own second step. The app doesn't ask for Leantime's two-factor code after it on Leantime 3.19.1 with Advanced Authentication 1.6.1. With older versions, it does. SAML 2.0 logins don't work in the app yet.

No button for your company login? Ask your administrator. What the server needs is in [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## What can I do in the app?

For step-by-step help with each of these, see [Everyday tasks in the Leantime app](/using-leantime/mobile-app-how-to/).

![The Today tab: today's must-do with Start, the task you last worked on with Resume, the schedule, Quick Wins and what's due today](/_images/using-leantime/leantime-mobile-app-today-must-do.webp)

- **Today:** your one thing for the day at the top (see [How do I choose my one thing for today?](/using-leantime/mobile-app-how-to/#how-do-i-choose-my-one-thing-for-today)). Below it: what's due, what you worked on last, quick wins and your schedule. **Done Today** at the end lists what you finished.
- **Tasks:** your to-dos from every project. Add, update and finish them, and log time.
- **Now:** a timer for one to-do. Count up while you work, or count down a set length (Pomodoro style). Pause and resume. Then stop and log the time to the to-do, even if you only worked for five minutes. It also offers short moments to breathe.
- **Notes:** your notes, kept with your projects.
- **Docs:** read your projects' docs. To write or change them, use the browser (see [How do I read a project's docs?](/using-leantime/mobile-app-how-to/#how-do-i-read-a-projects-docs)).
- **You:** your calendar, timesheet, inbox and settings, plus **Progress**. It has **Present**, **This week** and **This month** (see [what you did this week](/using-leantime/mobile-app-how-to/#how-do-i-see-what-i-did-this-week)). Progress is only in the app and is just for you.
- **Plan your days:** plan a to-do for today, tomorrow or another day. Or pick a few for tomorrow with **Plan more for tomorrow**. With Leantime 3.17 or later, due dates stay the same. It's the same plan as the [Weekly Planner](/using-leantime/weekly-planner/) on the web (see [How do I plan a to-do for a day?](/using-leantime/mobile-app-how-to/#how-do-i-plan-a-to-do-for-a-day)).

![Planning in the app in three steps. 1, plan it for a day: a to-do's Planned choices, Today, Tomorrow, Pick a day or No day. 2, see it on Today: the to-do is marked Planned, and a line shows 2 due or planned for tomorrow. 3, start your one thing: Today's must-do at the top with Start. The same plan as the Weekly Planner. Due dates stay put.](/_images/using-leantime/leantime-mobile-app-planning-flow.webp)

What you can change follows your [role](/using-leantime/user-management/) in the workspace:

| Role | In the app |
| --- | --- |
| Read Only | See your to-dos, calendar and project docs |
| Commenter | Also comment and react |
| Editor and above | Everything: create and edit to-dos, track time, log work, keep notes |

If the app says your role can't do something, ask your workspace administrator.

![The Now tab: the focus timer set to 25 minutes, with the presets and the to-do it logs time to](/_images/using-leantime/leantime-mobile-app-focus-timer.webp)

## Can I get notifications on my phone?

Yes. The app can tell you when someone assigns you a to-do, mentions you, or comments on your work.

1. **Open You → Settings → Notification settings.**
2. **Turn on Phone notifications.** If your phone asks whether Leantime may send notifications, allow it.
3. **Optional, on iPhone:** under **How they arrive**, choose **Alerts** (a banner, and a sound for things meant for you if your sounds are on) or **Quietly** (straight to Notification Center).

What you get follows your [notification settings](/using-leantime/notifications/), the same ones as in the browser. Muted projects and kinds of changes you've switched off stay quiet on your phone too. @Mentions and changes to to-dos you're a collaborator on still reach you. Turning **Phone notifications** off only affects that phone.

Don't see **Phone notifications**? Update the app to the latest version.

### What can I do from a notification?

Tap it to open the task. A notification about a project opens the project.

You can also act without opening the app. On iPhone, press and hold the notification to see its buttons. On Android, expand it.

- **On a comment:** **Reply**. Type your answer and send it. It's added as a comment on the task.
- **On a task:** **Mark done** finishes the task. **Start timer** starts tracking time on it.

Other notifications, like project updates and the morning summary, have no buttons. On iPhone, a button you tap on the lock screen asks you to unlock first.

Your workspace's administrator sets how much a notification shows on your lock screen: everything, names only, or nothing but "New activity in Leantime".

On Leantime Cloud, that's all. On a self-hosted server, your administrator turns phone notifications on for the server first (see [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-do-i-turn-on-phone-notifications)). If you've turned them on and nothing arrives, ask them.

## How do reminders work?

Open **You → Settings → Reminders**. What you see there depends on your Leantime:

- **With Leantime's built-in reminders (Leantime 3.17 or later):**
  - **Morning summary:** what's coming up, once a day by push, email and in your inbox. Nothing due means no message. It's on by default. While it's on, you also see:
  - **Time:** when the summary arrives.
  - **How often tasks remind you:** your default for **Remind me** on each to-do (see [How do I get reminded about a task?](/using-leantime/mobile-app-how-to/#how-do-i-get-reminded-about-a-task)).
- **With an older Leantime:** **Morning cue**, a gentle start to the day at the **Time** you choose.
- **Plan tomorrow**, on every server: an evening nudge to pick tomorrow's to-dos. It's off until you turn it on.

When a focus timer ends, the app shows **Timer done** with its length and its task. On Android, a running timer also stays in your notifications. You can pause or resume it there. If your phone doesn't allow Leantime notifications, the Reminders section says so and offers **Open phone Settings**. Turn them on under **Notifications → Leantime**.

## What does the app's error message mean?

Find the sentence the app showed you. The last column is for your Leantime administrator.

| The app says | What's usually going on | For your administrator |
| --- | --- | --- |
| Mobile sign-in isn't set up on *your server*. Older versions of the app say: Mobile access isn't available on this Leantime instance yet, or: We reached *your server*, but couldn't start mobile sign-in there. | The app reached the server, but mobile sign-in isn't set up there yet. **I'm the admin: show me how** opens the steps, and **Send the steps to my admin** shares them. | Follow [Mobile sign-in isn't set up?](/installation/mobile-app-setup/#mobile-sign-in-isnt-set-up): update to Leantime 3.10.2 or later if needed, and install and enable Advanced Authentication. If it was on before, check it's still enabled and its license is current. With a bundle, **Turn on all** leaves Advanced Authentication off: click **Turn on** next to it in **Company → Plugins → Manage**. |
| This Leantime instance is older than the app supports. | The server runs a version older than 3.9.5. | [Update Leantime](/installation/upgrade-guide/) to 3.10.2 or later, which Advanced Authentication needs. |
| That URL responded, but it doesn't look like Leantime. | Something else answered: another site, a holding page, or a sign-in wall in front of Leantime. | If a sign-in wall is in front, let everything under `/advancedAuth/`, `/api/`, `/oidc/` and `/status` through to Leantime. If Leantime is in a folder, put the folder in front, for example `/leantime/api/`. |
| Something in front of your server is asking for a sign-in the app can't complete. | A gatekeeper such as Cloudflare Access, Authelia, basic auth or a bot check answers before Leantime. | Exempt the paths above, or give phones a direct route to Leantime. |
| Your phone doesn't trust this server's certificate. | The certificate is self-signed or from a private authority. | Use a certificate from a public authority such as Let's Encrypt. If it has to stay private, install your authority's certificate on each phone and trust it. On iPhone, that's under **Settings → General → About → Certificate Trust Settings**. |
| We couldn't reach that address. | The name didn't resolve, the connection was refused, or it timed out. | Check the address, port and firewall. If Leantime is only on the office network, the app works only there (or over the VPN). |
| You signed in, but the server is rejecting the app's requests. | Something between the phone and PHP drops the app's sign-in token. | Pass the `Authorization` header through to PHP. On Apache with PHP-FPM, add `SetEnvIf Authorization "(.*)" HTTP_AUTHORIZATION=$1` or `CGIPassAuth On`. On nginx with PHP-FPM, add `fastcgi_param HTTP_AUTHORIZATION $http_authorization;` to the PHP `location` block if the header goes missing. When nginx is a reverse proxy in front of another server, add `proxy_set_header Authorization $http_authorization;`. Behind any other reverse proxy, make sure it forwards the `Authorization` header. Then sign out of the app and back in. |
| *Your server* has an update to finish. Open *your server* in a web browser and follow the steps there. Then come back and connect again. | Leantime was updated, and its database update isn't finished yet. Leantime Cloud does this to a workspace after a release. Tap **Open *your server* in the browser**, select **Update Now!**, and come back. The app tries again by itself. | Open Leantime in a browser and select **Update Now!** (see [How do I know if there's a database update?](/installation/frequently-asked-questions/#how-do-i-know-if-theres-a-database-update)). Until then, the app and AI assistants connected through MCP can't reach Leantime. |
| Too many sign-in attempts right now. | The server limits sign-ins per minute, and people behind one office address count together. | Wait a minute. If it happens often, raise the limit (`LEAN_RATELIMIT_AUTH`). |
| Workspace deleted. This workspace no longer exists, so you were signed out. Sign in to another workspace. | The Leantime Cloud workspace was deleted. Its Owner deleted the account, or it stayed archived for 180 days without a plan. The app signs you out once and shows this message. If you try to connect to that workspace again, it says: "The workspace at *address* was deleted, so you can't sign in to it." | A deleted workspace can't be restored (see [Delete your Leantime Cloud account](/using-leantime/delete-cloud-account/)). Sign in to a workspace that still exists. |

### Problems without their own message

| What's going on | What to do |
| --- | --- |
| A workspace name on the **Your own server** screen | Tap **My address ends in .leantime.io** and enter only the part before `.leantime.io`. |
| The address redirects (adds `www`, switches to `https`, adds a folder) | Use the address your browser ends up on. |
| You only sign in with a company login and never set a password | Use **Sign in with SSO** or your provider's button. If there's none, ask your administrator. |
| The two-factor code is right but fails | A clock is off: check that your phone sets its time automatically, and ask your administrator to sync the server time (NTP). |
| The app worked, then stopped after a server change | Advanced Authentication was turned off, its license lapsed, or a proxy setting changed. |

## How do I sign out a lost phone?

Each phone signs in with its own key, called a token. The app never stores your password. If you lose a phone, delete its token:

1. **Open Leantime in a browser.** Click your avatar and open **My Profile**.
2. **Open the Personal Access Tokens tab.** Each phone you signed in with is listed as **Leantime Mobile**.
3. **Click the trash icon** next to the phone. It loses access right away.

You don't need to change your password.

Administrators can't remove one phone for someone else. To cut off all of a person's phones, deactivate their account (see [User management](/using-leantime/user-management/)). This needs Leantime 3.15.1 or later. On older versions the phone keeps working, so [update Leantime](/installation/upgrade-guide/) first.

## How do I delete my account or my data?

Open **You → Settings** and scroll to **Delete Account**. What it offers depends on who you are:

- **Owner of a Leantime Cloud workspace:** tap **Delete Workspace**, then **Continue to web**. Your workspace's deletion page opens in the browser. On Cloud, your account is your workspace. Deleting it deletes the workspace for your whole team (see [Delete your Leantime Cloud account](/using-leantime/delete-cloud-account/)).
- **Everyone else** (Cloud team members, and everyone on a self-hosted server): your account is managed by your workspace's owner or your Leantime administrator. Ask them to remove you. **How to delete my account** opens the instructions on leantime.io.

Signing out of the app clears everything it stored on your phone.

**Usage data:** the app collects pseudonymous usage data (which screens and features are used, never your content). Turn it off under **Settings → Privacy & Security → Share Usage Data**, or email support@leantime.io to have it deleted. The demo collects nothing.

## Does the app support large text and reduced motion?

The app is built to be calm:

- **Large text:** it follows your phone's text size, including the largest sizes.
- **Less motion:** it follows your phone's setting to reduce motion.
- **No pressure:** there are no streaks, scores, badges or confetti. **Progress** shows what you did, not a number to chase.
- **Quiet if you want:** on iPhone, notifications can arrive **Quietly**, with no banner or sound (see [Can I get notifications on my phone?](#can-i-get-notifications-on-my-phone)).
- **Fewer buzzes:** under **Settings → Sounds & Haptics**, **Only for meaningful moments** keeps vibration for finishing tasks and your one thing.

## Still stuck?

On the TestFlight beta, you can send feedback from inside TestFlight. Take a screenshot in the app and add a note. Or email mobile@leantime.io with:

- the exact sentence the app showed,
- your Leantime version, or that you're on Leantime Cloud,
- whether the same address loads in your phone's browser on the same network,
- whether anything sits in front of Leantime, like a reverse proxy, a VPN or a company sign-in page,
- a screenshot of the screen with the message.
