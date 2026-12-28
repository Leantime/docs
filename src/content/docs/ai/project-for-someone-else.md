---
title: "Set up a project for someone else"
description: "Have Claude or ChatGPT create a Leantime project, add a teammate to its team and assign them their first tasks, in one request you check first."
head:
  - tag: title
    content: "Set up a project for a teammate with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
---

You can have your AI assistant set up the work for a teammate: create the project, add them to its team, and hand them the to-dos. They're told about the project and each to-do. They can start right away.

You need an AI assistant connected to Leantime (see [Connect your assistant](/ai/guides/#connect-your-assistant)). To create projects and change a project's team, you also need the **Company Manager** role or higher.

## What to ask

```
Create a project called "Customer Service". Add Sam to its team.
Then add to-dos for these three requests, assign them to Sam with
due dates, and add me as a collaborator on each so I can follow along.
Show me everything before you create it.

[paste the requests, or say which emails to use]
```

The assistant creates the project and the to-dos. Sam is told once for being added to the project. On Leantime Cloud or Leantime 3.18, Sam gets one notice for all the new to-dos.

**Add people to the team first.** Leantime won't assign a to-do to someone who can't see the project. The assistant gets a message like "Sam can't see the Customer Service project because they aren't on its team. Add them to the team first, or pick someone who is on it." and tells you. The exceptions are people who can see the project without being on its team: Administrators and Owners, everyone when the project is open to **Everyone in this organization**, and people of the project's client when it's open to **Everyone assigned to this client**. A project only shows in someone's [Project Hub](/using-leantime/managing-projects/#whats-on-the-project-hub) once they're on its team. This applies to Owners and Administrators too, even though they can open every project.

## Add or remove people from a project's team

The assistant can change a project's team. This works on Leantime Cloud. On your own server, it needs Leantime 3.16.0 or later with MCP Server plugin 2.1.0 or later. For example:

- "Add Sam and Priya to the Customer Service project."
- "Who's on the Website team? Remove Alex, who moved to another team."

Changing a team needs the **Company Manager** role or higher, the same as on the project's **Team** tab. People you add are told in their Leantime inbox, in their email digest if they get emails, and on their phone if they use the [mobile app](/using-leantime/mobile-app/). Nobody is told when you add yourself.

On older versions, add people on the project's **Team** tab (see [Projects](/using-leantime/managing-projects/)), then ask the assistant to assign the to-dos.

Someone who isn't in Leantime yet? The assistant can invite them too. See [Welcome a new teammate with your AI assistant](/ai/welcome-a-new-teammate/).

## Related

- [AI guides for Leantime](/ai/guides/): more guides
- [Use Leantime from your AI assistant: start a new project in one message](/ai/use-leantime-from-your-ai-assistant/#start-a-new-project-in-one-message)
- [Set up a new client and their first project](/ai/new-client-project/)
- [Projects](/using-leantime/managing-projects/)
- [Notifications](/using-leantime/notifications/)
- [Welcome a new teammate with your AI assistant](/ai/welcome-a-new-teammate/)
