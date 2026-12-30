---
title: "Burndown charts"
description: "What a burndown chart shows, how to read its lines, what a burnup chart adds, and the mistakes that make one mislead you. With sources and examples."
head:
  - tag: title
    content: "What is a burndown chart? How to read one, with examples"
---

A burndown chart shows how much work is left over time. The line starts high on the first day and should reach zero on the last one. A second, straight line shows the ideal pace. You compare the two and see at a glance if the work will be done in time.

Teams use it most for a [sprint](/knowledge-base/scrum/#what-is-a-sprint), but it works for any piece of work with a fixed end date.

## What does a burndown chart show?

A burndown chart shows the work left on each day, next to the pace you'd need to finish on time.

- **Across the bottom:** the days, from the start to the end date.
- **Up the side:** the work left. It can be a count of items, story points or hours.
- **The ideal line:** a straight line from the full amount on day one to zero on the last day.
- **The actual line:** the work that was really left at the end of each day.

When you count items or points, the actual line goes down when an item is done. Work that's half done still counts as left. When you count hours, the line follows the hours left on each item. So it can go down while an item is still open.

## Where does the burndown chart come from?

The burndown chart comes from Scrum. The [Agile Alliance](https://www.agilealliance.org/glossary/burndown-chart/) credits Ken Schwaber with first describing it, around 2000. By 2002 many agile teams used it.

Today it's optional. The [Scrum Guide](https://scrumguides.org/scrum-guide.html) names burn-downs as one way to forecast progress, next to burn-ups and cumulative flow. It doesn't require any of them.

## How do I read a burndown chart?

Compare the actual line with the ideal line, and watch its shape over several days.

| What you see | What it usually means |
| --- | --- |
| The actual line is above the ideal line | The team is behind. Talk about it now, not on the last day. |
| The actual line is below the ideal line | The team is ahead. There may be room for more, or the estimates were high. |
| A flat stretch | The work left didn't change for a few days. Work may be stuck, or nobody updated it. |
| A sudden drop near the end | A lot was finished at once, so the pieces of work may be too big. Or work was taken out. |
| The line goes up | Work was added after the start, or an estimate of the hours left went up. |

A chart that hugs the ideal line every day is rare. Small ups and downs are normal. Look for trends that last more than a day or two.

## What's the difference between a burndown and a burnup chart?

A burnup chart counts up instead of down. One line shows the work that's done. A second line shows the total amount of work.

The difference matters when work is added along the way. On a burndown chart, new work and slow work look the same: the line doesn't drop. On a burnup chart, you see both. The done line shows how fast work gets done. The total line shows how much the scope grew.

Use a burndown chart when the amount of work is fixed. Use a burnup chart when it often changes.

## Sprint burndown or release burndown?

Both work the same way. They differ in how much work they cover.

- **Sprint burndown:** the work left in one sprint, day by day. The team looks at it during the sprint, for example at the daily meeting.
- **Release or product burndown:** the work left for a bigger goal, sprint by sprint. It answers "when will this be done?".

## What are common mistakes with burndown charts?

Most mistakes make the chart look better or worse than the work really is.

- **Using it as a score.** A burndown chart helps the team see where it stands. Once people are judged by it, they start closing work early or splitting it to make the line look good.
- **Big pieces of work.** One large item stays open for days and then drops all at once. The chart can't warn you in time. Split work into pieces that take a day or two.
- **Moving work to done late.** Some people update their work once a week. Then the line shows the update day instead of the work.
- **Counting hours spent instead of work left.** Hours spent only go up. A burndown chart needs what's still left to do.

## Doing it in Leantime

- **Sprint Burndown:** with [sprints](/using-leantime/sprints/) in use, **Delivery Metrics** in [Reports](/using-leantime/reports/#whats-in-delivery-metrics) shows a Sprint Burndown. It has the ideal line to zero and the work left each day. Switch between **Number of To-Dos**, **Effort** and **Hours**.
- **What counts as done:** a to-do whose status reports as done. See [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses).
- **One point a day:** Leantime takes a snapshot of each project once a day. Put the to-dos in the sprint before it starts. Then the chart starts from the full amount. See [How do I follow a sprint's progress?](/using-leantime/sprints/#how-do-i-follow-a-sprints-progress).
- **Work added later:** Leantime doesn't draw a burnup chart. The [Cumulative Flow](/knowledge-base/cumulative-flow-diagram/) chart next to it shows when to-dos were added to the project. It covers the whole project, so moving a to-do from the backlog into the sprint doesn't show there.

## Sources and further reading

- Agile Alliance, [Burndown Chart](https://www.agilealliance.org/glossary/burndown-chart/) (glossary)
- Ken Schwaber and Jeff Sutherland, [The Scrum Guide](https://scrumguides.org/scrum-guide.html) (2020)
- Mike Cohn, *Agile Estimating and Planning* (2005)
