# AI in Leantime Cloud (L.E.O.)

Leantime Cloud has an AI assistant built in, called **L.E.O.** It works inside Leantime, with your projects and your permissions: you can ask it questions, have it sort your to-dos, break a to-do into steps, or help you write.

L.E.O. is only in Leantime Cloud. If you host Leantime yourself, or you'd rather use the AI assistant you already have, connect it through the [MCP server](installation/leantime-mcp.md) instead.

## Which should I use: L.E.O. or my own assistant?

| If you… | Use |
| --- | --- |
| Want help right where you work, with nothing to set up | **L.E.O.** (Leantime Cloud) |
| Already use Claude, ChatGPT, Cursor or GitHub Copilot every day, and want it to see and update your Leantime work | **Your own assistant**, through the [MCP server](installation/leantime-mcp.md) |
| Host Leantime yourself | **Your own assistant**, through the [MCP server](installation/leantime-mcp.md) |

You can use both. They do similar things: both can find your to-dos, create and change them, log time and write updates, and both act with your permissions only.

## How do I ask L.E.O. something?

1. **Click the L.E.O. button** at the bottom right of any page, or **L.E.O.** in the menu. The chat opens on the right; the expand button makes it full screen.
2. **Ask in your own words.** For example:
   - "What should I focus on today?"
   - "Create a to-do in the Website project to review the homepage copy, due Friday."
   - "Which milestones in the Eastside pantry project are due this month?"
   - "Log 2 hours on #456 for yesterday."

L.E.O. can find and change to-dos, milestones and goals, plan your day on your calendar, log time and post project status updates. It only sees the projects you can see.

L.E.O. is told to check with you before it changes anything, but it doesn't always. Read what it says it will do, and say "show me first" for bigger changes.

## How do I let L.E.O. sort my to-dos?

On your [My Work dashboard](using-leantime/my-work-dashboard.md):

1. **Click the magic wand** at the top of the **My ToDos** widget, next to the group button.
2. **Switch on Let L.E.O. prioritize tasks.**
3. **Pick a Prioritization Mode:**
   - **Reprioritize:** sorts all your to-dos.
   - **Top 3 Focus:** shows only the three to work on first.

L.E.O. looks at due dates, priority and the size of each to-do, and mixes small to-dos with a bigger one so it's easier to get started. Next to each to-do, the info button explains why it's where it is.

### How does L.E.O. decide the order?

L.E.O. sorts for two things at once: that you stay motivated, and that your projects, goals and milestones get done on time. It weighs:

- **What keeps you going:** how much a to-do matters for the project, how interesting it is, how much say you have in how to do it, and how much energy it needs right now.
- **What's around it:** how much work it is, deadlines and the people waiting on it, and how it moves a goal or milestone forward, because seeing progress helps you keep going.

It also uses three well-known ways to prioritize:

- **The Pareto principle:** find the few to-dos (about 20%) that get most of the work done (about 80%), and do those first.
- **The Goldilocks rule:** aim for work that's the right size, neither too big to start nor too small to matter.
- **Task pairing:** pair one bigger to-do with one or two smaller ones, so you get a quick win before the hard part.

It also takes into account what it remembers about how you work and the preferences you've told it.

The order is worked out once a day. To work it out again, for example after you've added to-dos, click **Reprioritize my Tasks** in the same menu. While L.E.O. sorts your list, you can't drag to-dos or group them yourself; switch it off to get your own order back.

## How do I break a to-do into steps?

Open the to-do and click **Break Down Task**, in the subtasks area or under **AI Tools** in the to-do's ⋮ menu. L.E.O. adds subtasks right away, each with an effort, planned hours and a priority. Delete any you don't need.

## How do I get help writing?

In any editor, like a to-do's description or a doc, click **AI Tools** in the toolbar, or type `/ai`. Paste or type your text, choose what you'd like, and L.E.O. writes it:

- **Summarize**, **Proofread**
- **Rewrite to be friendlier**, **Rewrite to be more professional**
- **Structure Meeting Notes**, **Extract Action Items**
- **Brainstorm Solutions**, **Create Implementation Intention**
- **Write a blog post about**

## Which AI does L.E.O. use?

L.E.O. runs on Anthropic's Claude models, through Amazon Bedrock. Your workspace's data isn't used to train these models.

The AI features are optional. If your organization doesn't want them, email [support@leantime.io](mailto:support@leantime.io) to have them removed from your workspace. For more on how Leantime Cloud handles your data, see [Security and privacy on Leantime Cloud](using-leantime/cloud-security.md).

## What does it cost?

L.E.O. uses AI credits from your Leantime Cloud plan. Chatting, sorting, breaking down and writing each use some. If you run out, L.E.O. tells you; the workspace's Owner can buy more credits or change your plan (see [What are AI credits?](using-leantime/cloud-billing.md#what-are-ai-credits)).

## Related

- [MCP server: connect your own AI assistant](installation/leantime-mcp.md)
- [Use Leantime from your AI assistant](ai/use-leantime-from-your-ai-assistant.md)
- [AI with Leantime](ai/README.md)
- [My Work Dashboard](using-leantime/my-work-dashboard.md)
