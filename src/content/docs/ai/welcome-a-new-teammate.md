---
title: "Welcome a new teammate with your AI assistant"
description: "Ask your AI assistant to invite a new teammate to Leantime, add them to their projects and give them a first week of to-dos. You check it first."
head:
  - tag: title
    content: "Onboard a new teammate with AI in Leantime: invite and first week"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Company Manager role or higher"
  where:
    - "Your AI assistant"
    - "The Team tab in project settings"
  result: "Your new teammate invited, on their projects, with a first week of to-dos waiting for them"
---

You can welcome and onboard a new teammate with an AI assistant like Claude or ChatGPT. Someone starts on Monday. They need a Leantime account, a place on the right projects and a few first things to do. Ask once. The assistant invites them, adds them to the projects and writes their first week. They see it all when they sign in.

You need an AI assistant connected to Leantime (see [Connect your assistant](/ai/guides/#connect-your-assistant)). It needs Leantime Cloud, or Leantime 3.18 with MCP Server 2.2.0. To invite people and add them to projects, you also need the **Company Manager** role or higher.

## Step 1: Invite them

Say who they are and where they work:

```
Invite Rosa Diaz (rosa@example.com) to Leantime as an Editor.
Add her to the Website Redesign and Harbor Coffee projects.
```

**The assistant tells you what inviting means first.** It says how many active users you'll have once Rosa accepts. It says that plugins are licensed per user, so a plugin can turn off if you go over its licence. Its data is kept. Then it waits. Say yes, and Leantime emails Rosa an invitation to set her password.

- **Pick the role.** Editor is the usual role for someone who does the work. You can't give a role above your own. See [Roles](/using-leantime/user-management/#roles).
- **Already in Leantime?** Then there's nothing to invite. Ask the assistant to add them to the projects instead. If you try to invite them, the assistant still explains inviting first. After your yes, it tells you the email is already used.

## Step 2: Give them a first week

```
Add a first week for Rosa in Website Redesign. Assign each to-do
to her with a due date from Monday to Friday:
- Read the project brief
- Meet the team
- Look through the open to-dos and pick one to start with
- Join the Thursday check-in
Show me the list first and wait for my OK.
```

You can assign to-dos before Rosa accepts the invitation. They wait in her **My Work** when she signs in.

**Tip:** add a buddy. Say "add Sam as a collaborator on each one". Sam then sees Rosa's to-dos and can help her get started.

## Step 3: Check it in Leantime

Open the project's settings and go to the **Team** tab. Rosa is on the list. It says **Invited** under her name until she accepts. An Administrator can send the invitation again, or copy the link to send it another way. See [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)

## What can go wrong?

- **The invitation never arrives:** see [Not getting emails from Leantime](/using-leantime/missing-emails/). An Administrator can also copy the invitation link from User Management and send it to her.
- **The assistant can't invite people:** your role is below Company Manager. Ask an Administrator.
- **A to-do can't be assigned to her:** she isn't on that project's team yet. Once she has accepted the invitation, ask the assistant to add her. Before that, add her in the project's **Team** tab. Naming her projects in the invitation, as in Step 1, avoids this. See [Set up a project for someone else](/ai/project-for-someone-else/).

## Questions people ask

### Can my AI assistant invite people to Leantime?

Yes, on Leantime Cloud or Leantime 3.18 with MCP Server 2.2.0. It needs the Company Manager role or higher, like the invite screen. It tells you what inviting means before it sends anything.

### Does the new teammate get a notification for each to-do?

No. When the assistant adds several to-dos at once, the team gets one notice for all of them.

## Related

- [Set up a project for someone else](/ai/project-for-someone-else/)
- [User management](/using-leantime/user-management/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Use AI assistants and agents safely](/ai/use-ai-safely/)
