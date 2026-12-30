---
title: "Plan a course from your syllabus"
description: "Give your AI assistant your syllabus. It builds the course in Leantime: units and exams as milestones, prep and grading as to-dos, the syllabus as a doc."
head:
  - tag: title
    content: "Course planning with AI: build your course from the syllabus"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: programs
    for: "for a department that sees all its courses together"
glance:
  minutes: 15
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your syllabus, as a file or pasted in"
    - "The Company Manager role or higher, to create the project"
    - "For the syllabus doc: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "A course project with a milestone for each unit and exam, the prep and grading under each one, and the syllabus as a doc"
---

Teaching a course is a project that repeats every term. Your AI assistant can build it in Leantime from the syllabus you already have. You build the course once, and it becomes your course template. Next term you copy it, and the dates move to the new start.

Each course is one project:

- **Units, exams and paper deadlines** are [milestones](/using-leantime/roadmap-planning/). They use the dates from the syllabus.
- **The work behind each one** is to-dos under it. Think prep, grading and feedback.
- **The syllabus** is a doc in the project, next to the work.

## Build the course from the syllabus

Attach your syllabus or paste its text. Then ask:

```
Here's my syllabus for BIO 101. The term starts Tuesday 19 January.
Create a Leantime project called "BIO 101: Spring" and set it up:
- A milestone for each unit, exam and paper deadline, in order,
  with the dates from the syllabus.
- Under each one, to-dos to prepare it, post it, grade it and send
  feedback. Grading is due a week after each deadline.
- Tag them prep, posting, grading or feedback.
- A doc called "Syllabus" with the full syllabus.
Show me the plan before you create anything.
```

The assistant shows you the plan first. Check the dates against the syllabus, then say yes. If the syllabus says "week 3", the assistant counts from the start of the term. That's why the request gives it.

## Hand grading to your TAs

Add your teaching assistants to the project's team as **Editors**. Then they can work on to-dos and log their time (see [Roles](/using-leantime/user-management/#roles)). Then ask:

```
Assign the grading to-dos for labs to Sam and the ones for essays
to Ana. Leave the exams with me.
```

Each TA sees their grading in their own to-dos, with the due date.

## Plan your teaching week

Prep and grading sit in the [Weekly Planner](/using-leantime/weekly-planner/) with the rest of your work, like research and committee work. Pick what you'll do each day. Or ask the assistant to plan it (see [Plan your week](/ai/set-up-my-week/)).

## Let students follow along

Students can follow the course in the same project. Give them **Commenter** or **Read Only** on this project. Then they see the milestones and due dates, but can't change them. Each person can have a different role on one project (see [Can someone have a different role on one project?](/using-leantime/user-management/#can-someone-have-a-different-role-on-one-project)). For setting up a whole class, see [Set up Leantime for a class](/getting-started/teaching/).

## Reuse the course next term

Copy the project in **Project Settings → Copy**. Pick the new term's start date. The to-dos and milestones come along with the goals and docs. Their dates move to the new start (see [How do I copy a project?](/using-leantime/managing-projects/#how-do-i-copy-or-duplicate-a-project-in-leantime)). Comments, files and logged time stay behind.

Each to-do keeps its status in the copy. A to-do that was **Done** is still **Done**. Two ways around that:

- **Keep a clean copy.** Copy the course before the term starts and leave that copy alone. Copy from it every term.
- **Reset after copying.** Ask the assistant: "Set every to-do in BIO 101: Fall back to New."

## For a department

A [program](/using-leantime/programs/) groups a department's courses. Then a coordinator sees every course's milestones and progress together. That needs the [Programs](/plugins/programs/) plugin.

## What should I check?

Look over these before the term starts:

- **The dates.** Holidays and breaks move deadlines. Check each milestone against the term calendar.
- **The grading time.** A week after each deadline may be too short for a big paper. Change it per milestone.
- **Who's on the team.** The assistant can only assign a to-do to someone on the project's team.

## What if something goes wrong?

Most problems are one of these:

- **The assistant can't read the syllabus:** some PDFs are scans. Copy the text in instead.
- **The assistant can't make the doc:** that needs Leantime Cloud, or 3.18 with MCP Server 2.2.0. On older versions, make the doc in Leantime and paste the syllabus in.
- **The copy starts on the wrong day:** the copy counts from its earliest date. Move a milestone or two after copying, or copy again with another start date.

## Questions people ask

### What is course planning?

Laying out a course week by week. You plan the units and exams and the work behind each one. In Leantime it's a project with a milestone for each unit and the prep and grading under them.

### Can I reuse a course every term?

Yes. Copy the project and pick the new start date. The whole plan comes along with its goals and docs. Its dates move too.

### Can ChatGPT build my course in Leantime?

Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. The course lives in Leantime, so it stays when the chat ends.

## Related

- [Set up Leantime for a class](/getting-started/teaching/)
- [Turn your syllabus into a semester plan](/ai/syllabus-to-semester-plan/): the same idea, for students
- [Plan a new feature with your AI assistant](/ai/plan-a-feature/)
- [AI guides for Leantime](/ai/guides/)
