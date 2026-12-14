---
title: "Turn your syllabus into a semester plan"
description: "Give your AI assistant a syllabus. It sets up the class in Leantime: units and exams as milestones, readings and assignments as to-dos with due dates."
head:
  - tag: title
    content: "AI study planner: turn your syllabus into a semester plan"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your syllabus, as a file or pasted in"
    - "The Company Manager role or higher, to create a project (the owner of a workspace has it)"
  result: "One project for the class, with a milestone for each unit and exam, and a to-do for every reading, lab and assignment"
---

A syllabus has the whole semester in it. Then it sits in a PDF until the night before something is due. Your AI assistant can read it and set up the class in Leantime. You get the whole semester in one project, from the first week.

Each class is one project:

- **Units, exams and paper deadlines** are [milestones](/using-leantime/roadmap-planning/) in order.
- **Readings, labs and assignments** are to-dos with due dates. Each one is under its unit.
- **Tags** say what kind of work each to-do is. For example: `reading`, `lab` or `exam-prep`.

Due dates show on your [calendar](/using-leantime/calendars/), so your syllabus ends up on your calendar too.

## Give the assistant your syllabus

Attach the syllabus or paste its text. Then ask:

```
Here's my syllabus for BIO 101. Classes start Tuesday 19 January.
Create a Leantime project called "BIO 101" and set up the semester:
- A milestone for each unit and each exam, in order. Each one
  starts after the one before.
- A to-do for every reading, lab and assignment, with its due date,
  under its unit. Tag each one reading, lab, assignment or exam-prep.
- Assign everything to me.
Show me the plan before you create anything.
```

The assistant shows you the plan first:

> **Unit 1: Cells** (19 Jan to 13 Feb)
> - Read chapter 1, due Fri 22 Jan (reading)
> - Lab 1 report, due Fri 29 Jan (lab)
>
> **Midterm exam** (14 Feb to 5 Mar)
> - Study for the midterm, due Thu 4 Mar (exam-prep)
>
> Shall I add them?

Check the dates against the syllabus, then say yes. If your syllabus says "week 3" instead of a date, the assistant counts from the first day of classes. That's why the request gives it.

## Get ready for exams early

An exam needs more than a due date. Ask for study steps before it:

```
Add three study to-dos before the midterm: one each week for the
three weeks before it. Remind me more for the last one.
```

That study to-do then shows in your morning summary every morning from its start date until it's due. Without a start date, it shows for the three days before (see [Reminders](/using-leantime/reminders/#how-do-i-choose-how-often-a-to-do-reminds-me)).

The midterm itself is a milestone. Milestones have no reminder choices. A milestone assigned to you shows in your summary a week before and the day before it ends.

## Keep the class details in a doc

The rest of the syllabus matters too: grading, office hours and the late policy. Ask the assistant to keep it in the class project:

```
Make a doc called "BIO 101: syllabus" in the project, with the
grading, office hours, the late policy and the professor's email.
```

The doc is in the project's [Docs](/using-leantime/docs/), next to the work. (Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later.)

## Do it for every class

Repeat it for each class. Each one gets its own project. Then plan the week across all of them in the [Weekly Planner](/using-leantime/weekly-planner/). Pick what you'll work on and put it on a day. Or ask the assistant to do it (see [Plan your week with your AI assistant](/ai/set-up-my-week/)).

To keep up with what's due across your classes, see [Track every assignment with your AI assistant](/ai/assignment-tracker/).

## Group projects

For a group project, add your classmates to the class project's team. They need a Leantime login first (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)). Then ask:

```
Split the group presentation into parts. Give the slides to Sam,
the research to Ana and the script to me. Each part is due a week
before we present.
```

Each person sees their part in their own to-dos, with the due date.

## What should I check?

Look over these once the class is set up:

- **The dates.** Syllabuses change. When the professor moves a date, ask the assistant to move the to-do too.
- **The times.** A due date can have a time. If something is due at 9 am, ask the assistant to set the time too.
- **The order.** Each milestone should start after the one before. Then the class shows in order on the project's timeline.

## What if something goes wrong?

Most problems are one of these:

- **The assistant can't read the syllabus:** some PDFs are scans. Copy the text in, or send a photo of each page.
- **The assistant can't create the project:** creating projects needs the Company Manager role or higher. Ask the owner of your Leantime to create the project and add you to its team as an Editor. Then ask the assistant to fill it.
- **A to-do landed in the wrong unit:** ask the assistant to move it to the right milestone.

## Questions people ask

### Can AI turn my syllabus into a calendar?

Yes. Leantime and your AI assistant turn the syllabus into to-dos with due dates. Due dates show on your Leantime calendar. To see them in Google Calendar or on your phone, see [See your plans in your phone's calendar](/ai/plans-in-your-phone-calendar/).

### What is an AI study planner?

An AI assistant that plans your studying with you. In Leantime it sets up each class from the syllabus. Then it helps you plan the week and reminds you before deadlines.

### Can ChatGPT read my syllabus into Leantime?

Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The semester lives in Leantime, so it stays when the chat ends.

## Related

- [Track every assignment with your AI assistant](/ai/assignment-tracker/)
- [Plan a course from your syllabus](/ai/course-plan-from-syllabus/): the same idea, for teachers
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/)
- [Plan a new feature with your AI assistant](/ai/plan-a-feature/): the same plan, for a team
- [AI guides for Leantime](/ai/guides/)
