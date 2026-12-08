---
title: "Draft the reply when a to-do is done"
description: "When a client request is done in Leantime, your AI assistant reads the to-do and its comments and drafts the reply. You check it and send it yourself."
head:
  - tag: title
    content: "Draft client replies from done Leantime to-dos with AI"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.17"
glance:
  minutes: 2
  level: "Beginner"
  needs:
    - "Claude or ChatGPT connected to Leantime"
    - "Requests kept as to-dos, with what was done in the comments"
  result: "A draft reply for each finished request, ready for you to check and send"
---

When a request is done, someone still has to tell the person who asked. That last step is easy to forget, and it's often the part the client notices most. The to-do already has what you need: what they asked for, and in the comments, what the team did.

Your assistant reads the finished to-do and its comments and drafts the reply. You check it, change what you like, and send it yourself.

## Ask when a request is done

```
Draft replies for the to-dos in the Leantime project "Client Requests"
that are Done and changed today. Use only the to-do and its comments.
For each one: thank them, say what we did in one or two sentences,
and say what they need to do next, if anything. Keep it short and
friendly. Don't promise anything the comments don't say.
Don't change the to-dos.
```

The assistant finds the to-dos, reads them and shows you the drafts:

> **You:** Draft replies for the to-dos in the Leantime project "Client Requests" that are Done and changed today. …
>
> **Assistant:** 2 to-dos in Client Requests are Done and changed today. Here are the drafts:
>
> **1. Riverside Yoga: new class times on the schedule page**
>
> Hi Priya, thanks for sending the new times! The schedule page now shows the winter classes, starting January 6. Could you check the Saturday class? Your email said 9:30 and the old flyer says 10:00. We used 9:30.
>
> **2. Fern & Co: contact form emails going to spam**
>
> Hi Marco, the contact form emails should land in your inbox again. We changed how the form sends them, and our test messages arrived fine. If one still goes to spam, forward it to us and we'll take another look.
>
> Want me to change anything?

The assistant only writes what the to-do and its comments say. When the comments leave something open, like the class time above, it asks the client instead of guessing. Make sure the team writes what they did in a comment before they move a to-do to Done.

## Save the drafts in your email

If your email is connected, for example the Gmail connector in Claude, the assistant can save each reply as a draft. Then you send it from your mailbox, as usual.

```
Save each reply as a Gmail draft in the conversation it belongs to.
Never send, reply to or forward an email.
```

To find the right conversation, the to-do needs to say which email it came from. [Turn emails into tasks](/ai/emails-to-tasks/) adds a line with the conversation to each task's description.

Read each draft before you send it. The assistant can get a detail wrong, and only you know the client.

## Tips

- **Write what was done in a comment,** in plain words. The comments are what the assistant turns into the reply.
- **Say who the reply is from** if it's not you, like "Sign them from the support team".
- **Ask for your tone:** "Use first names", "Keep it formal" or "Write in German".
- **Leave the to-do as it is.** The request only reads Leantime. If you want a record, add a comment yourself after you send the reply.

## What are the limits?

- **It doesn't send anything.** The drafts stay in the chat or in your email drafts until you send them.
- **The to-do and comments go to your AI provider,** and so do the drafts. Check that this is allowed for your team before you use it for client work.
- **It only knows what's in Leantime.** If part of the work was discussed somewhere else, add it to the comments first.

More limits that apply to every recipe are on [Things your AI assistant can do in Leantime](/ai/recipes/#what-are-the-limits).

## Related

- [Things your AI assistant can do in Leantime](/ai/recipes/): more recipes
- [Turn emails into tasks](/ai/emails-to-tasks/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Comments, @mentions and reactions](/using-leantime/comments/)
