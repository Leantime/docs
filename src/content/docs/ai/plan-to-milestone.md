---
title: "Turn a plan into a milestone you can track"
description: "Made a plan with your AI assistant? It adds it to Leantime as one milestone, with a to-do for each step: who does it, when, and what you should see change."
head:
  - tag: title
    content: "Turn a project plan into tasks and milestones in Leantime with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "Claude, ChatGPT or another assistant connected to Leantime"
    - "A plan you made in the chat, or one you paste in"
  result: "One milestone with a to-do for each step, each with an owner, a due date and what you should see change"
---

You talk a plan through with your AI assistant. It's a good plan. Then the chat ends, and the plan is gone into the scroll. A week later nobody remembers who was doing what.

Ask the assistant to put the plan into Leantime instead. It adds one milestone for the whole plan and a to-do for each step. Each to-do says who does it, when it's due and **what you should see change** when it's done. That last part is how you know the plan is working, not just that the boxes are ticked.

## Ask when the plan is ready

Make the plan in the chat first, the way you usually would. Then ask:

```
Put this plan into Leantime, in the project "Website".
Make one milestone called "Spring launch" that ends on April 30.
Add a to-do for each step under that milestone.
In each to-do's description, write:
- who does it
- what we should see change when it's done, and when we'd see it
Assign each to-do to the person doing it, and set its due date.
Show me the list before you add anything.
```

The assistant shows you the plan as it will look in Leantime, and waits:

> **You:** Put this plan into Leantime, in the project "Website". …
>
> **Assistant:** I'd add the milestone **Spring launch** (ends April 30) to Website, with these 5 to-dos:
>
> | To-do | Who | Due | You should see |
> | --- | --- | --- | --- |
> | Write the new home page text | Priya | Mar 20 | The draft is in the Docs page "Home page", ready to review |
> | Take photos of the studio | Ben | Mar 27 | 20 photos in the project's Files |
> | Build the booking page | Ben | Apr 10 | A test booking arrives in the team inbox |
> | Send the launch email | Priya | Apr 28 | Bookings in the week after are higher than the week before |
> | Check the results | You | Apr 30 | A comment on this to-do: what worked and what to change |
>
> Shall I add them?
>
> **You:** Yes.
>
> **Assistant:** Done. **Spring launch** is in Website with 5 to-dos.

Open the project's **Milestones** to see the plan on the timeline, with its progress as the to-dos are done (see [Milestones](/using-leantime/roadmap-planning/)).

## Write what you should see

A good "you should see" line is something you can check without asking anyone:

- **A thing you can open:** "The draft is in the Docs page 'Home page'."
- **A number that moves:** "Bookings in the week after are higher than the week before."
- **A test that passes:** "A test booking arrives in the team inbox."

"Done" or "looks good" isn't enough. If the assistant writes one like that, ask it to make it something you can see.

## Check in on the plan

A week or two later, ask in the same or a new chat:

```
Look at the milestone "Spring launch" in the project "Website".
Which to-dos are late? For the ones that are done, did we see
the change the description says? Ask me if you can't tell.
Don't change anything.
```

The assistant reads each to-do and its description, and tells you where the plan stands. To have it check every week on its own, see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/).

## Tips

- **Keep it to one milestone per plan.** A milestone holds the whole plan and shows its progress. A second plan gets its own milestone.
- **Give each step one owner.** Two names on one to-do means nobody owns it. Split the step instead.
- **Steps the assistant does for you:** assign them to yourself and add "the assistant does this" to the description. Then you know to ask it.
- **Change the plan in the chat.** "Move the photos to April 3 and give them to Priya" updates the to-do in Leantime.

## What are the limits?

- **Owners need to be on the project's team.** The assistant can only assign a to-do to someone who is on the project. Add people to the team first (see [Set up a project for someone else](/ai/project-for-someone-else/)).
- **It made a to-do you don't want.** Ask it to archive the to-do, or to delete it. It asks you before it deletes, and it can't delete a to-do with logged time. (Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later. On older versions, delete it in Leantime.)
- **What you write goes to your AI provider.** Check that this is allowed for your team before you paste in client plans.

More limits that apply to every guide are on [How to use AI for project management](/ai/ai-for-project-management/#what-are-the-limits).

## Related

- [How to use AI for project management](/ai/ai-for-project-management/): more guides
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Milestones](/using-leantime/roadmap-planning/)
