---
title: "Track friction work and find the breaks behind it"
description: "Tag the work that only exists because something broke, count it by cause each week, and fix the break that causes the most work first."
head:
  - tag: title
    content: "Track friction work in Leantime and find what keeps breaking"
checked: "3.17"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "A project for each area of work, like support or billing"
  where:
    - "Leantime: each to-do's **Details** tab, for the tags"
    - "Leantime: **To-Dos → Filter**, for the weekly count"
  result: "A short list of what keeps breaking, and how much work each break causes"
---

Some work only exists because something else broke or was slow. Someone sends an invoice again because the first one had the wrong date. Someone answers the same question again because a help page is out of date. A developer fixes a build because a library update broke it.

This is friction work. It's real work, and it takes real time. If nobody tracks it, it disappears from view, and the same breaks keep causing more of it. Tracking it shows two things:

- **How much of the team's work is friction.**
- **Which break to fix first:** the one that causes the most work.

Friction work isn't anyone's fault. Tracking it is how a team shows the work it did and finds the fixes that save it time.

## How do I set it up?

1. **Keep friction to-dos in the project for their area.** Support work stays in the support project, billing work in the billing project. Don't make a separate project for friction. It pulls the work away from where it happened.
2. **Tag each one `friction`.** Tags are on the to-do's **Details** tab (see [How do I add a tag?](/using-leantime/tags/#how-do-i-add-a-tag)).
3. **Add a second tag for the cause:** `break:` and a short name, like `break:invoice-dates` or `break:outdated-help`. Use the same name every time that cause comes up.
4. **Make a list of breaks.** Add one to-do for each break, named after the fix that would stop it, like "Fix the date on invoices". Give it the same `break:` tag. Close it when the break is fixed.

## How do I name a break?

- **Short and lower case,** with hyphens between words: `break:invoice-dates`.
- **About the cause, not the task:** `break:invoice-dates`, not `break:resend-invoice-42`.
- **The same name every time.** Names that repeat can be counted. A sentence that's different each time can't.

Leantime suggests tags only from the same project (see [Which tags does Leantime suggest?](/using-leantime/tags/#which-tags-does-leantime-suggest)). Copy the exact name from your list of breaks when you use it in another project.

## Where should the list of breaks go?

| Your friction work is in | Put the list of breaks |
| --- | --- |
| One project | In that project, with a milestone called "Breaks" to group the to-dos |
| Several projects | In a small project of its own, called "Breaks" |

A project for the breaks is different from a project for friction work. It holds only the fixes, one to-do per break. The friction work itself stays where it happened.

## How do I review it each week?

1. **Open the project's To-Dos** and click **Filter**. Clear the other filters, like **Not Done** under **Status**, so finished friction work counts too.
2. **Type `friction` in Search Term** and click **Search**. Choose **Table** to see the **Tags** column. The search also finds to-dos with the word in their title or description. Count only the rows with the tag.
3. **Count each break.** Search for each name on your list, like `break:invoice-dates`, and count the rows with that tag. Leave out the break's own to-do from your list of breaks.
4. **Check the time, if your team logs it.** Each to-do's **Time Tracking** tab shows the hours logged on it.
5. **Pick the break to fix first:** the one with the most to-dos or the most hours. Work on its to-do on the list of breaks.

If friction work is in several projects, repeat the search in each one.

## Why count friction as work done?

Because it happened. Someone sent the invoice again, answered the question or fixed the build. Leaving it out makes the team look less busy than it was, and hides the breaks that cost the most.

A fixed break counts too. When a break stops, the friction work it caused stops with it.

## Can my AI assistant do the count?

Yes, if it's connected to Leantime (see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/)). Ask it, for example:

```
Find all the to-dos tagged friction in my Leantime projects, done or
not. Count them by their break: tag, and add up the hours logged on
each. List the breaks with the most to-dos first.
```

The assistant reads your to-dos and their tags and shows you the count. It doesn't change anything.

## Related

- [Tags](/using-leantime/tags/)
- [To-Dos](/using-leantime/task-management/)
- [Retrospectives](/using-leantime/retrospectives/)
- [Time tracking](/using-leantime/timesheets/)
