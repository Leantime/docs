---
title: "Find a reason to start a to-do you keep putting off"
description: "Your AI assistant asks how the to-dos you keep avoiding connect to what you care about. You name the reason, and it turns your answer into a first step."
head:
  - tag: title
    content: "Get motivated to start a to-do with an AI assistant"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "A few things you care about, in your own words"
  result: "The to-dos you keep avoiding, each with a reason in your own words and a first step that starts from it"
---

Some to-dos aren't too big. They just don't matter to you, so they never start. A reason you care about can change that. Learning French is a chore. Learning the French words in a croissant recipe, then baking a batch, is a Saturday you'd look forward to.

The reason has to be yours. A reason someone hands you rarely sticks, and it can make a to-do feel heavier. So in this guide your AI assistant doesn't tell you why a to-do matters. It asks, waits for your answer, and only offers an idea as a question when you're stuck.

## Tell the assistant what you care about

Write a few things that matter to you, in your own words: hobbies, people, what you're proud of.

```
What matters to me: baking, my kids, being outside, making things
people can actually use.
```

The assistant forgets this when the chat ends. Many assistants let you save instructions or notes they read in every chat. Put this list there, and you only write it once.

## Start from your goals

If you've set [goals](/using-leantime/goals/) or written what a project is for, you already wrote down some of your reasons. The assistant can find them and show them back to you, in your words:

```
For "Practice French 20 minutes", show me where it leads: its
milestone, the goal that depends on that milestone, and what the
project is for. Quote my own words. Then ask me if that's still why
I'm doing it. Don't add a reason of your own.
```

The assistant follows the to-do to its milestone, then to the goals linked to that milestone:

> "Practice French 20 minutes" is part of the milestone **Conversational by summer**. Your goal **Spend a month in Lyon and get by in French** depends on it. You're at 2 of 20 conversations in French.
>
> Is that still why you're doing this?

If you say yes, that's your reason. If the answer has changed, say what it is now. Either way, the next step works the same: ask it to save your answer as "Why this matters to me: …", suggest a first step, and add that step as a subtask.

A to-do that isn't under a milestone has no path to a goal. The assistant can still show you what its project is for, from the project's description. If there's nothing there either, it asks you, as below.

## Find your reason for each stuck to-do

```
Look at my open to-dos in "Home and school" that haven't changed in
two weeks. For each one, ask me how it might connect to something I
care about, and let me answer first. If I'm stuck, offer one
possible link as a question I can change or reject. Don't invent a
link if there isn't one.
Once I've named the link, suggest a first step that starts from it.
When I say yes, add one line to the to-do's description in my words,
"Why this matters to me: …", keeping the text that's already there,
and add the first step as a subtask. Show me before you change
anything.
```

The assistant goes through the to-dos you've left alone, one at a time. It goes something like this:

> **Assistant:** "Practice French 20 minutes." Is there anything you love that has a French side to it?
>
> **You:** Baking, I guess. Croissants.
>
> **Assistant:** Would this work as your reason: "I want to bake real croissants"? A first step could be learning the French words in a croissant recipe.
>
> **You:** Yes.

When you've been through the list, it shows you the changes. Once you say yes, it adds your line to each to-do's description and the first step as a small [subtask](/using-leantime/task-management/#how-do-i-break-a-to-do-into-subtasks) under it. You'll see both the next time you open the to-do.

Good to know:

- **Answer before it suggests.** The link you find yourself is the one that gets you started. If the assistant jumps in with an idea first, say "Ask me first."
- **The line is in your words.** If the assistant's wording doesn't sound like you, change it before it's saved.
- **A forced link doesn't work.** If an idea feels like a stretch, say so, and leave that to-do without a reason.

## Just one to-do, right now

You don't need a list of what you care about. For a single to-do, start with this:

```
Before helping me plan or start "Practice French 20 minutes", ask
me one short question about something I care about or am looking
forward to right now. Then ask how this to-do might connect to it.
Let me make the connection. If I can't, offer one possibility as a
question I can change or reject. Never tell me why the to-do should
matter to me.
```

To have your assistant do this every time you ask for help starting a to-do, save the request (without the to-do's name) in its instructions.

## Why ask instead of tell?

Research with students backs this up:

- In a study in high school science classes, students who wrote about how the class connected to their own lives became more interested in science. The effect was strongest for students who expected to do poorly ([Hulleman and Harackiewicz, 2009](https://doi.org/10.1126/science.1177067)).
- A later study compared being told why a subject matters with finding the reason yourself. For students low on confidence, being told lowered their interest and performance. Reasons they came up with themselves helped ([Canning and Harackiewicz, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4610746/)).

So the assistant asks, and the reason saved in your to-do is the one you named.

## When there's no link

Not every to-do connects to something you love. For those, other things help:

- **Make it smaller.** A first step small enough to start in five minutes (see [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/)).
- **Do it with someone.** Ask: "Which of these could I do with my kids, or with a friend on a call?"
- **Drop it.** Ask: "Which of these could I stop doing, and what happens if I do?" Some to-dos stay stuck because they don't need doing.

## What if something goes wrong?

- **The assistant tells you the reason instead of asking:** say "Ask me first, and wait for my answer."
- **It can't name the milestone:** to-do searches show it as "Untitled Milestone" with a number. Ask it to look the milestone up by that number.
- **The new line runs into the text above it in Leantime:** ask the assistant to start the line as a new paragraph. This only happens before Leantime 3.18.
- **The assistant changed the to-do's text:** it rewrites the whole description to add the line. Ask it to put back what was there. That's why the request says "keep the text that's already there".
- **The description has images, links or formatting:** add the line yourself in Leantime, so nothing gets lost when the description is saved again.

## Related

- [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/)
- [Turn a brain dump into a project](/ai/brain-dump-to-project/)
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
