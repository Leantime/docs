---
title: "Turn a brain dump into a project"
description: "Pour everything in your head into a chat. Your AI assistant sorts it into a Leantime project with milestones and to-dos, then picks the first step."
head:
  - tag: title
    content: "Turn a brain dump into a project with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Company Manager role or higher, to create a project (the owner of a workspace has it)"
  result: "A project with a few milestones, the to-dos under them, and one first step on your calendar"
---

Setting up a project can feel like more work than the project. You don't have to sort anything first. Write down everything in your head, in any order. Your AI assistant turns it into a project in Leantime. You get a few milestones, the to-dos under each one and a first step for tomorrow.

## Pour it all out

Paste or say everything you can think of. Typos, half-thoughts and repeats are fine:

```
Brain dump for a new project, "Portfolio site relaunch".
I want the new site live in early January.
- pick maybe 8 projects to show, ask the two clients if that's ok
- images need exporting smaller
- about page is old, rewrite it
- each project needs a short story, who it was for, what changed
- prices on the services page are wrong
- check it on my phone before launch
- post about it on linkedin
- the domain renews end of december!!
Sort this into milestones with dates and to-dos under them, all
assigned to me. Show me the plan before you create anything.
```

The assistant groups your notes and shows you a plan, something like this:

> **Pick the work to show** (14–20 December): choose 8 projects, ask two clients if you can show their work, export images at web size
>
> **Write the pages** (21 December – 3 January): rewrite the About page, write a short story for each project, update prices on the Services page
>
> **Site live** (4–10 January): check the site on your phone, post the launch on LinkedIn
>
> **No milestone:** renew the domain, due 31 December

Change anything you like: "Move the prices to the first milestone" or "Two weeks for writing isn't enough, make it three." When it looks right, say "Go ahead."

## What the assistant creates

- **The project,** with you on its team.
- **The milestones,** each with a start and an end date. They show on the project's timeline (see [Roadmap and milestones](/using-leantime/roadmap-planning/)).
- **The to-dos,** each under its milestone and assigned to you. Things with a date of their own, like the domain renewal, get a due date instead.

If the assistant asks which client the project is for, say "none" for a personal project. It then goes under the default client from **Company Settings**. With no default client set, it has no client. Before Leantime 3.18, every project needs a client. Pick one.

## Pick the first step

A long list can freeze you all over again. So end with one step:

```
Which one to-do should I start with? Pick something small, and
put it on my calendar tomorrow at 9.
```

The assistant picks a to-do and says why. Then it adds a time box for it on your calendar. On Leantime Cloud or 3.18 with MCP Server 2.2.0, it starts from your to-dos in work order. That takes milestones and priorities into account. If that first to-do is still too big to start, see [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/).

## What if something goes wrong?

- **The assistant can't create the project:** creating projects needs the Company Manager role or higher. Ask an administrator to create the project, then ask the assistant to fill it.
- **The milestone dates are off by a day:** the assistant reads milestone dates in UTC, also on 3.18. Ask it to show them in your time zone before it moves any. Check them in Leantime too.
- **It put a to-do under the wrong milestone:** tell it which to-do goes where, or drag it in Leantime.
- **You want to start over:** ask the assistant to delete the to-dos it made. From Leantime VERSION_TBD it archives them, so you can bring them back. On 3.18 it asks you to confirm, then deletes them. Or delete the project in Leantime (see [Should I close or delete a finished project?](/using-leantime/managing-projects/#should-i-close-or-delete-a-finished-project)) and start again. Deleting to-dos from chat needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later.

## Related

- [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/)
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
