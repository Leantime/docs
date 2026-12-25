---
title: "Save handwritten notes and a work log to your private Notes"
description: "Your AI assistant saves notes to your private Leantime Notes: handwriting from a photo, a call summary or a daily work log. Find them again by tag."
head:
  - tag: title
    content: "Handwritten notes and a work log in Leantime Notes with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: notes
    for: "for your private notes"
  - need: photos
    for: "for handwriting"
    without: "type or paste the notes instead"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime as you"
    - "The Editor role or higher"
  where:
    - "Your AI assistant"
    - "My Work → Notes"
  result: "Your handwriting, call notes and daily work log saved as private notes you can search, with to-dos only when you want them"
---

You can save notes to Leantime with an AI assistant like Claude. Send a photo of a notebook page, a summary of a call, or what you did today. The assistant saves it as a note in **My Work → Notes**, with tags so you find it later. Your notes are private: only you can see them.

Not everything you write down is a to-do. Notes keep the thinking. To-dos come later, and only if you ask.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with the MCP Server and Notes plugins. MCP Server needs 2.3.0 or later and Notes 1.6.0 or later.

Connect your assistant as yourself: sign in, or use your own [Personal Access Token](/installation/leantime-mcp/#personal-access-token-recommended). A shared API key saves the notes for the key, not for you.
:::

## Save handwritten notes from a photo

Take a photo of the page and send it to your assistant with this:

```
Save this page as a note called "Call with the print shop".
Keep my words, and keep the lists as lists. Tag it suppliers.
Ask me about any word you can't read.
```

The assistant reads the handwriting and asks about what it can't make out. Then it saves the note:

> Saved note "Call with the print shop" in your notebook Quick Notes. Only you can see it.

Open it under **My Work → Notes**. Lists, bold text and headings keep their shape.

Want the to-dos too? Ask after the note is saved: "Make to-dos in Spring Menu Launch for the next steps in that note." For a page that's all to-dos, see [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/).

## Keep a daily work log

A work log is a short list of what you did each day. It helps with standups, reviews and "what did I do last week?" Ask at the end of the day:

```
Save a note called "Work log: Wed Dec 23" with what I did today:
fixed the Safari checkout error, reviewed homepage copy with Ben,
and I'm waiting on legal for the cookie banner. Tag it work log.
```

The assistant saves one note for the day. Each day gets its own note, so the log grows one day at a time.

Later, read it back:

```
Read my notes tagged work log from this week. What did I finish,
and what's still waiting on someone?
```

The assistant finds the notes by tag and sums up the week. Use it for your weekly update or your 1:1.

To also log the hours, see [Log your time and the work you already did](/ai/log-finished-work/).

## Find a note later

Ask the way you'd ask a person:

- "Which notes did I tag suppliers?"
- "Show my pinned notes."
- "Read my note about the print shop."

The assistant lists your notes with their notebook and tags, and reads one in full when you ask.

## Who can see the notes?

Only you. Notes belong to the person who wrote them, and they can't be shared. The assistant only reads and saves your own notes. Your team doesn't see them, and neither do their assistants.

For writing your team should see, ask for a doc in the project instead. See [Docs](/using-leantime/docs/).

## Tips

- **Tag as you go.** One or two tags, like "work log" or "suppliers", make notes easy to find.
- **Name the notebook** if you have more than one: "Save it in my Ideas notebook." Without one, the note goes into the notebook open in Notes. If none is open, it goes into your first one.
- **Keep to-dos separate.** Save the note first. Then make to-dos only for the steps you'll really take.
- **Don't save secrets.** Passwords and card numbers don't belong in notes, or in a chat.

## Can I do it without AI?

Yes. Click **My Work**, then **Notes**, and **Create a new note**. See [How do I write a note?](/using-leantime/notes/#how-do-i-write-a-note) In the [Leantime app](/using-leantime/mobile-app-how-to/#how-do-i-take-a-note), you can take a note on your phone too.

## What if something goes wrong?

Most problems come down to one of these:

- **It can't find the notebook:** the assistant only sees your own notebooks. Ask "Which notebooks do I have?"
- **A word came out wrong:** handwriting isn't always clear. Open the note in **My Work → Notes** and fix it, or ask the assistant to save a corrected note.
- **It can't change a saved note:** the assistant saves new notes but doesn't change old ones. Edit it in **My Work → Notes**.
- **Notes isn't there:** Notes needs the Editor role or higher. On your own server, it needs the [Notes plugin](/plugins/notes/).

## Questions people ask

### Can AI turn handwritten notes into text?

Yes. Send a photo to an AI assistant that reads images. Connected to Leantime, it saves the text as a note you can search. It asks about words it can't read.

### What's a work log?

A short daily list of what you did, what's waiting and what's next. Keep one note a day tagged "work log". Read it back for standups and reviews.

### Are my notes private?

Yes. Only you can see your notes in Leantime. Nobody else can open them, and they can't be shared.

## Related

- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/)
- [Notes](/using-leantime/notes/)
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Notes plugin](/plugins/notes/)
- [AI guides for Leantime](/ai/guides/)
