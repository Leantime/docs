---
title: "Run a home project, on your own or with a contractor"
description: "Plan a renovation or home build in Leantime with Claude or ChatGPT: phases as milestones, steps on your calendar, and a project to share with your contractor."
head:
  - tag: title
    content: "Plan a home renovation with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The **Company Manager** role or higher, to create the project and add people to it"
    - "With a contractor: a Leantime account for them"
  result: "A project for the work, with phases as milestones, to-dos, and the steps on your calendar"
---

A renovation, a new kitchen or a house build has phases, people and dates that depend on each other. Your AI assistant can set it all up in Leantime, as your home renovation planner. If you do the work yourself, it puts the steps on your calendar. If you hire someone, you can share the project with them.

## What to ask

```
I'm redoing our bathroom. Create a Leantime project "Bathroom" with
three milestones: demolition by 10 January, plumbing and tiling by
31 January, painting and fixtures by 14 February. Add to-dos under
each: choose the tiles, order the vanity, book the plumber, buy
paint, paint, fit the mirror and lights. Give each a due date.
Show me the plan first.
```

You get a project with a milestone for each phase and the to-dos under them. The [Timeline](/using-leantime/roadmap-planning/) shows the phases and what's running late.

## If you do it yourself

Split a job into steps and put them on your calendar:

```
Add the steps for "Paint the bathroom" as subtasks, in this order,
and put them on my calendar on Saturday the 12th:
buy paint, tape and rollers 9 to 10am; tape and prep 10 to 11:30;
first coat 11:30 to 1:30. Second coat Sunday 10am to noon.
```

![Leantime's calendar for Saturday: buy paint at 9, tape and prep at 10, first coat at 11:30](/_images/ai/leantime-ai-home-project-steps-calendar.webp)

**Give a time for each step, or how long each one takes.** Give only the lengths, and the assistant puts the steps in your order. They go one after the other, between 9am and 6pm. That needs Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. On older versions, give a time for each step. Otherwise the steps may end up in the wrong order.

A few more things to ask:

- "What do I need to buy for this weekend's jobs?"
- "Log 3 hours on tiling." Your time adds up per project, so you see what the work took. See [Timesheets](/using-leantime/timesheets/).
- Take a photo of your plan or shopping list and send it (see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)).

## If you work with a contractor

Share the project with them, so you both see the same to-dos and dates:

1. **Invite them to Leantime.** The assistant explains what an invite means first, including for plugin licenses. Then it asks you to confirm. Ask it: "Invite alex@example.com to the Bathroom project as a Commenter." Inviting from chat needs Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. Or use **Create new user** on the project's **Team** tab (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
2. **Choose what they can do.** **Commenter** lets them comment and upload photos of the work. **Editor** lets them also change to-dos and mark them done. You can make them an Editor on this project only (see [Can someone have a different role on one project?](/using-leantime/user-management/#can-someone-have-a-different-role-on-one-project)).
3. **Ask the assistant to hand over the work:**

   ```
   Add Alex to the Bathroom project. Give Alex the plumbing and
   tiling to-dos, and add me to each so I can follow along.
   ```

   An invite from chat already puts Alex on the project. Until Alex accepts the invite, the assistant can't add them to other projects. So name every project in the invite.

Alex is told about the project and about each to-do. Questions and photos go in comments on the to-do, so they stay with the work. Ask the assistant "What did Alex comment on this week?" to catch up.

**Check your other projects before you invite them.** They can open more than the projects you add them to. They can also open projects that are open to **Everyone in this organization** or to everyone with their client. Projects set to **Only the users I choose under 'Team'** stay closed to them. That's the default. See [Who can see a project?](/using-leantime/user-management/#who-can-see-a-project)

## Keep the details together

- **Quotes, receipts and plans:** attach them to the to-do, or keep them in the project's **Files**. See [Files](/using-leantime/files/).
- **Measurements and product links:** a Docs page for the project. See [Docs](/using-leantime/docs/).
- **Floor plans and layouts:** draw them on a [whiteboard](/using-leantime/whiteboards/).

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant can do these for you. Ask it to start a Docs page with the measurements, or for a whiteboard with a note for each room (Whiteboards plugin). Send it a photo or a quote and say "Attach this to the plumbing to-do."

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Share home plans with your partner](/ai/share-with-your-partner/)
- [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/)
- [Milestones and the Timeline](/using-leantime/roadmap-planning/)
