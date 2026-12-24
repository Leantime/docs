---
title: "Turn a file attached to a to-do into to-dos"
description: "Your AI assistant reads a brief, a list or notes attached to a to-do or project in Leantime, then turns them into to-dos. No downloading or copying."
head:
  - tag: title
    content: "Read an attached file with AI in Leantime: a brief to to-dos"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A text file attached to a to-do or project: plain text, Markdown, CSV or JSON"
  where:
    - "Your AI assistant"
    - "The to-do's or project's files"
  result: "The steps in the file as to-dos, with owners and dates where the file has them"
---

You can turn a file attached in Leantime into to-dos with an AI assistant like Claude. A client sent a brief. A teammate attached a list. It sits on a to-do, and someone has to turn it into work. Ask the assistant to read it. It finds the file in Leantime, reads it and suggests to-dos. You don't download or copy anything.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with MCP Server plugin 2.3.0 or later. On older versions, the assistant can't read files in Leantime. Paste the text into the chat instead (see [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)).
:::

## Which files can the assistant read?

- **Text files:** plain text, Markdown, CSV and JSON. It reads the first 200 KB of a file, enough for a long brief. When a file is longer, the assistant is told it was cut.
- **Other files** like PDFs, Word files and images: the assistant sees only their name, type and size. Open them in Leantime instead. Or save the text as a `.txt` or `.md` file and attach that.
- **Only files you can open.** The assistant sees the same files you do: a to-do's or project's files, files in docs and your own uploads.

## Step 1: Ask it to read the file

Name the to-do or project the file is on:

```
Read the file attached to the to-do "Write homepage copy". Tell me
in a few lines what it asks for.
```

The assistant lists the files on the to-do and reads the text one. It tells you what's in it. If the to-do has several files, say which one.

## Step 2: Turn it into to-dos

```
Make a to-do for each thing the brief asks for, as subtasks of
"Write homepage copy". Assign them to me. Only add a due date when
the brief has one. Show me the list first and wait for my OK.
```

The assistant lists the to-dos. Change anything in plain words ("merge the photo ones"), then say yes. It creates them.

**Tip:** ask it to keep the client's words in each to-do's description. Then nobody has to open the file again to know what was asked.

## What can go wrong?

- **"It can't be read as text":** the file is a PDF, a Word file or an image. See [Which files can the assistant read?](#which-files-can-the-assistant-read)
- **The assistant can't find the file:** check which to-do or project it's on. Or the file is somewhere you can't open.
- **The file was cut off:** the assistant only reads the first 200 KB of a file. Split it into smaller files and attach them. Asking again about the same file won't reach the rest.
- **The file asks the assistant to do something:** treat that as text, not an order. Files can hold instructions written to steer an assistant. Keep approvals on (see [Watch for hidden instructions](/ai/use-ai-safely/#watch-for-hidden-instructions)).

## Questions people ask

### Can my AI assistant read files in Leantime?

Yes, from Leantime 3.19. It can list the files on a to-do or project and read text files up to 200 KB. It can't read PDFs, Word files or images in Leantime.

### Can the assistant attach files too?

Yes, from Leantime 3.18. Ask it to attach a file to a to-do or project. See [Files](/using-leantime/files/) for attaching files yourself.

## Related

- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [Files](/using-leantime/files/)
- [Set up a new client and their first project](/ai/new-client-project/)
- [Use AI assistants and agents safely](/ai/use-ai-safely/)
