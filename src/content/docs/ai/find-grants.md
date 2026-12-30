---
title: "Find grants and track every deadline with AI"
description: "Your AI assistant looks for grants that fit you. Leantime keeps each one with its deadline, the steps to apply and a reminder. You decide where to apply."
head:
  - tag: title
    content: "Grant tracker and calendar: find grants with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: schedule
    for: "for the weekly check"
    without: "ask for a check yourself once a week"
glance:
  minutes: 20
  level: "Beginner"
  needs:
    - "Leantime Cloud, or Leantime 3.19 with the MCP Server plugin"
    - "An AI assistant that can search the web"
  where:
    - "A chat with your AI assistant"
    - "Leantime, for the board and the doc"
  result: "Every grant you found on one board, with its deadline, the funder's page and the steps to apply"
---

Finding a grant is only half of the work. You also check if you can apply, collect letters, write the budget and send it in on time. Your AI assistant can look for grants and set up the steps. Leantime keeps them all in one place. You decide where to apply.

You don't need AI for the tracking. The board, the deadlines and the reminders work on their own.

![A Grants board in Leantime with the columns Found, Checking, Writing, Submitted, Awarded and Not this time, and one card for each grant](/_images/using-leantime/leantime-grant-tracker-board.webp)

## How do I set up a grant tracker?

Ask your assistant once. It makes a project with a column for each stage:

```
Set up a Leantime project called "Grants". Add the statuses Found,
Checking, Writing and Submitted, and two done statuses: Awarded and
Not this time. Show only these six on the board, in this order.
Hide the others. Add a doc called "About us". I'll fill it in.
```

## What does the assistant need to know about us?

It needs the facts a funder asks for. Write them in the **About us** doc:

- **Who you are:** a nonprofit, a school, a research group or a small business. Add your size.
- **Where you work:** the city, the region and the country.
- **Your yearly budget.** Some funders only take small or large groups.
- **What you need money for,** and how much.
- **What to skip,** like loans, very small grants or grants that ask you to add a lot of your own money.

Leave out names and details of clients and donors. What the assistant reads goes to your AI provider (see [Know what goes to your AI provider](/ai/use-ai-safely/#know-what-goes-to-your-ai-provider)).

## How do I find grants with AI?

Ask an assistant that can search the web. Name the places where your funders post:

```
Read the "About us" doc in my Grants project. Then search the web
for open grants that fit. Look at Grants.gov and at foundations in
Ohio. Skip any grant that's already in the project.

Add a to-do in Found for each one, named "Funder: grant name". Add
the amount, who can apply, why it fits and a link to the funder's
own page. Set the due date only if the funder's own page shows it.
If it doesn't, write "due date not confirmed". Don't fill in any
form or contact anyone.
```

Change the places to fit you:

| You are | Places to name |
|---|---|
| A nonprofit in the US | [Grants.gov](https://www.grants.gov/), your state, community foundations near you |
| A research group in Europe | The [EU Funding & Tenders Portal](https://ec.europa.eu/info/funding-tenders/opportunities/portal/), for programs like Horizon Europe |
| A research group in the UK | The [UKRI funding finder](https://www.ukri.org/opportunity/) |

**No assistant finds every grant.** Keep the newsletters and people you already hear from. Add those grants to the same board.

## How do I check that a grant is right for us?

Open the funder's own page before you spend time on it. Check two things yourself:

- **Who can apply.** A grant can fit your work and still not be open to you.
- **The due date,** with the hour and the time zone.

AI search can get the due date wrong. When we tested this in December 2026, the search results showed three different deadlines for one US food program. The funder's own page had no 2027 deadline yet.

Two rules that surprise people:

- **Small businesses in the US:** the Small Business Administration [doesn't give grants to start or grow a business](https://www.sba.gov/funding-programs/grants). Some research grants are open to small businesses.
- **Horizon Europe:** most projects need at least three organizations from three different countries. The call says what applies.

Then tell the assistant what you decided:

```
The European Commission grant needs three organizations in three
countries. Move it to Not this time and add the reason as a comment.
Move Maple Street Foundation to Writing.
```

The reason helps next year, when the same grant comes back.

### How do I set the due date in Leantime?

Tell the assistant the date you saw on the funder's page:

```
I checked the Lakeshore Health Fund grant. It's due February 24,
2027 at 5 pm Eastern. Set that as the due date and add a comment
that I checked it on the funder's page.
```

Or open the to-do in Leantime and change the due date yourself. The reminders and your calendar use this date, so set it before you plan the steps.

## How do I plan the steps before a grant deadline?

Work back from the due date. Ask:

```
Plan the application for the Maple Street Foundation grant. It's due
March 12, 2027. Add subtasks with due dates, working back from that
day: questions for the funder, letters of support, first draft,
budget, final read, and submit three days early.
Give the subtasks the status New. Show me the plan first.
Remind me more often about the grant itself.
```

- **Letters of support come first.** Other people write them, so they take the longest.
- **Submit a few days early.** Funder websites can be slow on the last day.
- **The status New keeps the board clear.** You hid that column, so the board shows only the grants. The steps are inside each grant, and in **My Work** for the person who does them.

A grant with **more** reminders shows in your morning summary for the three days before it's due (see [Reminders and the morning summary](/using-leantime/reminders/)).

## Can AI write the grant application?

It depends on the funder. Read their rules before you use AI for any of the text. Three examples, checked in December 2026:

| Funder | What it says |
|---|---|
| National Institutes of Health (US) | It doesn't accept applications that AI wrote large parts of. It also takes at most six applications a year from one lead researcher. See the [NIH notice](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html). |
| Horizon Europe (EU) | You can use AI with care. You're responsible for all of the text. You have to say which tools you used and how. See the [application form](https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/horizon/temp-form/af/af_he-ria-ia_en.pdf). |
| UK Research and Innovation | You can use AI with care, and you say so if it did more than small fixes. It can't write a whole section on its own. See the [UKRI policy](https://www.ukri.org/publications/generative-artificial-intelligence-in-application-and-assessment-policy/). |

This guide uses AI to find grants and plan the work. The words in your application stay yours.

## How do I check for new grants every week?

Put the search on a schedule (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)):

```
Every Monday at 8:00, search for new open grants that fit the
"About us" doc in my Grants project. Skip any grant that's already
in the project, also the ones in Not this time. Add new ones to
Found with the funder's own page. Then list what's due in the next
30 days. Don't fill in any form or contact anyone. If nothing is
new, tell me in one line.
```

## What do I do when we get the grant?

Move it to **Awarded**. Then [set up the new grant](/ai/set-up-a-new-grant/) with its projects, budget and people. From then on, [track every grant across your programs](/ai/grant-tracking/).

## What can go wrong?

- **A due date is wrong or missing.** The assistant may have used another site. Open the funder's page and correct the date in Leantime.
- **A due date is only planned.** Funders list some grants before they open. Write "planned" in the title, and check again when it opens.
- **The board fills up with steps.** The subtasks are in **Found**. Ask: "Set all subtasks in my Grants project to New."
- **The assistant can't hide a status.** That needs Leantime 3.19. On Leantime 3.18, you can do it yourself (see [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses)).
- **A page tells the assistant what to do.** Web pages can hide instructions. Keep "don't fill in any form or contact anyone" in your request, and keep approvals on.

## Questions people ask

### What is a grant tracker?

A grant tracker is one list of every grant you're looking at. It shows the funder, the deadline and what to do next. In Leantime, each grant is a to-do on a board and each stage is a column.

### Can I use this instead of a grant tracking spreadsheet?

Yes. If you already have a list, you can bring it in as a CSV file (see [Import from Excel or CSV](/using-leantime/import-csv/)). You keep your deadlines, and you get reminders and steps for each grant.

### Is there a grant calendar?

Yes. Grants and steps with a due date show on the [calendar](/using-leantime/calendars/) of the person they're assigned to.

### Can AI find grants for a small business?

It can look, but many government grants are for nonprofits, schools and research. Say in your **About us** doc that you're a small business. Ask for local and state programs too.

## Related

- [Set up a new grant after the award](/ai/set-up-a-new-grant/)
- [Track every grant across your programs](/ai/grant-tracking/)
- [Fill in a logic model from your grant proposal](/ai/logic-model-from-grant-proposal/)
- [Track your job applications with AI](/ai/job-application-tracker/): the same idea for a job search
- [AI guides for Leantime](/ai/guides/): more guides
