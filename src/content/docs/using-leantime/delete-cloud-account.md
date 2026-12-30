---
title: "Delete your Leantime Cloud account"
description: "Delete your Leantime Cloud account and all its data: where the Owner finds Delete Account, why Billing may be missing, and how to leave a team instead."
head:
  - tag: title
    content: "How to delete your Leantime account and data"
edition: cloud
checked: "3.15"
---

On Leantime Cloud, your account is your workspace: the address you sign in at, like `yourteam.leantime.io`. Its Owner can delete it in a minute, from inside the workspace. That deletes all of its data too. There's no separate step for your data.

If you tried Leantime Cloud before setting up Leantime on your own server, this is also how you remove the trial workspace.

## How do I delete my Leantime Cloud account?

1. **Sign in to your workspace** at its own address, like `yourteam.leantime.io`, as its Owner. If you started the trial, you're the Owner.
2. **Click Company** at the top.
3. **Click Billing** in the left menu.
4. **Scroll to Danger Zone** at the bottom of the page and click **Delete Account**.
5. **Choose why you're leaving,** and tick **I understand that this action cannot be undone and all my data will be permanently deleted.**
6. **Click Delete My Account.**

Leantime cancels your subscription, so you're not charged again. It deletes the workspace right away: all projects, to-dos, users, files and settings. You land on leantime.io.

:::caution[Warning]
Deleting can't be undone. Leantime support can't bring a deleted workspace back. Save anything you want to keep before you delete. Moving to your own server? Write to us before you delete (see [Can I move from Leantime Cloud to my own server?](/using-leantime/export-data/#can-i-move-from-leantime-cloud-to-my-own-server)).
:::

To keep a copy, save these before you delete:

- **To-dos:** in each project, open the to-dos in the **Table** view and click **Export** to download a CSV file (see [Which views can I use?](/using-leantime/task-management/#which-views-can-i-use)).
- **Time:** open **Company → All Timesheets** and click **Export** to download a CSV file (see [How do I see everyone's time?](/using-leantime/timesheets/#how-do-i-see-everyones-time)).
- **Blueprints:** on each board, open the **⋮** menu at the top right and click **Export**.
- **Docs:** copy the text of each doc into another tool.
- **Draft docs:** only the person who wrote a draft can open it. Ask each person to copy or publish their drafts first (see [Who can see a doc?](/using-leantime/docs/#who-can-see-a-doc)).

There's no single export of the whole workspace. Every export is on one page: [Export your data](/using-leantime/export-data/).

**Shortcut:** sign in, then open `yourteam.leantime.io/billing/deleteAccount` with your workspace's address. On the Leantime phone app, **Settings → Delete Account** opens the same page in your browser.

**Phones:** after you delete, the Leantime phone app signs out of the workspace and says **Workspace deleted**. People can then sign in to another workspace. The app needs its latest update for this. To get it, open the app and close it fully. Then open it again.

## Why can't I find Billing or Delete Account?

- **You're on accounts.leantime.io.** That site is only for signing up and finding your workspace. Open your workspace's own address, like `yourteam.leantime.io`, and sign in there.
- **You aren't the workspace's Owner.** Only the Owner sees **Billing** in the menu and can delete the account. Administrators and other team members can't. Ask the person who started the workspace, or an administrator, who the Owner is.
- **You're looking under your profile.** Deleting is under **Company → Billing**, not under **My Profile**. **My Profile** only changes your own name, password and settings.

## How do I delete my data?

Delete the account as described above. That deletes all of the workspace's data.

To remove only some of it and keep using Leantime, delete what you don't need. That could be a project (see [Should I close or delete a finished project?](/using-leantime/managing-projects/#should-i-close-or-delete-a-finished-project)) or a person (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)).

## I'm on someone else's team. How do I leave?

You can't delete a workspace that someone else owns. You don't need to. Ask its Owner or an administrator to remove you. They delete you in **User Management**. That removes your account from that workspace (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)).

## Can I stop paying without deleting?

Yes. On the same **Billing** page, click **Cancel Subscription**. You keep access until the end of the billing period you've paid for. Then Leantime moves the workspace to an archive. After another 180 days without a plan, it's deleted permanently (see the [privacy policy](https://leantime.io/privacy/)). To remove it right away, delete the account as described above.

## What if I can't sign in anymore?

First try **Forgot password?** on your workspace's sign-in page. If that doesn't work, email [support@leantime.io](mailto:support@leantime.io) from the Owner's email address. Include your workspace's address, like `yourteam.leantime.io`.

## How do I delete Leantime on my own server?

Leantime on your own server isn't connected to a Cloud account, so there's nothing to delete with Leantime. Remove its database and files yourself. For example, with the official Docker setup, run `docker compose down -v`. It deletes the containers and all their data.

## Related

- [Get started with Leantime](/getting-started/get-started/)
- [User Management](/using-leantime/user-management/)
- [Leantime on your phone](/using-leantime/mobile-app/)
