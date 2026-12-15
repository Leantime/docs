---
title: "Turn advisor or funder meetings into to-dos"
description: "After a meeting with your advisor or funder, your AI assistant turns your notes into to-dos and marks what you promised, so nothing slips."
head:
  - tag: title
    content: "Turn advisor and funder meeting notes into to-dos with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your notes from the meeting, typed or pasted"
  result: "To-dos from the meeting, with what you promised marked, and a list of open promises before the next meeting"
---

A meeting with your advisor or a funder ends with a few promises, like "I'll send you the new questions next week." They're easy to lose. Then the next meeting comes, and you're asked about them. Your AI assistant can turn your notes into to-dos and mark the ones you promised. Later, you ask what's still open.

## Turn the notes into to-dos

Right after the meeting, paste your notes:

```
Notes from my advisor meeting with Dr. Okafor on 14 January, for
the project "Thesis: urban heat and tree cover":
- I'll send her the revised research questions by the 22nd
- I said I'd add the 2019 heat map study to the review
- book the survey equipment for April, before 12 February
Make each one a to-do for me with its due date. For the ones I
promised her, write "Promised to Dr. Okafor in the advisor meeting
on 14 January" in the description. Show me the list first.
```

The assistant shows the to-dos, then creates them once you say yes. Each one is assigned to you. The promises carry the note in their description.

To see your promises at a glance, you can also tag them:

```
Tag the two promises "promised".
```

On Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0, the assistant adds the tag and keeps the other tags the to-dos have. You can also ask for the tag in your first request. On older versions, the assistant adds the tag after it creates the to-dos, and it replaces any tags they already had.

For more on turning notes into to-dos, see [Turn your notes into to-dos](/ai/meeting-notes-to-todos/).

## Before the next meeting: what did I promise?

```
What did I promise Dr. Okafor? Which of those are done and which
are still open?
```

The assistant looks for the note or the tag in your to-dos and tells you which are done. You walk into the meeting with an answer, or send a short email first.

## What if something goes wrong?

- **The assistant doesn't find your promises:** search finds words in the title and description. Use the same wording every time, like "Promised to Dr. Okafor". If you tagged them, ask for the to-dos tagged "promised".
- **A to-do landed in the wrong project:** name the project in your request, and the assistant puts them there.
- **A note had no date:** the assistant leaves the due date empty or asks you. Say "No date" or give one.

## Related

- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Draft a research update and post it to the project](/ai/research-update/)
- [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/)
- [Organize research and academic work in Leantime](/getting-started/research/)
