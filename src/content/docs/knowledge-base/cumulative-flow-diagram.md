---
title: "Cumulative flow diagrams"
description: "What a cumulative flow diagram shows, how to read its bands, the patterns that point to a bottleneck, and how it differs from a burndown chart. With sources."
head:
  - tag: title
    content: "What is a cumulative flow diagram (CFD)? How to read one"
---

A cumulative flow diagram (CFD) shows how work moves through your stages over time. Each day, it counts the items in each stage. Common stages are new, in progress and done. The counts are stacked on top of each other, so each stage becomes a colored band.

When work flows well, the bands rise smoothly side by side. When work gets stuck, a band gets wider. That makes a CFD one of the quickest ways to spot a bottleneck.

## What does a cumulative flow diagram show?

A cumulative flow diagram shows how many items were in each stage on each day.

- **Across the bottom:** the days.
- **Up the side:** the number of items. Some tools can count effort or hours instead.
- **One band per stage:** done is at the bottom. In progress sits on it, and new is on top.
- **The top edge:** all the work that has come in so far.

It's called cumulative because finished items stay counted in done. So the done band grows over time.

## How do I read a cumulative flow diagram?

Read it in three directions. Each one tells you something different:

- **Up and down:** the height of a band on one day is how many items were in that stage. The in-progress band shows your work in progress.
- **Left to right:** look at the top edge of the in-progress band and the top edge of the done band. The sideways gap between them is roughly how long work takes on average. Teams call this cycle time. It works best when work flows steadily, and it doesn't tell you the time of one single item.
- **The slope of the done band:** how fast work gets finished. A steep slope means a lot gets done each day. Teams call this throughput.

Work in progress, cycle time and throughput are three of the four flow measures in the [Kanban Guide](https://kanbanguides.org/english/). A CFD shows all three in one picture.

## What patterns should I look for?

Look at how the width of each band changes over time.

| What you see | What it usually means |
| --- | --- |
| Bands rise smoothly and stay about the same width | Work flows steadily. |
| The in-progress band keeps getting wider | Work starts faster than it finishes. Something is stuck. |
| The done band stays flat | Nothing is being finished. |
| The top edge climbs faster than the done band | New work comes in faster than the team finishes it. The backlog grows. |
| Bands rise in big steps | Work moves in batches, for example all at the end of a week. |
| A band goes down | Items moved back to an earlier stage, or were deleted. |

A wider in-progress band is the most common warning sign. Limiting work in progress is the usual fix (see [Why limit work in progress?](/knowledge-base/kanban/#why-limit-work-in-progress)).

## How is it different from a burndown chart?

A [burndown chart](/knowledge-base/burndown-chart/) answers "will we finish by the end date?". It only shows the work that's left. It needs a fixed amount of work and a fixed end, like a sprint.

A cumulative flow diagram answers "is work flowing?". It shows every stage, with or without an end date. That makes it a good fit for teams that work in a continuous flow, like [Kanban](/knowledge-base/kanban/) teams. It also shows when new work was added, which a burndown chart hides.

Many teams use both. The [Scrum Guide](https://scrumguides.org/scrum-guide.html) names burn-downs, burn-ups and cumulative flows as ways to forecast progress.

## Doing it in Leantime

- **Cumulative Flow:** **Delivery Metrics** in [Reports](/using-leantime/reports/#whats-in-delivery-metrics) shows a Cumulative Flow chart with three bands: new, in progress and done. Switch between **Number of To-Dos**, **Effort** and **Hours** above the chart.
- **To see how work flows, use Number of To-Dos.** **Hours** shows something else: the hours left and the hours logged. It has no in-progress band.
- **Your stages:** a status's **Counts as** setting decides its band (**Report As** before Leantime 3.19). See [How do I change the to-do statuses?](/using-leantime/managing-projects/#how-do-i-change-the-to-do-statuses). Check it when you add a status, or the bands will be off.
- **One point a day:** Leantime takes a snapshot of each project once a day. The chart grows by one day at a time.
- **Next to it:** with [sprints](/using-leantime/sprints/) in use, the Sprint Burndown sits on the same page.

## Sources and further reading

- Daniel S. Vacanti, *Actionable Agile Metrics for Predictability* (2015)
- John Coleman and Daniel Vacanti, [The Kanban Guide](https://kanbanguides.org/english/) (May 2025)
- David J. Anderson, *Kanban: Successful Evolutionary Change for Your Technology Business* (2010)
- Agile Alliance, [Burndown Chart](https://www.agilealliance.org/glossary/burndown-chart/) (glossary; covers the cumulative flow diagram's history)
