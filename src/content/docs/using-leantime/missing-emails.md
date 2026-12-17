---
title: "Not getting emails from Leantime"
description: "Find a missing Leantime sign-up, invitation or password reset email. Check spam and quarantine, ask IT to allow leantime.io, then send it again."
head:
  - tag: title
    content: "Leantime emails not arriving: spam, quarantine and resend"
glance:
  minutes: 5
  level: Beginner
  needs:
    - The email address you use with Leantime
  where:
    - Your inbox, and its spam or junk folder
    - The sign-in page of your Leantime
  result: "The missing email in your inbox, or a new one on its way."
---

Most missing Leantime emails are in a spam or junk folder, or held by a company email filter. Check those first. Then get a new email: ask for a new password reset link, or ask your admin to resend your invitation.

## Why didn't I get an email from Leantime?

1. **Search your inbox for Leantime.** Also look in the spam or junk folder. Gmail may put it under **Updates** or **Promotions**.
2. **Wait five minutes.** Some email filters check new mail before they deliver it.
3. **Check the address.** A typo in your email address sends the email to someone else. Ask your admin which address Leantime has for you.

## Why does my work email block Leantime emails?

Many companies scan email before it reaches you. The scan can put an email in quarantine. You won't see it in your inbox or in your junk folder.

- **Microsoft 365 or Outlook at work:** look for a quarantine notice email, or [find and release the message yourself](https://learn.microsoft.com/en-us/defender-office-365/quarantine-end-user).
- **Other company filters** send a list of held emails, often once a day. Release the Leantime email from that list.

If you can't find it, ask your IT team to release it. Ask them to allow emails from `leantime.io` so it doesn't happen again. If your company runs Leantime itself, ask the person who set it up which address Leantime sends from.

## How do I get the email again?

| Email | What to do |
|---|---|
| **Password reset** | Click **Forgot password?** on the sign-in page again. The link works for one hour, so use the newest email. |
| **Invitation** | Ask an administrator of your Leantime to open your profile in **User Management** and click **Resend Invite**. They can also click **Copy Invitation Link** and send you the link another way (see [How do I invite people?](/using-leantime/user-management/)). |
| **Leantime Cloud sign-up** | The sign-up page can't send this email again. Ask us in the chat at the bottom right of this page, or email [support@leantime.io](mailto:support@leantime.io). Include your workspace address, like `yourteam.leantime.io`. |
| **Notifications** | Check your notification settings (see [Why aren't Leantime notification emails arriving?](/using-leantime/notifications/#why-arent-leantime-notification-emails-arriving)). |

## Why does nobody get emails from our Leantime?

If you run Leantime on your own server, it sends email through your own mail server. When nobody gets any email, the mail settings are usually wrong. A spam filter is rarely the cause. [Emails aren't sent](/installation/common-issues/#emails-arent-sent) lists the usual mistakes and shows how to send a test email.

## What if something goes wrong?

- **Chat with us:** click the chat button at the bottom right of this page.
- **Leantime Cloud:** email [support@leantime.io](mailto:support@leantime.io) from the address you use with Leantime.
- **Your own server:** see [Email and SMTP configuration](/installation/email-configuration/), or ask in the [community chat](https://discord.gg/4zMzJtAq9z).
