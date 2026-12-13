---
title: "Plan a party or a wedding"
description: "Have Claude or ChatGPT plan a birthday, holiday party or wedding in Leantime: milestones, to-dos counted back from the date, and the party on your calendar."
head:
  - tag: title
    content: "Plan a party or wedding with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The **Company Manager** role or higher, to create the project"
    - "For reminders: Leantime Cloud, or 3.17 with MCP Server 2.1.0"
  result: "A project for the party, with milestones, to-dos counted back from the date, reminders and the party on your calendar"
---

A birthday, a holiday party or a wedding is a project with a fixed date. Tell your AI assistant the date and what needs doing. It sets up the whole plan in Leantime and counts the dates back from the day.

## What to ask

```
I'm planning Maya's 40th birthday party on Saturday 13 February,
7 to 11pm at home, for about 30 people. Create a Leantime project
for it with three milestones: invitations out, food and drinks
ordered, and party day. Add to-dos for the guest list, invitations,
the cake, a caterer, decorations and confirming numbers, each with
a due date that leaves enough time before the party. Remind me
3 days before each one. Put the party on my calendar.
Show me the plan before you create anything.
```

For a wedding, list your own steps: the venue, the guest list, save-the-dates, the photographer, the menu tasting, the seating plan. Ask for more milestones, like "venue booked" and "RSVPs in".

## What you get

- **A project** for the party, with the date and place in its description.
- **Milestones** for each stage, ending on the day.
- **To-dos with due dates** under their milestones. The [Timeline](/using-leantime/roadmap-planning/) shows what's late.
- **Reminders** in your [morning summary](/using-leantime/reminders/), from 3 days before each to-do is due.
- **The party on your calendar**, at the time you gave.

![Leantime's milestone Timeline for a birthday party: Invitations out, Food and drinks ordered, and Party day in February](/_images/ai/leantime-ai-party-milestones-timeline.webp)

We tested this request: the assistant created the project, 3 milestones and 6 to-dos with due dates. It set the reminders on the to-dos it had just created, and the event landed at 7pm.

## Share the work

To hand to-dos to a partner, a friend or family:

```
Add Sam to the party project. Give Sam the cake and the decorations.
```

Sam is told about the project and about each to-do. They need a Leantime account first. See [Share home plans with your partner](/ai/share-with-your-partner/).

## Collect ideas and pictures

Two places in Leantime work well for the look and feel of the party:

- **The Ideas board, like a Pinterest board.** Add an idea for each thing you like: a table setting, a cake, a dress. Paste a picture into the idea and it shows on the idea's card on the **Wall** view. Move ideas to **Accepted** as you decide. See [Ideas](/using-leantime/idea-management/).

  ![The Ideas board's Wall view with three party ideas, each card showing its picture: a lemon cake, string lights and wildflowers](/_images/ai/leantime-ai-party-ideas-board.webp)

- **A whiteboard as a vision board.** Paste pictures onto it, or add them with the image tool. Then move them around and add notes and arrows. See [Whiteboards](/using-leantime/whiteboards/).

  ![A whiteboard called Party vision board with three pictures pasted onto it](/_images/ai/leantime-ai-party-vision-board.webp)

  Whiteboards come with the Whiteboards plugin.
  - **Leantime Cloud:** included. Nothing to set up.
  - **Your own server:** buy it on the [Marketplace](https://marketplace.leantime.io/product/leantime-whiteboards/).
  - **Without it:** use the Ideas board for pictures.

## Keep your recipes

- **In Docs:** make a page for each recipe. Add a picture, the ingredients as a checklist and the steps. Docs pages work like a wiki: keep a "Party food" page with a page for each dish under it. See [Docs](/using-leantime/docs/).
- **On the to-do:** once you've picked a dish, ask the assistant to put the recipe on its to-do:

  ```
  Add a to-do "Make the lemon cake", due the day before the party.
  Put this recipe in its description: [paste the recipe]
  ```

On Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later, the assistant can keep the rest of the party together too:

- **A guest list or packing list** in a Docs page: "Make a Docs page 'Guest list' in the Party project, and add Maria and Tom."
- **Ideas** on an idea board: "Add these three venue ideas to the Party project."
- **A floor plan** on a whiteboard, as sticky notes (Whiteboards plugin): "Make a whiteboard with a note for each table."
- **A photo or a quote** on a to-do: send it and ask "Attach this to the cake to-do."

## Tips

- **Give the date and the time.** The assistant counts the due dates back from the day.
- **Say how much notice you need.** "Invitations 6 weeks before" works better than letting the assistant guess.
- **Ask what's left:** "What's still open for the party, and what's due this week?"
- **Change the plan in plain words:** "The party moves to Sunday. Move every due date by one day." Then move the party event in Leantime (see below).

## What can go wrong?

- **The party event is only on your calendar.** Each person's calendar shows their own events and their own to-dos. Your partner sees the to-dos they're given, not the party event.
- **The party turned into an all-day event:** before Leantime 3.18, changing an event through the assistant does that. Change the party's time in Leantime itself.
- **The assistant made to-dos you don't want:** ask it to archive or delete them. It asks you before it deletes, and it can't delete a to-do with logged time. That needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later. On older versions, delete them in Leantime.
- **The assistant asks for a client:** say "none". The project then goes under the default client from **Company Settings**. With no default client set, it has no client. Before Leantime 3.18, every project needs a client, so pick any one. To have a "Personal" client, ask an administrator to create it under **Company → All Clients** (see [Clients](/using-leantime/managing-clients/)).

## Related

- [How to use AI for project management](/ai/recipes/): more recipes
- [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/)
- [Run a home project, on your own or with a contractor](/ai/home-project/)
- [Milestones and the Timeline](/using-leantime/roadmap-planning/)
- [Reminders and your morning summary](/using-leantime/reminders/)
