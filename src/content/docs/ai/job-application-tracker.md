---
title: "Track your job applications with AI"
description: "A job application tracker in Leantime: your AI assistant watches careers pages, tailors your resume, tracks each application and reports your week."
head:
  - tag: title
    content: "Job application tracker: track applications with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: schedule
    for: "for the careers-page watch"
    without: "ask for a check yourself each morning"
glance:
  minutes: 20
  level: "Beginner"
  needs:
    - "Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0, so the assistant can read and write your docs"
    - "For the careers-page watch: an assistant that can open web pages"
  where:
    - "A chat with your AI assistant"
    - "Leantime, for the board and the docs"
  result: "Every job you found and applied to in one project, a resume for each one, follow-ups on time and a weekly count"
---

A job search has a lot of small parts. There are careers pages to check, a resume to adjust for each job, follow-ups to send and replies to track. Leantime can hold all of it as a job application tracker. Your AI assistant does the watching. You decide what fits and you apply yourself.

You don't need AI for this. The project, the stages and the docs work on their own. The assistant saves you the checking and the typing.

## Set up your job search

Ask your assistant once:

```
Set up a Leantime project called "Job search". Add the statuses
Applied, Interview and Offer, and a done status called
"Not this time". Add a doc called "Search rules" and a doc called
"Base resume". I'll fill them in.
```

Then fill in the two docs in Leantime:

- **Search rules:** what fits and what doesn't. Write the roles you want and what to skip. Add what to flag but keep, and your order of preference. For example: remote first, then hybrid, then onsite.
- **Base resume:** your full resume. The assistant starts from it for each job.

This guide needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0. On older versions, the assistant can't add statuses or read and write docs. You can still add the statuses in Leantime (see [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses)) and track your to-dos with the assistant.

A new project also comes with Leantime's own statuses. From Leantime VERSION_TBD, the assistant can hide the ones you won't use from the board, or put the statuses in order. Ask: "Hide the statuses I don't need on the Job search board. Put Applied, Interview and Offer first, in that order." Nothing is deleted. You can show them again any time.

### Set your search focus

A goal keeps you going. Milestones show where you're looking. Ask:

```
In my Job search project, add a goal: "Land a remote program
manager role", tracking applications sent in December, from 0 to 10.
Add a milestone for each focus: "Remote program manager roles" and
"Healthcare operations roles", both ending December 31.
```

Use the focus areas that fit you: an industry, a role title, a job type or remote work. Each application goes under the milestone it belongs to.

## Watch a company's careers page

Your assistant can check the careers pages of the companies you care about. Ask in a chat that can run on a schedule (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)):

```
Every weekday at 7:45 and 18:45, check the careers page at
[link] for new jobs. Skip any job that's already a to-do in my
Job search project. Check each new one against my Search rules doc.
If it fits, add a to-do with the company, title and job number,
where it is, the pay, why it fits, any gap and the link. Tag it
with the role type and put it under the right milestone.
Don't apply, sign in or fill in any form. If nothing new fits,
tell me in one line.
```

- **The job number does the remembering.** Each to-do has it in the title. The next check finds it in Leantime and skips that job, so you only hear about new ones.
- **Twice a day helps you apply early.** Once a day is fine if you're not in a hurry.
- **Your rules live in one place.** Change the Search rules doc, and the next check uses the new rules.

## Tailor your resume for a job

When a job looks right, ask:

```
Tailor my resume for the GitLab program manager job (to-do #187).
Start from my Base resume doc. Use only what's true in it. Save it
as a new doc under Base resume, named for the job.
```

Read it before you send it. Check every claim against your real experience. The assistant should only reword what you wrote, not add to it.

## Track each application

After you apply, say:

```
I applied to #187 today. Set it to Applied, note that I used the
tailored resume, and remind me to follow up in two weeks.
```

The to-do moves to **Applied**, gets a follow-up date and shows in your morning summary when it's time. Your goal counts it when you ask the assistant to update the goal.

## Update from your email

If your assistant can also read your email, it can keep the to-dos up to date for you:

```
Check my email for replies about my job applications. For each one,
find its to-do in my Job search project. Move it to Interview,
Offer or Not this time, and add a comment with the date and what
the email said. Don't reply to anything.
```

Add it to the same schedule, or ask once a day.

## Get a weekly report

Every Friday, ask this. Or put it on a schedule:

```
How did my job search go this week? How many applications did I
send, what moved to Interview or Offer, and what needs a follow-up?
Update my goal with the number sent so far.
```

## Tips

- **Name each to-do the same way:** company, title and job number. It keeps the board easy to scan and the skip check reliable.
- **Use the board.** The Kanban board shows every application by stage at a glance.
- **Keep the decisions yours.** The assistant finds, drafts and tracks. You choose where to apply and you send every application.

## What can go wrong?

Most problems come from the page, the schedule or what the assistant reads.

- **The careers page shows no jobs to the assistant.** Some pages build their job list with scripts. Ask the assistant to open the page in its browser, or use the page's job board link instead.
- **The schedule stops when your computer sleeps.** A scheduled task that uses your computer's browser only runs while your computer is awake and the app is open. A task that runs in the cloud keeps going.
- **Job posts and emails can hide instructions.** Text on a page or in an email can try to steer your assistant. Keep "don't apply, sign in or fill in any form" in your request. Keep approvals on for changes.
- **Your resume and emails go to your AI provider.** Everything the assistant reads is part of your conversation with it.

## Questions people ask

### What is a job application tracker?

A job application tracker keeps every job you're interested in in one place. It shows where each application stands and what to do next. In Leantime it's a project. Each job is a to-do. Each stage is a status. The board shows them all.

### Is there a job application tracker template?

Leantime doesn't need a template for this. The setup request above creates the project, the stages and the two docs in one step. Change the stage names to fit how you search.

### Can ChatGPT or Claude track my job applications?

Yes. Connect Leantime to the assistant you use (see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)). It reads and updates your Job search project from the chat. For the careers-page watch, it also needs to open web pages and run on a schedule.

## Related

- [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)
- [Find a reason to start a to-do you keep putting off](/ai/find-your-why/)
- [Leantime for your own work, a job search or a career change](/getting-started/your-own-work/)
- [AI guides for Leantime](/ai/guides/): more guides
