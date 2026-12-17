---
title: "Set up Leantime for a class"
description: "Run your courses in Leantime: choose Cloud or your own server, set up university sign-in, give TAs and students the right roles and reuse courses each term."
head:
  - tag: title
    content: "Leantime for teaching: set up a class, TAs and students"
---

For instructors, teaching assistants and departments. Each course is a project. Students and TAs join with the role that fits what they do. Next term you copy the course, and the dates move with it.

## How should I set up a course?

| Your situation | What to create |
|---|---|
| **One course** | One project. A milestone for each unit and exam, with the prep and grading under each one (see [Plan a course from your syllabus](/ai/course-plan-from-syllabus/)). |
| **A course with student teams** | A project for the course and one per team. Each team works in its own project. |
| **A department** | A [program](/using-leantime/programs/) groups its courses, so a coordinator sees them together. That needs the [Programs](/plugins/programs/) plugin. |

To keep each course's people apart, leave each course project on **Only the users I choose under 'Team'**. That's the default. Then only the course's team sees it. A student who takes several courses joins each course's team (see [Who can see a project?](/using-leantime/user-management/#who-can-see-a-project)).

## Cloud or your own server?

Leantime runs either way:

- **Leantime Cloud:** there's nothing to install or keep running. Every active student counts as a user on your plan.
- **Your own server:** Leantime is open source, so it has no cost per user. Paid plugins do: their licenses come in user tiers. Every active user counts, including students (see [What counts as a user for a plugin license?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)). Invited students who haven't joined yet don't count.

## How do I install it for a class?

Start with [Installation types](/installation/installation-types/). Docker is the quickest way. Or ask your IT team for a small server.

Then set up email, so invitations reach your students (see [Email configuration](/installation/email-configuration/)).

## Can students sign in with their university account?

On your own server, yes. Two ways are built into Leantime, for the browser:

- **OpenID Connect,** for providers like Microsoft Entra ID or Google.
- **LDAP,** for a university directory.

See [Authentication](/installation/authentication-configuration/). Sign-in buttons, SAML and the phone app need the [Advanced Authentication](/plugins/advanced-authentication/) plugin.

On Leantime Cloud, ask us about sign-in with your university account. Use the chat at the bottom right of this page, or email [support@leantime.io](mailto:support@leantime.io).

## Which role does each person get?

Each person has one role for all of Leantime (see [Roles](/using-leantime/user-management/#roles)):

- **Co-instructors and TAs who set up projects:** Company Manager. They add people from a project's **Team** tab.
- **TAs who grade, and students who do the work:** Editor.
- **Students who only follow along:** Commenter or Read Only.

A student can have a different role on one project. They can be an Editor on their team's project and Read Only on the course. See [Can someone have a different role on one project?](/using-leantime/user-management/#can-someone-have-a-different-role-on-one-project)

## How do I add students?

Invite them one at a time. Administrators use **User Management**, and Company Managers use the project's **Team** tab (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)). Leantime has no import for a list of users.

For a whole class, give your AI assistant the roster:

```
Here's the roster for BIO 101. Invite each student as a Commenter
and add them to the project "BIO 101: Spring". Show me the list
first.
```

The assistant explains what an invitation means and waits for your yes. Then it invites each student with that role and adds them to the project. You can't give a role above your own. (Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0 or later.)

## What do I do each term?

Three steps get a course ready:

1. **Copy each course.** Pick the new start date, and the dates move with it (see [Plan a course from your syllabus](/ai/course-plan-from-syllabus/#reuse-the-course-next-term)).
2. **Take last term's students off the course's team.** Deactivate only the ones who no longer need Leantime at all. A deactivated user can't sign in anywhere. They don't count for plugin licenses (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)).
3. **Add the new class.**

## How do I keep it running?

On your own server:

- **Back it up** (see [Backup and restore](/installation/backup-restore/)).
- **Upgrade it** when a new version comes out (see [Upgrade guide](/installation/upgrade-guide/)).
- **Go through the security checklist** (see [Security checklist](/installation/security-checklist/)).

## Which plugins help?

All three are optional:

- **[Weekly Planner](/plugins/weekly-planner/):** students and staff plan their week across courses.
- **[Advanced Authentication](/plugins/advanced-authentication/):** sign-in buttons, SAML and the phone app on your own server.
- **[MCP Server](https://marketplace.leantime.io/product/mcp-server/):** the AI assistant steps, like building a course from the syllabus.

## Related

- [Plan a course from your syllabus](/ai/course-plan-from-syllabus/)
- [Turn your syllabus into a semester plan](/ai/syllabus-to-semester-plan/): for students
- [Organize research and academic work in Leantime](/getting-started/research/)
- [User management](/using-leantime/user-management/)
