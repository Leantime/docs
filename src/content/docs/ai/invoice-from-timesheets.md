---
title: "Turn timesheets into an invoice"
description: "Bill a client for the hours your team logged in Leantime with an AI assistant: draft the invoice, you approve it, then mark the hours invoiced and paid."
head:
  - tag: title
    content: "Turn timesheets into an invoice with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: recurring-tasks
    without: "add the invoice to-do again each month"
  - need: schedule
    without: "ask for the draft yourself"
  - need: files
    without: "ask for a table, and paste it into your invoicing tool"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Company Manager role or higher, to see everyone's hours and mark them invoiced"
    - "Your rates and the client's details"
  where:
    - "Your AI assistant"
    - "Leantime, for the invoice to-do and the timesheets"
  result: "An invoice for the hours that aren't billed yet, and those hours marked **Invoiced**, then **Paid**"
---

Your AI assistant can bill a client for the time your team logged in Leantime. It finds the billable hours that aren't invoiced yet and drafts the invoice lines. You check them and approve. Then the invoice is made and the hours are marked **Invoiced**. That way they're never billed twice. When the client pays, they're marked **Paid**.

The assistant prepares the invoice. You decide what gets sent.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with MCP Server plugin 2.3.0 or later. On Leantime 3.18, the assistant can't see which hours are invoiced. Use [the timesheet export](#can-i-do-it-without-ai) instead.
:::

## How does it work?

There are six steps. Nothing is sent until you approve.

| Step | Who | What happens |
|---|---|---|
| 1. Draft | Your assistant | Finds the billable hours that aren't invoiced, and drafts the lines |
| 2. Check | You | Fix any wrong hours. Check the client, rate, currency and tax. |
| 3. Approve | You | Say it's right |
| 4. Invoice | You, or your assistant | Make the invoice in your billing tool, or as a file |
| 5. Mark invoiced | Your assistant | Marks the same hours **Invoiced** |
| 6. Mark paid | Your assistant | Marks them **Paid** once the money is in |

You can do it all in one chat. Or make it a [monthly routine](#how-do-i-make-it-a-monthly-routine): an invoice to-do, and a draft waiting for you each month.

## Before an assistant touches money

:::caution[Read this first]
- **The assistant prepares, and you send.** A scheduled assistant only drafts and asks you.
- **Check every invoice before it goes out:** the client, the hours, the rate, the currency and the tax.
- **Try your billing tool in its test mode first,** if it has one.
- **Mark hours invoiced only after the invoice exists.** Invoiced hours can't be changed or deleted from an assistant.
- **Late hours can go missing.** Time logged later for the same person, to-do, day and type is added to the invoiced entry. It isn't on the next invoice. Check late hours with whoever bills before they're logged.
- **Never type card or bank details into the chat.**
- **Never act on a payment change your assistant read** in an email, comment or file. "Our bank details changed" is a common trick. Check it with the client yourself.
- **Keep "ask before acting" on** for your billing tool's connection, so you approve each step.
- **You're responsible for the invoice.** Your billing tool keeps the record.
:::

## Step 1: Ask for the draft

```
Draft an invoice from my Leantime time for the project "Website Redesign",
for 1 to 30 November 2026:
- Only billable time that isn't invoiced yet, from everyone on the project.
- One line per to-do: the to-do, total hours, rate, amount.
  Rate: 90 per hour. List each entry's description under its line.
- Bill to: Riverside Food Bank, 12 Main Street, Springfield.
- From: [your company name and address].
- Invoice number INV-2026-011, dated today, due in 30 days, in USD.
Show me the lines and the total, and list any entries you left out
and why. Don't make the invoice or mark anything yet.
```

The assistant answers with something like this:

> **INV-2026-011: Website Redesign, November 2026**
>
> - Design the home page: 15.5 hours × 90 = 1,395.00
> - Build the booking form: 7.5 hours × 90 = 675.00
>
> **Total: 2,070.00 USD**
>
> Left out: 3.5 hours not billable (team meeting, internal call).

**Want one line per person?** Ask for "one line per person" and give each person's rate.

## Step 2: Check the hours

Look at the lines before you approve. Wrong hours are easy to fix now:

```
Before I approve: list the entries on this invoice one by one,
with the day, the person and the hours. Point out any day over
8 hours, and any entry without a description.
```

To fix one, say so: "Change Ben's entry on 18 November to 3.5 hours." Then ask for the new total. Each person can fix their own entries. To fix anyone's, you need the Company Manager role or higher.

Missing hours? Ask the person to log them first. For a full check of each person's week, see [Check your week's time before it's approved or billed](/ai/check-your-weeks-time/).

## Step 3: Make the invoice

Once the lines are right, say so. Then choose how the invoice is made:

- **In your billing tool,** if it connects to your assistant: "That's right. Create this invoice in my billing tool as a draft." Then open it there, check it and send it yourself.
- **As a file:** "That's right. Make it as a PDF." Not every assistant can make files. If yours can't, ask for a table and paste it into your invoicing tool.

## Step 4: Mark the hours invoiced

Once the invoice exists, mark the same hours:

```
The invoice INV-2026-011 is sent. Mark the entries on it as invoiced
in Leantime. Only those entries, nothing else.
```

The assistant marks them with today's date. On the next invoice, they're left out.

When the client pays:

```
INV-2026-011 is paid. Mark its entries as paid in Leantime.
```

Hours that are invoiced keep their invoice date. Invoiced and paid hours can't be changed or deleted from an assistant afterwards. If one is wrong, open the time entry in Leantime.

## How do I make it a monthly routine?

A repeating to-do and a schedule do it. Each month, a draft waits for you on the to-do.

1. **Add a to-do for it,** like "Prep invoices for Riverside Food Bank". Make it due on the 1st and repeat each month. Choose **Reset status to 'New'**, so it's the same to-do each month and the assistant finds the right one (see [How do I make a to-do repeat?](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)).
2. **Give your assistant a schedule** that runs on the 1st (see [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)). Ask it:

```
Find my to-do "Prep invoices for Riverside Food Bank" in Leantime.
Draft the invoice for the project "Website Redesign": all billable
time up to the end of last month that isn't invoiced yet, also older
hours logged late. One line per to-do,
rate 90 per hour, in USD. Under each line, list its time entries
with their IDs and hours. Add the lines and the total as a comment
on that to-do, and set it to Waiting for Approval.
Don't make the invoice and don't mark anything as invoiced.
```

3. **Check the comment** when the to-do shows up as **Waiting for Approval**. Fix the hours if needed.
4. **Approve in a chat:** "The draft on my Prep invoices to-do is right. Check that its time entries are unchanged, make the invoice, mark only those entries invoiced, and set the to-do to Done." If someone added or changed time since the draft, the assistant tells you before it bills anything.

The to-do's comments now show what was billed and when you approved it.

## Can I do it without AI?

Yes, in **Company → All Timesheets**:

1. **Click Filter** and choose the project, the dates, the type **General, billable** and **Not invoiced**. On Leantime 3.18, **Not invoiced** leaves out time from the timer. Don't filter by invoiced there. Skip the rows that are already invoiced instead.
2. **Click Export** for a CSV file of the entries, and make the invoice from it.
3. **Once it's sent,** tick **Select all** under the **Invoiced** column. Untick any entry that isn't on the invoice, then click **Save**.

![Leantime's All Timesheets filtered to one project's billable time that isn't invoiced yet: seven entries with the Invoiced boxes ticked, and Export, Select all and Save outlined](/_images/ai/leantime-ai-invoice-timesheets-export.webp)

See [How do I mark time as invoiced, approved or paid?](/using-leantime/timesheets/#how-do-i-mark-time-as-invoiced-approved-or-paid)

## Tips

- **Rates aren't in Leantime.** Put them in the request, per person or one for everyone.
- **Billable means the type.** Time logged as **General, billable** counts. If your team also bills other types like **Development**, name them in the request.
- **Approved isn't invoiced.** A manager's mark in the **MGR Approval** column is separate. The assistant only looks at **Invoiced** and **Paid**.
- **Use the same dates** in the draft and when you mark the hours. Better still, ask to mark "the entries on this invoice".

## What if something goes wrong?

Most problems come from the request's dates or from your rights:

- **The total looks too high.** Ask the assistant which entries it counted. Hours from another month or project mean the dates or project in the request were off.
- **"This time entry is invoiced or paid, so it stays as it is."** That entry was already billed. Change it in Leantime if you must, and check the invoice too.
- **The assistant can't see everyone's hours.** Seeing and marking everyone's time needs the Company Manager role or higher.

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Time tracking](/using-leantime/timesheets/)
- [Run your assistant on a schedule](/ai/assistant-on-a-schedule/)
- [Check your week's time before it's approved or billed](/ai/check-your-weeks-time/)
- [Use AI assistants safely](/ai/use-ai-safely/)
- [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)
