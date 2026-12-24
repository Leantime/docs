---
title: "Set up a new client and their first project"
description: "Set up a new client with your AI assistant: add the client, their first project, the milestones you agreed on and the first to-dos, in one chat."
head:
  - tag: title
    content: "Set up a new client with AI in Leantime: project and milestones"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "VERSION_TBD"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Administrator role or higher, to add the client"
  where:
    - "Your AI assistant"
    - "Company → All Clients, and the new project"
  result: "The client in Leantime with their first project, the milestones you agreed on, the first to-dos and your team on it"
---

You can set up a new client with an AI assistant like Claude in Leantime. You just signed the work. Now the client needs a place in Leantime: the client, a project, the stages you agreed on and the first to-dos. Tell the assistant what you agreed, in your own words. It sets it all up and shows you what it made.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime VERSION_TBD with the MCP Server plugin. On older versions, the assistant can't add a client. Add the client [by hand](/using-leantime/managing-clients/#how-do-i-add-a-client-in-leantime), then ask it for the rest.
:::

## How does it work?

| Step | You | The assistant |
| --- | --- | --- |
| 1 | Say who the client is and what you agreed | Adds the client and their project |
| 2 | Name the stages and dates | Adds a milestone for each |
| 3 | List the first steps | Adds the to-dos and your team |
| 4 | Check who can see the project | Nothing: you do this one in Leantime |

Adding a client needs the **Administrator** role or higher. Creating a project needs **Company Manager** or higher. Ask an administrator to add the client if you can't.

## Step 1: Add the client and their project

Paste what you agreed. A few lines are enough:

```
New client: Northwind Bakery, hello@northwindbakery.com,
northwindbakery.com. Add them as a client. Then make a project
"Northwind website" for them, from January 11 to March 5, with a
budget of 120 hours. Show me what you made.
```

The assistant adds the client and the project, and links the two. It tells you each one's ID.

- **A client with the same name already exists:** the assistant says so and adds nothing. Names count as the same whatever the capitals. Ask it to use the client that's there.
- **A client that doesn't exist:** the assistant can't link a project to a client ID that no client has. It tells you.

## Step 2: Add the stages you agreed on

Milestones are the stages both sides can see, like "Design approved" and "Site live":

```
Add two milestones to "Northwind website": "Design approved" from
January 11 to January 29, and "Site live" from February 1 to March 5.
```

## Step 3: Add the first to-dos and your team

```
Add the first to-dos under "Design approved": "Kickoff call",
"Collect brand files" and "First homepage draft". Assign them to
Priya. Add Priya and Sam to the project's team.
```

The assistant adds the to-dos under the milestone and puts Priya and Sam on the team. For more on this step, see [Set up a project for someone else](/ai/project-for-someone-else/).

## Step 4: Check who can see the project

Do this one in Leantime. Open the project's settings and check **Who can access this project?** A new project starts with **Only the users I choose under 'Team'**. That keeps it to your team.

Want the client's people to follow along? Choose **Everyone assigned to this client**. Then add their people to the client with the **Commenter** or **Read Only** role. See [How do I let a client see only their own projects in Leantime?](/using-leantime/managing-clients/#how-do-i-let-a-client-see-only-their-own-projects-in-leantime)

Never choose **Everyone in this organization** for client work. Every client's people would see it.

## What can go wrong?

- **Leantime refuses to add the client:** your role can't add clients. Ask an administrator to add the client, or to do Step 1.
- **The project has no client:** the assistant left the client out. Ask it to set the client on the project. Or pick the client in the project's settings.
- **The dates are off by a day:** check them in Leantime. Ask the assistant to fix them if they moved.

## Questions people ask

### Can the assistant add a client in Leantime?

Yes, from Leantime VERSION_TBD. It adds the client's name, and the email, phone and website if you give them. It needs your role to be Administrator or higher. It won't add a second client with the same name.

### Can the assistant decide who sees the project?

No. A new project starts visible only to its team. You change who can see it in the project's settings.

### How should I set up clients in Leantime?

One client per customer, with a project for each piece of work. See [How should an agency or MSP set up Leantime?](/getting-started/client-work/#how-should-an-agency-or-msp-set-up-leantime)

## Related

- [Organize client work: MSPs, agencies and consultancies](/getting-started/client-work/)
- [Clients](/using-leantime/managing-clients/)
- [Set up a project for someone else](/ai/project-for-someone-else/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/)
