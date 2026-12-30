---
title: "Find grants and track every deadline with AI"
description: "Your AI assistant finds grants, adds them to Leantime with the deadline, plans the steps and keeps the board up to date. You decide where to apply."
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

Your AI assistant can run most of the grant process for you in Leantime. It searches the web, adds each grant, sets the due date and plans the steps. You talk to it in a chat, and your grant board stays up to date.

| The assistant does | You do |
|---|---|
| Searches for grants and adds them to Leantime | Say what you need money for |
| Reads the funder's page and sets the due date | Decide which grants to apply for |
| Plans the steps, letters and budget with dates | Check the due date and rules before you start |
| Moves each grant along and tells you what's next | Write the application and send it |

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

Ask an assistant that can search the web. It adds what it finds to Leantime:

```
Read the "About us" doc in my Grants project. Then search the web
for open grants that fit. Look at Grants.gov and at foundations in
Ohio. Skip any grant that's already in the project.

Open the funder's own page for each grant. Check who can apply and
the due date there. Then add a to-do in Found, named "Funder: grant
name", with the amount, who can apply, why it fits and the link.
Set the due date from the funder's page. If it isn't there, write
"due date not confirmed". Don't fill in any form or contact anyone.
```

Change the places to fit you:

| You are | Places to name |
|---|---|
| A nonprofit in the US | [Grants.gov](https://www.grants.gov/), your state, community foundations near you |
| A research group in Europe | The [EU Funding & Tenders Portal](https://ec.europa.eu/info/funding-tenders/opportunities/portal/), for programs like Horizon Europe |
| A research group in the UK | The [UKRI funding finder](https://www.ukri.org/opportunity/) |

**No assistant finds every grant.** Keep the newsletters and people you already hear from. Add those grants to the same board.

## How do I choose which grants to apply for?

Ask the assistant to compare them, then tell it what you decided:

```
Which grants in Found fit us best? Compare the amount, the due date
and what they ask for.
```

```
Move Maple Street Foundation to Writing. The European Commission
grant needs three organizations in three countries, so move it to
Not this time and add the reason as a comment.
```

The reason helps next year, when the same grant comes back.

**Before you start writing, open the funder's page yourself.** Check who can apply and the due date, with the hour and the time zone. Web search can get dates wrong. When we tested this in December 2026, the search results showed three different deadlines for one US food program. The funder's own page had no 2027 deadline yet.

Is the date different? Tell the assistant, and it changes it in Leantime:

```
The Lakeshore Health Fund grant is due February 24, 2027 at 5 pm
Eastern. Change the due date and add a comment that I checked it.
```

Two rules that surprise people:

- **Small businesses in the US:** the Small Business Administration [doesn't give grants to start or grow a business](https://www.sba.gov/funding-programs/grants). Some research grants are open to small businesses.
- **Horizon Europe:** most projects need at least three organizations from three different countries. The call says what applies.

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

## How do I keep the grants up to date?

Tell the assistant what happened. It changes the to-dos for you:

```
We sent in the Maple Street Foundation application today. Move it to
Submitted, set its steps to Done and note that they answer by May 14.
Add a step with the status New: ask for news on May 17.
```

Ask where things stand any time:

```
Where do our grants stand? List each one with its stage, its due
date and the next step.
```

If your assistant can also read your email, it can pick up answers from funders:

```
Check my email for answers about the grants in my Grants project. For
each one, tell me what it says and which stage it belongs in. After
my OK, move the grant and add a comment. Don't reply to anything.
```

## Can this run on its own every week?

Yes, if your assistant can work on a schedule. Ask once (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)):

```
Every Monday at 8:00, search for new open grants that fit the
"About us" doc in my Grants project. Skip any grant that's already
in the project, also the ones in Not this time. Check the due date
on the funder's own page and add new ones to Found. Then list what's
due in the next 30 days and which steps are late. Don't fill in any
form or contact anyone. If nothing is new, tell me in one line.
```

On Monday, the new grants are on your board and the list is in your chat.

## Can AI write the grant application?

It depends on the funder. Read their rules before you use AI for any of the text. Three examples, checked in December 2026:

| Funder | What it says |
|---|---|
| National Institutes of Health (US) | It doesn't accept applications that AI wrote large parts of. It also takes at most six applications a year from one lead researcher. See the [NIH notice](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html). |
| Horizon Europe (EU) | You can use AI with care. You're responsible for all of the text. You have to say which tools you used and how. See the [application form](https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/horizon/temp-form/af/af_he-ria-ia_en.pdf). |
| UK Research and Innovation | You can use AI with care, and you say so if it did more than small fixes. It can't write a whole section on its own. See the [UKRI policy](https://www.ukri.org/publications/generative-artificial-intelligence-in-application-and-assessment-policy/). |

This guide uses AI to find grants and plan the work. The words in your application stay yours.

## What do I do when we get the grant?

Move it to **Awarded**. Then ask the assistant to [set up the new grant](/ai/set-up-a-new-grant/) with its projects, budget and people. From then on, [track every grant across your programs](/ai/grant-tracking/).

## What can go wrong?

- **A due date is wrong or missing.** The assistant may have used another site. Open the funder's page and correct the date in Leantime.
- **A due date is only planned.** Funders list some grants before they open. Write "planned" in the title, and check again when it opens.
- **The board fills up with steps.** The subtasks are in **Found**. Ask: "Set all subtasks in my Grants project to New."
- **The assistant can't hide a status.** That needs Leantime 3.19. On Leantime 3.18, you can do it yourself (see [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses)).
- **A page tells the assistant what to do.** Web pages can hide instructions. Keep "don't fill in any form or contact anyone" in your request, and keep approvals on.

## Questions people ask

### Can I track grants in Leantime without AI?

Yes. The board, the due dates and the reminders work without an assistant. You add and move the grants yourself.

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
