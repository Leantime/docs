---
title: "Make the plan after you start"
description: "Weeks of work done and no plan? Your AI assistant groups what you finished into milestones you name, then asks what's next. See where the work is heading."
head:
  - tag: title
    content: "Turn finished work into milestones with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Editor role or higher in the project"
    - "Leantime Cloud, or 3.19 with MCP Server 2.3.0"
  where:
    - "Your AI assistant"
  result: "Milestones made from work you already did, with names you chose, and up to three next to-dos"
---

You've had a few busy weeks. A lot got done, and there was never a plan. Now someone asks how the project is going, or you wonder yourself.

Planning is hard because you draw a map of things that haven't happened yet. Writing down what already happened is just as valuable. Put it side by side and you see where it was heading. The map starts where you are. It shows where you've been and where you're going.

Your AI assistant can lay out the finished work with you. You decide what it means. There are three steps: what happened, where it was heading and what's next. Any step can be the last one.

<span id="what-do-i-ask"></span>

## How do I turn finished work into milestones with AI?

Copy this and change the project name to yours:

```
Look at what I finished in the Leantime project "Reading program" in
the last 30 days, and ask me what's missing. Then show me which things
belong together and suggest a milestone for each group. Let me change
the names, or leave things loose. Then ask what's next, up to three
to-dos. Show me one list, and save nothing until I say yes.
```

This is what it made from 13 finished to-dos and two new ones, in a project with no milestones:

![The project's timeline: We have tutors who show up and A place to read at 100% done, and Families know us at 66.67%, reaching into January](/_images/ai/leantime-ai-finished-work-milestones.webp)

Two milestones are already finished. The third one, **Families know us**, is still going. The two next to-dos take it into January. The direction was there all along.

## Step 1: What happened?

The assistant lists what you finished, with the days, and asks what's missing:

> **Assistant:** Here's what you finished in **Reading program** in the last 30 days, oldest first.
>
> - Dec 2: Post the tutor call at the library
> - Dec 4: Get the community room on Tuesdays
> - Dec 7: Talk to 9 people who want to tutor
> - …
>
> **What's missing?** Tell me anything you finished that isn't here, such as calls, errands or favors that never became a to-do. A rough date helps but isn't required.
>
> **You:** On December 20 we held a first reading night with 4 families. On December 22 I wrote thank-you cards to the tutors.

Small things count. A call or a favor is often the piece that explains the rest.

**Want to stop here?** Say "Save the missing ones and stop." You have a record of the work, and that's useful on its own. See [which day the added ones get](#which-day-does-finished-work-get).

## Step 2: Where was it heading?

The assistant shows which things belong together. It suggests a name for each group:

> **Assistant:** Here's how I'd group all 13:
>
> 1. **Tutors recruited and trained:** 5 to-dos
> 2. **Families signed up and matched:** 4 to-dos
> 3. **Room and books ready:** 3 to-dos
>
> **Loose:** Fix the printer at the front desk
>
> **You:** Call the first one "We have tutors who show up". Call the one with the families "Families know us". Call the one with the room and the books "A place to read". Leave the printer loose.

**The names are yours.** The assistant only sees the to-dos. You know why you did them. A good name says what's true now that wasn't true before.

Not everything belongs to something. Leave those things loose.

**Want to stop here?** Say "Nothing next yet. Save the milestones." You can see where the work has been going.

## Step 3: What's next?

Now that you see the direction, the next step is easier to pick. Name up to three to-dos:

> **You:** Next: ask the 4 families what they liked, and plan the January reading nights.
>
> **Assistant:** Here's the full list. **Nothing is saved yet.** …
>
> **You:** Yes. Put the two next ones under "Families know us", due January 5 and January 8.
>
> **Assistant:** Saved. "Families know us" now ends on **January 8** instead of December 20, so that it covers the two new to-dos.

Read the list before you say yes. Check the names, the dates and what goes where.

## What do I see in Leantime?

- **The milestones,** under **Milestones** in the project. Each one runs from the first to the last thing finished in it. A start date in the past is fine.
- **The progress.** Finished to-dos count right away. A milestone with only finished to-dos shows 100%.
- **The next to-dos,** in the project's list and under their milestone.

A milestone at 100% keeps its status until you change it. Ask "Set the finished milestones to Done", or change the status yourself.

## Which day does finished work get?

Leantime records the day you set a to-do to **Done**. You can't pick an earlier day.

That matters for work you add later. In this example, the reading night was on December 20, and it was added on December 31. The assistant put December 20 in as the **due date**, so the day isn't lost. The milestone's dates also show when the work happened.

A to-do that's added straight as **Done** has no finish day in its history. It counts in the milestone's progress, but a [standup report](/ai/standup-report/) doesn't list it.

## Tips

- **Pick a stretch you remember.** 30 days works well. For a longer one, go month by month.
- **Say the day when you know it.** "Around December 20" is enough.
- **Two or three milestones are plenty.** If the assistant suggests five, ask it to join some.
- **Do it again in a month.** The loose things may belong together by then.

## Can I do it without AI?

Yes. It takes a little longer, and you see the same thing at the end:

1. **What happened?** Open the project's **To-Dos** in the **Table** view. Click **Filter** and set **Status** to **Done**. Add anything that's missing as a new to-do, then set it to **Done**.
2. **Where was it heading?** Open **Milestones** and click **New**, then **Add Milestone**. Give it your own name and a start date in the past. Back in the table, click **No Milestone** on a to-do and choose the milestone.
3. **What's next?** Add up to three to-dos and give them the milestone that's still going.

The table doesn't show the day a to-do was finished, so use your calendar to remember. See [Roadmap and milestones](/using-leantime/roadmap-planning/).

## What if something goes wrong?

- **Work is missing that never was a to-do.** Tell the assistant about it. Or [log the work you already did](/ai/log-finished-work/) first.
- **A to-do is missing that's already Done.** To-dos that were added straight as Done can be left out. Ask "List every to-do in this project that's marked Done."
- **The days look wrong.** Some assistants use the day a to-do was last changed. Ask "Which day was each one set to Done?"
- **It shows other people's work.** Add "only to-dos assigned to me" to the request.
- **It asks everything at once.** Say "One step at a time. Start with what's missing."
- **It can't save.** Adding milestones needs the Editor role or higher in the project.

More limits that apply to every guide are on [AI guides for Leantime](/ai/guides/#what-are-the-limits).

## Questions people ask

### Is it too late to plan when the work has already started?

No. Finished work tells you more than a guess does. You can see what took your time and what it was leading to. Plan the next step from there.

### What if my work doesn't fit into groups?

Leave it loose. Some weeks are a mix of small things, and that's good to know too. Look again in a month.

### Do I need a plan for the whole project?

No. Milestones for what's done and one to three next to-dos are enough to keep going. Add more when you know more.

## Related

- [Log your time and the work you already did](/ai/log-finished-work/): add finished work and its hours at the end of a day
- [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/): keep your list up to date each day
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/): when you do have a plan
- [Turn a brain dump into a project](/ai/brain-dump-to-project/): when it's all still in your head
- [Roadmap and milestones](/using-leantime/roadmap-planning/)
- [AI guides for Leantime](/ai/guides/)
