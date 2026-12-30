---
title: "Set up AI assistants safely for your team"
description: "An admin guide to AI assistants in Leantime: choose which roles can use them, give agents their own users, check project access and remove old access."
head:
  - tag: title
    content: "Set up AI assistants for your team in Leantime: admin guide"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "The Administrator or Owner role"
    - "The Custom Roles plugin, to switch assistants off for a role. It's on in Leantime Cloud"
  where:
    - "Company → Roles & Permissions"
    - "Company → User Management"
    - "Each project's settings"
    - "Company Settings → API Keys"
  result: "Assistants only for the roles you choose, each agent on its own limited user, and access you can check and remove"
---

You run Leantime for your team, and people want to connect their AI assistants. This admin guide sets that up so the help comes without surprises. You choose who can use an assistant. You decide what each agent can reach. And you know how to take access away.

Every step happens in Leantime. None of them needs an assistant. AI is optional: you can also switch it off for everyone.

:::note[Which version?]
Step 1 needs Leantime Cloud, or Leantime 3.19 with the [Custom Roles](/plugins/custom-roles/) plugin and MCP Server plugin 2.3.0 or later. With an older MCP Server, the setting shows but doesn't stop anyone's assistant. The other steps work on Leantime Cloud. On your own server, they need 3.13 or later with the MCP Server plugin.
:::

## How does it work?

| Step | You | Where |
| --- | --- | --- |
| 1 | Choose which roles can use assistants | Company → Roles & Permissions |
| 2 | Give each agent its own user | Company → User Management |
| 3 | Check who can see each project | Each project's settings |
| 4 | Share the rules with your team | [Use AI assistants and agents safely](/ai/use-ai-safely/) |
| 5 | Check and remove access | My Profile, Company Settings and User Management |

An assistant always works as the person who connected it. It has their role and their projects, nothing more. So most of this guide is about roles and project access.

## Step 1: Choose which roles can use assistants

From Leantime 3.19, using an AI assistant is a permission: **Use AI assistants (MCP)**. Every role has it at first, so nobody loses their assistant with the update.

The built-in roles can't be changed. To switch assistants off for some people, make a role without the permission and give it to them:

1. **Open Company → Roles & Permissions** and click **New role**.
2. **Name it** and pick the built-in role to start from, like **Editor**. Click **Create role**.
3. **Under Whole company, clear Use AI assistants (MCP).** Click **Save permissions**.
4. **Give the role to the people** who shouldn't use an assistant (see [How do I give a role to someone?](/using-leantime/custom-roles/#how-do-i-give-a-role-to-someone)).

Who might not need it:

- **Clients and guests** who only follow along.
- **People who work with private data** that shouldn't go to an AI provider, like health records or a client's files. They could use an AI you run yourself instead (see [What if you run the AI yourself?](/ai/use-ai-safely/#what-if-you-run-the-ai-yourself)).

Without the permission, an assistant can still connect. But Leantime refuses everything it asks and says the role can't use AI assistants. Nothing is read or changed.

## Step 2: Give each agent its own user

An agent that runs on its own shouldn't use a person's account. Give it a user of its own:

1. **Add a user for the agent** under **Company → User Management**. Give it a name like "Docs agent" and its own email (see [How do I add someone to Leantime?](/using-leantime/user-management/#how-do-i-add-someone-to-leantime)).
2. **Give it the Editor role.** Not Company Manager or Administrator: Administrators can open every project.
3. **Add it only to the projects it works in** (see [How do I add someone to a project?](/using-leantime/user-management/#how-do-i-add-someone-to-a-project)).
4. **Connect the agent as that user.** Sign in as the agent once and create a token for it. Give the agent that token (see [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member)).

Everything the agent does then shows its own name. You and your team can tell its work from yours.

**For a shared automation,** create an API key instead. You find them under **Company Settings → API Keys**. Choose its role when you create it, like **Editor**. It works as its own API user (see [API key (for shared automations)](/installation/leantime-mcp/#api-key-for-shared-automations)).

## Step 3: Check who can see each project

An assistant sees every project its person can open. So the project settings decide what it can read.

Open each project's settings and check **Who can access this project?**

- **Only the users I choose under 'Team'** keeps it to the team. New projects start here.
- **Everyone assigned to this client** also lets in the client's people.
- **Everyone in this workspace** lets in everyone with a Leantime account, and their assistants.

Keep client work and private projects off **Everyone in this workspace** (see [Who can see a project?](/using-leantime/user-management/#who-can-see-a-project)).

## Step 4: Share the rules with your team

Send your team [Use AI assistants and agents safely](/ai/use-ai-safely/). The short version:

- **Keep approvals on** in the assistant, so it asks before it changes things.
- **Never paste a token or password into a chat.**
- **Connect only servers you trust.**
- **Know what goes to your AI provider.** Everything the assistant reads becomes part of the chat.

Add your own rules too, like which clients' data may go to an AI provider.

## Step 5: Check and remove access

Look over access every few months, and whenever someone leaves:

- **Someone leaves:** deactivate their user (see [How do I deactivate or delete someone?](/using-leantime/user-management/#how-do-i-deactivate-or-delete-someone)). Their sign-in, their tokens and the apps they connected stop working on the next request.
- **An agent is no longer used:** deactivate its user. Its token stops working too.
- **API keys:** delete the ones nobody uses under **Company Settings → API Keys**.
- **Each person's own apps and tokens:** they're under **My Profile → Personal Access Tokens**. Ask your team to remove what they don't use (see [Which apps are connected?](/installation/leantime-mcp/#which-apps-are-connected)).
- **What agents did:** their work shows their names. Read their comments on the to-dos they worked on (see [Review what your agents did](/ai/use-ai-safely/#review-what-your-agents-did)).

## On your own server

Self-hosted Leantime has a few more switches:

- **The MCP server is a plugin.** Without the MCP Server plugin, nobody can connect an assistant (see [Step 1: Install the plugin](/installation/leantime-mcp/#step-1-install-the-plugin-self-hosted-only)).
- **Switch off sign-in from apps** with `LEAN_OAUTH_ENABLED=false`. Tokens keep working.
- **Set how many requests an assistant can make** with `LEAN_RATELIMIT_MCP`. It's 300 a minute per user and IP address by default.

See [Settings for administrators](/installation/leantime-mcp/#settings-for-administrators) for all of them.

## What can go wrong?

- **There's no Roles & Permissions page:** the Custom Roles plugin isn't on. Install it, or ask your Leantime admin.
- **You can't clear the permission:** you opened a built-in role. Make a new role from it (step 1).
- **Someone's assistant says their role can't use AI assistants:** their role doesn't have the permission. Give them a role that has it, if they should.
- **An agent sees projects it shouldn't:** check its role first. Administrators see every project. Then check each project's **Who can access this project?**

## Questions people ask

### Can I switch off AI assistants for my whole team?

Yes. Make a role without **Use AI assistants (MCP)** from each role your team uses, and give those roles to everyone. On your own server, you can also leave the MCP Server plugin off.

### Can an admin see which apps someone connected?

No. Each person sees only their own, under **My Profile → Personal Access Tokens**. To end all of someone's access at once, deactivate their user. Their tokens and connected apps stop working too.

### Does switching off the permission delete anything?

No. It only stops assistants from reading or changing anything for people with that role. Their work in Leantime stays.

## Related

- [Use AI assistants and agents safely](/ai/use-ai-safely/)
- [Custom roles](/using-leantime/custom-roles/)
- [User management](/using-leantime/user-management/)
- [How Leantime works with your AI agents](/ai/agents/)
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
- [MCP server: connect AI assistants to Leantime](/installation/leantime-mcp/)
