---
title: "Turn a photo of your whiteboard or notebook into to-dos"
description: "Send a photo of your whiteboard, notebook or sticky notes to an AI assistant connected to Leantime and get to-dos with due dates, priorities and reminders."
head:
  - tag: title
    content: "Turn a whiteboard photo into tasks with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: photos
glance:
  minutes: 1
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "For reminders: Leantime Cloud, or 3.17 with MCP Server 2.1.0"
  result: "A to-do for each item on the board or page, with its due date, priority and a reminder"
---

If you plan on a whiteboard, in a notebook or on sticky notes, you don't have to type it all again. Take a photo and send it to your AI assistant. It reads the handwriting, turns it into text, checks with you what it couldn't read, and creates the to-dos in Leantime, with due dates, priorities and reminders.

## What to ask

Take the photo, send it to the assistant, and say which project the to-dos go in:

```
Here's a photo of my whiteboard. Turn it into to-dos in my Leantime
project "Website Redesign", assigned to me. First list what you read,
including anything you couldn't read or aren't sure about. Skip anything
crossed out or ticked off. Only add a due date when the board has one,
and set a priority from how urgent it looks. Tag them all whiteboard.
Show me the list before you create anything.
```

![A whiteboard headed This week, with to-dos in marker: one circled in red with "Fri !!", one crossed out, one ticked off, an arrow to "before launch 4/12", and a sticky note](/_images/ai/leantime-ai-photo-to-todos-whiteboard.webp)

The assistant answers with what it read, line by line, and the to-dos it would create, each with a due date and a priority. For the board above, it put **High** on the item circled in red with "!!", **Low** on the one marked "someday", and skipped the crossed-out and ticked-off lines. Then it asked:

> - Is "4/12" 4 December or 12 April?
> - The sticky note says "Ben — product photo shoot Thu". Is it a to-do for you, Ben's job, or a calendar event?
> - "Q4 roadmap??" and "sprint 12" are faint and look half erased. Do you still want them?

Answer in plain words ("4 December, and put Ben's shoot on my calendar"), check the list, and say yes.

## A page from your notebook

The same works for a notebook page or sticky notes. Ask for reminders too:

```
Here's a page from my notebook. Turn it into to-dos in my Leantime
project "Personal", assigned to me. First list what you read, including
anything you couldn't read or aren't sure about. Skip anything crossed
out. Only add a due date when the page has one, and remind me before
each due date. Set a priority from how urgent it sounds.
Show me the list before you create anything.
```

![A handwritten notebook page headed Life admin: pay the electricity bill by the 15th, renew the car insurance before January, groceries, the dentist, a crossed-out line and a birthday gift for Saturday](/_images/ai/leantime-ai-photo-to-todos-notebook.webp)

The assistant turns "due 15th" and "(Sat)" into dates, using the date at the top of the page. It asks about the ones it can't be sure of, like "before Jan". A shopping list can be one to-do with the items in its description, or one to-do per item. The assistant asks which you'd like.

If your [morning summary](/using-leantime/reminders/#whats-in-my-morning-summary) is on, Leantime reminds you there about to-dos with a due date. Unless you've changed your reminder settings, that's the day before a to-do is due and the morning it's due. To hear about one earlier, ask the assistant to "remind me more often". You're then reminded every morning from the to-do's start date, or from three days before if it has none.

Reminders from the assistant need Leantime Cloud, or Leantime 3.17 or later with the MCP Server plugin 2.1.0 or later. On an older version, the to-dos are still created, without the reminder.

## What you get

The to-dos in your project, assigned to you, with the due dates, priorities and tag from the list you checked:

![Five to-dos in Leantime created from the whiteboard photo, each assigned, tagged whiteboard, with priorities from High to Low and due dates on two of them](/_images/ai/leantime-ai-photo-to-todos-result.webp)

To find them again, filter the project's To-Dos by the tag (see [How do I filter or find to-dos?](/using-leantime/task-management/#how-do-i-filter-or-find-to-dos)), or ask the assistant: "Which whiteboard to-dos are still open?"

## What the assistant checks with you

We tested this with real handwriting: a sticky note, a messy notepad, a classroom whiteboard and a bullet journal. The assistant read them correctly, and asked instead of guessing when:

- **A word is hard to read.** It marks the word and suggests what it might be.
- **A date could mean two things**, like "4/12", or isn't a date, like "before Jan".
- **Something is faint or half erased.** It asks if you still want it.
- **An item points to someone else**, like an arrow to a name. It asks if it's theirs or yours.
- **A line is an appointment**, like "2:00 workshop". It offers to put it on your calendar instead (see [Calendars](/using-leantime/calendars/)).
- **The page might be old**, like "2018 goals".

In one test it also gave a neutral title to a line the writer probably wouldn't want in a to-do list, and asked if they'd like different wording.

## Tips

- **Take the photo straight on, in good light.** Glare on a whiteboard and faint pencil are the most common reasons for a misread word.
- **Say what your marks mean** if you use your own, like "× means done, > means moved to next week, a circle means urgent". The assistant knows the common ones and asks about the rest.
- **Add a word of context for shorthand.** The assistant can read "CDIO" but can't know what it stands for. "CDIO is the client workshop" makes a to-do you'll understand next week.
- **Name the project**, or the assistant has to ask. Your own errands can go in your personal project.
- **One board or page per photo** keeps the list short enough to check.
- **Check the tags and priorities.** On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant sets them when it creates each to-do. On older versions, it sets them in a second step. If they're missing in the list, ask it to add them.

## What can go wrong?

- **A word comes out wrong:** correct it before you say yes ("it's Router review, not Rocter"). Nothing is created until you do.
- **The assistant can't open the photo:** check that your assistant accepts photos in the app you're using. Claude does on the web and in its phone apps.
- **Something private is on the board:** the photo goes to your AI assistant's provider, like any message. Leave out passwords, account numbers and anything else you wouldn't type into the chat (see [What should I never paste into an AI chat?](/ai/working-with-ai/#what-should-i-never-paste-into-an-ai-chat)).

## Related

- [Save handwritten notes and a work log to your private Notes](/ai/notes-and-work-log/)
- [Draw a flowchart by describing it](/ai/flowchart-from-description/)
- [AI guides for Leantime](/ai/guides/): more guides
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [To-dos](/using-leantime/task-management/)
