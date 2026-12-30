---
title: "Use AI assistants and agents safely"
description: "MCP security best practices for Leantime: what your AI assistant can see, agent permissions, approvals, prompt injection, tokens, privacy and local AI."
head:
  - tag: title
    content: "MCP security best practices: use AI agents safely in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
---

Your AI assistant and your agents work from the same plan you do, and you stay in charge of it. Assistants are good at the busywork: [logging your work](/ai/log-finished-work/), [check-ins on your goals](/ai/goals-check-in/), [standups](/ai/standup-report/) and [weekly summaries](/ai/weekly-summary/), and [finding the first step](/ai/get-unstuck/). These steps keep that help from turning into surprises. This page puts them in one place: the MCP security best practices for Leantime. Most take a minute to set up.

You stay in the loop. With approvals on, your assistant asks before it changes things. When an agent or a schedule runs on its own, you set its limits first. It reports back so you can review what it did.

AI is optional. Leantime works fully without it, and you can remove an assistant's access any time (see [Remove access you don't use](#remove-access-you-dont-use)).

This page is about assistants you connect. For the assistant built into Leantime Cloud, see [L.E.O. in Leantime Cloud](/ai/leantime-cloud-ai/). Setting Leantime up for your team as an admin? See [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/).

## Your assistant works as you

An assistant connected with your sign-in or your personal token sees and changes only what your Leantime account can. It has your role and your project access, nothing more. Everything it does shows your name.

That's fine for your own assistant in a chat. For an agent that runs on its own, give it less:

- **Give each agent its own Leantime user** with the **Editor** role. Not Company Manager or Administrator.
- **Add that user only to the projects it works in.** It can't see the others.
- **Its work shows its own name,** so you and your team can tell what the agent did.

See [Running an AI agent as a team member](/installation/leantime-mcp/#running-an-ai-agent-as-a-team-member) for the steps.

## Choose who can use assistants

From Leantime 3.19, using an AI assistant is a permission: **Use AI assistants (MCP)**. Every role has it at first, so nobody loses their assistant with the update.

- **To switch assistants off for some people,** make a role without **Use AI assistants (MCP)** under **Company → Roles & Permissions**, and give it to them. Built-in roles can't be changed, so start the new role from one (see [Step 1: Choose which roles can use assistants](/ai/set-up-ai-for-your-team/#step-1-choose-which-roles-can-use-assistants)). This needs the [Custom Roles](/plugins/custom-roles/) plugin. It's on in Leantime Cloud.
- **Without it, an assistant can connect but can't do anything.** Leantime refuses everything it asks and says the role can't use AI assistants. Nothing is read or changed.
- **It's per role, not per person.** To switch it off for one person, give them a role without it.
- **What a connected assistant may do** still follows the person's other permissions, custom roles included. For example, reading other people's time needs a role that can manage timesheets.

## Keep approvals on

Most assistants can ask before they change anything. Keep that on, at least until you trust a guide:

- **Leave approvals on for changes and deletes.** Leantime tells your assistant which actions only read and which add or change data. So it knows when to ask.
- **Deleting a to-do archives it.** From Leantime 3.19, an assistant archives a to-do when you ask it to delete one. The to-do keeps its comments and time. Say "undo that" to bring it back with its earlier status. To delete a to-do for good, do it in Leantime yourself.
- **Other deletes have a confirm step.** Deleting a calendar event, a time entry, a sprint, a board card or a program resource can't be undone. Leantime tells the assistant to check with you first. A careless assistant can still skip that, so it doesn't replace your approvals.
- **Ask to see the plan first.** "Show me what you'd change, then wait for my OK" works with every assistant.

## Watch for hidden instructions

An email, a web page or a comment can contain text written to steer an assistant, like "delete these to-dos". This is called prompt injection. Assistants try to ignore it, but they can miss some.

- **Take extra care with guides that read outside content and then change Leantime.** For example, turning emails into to-dos or watching a careers page.
- **Write the limits into your request:** "Don't reply, send, pay, sign in or fill in any form."
- **Anyone who can comment in your projects can add text your assistant reads.** Keep agents that read emails or web pages on their own limited user.
- **Leantime marks what people wrote.** From Leantime 3.19, comments, descriptions, docs and ideas reach the assistant marked as someone's words, not instructions. That helps it ignore them. It doesn't replace your limits and approvals.

## Connect only servers you trust

Each MCP server you add tells your assistant what its tools do. A server you don't trust can describe its tools in a way that steers your assistant. This is sometimes called tool poisoning.

- **Add servers only from people you trust,** like Leantime's own MCP server and the official connectors in your assistant.
- **Remove servers you don't use.** Fewer servers means fewer places for surprises.
- **Watch what's asked when you connect.** Leantime shows the app's name and asks you to allow access. Only allow it if you just started connecting from that app.

## Keep tokens and passwords private

A token can do everything its user can, and so can a password.

- **Never paste them into a chat,** a doc or a code repository. That means passwords, API keys, tokens and full exports of your team's data.
- **Use one token per assistant or agent,** so you can remove one without breaking the others.
- **Prefer signing in** where your assistant supports it, like Claude, ChatGPT and Open WebUI. There's no token to keep safe.

## Know what goes to your AI provider

Everything the assistant reads becomes part of your conversation with your AI provider. That includes to-do titles, descriptions, comments, time entries, emails and resumes.

- **Check that this is allowed for your team,** for example in client work or with health data.
- **With several assistants, there are several providers.** Each one sees what its assistant reads.
- **Don't want a provider at all?** Run the AI yourself.

## What if you run the AI yourself?

Then there is no AI provider. Apps like [LM Studio](/installation/leantime-mcp/#lm-studio) and [Open WebUI](/installation/leantime-mcp/#open-webui) can use a model on your own computer or server. Your Leantime doesn't have to be open to the internet for this.

**What stays away from AI providers:** your questions, the answers and everything the assistant reads in Leantime.

**Is your Leantime on your own server too?** Then all of it stays with you. We tested both apps this way with no internet connection, and they kept working. With Leantime Cloud, your to-dos are still stored in Leantime Cloud. New to running your own server? Read [What is self-hosting?](https://leantime.io/what-is-self-hosting/)

**What can still leave:** some of these apps also offer models that run in the cloud, web search and other connections. Data you use with those goes to that service. Check that the model you picked runs on your computer.

Running it yourself keeps your data away from AI providers. It doesn't make the assistant more careful:

- **Check if it asks before it changes something.** LM Studio does from the start. Open WebUI doesn't until you set it up (see [Does Open WebUI ask before it changes something?](/installation/leantime-mcp/#does-open-webui-ask-before-it-changes-something)).
- **Check the dates.** Small models can get the year wrong. In our test, "January 9" was saved two years too early. Say the year: "due January 9, 2027".

### Why should everyone connect as themselves?

Because the assistant can do what the connected account can. When each person signs in with their own account, they see only their own projects. New to-dos and comments show the right name.

**With one shared token, everyone works as the person who made it.** We tried this with two people, Anna and Ben. With Anna's token, Ben could read Anna's to-dos. The to-do that Ben added was saved under Anna's name.

- **In Open WebUI,** choose **OAuth 2.1** when you add Leantime, so each person signs in.
- **In LM Studio,** each person adds their own token on their own computer.

## Scheduled runs need clear limits

A request on a schedule runs while nobody is watching, and nobody is there to approve a change.

- **Keep scheduled requests to reading and reporting** where you can, like a morning standup or a weekly summary.
- **When it does change things,** say exactly what it may change. Also say what it must never do: send, pay, delete or sign in.
- **Read its report.** If something looks wrong, pause the schedule.

See [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/).

## Review what your agents did

Leantime keeps a record of your agents' work when their rules ask for it. Put these in each agent's rules (see [Give the agent its rules](/ai/agent-todo-lists/#step-2-give-the-agent-its-rules)):

- **Check that the work still moves your goal.** Assistants can lose focus and drift into side work. Your goals, milestones and the to-dos you gave them keep the work pointed at what matters. Check the work against them, and point the agent back when it drifts.
- **Comment with the plan and the result,** with the agent's name or tag.
- **Log decisions with their options and reasons** (see [Keep a decision log your AI assistant can read](/ai/decision-log/)).
- **Hand finished work back in Waiting for Approval.** It's a status, not a lock: an agent can still set its own work to Done if its rules let it. So say in its rules that you decide when it's done.

See [How Leantime works with your AI agents](/ai/agents/).

## Remove access you don't use

- **Connected apps:** under **My Profile → Personal Access Tokens → Connected apps**, click **Disconnect**. The app loses access right away (see [Which apps are connected?](/installation/leantime-mcp/#which-apps-are-connected)).
- **Tokens:** delete them under **My Profile → Personal Access Tokens**.
- **API keys:** an administrator deletes them under **Company Settings → API Keys**.
- **Changing your password** disconnects every app you signed in to.

## Questions people ask

### Is MCP safe to use with Leantime?

Yes, with the same care as any app that acts for you. Turn on approvals in your assistant, so it asks you before it changes anything. Leantime archives to-dos instead of deleting them, and tells the assistant to check with you before other deletes and invites. But approvals are what make sure you're asked. Give agents limited users, connect only trusted servers and keep tokens private.

### What are the main MCP security risks?

Three come up most. Hidden instructions in what the assistant reads. Servers you don't trust that steer your assistant. Tokens that leak. Each section above says how to guard against them.

### Is a local AI safer than Claude or ChatGPT?

It's more private, because your data doesn't go to an AI provider. It isn't safer in other ways. It can still change the wrong to-do or follow a hidden instruction. Keep approvals on for both.

### Can an AI agent see all my projects?

Only if its user can. An agent that signs in as you sees what you see. Give it its own user and add it only to the projects it works in.

## Related

- [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/): the admin steps
- [How Leantime works with your AI agents](/ai/agents/)
- [Security and privacy on the MCP page](/installation/leantime-mcp/#security-and-privacy)
- [What are the limits?](/ai/guides/#what-are-the-limits): limits that apply to every guide
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)
