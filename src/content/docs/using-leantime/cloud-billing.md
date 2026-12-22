---
title: "Billing on Leantime Cloud"
description: "Manage your Leantime Cloud plan: the free trial, plans and users, AI credits, invoices, failed payments, plan limits and cancelling."
head:
  - tag: title
    content: "Leantime Cloud billing: plans, invoices, failed payments"
edition: cloud
checked: "3.15"
---

On Leantime Cloud, your workspace's Owner manages its plan, payment and invoices on one page: **Subscription & Billing**. This page explains what's on it, how the free trial works, and what to do when a payment fails or Leantime sends you to the Billing page. For plans and prices, see [Leantime pricing](https://leantime.io/pricing/).

## Where do I find billing?

Sign in to your workspace at its own address, like `yourteam.leantime.io`, as its Owner. Click **Company** at the top, then **Billing** in the left menu.

Only the Owner sees **Billing** in the menu. If you started the trial, you're the Owner. The sign-up site, accounts.leantime.io, doesn't have billing.

## What's on the Billing page?

| Section | What it shows |
| --- | --- |
| **Your Current Plan** | Your plan, its status (**Active**, **Past Due** or **Payment Failed**), how many users you pay for, and the price. **Change Plan** and **Cancel Subscription** are here. Without a plan, it shows **No plan** and a **Pick a Plan** button. |
| **AI Credit Add-Ons** | Extra AI credits you buy every month, on top of your plan's |
| **Usage Metrics** | **Users**: how many you have, out of how many you pay for. **To-dos**: how many you have. Plans don't limit projects or to-dos. **AI Credits**: how many are left this month. |
| **Billing Information** | Your card, **Update Payment Method**, your last payment and your invoices |
| **Danger Zone** | **Delete Account**, which deletes the whole workspace |

## How does the free trial work?

When your workspace can start a trial, the Billing page shows **You're eligible for a free trial!** Click **Start Free Trial**. It starts right away and lasts two weeks. You don't need a card. The page then shows how many days are left and the date it ends.

Add a card during the trial and you get two more weeks free: a full month in total. When the free month ends, your card is charged and your plan renews.

During the trial you can use L.E.O. (Leantime's AI), the API and every plugin except Advanced Authentication: Strategy Pro, Programs, Notes, Whiteboards, Pomodoro, Custom Fields, Recurring Tasks, the Weekly Planner, Custom Roles and the MCP Server. They stay on with a paid plan. There's no limit on projects or to-dos, during the trial or after.

Without a card, choose a plan to keep going after the trial (see [How do I choose or change my plan?](#how-do-i-choose-or-change-my-plan)). If the trial ends without one, see [What happens to an inactive workspace?](#what-happens-to-an-inactive-workspace)

## How do I choose or change my plan?

1. On the Billing page, click **Pick a Plan**. If you already have a plan, the button says **Change Plan**.
2. **How big is your team?** Choose the number of users.
3. **Choose your plan,** and **Monthly** or **Yearly**. Yearly billing costs less. To see what Cloud costs for your team size, see [What Leantime costs for your team](/getting-started/prices/).
4. Check the **Change Summary**. It shows your current plan next to the new one. Then confirm. You enter or confirm your card on a secure Stripe page.

You pay for each user. To add more people than your plan has, raise the number of users with **Change Plan** first.

## What are AI credits?

L.E.O. and Leantime's other AI features use AI credits (see [AI in Leantime Cloud](/ai/leantime-cloud-ai/)). Your plan includes a monthly amount. **Usage Metrics** shows how many are left this month.

To get more every month, click **Add AI Credit Subscription** (or **Add More Credits**) under **AI Credit Add-Ons**. To stop an add-on, remove it there. You're credited for the time you don't use.

## How do I update my card or find an invoice?

Both are under **Billing Information** on the Billing page:

- **Update Payment Method** opens a secure Stripe page where you change your card.
- **Recent Invoices** shows your last payment, a link to the latest invoice, and **View All Invoices** for the others.

## What happens when a payment fails?

Leantime shows a message to the Owner at the top of every page, with a **Pay now** button.

- **Past Due:** "Your last payment failed." Your plan keeps working while the payment is tried again. Pay the invoice or update your card to keep it that way.
- **Payment Failed:** "We could not collect your last payment and your plan is paused." The paid features switch off. Your team may not be able to work until it's fixed.

To fix it, open the Billing page and click **Pay Now**. To use another card, click **Update Payment Method**. Your data stays while the plan is paused.

Leantime checks your plan's status about once an hour. If it still shows the old status after you've paid, sign out and sign in again.

## Why does Leantime send me to the Billing page?

Your workspace needs a plan, or it has more users than its plan includes. Until that's fixed, Leantime sends people to the Billing page instead of their work. A message at the top says which it is:

- **"Your free trial has ended, and your workspace needs a plan to continue."** The trial ended without a card. Click **Pick a Plan**.
- **"Your workspace needs a plan to continue."** A cancelled plan ran out, or the workspace hasn't had a plan yet. Click **Pick a Plan**.
- **"Your workspace has more users than your plan includes."** Click **Change Plan** and raise the number of users. Or remove people who no longer need access, in **Company → User Management** (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)). **Usage Metrics** shows how many users you have.

If a payment failed, see [What happens when a payment fails?](#what-happens-when-a-payment-fails)

## I'm on the team, and Leantime only shows Billing or an error

Your workspace's plan needs attention: it needs a plan, a payment failed, or it has more users than its plan includes. Only the Owner can fix that, so ask them. They can follow [Why does Leantime send me to the Billing page?](#why-does-leantime-send-me-to-the-billing-page) or [What happens when a payment fails?](#what-happens-when-a-payment-fails) If you can't reach the Owner, email [support@leantime.io](mailto:support@leantime.io) with your workspace's address, like `yourteam.leantime.io`.

## How do I cancel?

Click **Cancel Subscription** under **Your Current Plan**. You keep your plan until the end of the period you've paid for. The Billing page shows **Cancels on** with the date. After that, the workspace becomes inactive (see [What happens to an inactive workspace?](#what-happens-to-an-inactive-workspace)).

To delete the workspace and all its data instead, use **Delete Account** under **Danger Zone** at the bottom of the Billing page. It can't be undone.

### What if I cancel partway through a month or year?

Your plan keeps running until your next renewal date, and you can use everything until then. This works the same on a monthly or yearly plan. For example, if your plan renews on the 6th, you keep it until the 6th.

You aren't charged again. The time left until the renewal date isn't refunded.

## Is there a discount for nonprofits?

Email [support@leantime.io](mailto:support@leantime.io) and tell us about your organization.

## Can our data be hosted in a certain region?

If your organization needs its Leantime Cloud data hosted in a certain region, email [support@leantime.io](mailto:support@leantime.io). Tell us the region and how many people will use Leantime.

## What happens to an inactive workspace?

A workspace becomes inactive when its trial ends without a plan, or when a cancelled plan runs out. Leantime then moves it and its data to an archive. If it stays inactive for another 180 days, it's deleted permanently. The [privacy policy](https://leantime.io/privacy/) has the details.

To get an archived workspace back, or to have it deleted sooner, email [support@leantime.io](mailto:support@leantime.io) with its address, like `yourteam.leantime.io`.

## Related

- [Leantime pricing](https://leantime.io/pricing/)
- [AI in Leantime Cloud](/ai/leantime-cloud-ai/)
- [User Management](/using-leantime/user-management/)
- [Get started with Leantime](/getting-started/get-started/)
