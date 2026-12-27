---
title: "Keep Leantime fast"
description: "Leantime slow with big projects? Archive finished to-dos, close done projects and filter big views, so your projects open fast. Nothing is deleted."
head:
  - tag: title
    content: "Leantime running slow? How to keep your projects fast"
glance:
  minutes: 5
  level: Beginner
  needs:
    - The Editor role or higher in the project, to archive to-dos
  where:
    - The status menu on a to-do
    - "**Filter** in the Table and List views"
  result: "Short to-do lists and projects that open fast, with all your work kept."
---

Finished to-dos stay in a project's Table and List until you archive them. After a few years, a project can hold thousands of them. Then those views get slow. Archive finished work now and then, and Leantime keeps running fast. Nothing is deleted.

## When should I archive to-dos?

Pick a moment you already have, like the end of a month or a sprint. Archive the to-dos that have been done for a while. Keep the recent ones while people still look at them.

## How do I archive a to-do?

1. **Open the status menu on the to-do.** It's on its card on the board, in the Table or List, and in the to-do window.
2. **Choose Archived.** It's the last status, and every project has it.

The to-do leaves the board, the Table, the List and the [Weekly Planner](/using-leantime/weekly-planner/). Leantime doesn't load archived to-dos there, so those views open faster. Its comments, files and logged time stay. It still counts as done.

You need the Editor role or higher in the project. People with read-only access can't archive.

## Can I archive many to-dos at once?

In Leantime, you archive one to-do at a time. If you've [connected an AI assistant](/installation/leantime-mcp/), it can archive many in one go. Ask it to show you the list first, so you choose what goes. For example:

> Show me the to-dos in this project that were finished more than three months ago. Then archive the ones I pick.

## How do I find or bring back an archived to-do?

Switch to the **Table** view. Click **Filter**, choose **Archived** under **Status** and click **Search**. To bring a to-do back, give it another status. The board has no Archived column, so it never shows them.

## What else helps?

- **Show only open work.** In a big project, set **Filter** in the Table or List to **Status: Not Done**.
- **Use the board for very big projects.** From Leantime 3.19, the board loads its cards in parts. It opens faster than the Table.
- **Close finished projects.** A closed project leaves your menus. Its to-dos leave My Work, the calendar and other lists that cover all your projects, so those pages have less to load. Everything in it stays (see [Should I close or delete a finished project?](/using-leantime/managing-projects/#should-i-close-or-delete-a-finished-project)).
- **Pick a shorter time span.** In **Company → All Timesheets**, set the dates to the weeks you need (see [How do I see everyone's time?](/using-leantime/timesheets/#how-do-i-see-everyones-time)).
- **Deactivate people who left.** They can't sign in, and their work stays. Plugin licenses count only active users (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)).

## What helps on my own server?

- **Update to Leantime 3.19 or later.** It makes the board, My Work and All Timesheets faster (see the [upgrade guide](/installation/upgrade-guide/)).
- **Check that the scheduled jobs run.** Without them, emails and summaries wait in a queue (see [Scheduled jobs, the queue and Redis](/installation/scheduled-jobs-and-redis/)).
- **Every page loads until it times out?** If you use Redis, set `LEAN_REDIS_SCHEME` (see [How do I turn on Redis?](/installation/scheduled-jobs-and-redis/#how-do-i-turn-on-redis)). Most servers don't need Redis.

## Related

- [Task management](/using-leantime/task-management/)
- [Managing projects](/using-leantime/managing-projects/)
- [Common issues on your own server](/installation/common-issues/)
