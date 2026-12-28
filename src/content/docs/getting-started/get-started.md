---
title: "Get started with Leantime"
description: "Start a free Leantime Cloud trial or install Leantime on your own server, invite your team, and decide how to organize your work."
head:
  - tag: title
    content: "Get started with Leantime: Cloud trial or your own server"
---

There are two ways to use Leantime. Only the first step differs. On Leantime Cloud you start a trial. On your own server you install Leantime first. After that, everything works the same.

## How do I start with Leantime Cloud?

1. **Start a free two-week trial** at [accounts.leantime.io](https://accounts.leantime.io/accounts/register/). Add a card during the trial to get two more weeks, a full month free. Your workspace gets its own address, like yourteam.leantime.io.
2. **Sign in and look around.** Cloud includes the marketplace plugins and the AI features inside Leantime. The exception is [Advanced Authentication](/plugins/advanced-authentication/), which is for self-hosted servers only. It adds SAML and sign-in with Google, Microsoft, GitHub and others. To see which features are core and which come from a plugin, see [What can Leantime do?](/getting-started/features/)
3. **Invite your team** from **Company → User Management** (see [User Management](/using-leantime/user-management/)).

If you added a card, your plan starts when the free month ends, and your card is charged. Without a card, choose a plan under **Company → Billing** before the two weeks end (see [Billing on Leantime Cloud](/using-leantime/cloud-billing/)). If you don't, your workspace is paused and kept for 180 days, so you can come back to it. To pick it up again, email support@leantime.io. To remove it sooner, delete it yourself (see [Delete your Leantime Cloud account](/using-leantime/delete-cloud-account/)). The [privacy policy](https://leantime.io/privacy/) has the details.

## Is there a free plan?

Leantime Cloud has no free plan. It starts with a free two-week trial. Add a card and you get a full month free, then your paid plan starts on its own. Without a card, you choose a plan when the trial ends. Plans don't limit projects or to-dos (see [Billing on Leantime Cloud](/using-leantime/cloud-billing/)).

The open source edition is free: you can host it yourself at no cost, for as many people as you like. Paid plugins and support are optional. See [what's free and what each plugin adds](/getting-started/compare-open-source-and-cloud/), or read the overview of [open source project management with Leantime](https://leantime.io/all-about-open-source-project-management/).

## How do I install Leantime on my own server?

1. **Check what your server needs.** With Docker, you only need Docker with Docker Compose. The image brings PHP, and the example setup starts the database. For a package installation, you need PHP 8.2 or later and MySQL 8.0+, MariaDB 10.6+ or PostgreSQL (see [System requirements](/installation/system-requirements/)).
2. **Install Leantime.** With [Docker](/installation/docker/) it takes about 10 minutes. You can also install it [on a server with PHP and MySQL](/installation/package-installation/).
3. **Create the first account.** The first person to finish the installer becomes the Owner.
4. **Invite your team** from **Company → User Management** (see [User Management](/using-leantime/user-management/)). Sending invitations needs [email set up](/installation/email-configuration/).
5. **Optional: add plugins** from the [marketplace](https://marketplace.leantime.io/), for example Strategy Pro and Programs, or Advanced Authentication for the mobile app (see [Plugins](/installation/plugin-installation/)).

The open source edition is free under the AGPLv3 license. You can move a self-hosted Leantime to Cloud later.

Would you rather not install it yourself? Leantime can install it for you, or install and maintain it (see [Can someone install Leantime for me?](/installation/installation-types/#can-someone-install-leantime-for-me)).

## What happens when I first sign in?

From Leantime 3.19, you pick how Leantime looks and reads before you start. There are five short screens with one question each. A small preview of My Work shows each choice:

1. **Account:** your name, your role and a password.
2. **Light or dark.**
3. **How much on screen:** **Full colour**, or **Calm** with fewer colors and shadows.
4. **Text:** **Standard**, **Easier to read** or **Handwritten**.
5. **Background:** the color behind your work.

Click **Continue** after each one. **Skip to My Work** finishes right away and keeps the defaults for the rest. Only you see these choices. Change them any time under **Theme** in your account settings. Your work hours are on the **Settings** tab there (see [How do I set my work hours?](/using-leantime/account-settings/#how-do-i-set-my-work-hours)). People you invite see the same screens when they accept.

Leantime also makes an empty project called **My Project**, so you can put your own work in it right away. Rename it, add your first to-dos or make more projects. Before Leantime 3.19, it came with sample work: a milestone, to-dos and a goal.

## What should I do first in Leantime?

Whichever you chose:

1. **Decide how to organize your work.** A few minutes here saves a lot of moving things around later. See [How should I organize my work in Leantime?](/getting-started/organize-your-work/)
2. **Set up your first project** (see [Projects](/using-leantime/managing-projects/#how-do-i-create-a-project-in-leantime)).
3. **Open My Work** to see your day: your to-dos from every project, and a calendar to plan your time (see [My Work Dashboard](/using-leantime/my-work-dashboard/)).
