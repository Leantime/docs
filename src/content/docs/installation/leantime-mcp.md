---
title: "MCP server: connect AI assistants to Leantime"
description: "Connect Claude, ChatGPT or a local AI like LM Studio to Leantime. Turn notes and emails into to-dos, log time and get reports. It takes about 10 minutes."
head:
  - tag: title
    content: "Project Management MCP Server: Connect Claude to Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
glance:
  minutes: 10
  level: "Some experience"
  needs:
    - "Leantime Cloud, or self-hosted Leantime 3.13 or later with a license for the [MCP Server](https://marketplace.leantime.io/product/mcp-server/) plugin (3.16 or later to connect Claude, ChatGPT or Open WebUI by signing in)"
    - "An AI assistant that connects to remote MCP servers: Claude, ChatGPT, Claude Code, Cursor, VS Code, Windsurf or Codex. Or one you run yourself, like LM Studio or Open WebUI"
  where:
    - "Leantime, under **Company → Plugins** (self-hosted only), to install the plugin"
    - "Your AI assistant's connector or MCP settings"
    - "Leantime, under **My Profile → Personal Access Tokens**, for assistants that use a token"
  result: "An AI assistant that lists your Leantime projects and can find and update to-dos, log time and more, with your permissions."
checked: "3.18"
---

Leantime is open source project management for non-project managers. Its MCP Server lets AI assistants such as Claude, ChatGPT, Cursor, VS Code Copilot, Windsurf and Codex work directly in your Leantime. Instead of copying to-do lists into a chat, you ask the assistant. It reads and updates your to-dos, projects and time tracking for you:

- "Here's my plan. Set it up as a project: a milestone for each phase and the to-dos under each one."
- "What's due for me this week, and what's overdue?"
- "Create these five tasks in the Website project and put them in the Launch milestone."
- "Log 2 hours to task #456 for yesterday."
- "Write a status update for the Acme project from what was completed this week."

The assistant only sees and changes what **your** Leantime account can see and change. It works the same way the Leantime app does, with the same project access and role.

It works for agents too. Several AI agents can share your projects. Each gets its own to-dos and hands its work back to you. See [How Leantime works with your AI agents](/ai/agents/).

This page is the setup. For what to ask once you're connected, see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/).

On your own server? [Get the MCP Server plugin in the Leantime Marketplace](https://marketplace.leantime.io/product/mcp-server/). It's already on in Leantime Cloud.

**On this page**

1. [What is the Leantime MCP server?](#what-is-the-leantime-mcp-server)
2. [Before you start](#before-you-start)
3. [Step 1: Install the plugin (self-hosted only)](#step-1-install-the-plugin-self-hosted-only)
4. [Step 2: Create a token](#step-2-create-a-token)
5. [Step 3: Connect your AI assistant](#step-3-connect-your-ai-assistant)
6. [Step 4: Check the connection](#step-4-check-the-connection)
7. [What the assistant can do](#what-the-assistant-can-do)
8. [Getting good results](#getting-good-results)
9. [Running an AI agent as a team member](#running-an-ai-agent-as-a-team-member)
10. [Security and privacy](#security-and-privacy)
11. [Settings for administrators](#settings-for-administrators)
12. [Troubleshooting](#troubleshooting)
13. [FAQ](#faq)

## What is the Leantime MCP server?

[MCP (Model Context Protocol)](https://modelcontextprotocol.io/) is an open standard that lets AI assistants call tools in other applications. Leantime's MCP server is a single web address on your Leantime:

```
https://your-leantime-url/mcp
```

Your AI assistant connects to that address in one of two ways:

- **Sign in (Claude, ChatGPT and Open WebUI):** you add the address in the assistant, sign in to Leantime and click **Allow access**. Nothing to copy.
- **Token (Cursor, VS Code, Windsurf, Codex, LM Studio and others):** you create a token in Leantime and add it to the assistant's settings. The assistant sends it with every request.

Either way, Leantime works out which user is connecting and runs each request as that user. Nothing is installed on your computer apart from the assistant itself.

When you ask a question, the assistant decides which Leantime tools to call (for example `findTasks`, then `editTask`). It shows you what it is doing and answers from the results.

## Before you start

You need:

| Detail | Leantime Cloud | Self-hosted |
|---|---|---|
| Leantime version | Always current | **3.13 or later** (MCP Server plugin 2.x). Signing in from Claude, ChatGPT and Open WebUI needs **3.16 or later**. |
| MCP Server plugin | Included, nothing to install | Install from the [Marketplace](https://marketplace.leantime.io/product/mcp-server/) |
| HTTPS | Included | Required for Claude and ChatGPT, and strongly recommended for everything else. |
| Reachable from the internet | Included | Needed for Claude and ChatGPT: they connect from their own servers, not from your computer. Claude also needs the standard HTTPS port. An address with a port, like `https://pm.example.com:8443`, doesn't connect. |

And an AI assistant that can connect to a remote MCP server. Claude, ChatGPT and Open WebUI connect by signing in. Most other apps use a token.

| Assistant | How it connects | Notes |
|---|---|---|
| Claude (claude.ai, Claude Desktop, phone apps) | Sign in | Add it once on the web or in Claude Desktop, and it works in the phone apps too |
| ChatGPT | Sign in | Depends on your ChatGPT plan. On work plans, an admin may have to allow it |
| Claude Code | Sign in or token | Built in |
| Cursor | Token | Built in |
| VS Code (GitHub Copilot agent mode) | Token | Built in |
| Windsurf | Token | Built in |
| OpenAI Codex CLI | Token | Built in |
| CoChat | Token | Has its own Leantime integration |
| [Automatio](#automatio) | Token | Runs in your browser |
| [LM Studio](#lm-studio) | Token | Runs the AI on your own computer |
| [Open WebUI](#open-webui) | Sign in | Runs on your own computer or server. Works with a local AI, like one in Ollama |

> Your Leantime data goes to the AI provider you use (Anthropic, OpenAI, Cursor, …) as part of the conversation. Check that this is allowed for your organization before connecting. With an AI you run yourself, there is no AI provider (see [What if you run the AI yourself?](/ai/use-ai-safely/#what-if-you-run-the-ai-yourself)).

## Step 1: Install the plugin (self-hosted only)

Skip this step on Leantime Cloud.

1. In Leantime, open **Company** and choose **Plugins** under **Administration** (you need to be an Owner or Administrator).
2. On the **Store** tab, click **Learn More** on **MCP Server**. Click **Get it in the store** to buy a license.
3. On the **Manage** tab, paste the license key next to MCP Server and click **Install**.
4. When it's installed, click **Turn on** in its row.

On Leantime 3.18 or older, the page is **Leantime Apps**. Install from **Explore Apps**, then click **Enable** on **My Apps** (see [Install and configure plugins](/installation/plugin-installation/#on-leantime-318-or-older)).

The server is now live at `https://your-leantime-url/mcp`. If Leantime is installed in a subfolder, include it: `https://example.com/leantime/mcp`.

## Step 2: Create a token

Connecting Claude, ChatGPT or Open WebUI by signing in? Skip this step and go to [Step 3](#step-3-connect-your-ai-assistant).

The MCP server takes two kinds of secrets: a personal access token and an API key. They're easy to mix up, and one doesn't work in place of the other. **For your own assistant, use a personal access token.**

| | Personal access token | API key |
| --- | --- | --- |
| **Use it for** | Your own assistant | A shared automation |
| **Acts as** | You | Its own API user |
| **Where you create it** | **My Profile → Personal Access Tokens** | **Company Settings → API Keys** |
| **Who can create it** | Everyone | Administrators and Owners |
| **What it looks like** | 40 random letters and numbers | Starts with `lt_` |
| **Header** | `Authorization: Bearer YOUR_TOKEN` | `x-api-key: lt_...` |

**Does your app ask for an "API key"?** Try a personal access token there first. Many apps use that name for any secret and send it as `Authorization: Bearer`. A Leantime API key doesn't work that way. If the app lets you choose the header, use the one in the table.

### Personal Access Token (recommended)

A personal token acts as **you**: "my tasks", "log time for me" and "assign it to me" all mean your account. The assistant sees exactly the projects you can see.

1. Click your avatar and open **My Profile**.
2. Open the **Personal Access Tokens** tab.
3. Click **Create Token** and give it a name you'll recognize later, such as "Claude Code – laptop".
4. Copy the token. **It is only shown once.**

The assistant sends it as a header:

```
Authorization: Bearer YOUR_TOKEN
```

Good to know:

- A token has the **full access of your account**. It does not expire. Anyone who has it can do in Leantime whatever you can do.
- Create **one token per assistant or device**. Then you can revoke one without breaking the others.
- Revoke a token any time from the same tab. The assistant stops working immediately.
- Tokens are not affected by two-factor authentication or single sign-on (SSO). If you sign in with Google, Microsoft, OIDC or LDAP, you can still create a token.

### API key (for shared automations)

API keys are service accounts created by an Owner or Administrator under **Company Settings → API Keys**. They act as that API user, not as a person. "My tasks" then means the API user's tasks, which is usually nothing. Use them for team-wide automations, not for your own assistant.

```
x-api-key: lt_yourkeyname_yoursecret
```

## Step 3: Connect your AI assistant

In every example, replace `https://your-leantime-url` with your Leantime address and `YOUR_TOKEN` with the token from Step 2. To use an API key, replace the `Authorization` header with `"x-api-key": "lt_..."`.

### Claude (claude.ai, Claude Desktop and the phone apps)

> These steps follow Claude's help pages from November 2026. Claude's menus can change. The Leantime side (signing in, **Allow access**, **Connected apps**) was tested.

1. In Claude on the web, open **Customize → Connectors**, click **+ Add** and choose **Add custom connector**.
2. Name it "Leantime", enter `https://your-leantime-url/mcp`, and click **Continue**.
3. Choose how Claude signs in. Claude may have chosen these already and marked them **Detected**:
   - **Authentication:** **Sign in now**.
   - **OAuth client:** **Register automatically**. Leantime doesn't support **Use Claude's published identity** yet, even though Claude recommends it.
4. Click **Add**. Leantime opens: sign in as usual (with two-factor or single sign-on if you use them).
5. Check what Leantime asks, and click **Allow access**. Leantime warns that it hasn't verified the app: that's expected (see [Why does Leantime say it hasn't verified the app?](#why-does-leantime-say-it-hasnt-verified-the-app)).

You're back in Claude, and Leantime is connected. A connector you add on claude.ai also works in Claude Desktop and the Claude phone apps.

- **If your organization manages your Claude account,** an owner may have to add the connector first. See [Claude's help on custom connectors](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp).
- **To change these choices later,** remove the connector in **Customize → Connectors** and add it again.

### ChatGPT

> Tested with ChatGPT on the web and Leantime Cloud in December 2026. Connecting, reading projects and adding a to-do all worked. So did the [Get unstuck](/ai/get-unstuck/) recipe. OpenAI moves this setting often. If it has moved, see [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt).

1. In ChatGPT, open **Plugins**. Click **Add** at the top right and choose **Add custom MCP server**.
2. Name it "Leantime" and enter `https://your-leantime-url/mcp` under **Connection**. Leave **Authentication** on **OAuth**. ChatGPT finds Leantime's sign-in by itself and registers on its own.
3. Read ChatGPT's warning about custom servers. Tick **I understand and want to continue** and click **Create as a plugin**.
4. Leantime opens: sign in, then click **Allow access**. Leantime warns that it hasn't verified the app: that's expected (see the next section).

To use it, start a chat and click **+**. Pick **Leantime**, then ask something like "List my Leantime projects." Before ChatGPT adds or changes anything in Leantime, it shows the change and waits for you to approve it.

- **If your organization manages your ChatGPT account,** an admin may have to allow custom MCP servers first.
- **To disconnect,** remove Leantime in ChatGPT under **Settings → Plugins**, or in Leantime under [Connected apps](#which-apps-are-connected).

### Why does Leantime say it hasn't verified the app?

When an assistant connects by signing in, Leantime shows what the assistant asks for and who you're signed in as. It also shows a warning: "Leantime has not verified this app. Only allow access if you just connected Leantime from it."

![Leantime's MCP sign-in screen for Claude: what Claude can do, the not-verified warning, access granted to claude.ai, and Allow access](/_images/installation/leantime-mcp-oauth-allow-access.webp)

You see this warning every time, for Claude and ChatGPT too. Assistants register themselves with Leantime when you connect them, so Leantime has no list of apps to check them against.

Before you click **Allow access**, check three things:

- **You just started it:** you clicked **Add** or **Connect** (or **Authenticate** in Claude Code) in your assistant a moment ago.
- **The address after "Access is granted to"** is your assistant's: **claude.ai** for Claude, **chatgpt.com** for ChatGPT, or **localhost** (or **127.0.0.1**) for Claude Code and other assistants that run on your computer.
- **The account under "Signed in as"** is the one the assistant should use. To use another one, click **Not you?** and sign in again.

If you didn't just start connecting, or the address isn't your assistant's, click **Cancel**.

### Which apps are connected?

Apps you connected by signing in are listed under **My Profile → Personal Access Tokens → Connected apps**, with when each was last active. Click **Disconnect** to remove one: it loses access right away. Changing your password also disconnects all of them.

![Personal Access Tokens, with Claude under Connected apps, signing in via claude.ai, and its Disconnect button](/_images/installation/leantime-mcp-connected-apps.webp)

### Claude Code

Run once in a terminal:

```bash
claude mcp add --transport http leantime https://your-leantime-url/mcp
```

Then type `/mcp` inside Claude Code, choose **leantime** and **Authenticate**, and sign in to Leantime in the browser. Leantime warns that it hasn't verified the app: see [Why does Leantime say it hasn't verified the app?](#why-does-leantime-say-it-hasnt-verified-the-app) To use a token instead, add `--header "Authorization: Bearer YOUR_TOKEN"` to the command.

Add `--scope user` to use Leantime in every project, not just the current folder. Check it with `claude mcp list`.

### Claude Desktop with a token (older self-hosted versions)

On Leantime 3.16 or later and on Leantime Cloud, connect Claude Desktop by signing in, as shown above. On older self-hosted versions, use the free [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) helper with a token. It needs [Node.js](https://nodejs.org/) 18 or later.

1. In Claude Desktop, open **Settings → Developer → Edit Config**. This opens `claude_desktop_config.json`:
   - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`
2. Add the `leantime` entry (keep any servers you already have):

```json
{
  "mcpServers": {
    "leantime": {
      "command": "npx",
      "args": [
        "-y", "mcp-remote",
        "https://your-leantime-url/mcp",
        "--header", "Authorization:${LEANTIME_AUTH}"
      ],
      "env": { "LEANTIME_AUTH": "Bearer YOUR_TOKEN" }
    }
  }
}
```

3. Quit Claude Desktop completely and open it again.

Keep the token in `env` as shown. Putting `Bearer YOUR_TOKEN` directly in `args` breaks on Windows because of the space.

#### Where does the API key go?

There's no `api_key` field. An API key goes in a header, like the token. To use one instead of a personal token, change two lines in the example:

```json
        "--header", "x-api-key:${LEANTIME_AUTH}"
      ],
      "env": { "LEANTIME_AUTH": "lt_yourkeyname_yoursecret" }
```

An API key acts as its API user, not as you (see [API key](#api-key-for-shared-automations)).

### Cursor

Open **Cursor Settings → MCP → Add new MCP server**, or edit `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "leantime": {
      "url": "https://your-leantime-url/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}
```

### VS Code (GitHub Copilot)

Run **MCP: Add Server…** from the command palette, or create `.vscode/mcp.json`. Using an input means the token isn't stored in the file:

```json
{
  "inputs": [
    { "type": "promptString", "id": "leantime-token", "description": "Leantime token", "password": true }
  ],
  "servers": {
    "leantime": {
      "type": "http",
      "url": "https://your-leantime-url/mcp",
      "headers": { "Authorization": "Bearer ${input:leantime-token}" }
    }
  }
}
```

Use Copilot Chat in **Agent** mode to call the tools.

### Windsurf

Edit `~/.codeium/windsurf/mcp_config.json`. Note that Windsurf uses `serverUrl`, not `url`:

```json
{
  "mcpServers": {
    "leantime": {
      "serverUrl": "https://your-leantime-url/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}
```

### OpenAI Codex CLI

Add this to `~/.codex/config.toml`, and set the token as an environment variable (`export LEANTIME_TOKEN=YOUR_TOKEN`) so it isn't stored in the file:

```toml
[mcp_servers.leantime]
url = "https://your-leantime-url/mcp"
bearer_token_env_var = "LEANTIME_TOKEN"
```

### CoChat

CoChat has its own Leantime integration, so you don't have to add a custom server.

1. In CoChat, open **Integrations** and search for **Leantime**. Click **Connect**.
2. Under **Domain**, enter your Leantime address without `https://`, like `yourteam.leantime.io`.
3. Under **API Key**, paste a [personal access token](#personal-access-token-recommended) from Leantime. CoChat calls it an API key, but a key from Leantime's **Company Settings** acts as its own user, not as you.
4. Click **Connect**.

**Adding it as a custom server instead?** Under **Integrations → Custom**, click **Add Server**. Enter `https://your-leantime-url/mcp` as the **Server URL**. Set **Authentication** to **API Key** and paste the same personal access token.

### Automatio

[Automatio](https://automatio.ai) is an AI agent for automation, coding and research that runs in your browser. It connects to Leantime with your token.

> Tested on January 1, 2027 with Leantime Cloud and MCP Server 2.3.0. Adding to-dos, marking one as done, adding a comment, logging time and asking what is due all worked.

1. In Automatio, open **Integrations → MCP** and click **Add by URL**.
2. Name it "Leantime" and enter `https://your-leantime-url/mcp` as the **URL**.
3. Under **Sign-in**, choose **API key or token**. Signing in with the provider doesn't work here: Leantime Cloud refuses Automatio's return address.
4. Paste a [personal access token](#personal-access-token-recommended) under **API key**. Leave **Where the key goes** on **Authorization: Bearer**.
5. Click **Save and continue**. You should see **Credential saved** and the number of Leantime tools.

To use it, start a chat and ask something like "What is due this month in my Leantime project?"

### LM Studio

[LM Studio](https://lmstudio.ai/) runs an AI model on your own computer. It connects to Leantime with your token. Nothing goes to an AI provider.

> Tested on December 30, 2026 with LM Studio 0.4.32, the Qwen 3.5 9B model, Leantime 3.19.1 and MCP Server 2.3.0. Everything ran on one Mac with an M5 chip and 24 GB of memory. It also worked with no internet connection.

1. In LM Studio, download a model that can use tools. Open a chat and load the model.
2. Click the hammer icon to open **Integrations**. Click **Install** and choose **Edit mcp.json**.
3. Add Leantime and save the file. Keep any servers you already have:

```json
{
  "mcpServers": {
    "leantime": {
      "url": "https://your-leantime-url/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}
```

4. Under **Integrations**, turn on **mcp/leantime**.
5. Untick the tools you don't need (see [Which tools should a local AI have?](#which-tools-should-a-local-ai-have)).

LM Studio asks before it uses a tool. You see what it wants to send to Leantime. Click **Proceed** or **Deny**. If you deny a change, nothing is saved.

Below the buttons is **Always allow**. Leave it off for tools that add or change things. Otherwise LM Studio stops asking.

![LM Studio asks before it adds a to-do to Leantime: the details, Proceed and Deny, and the list of Leantime tools with only some of them ticked](/_images/installation/leantime-mcp-lm-studio-approve.webp)

- **For quicker answers,** turn off **Think** below the message box. In our test, the same question took 65 seconds with it and about 10 to 20 seconds without it.
- **Did it stop answering after you changed the token?** Close LM Studio and open it again.
- **When you stop using LM Studio with Leantime,** delete its token in Leantime too, under **My Profile → Personal Access Tokens**. The token works until you delete it.

### Open WebUI

[Open WebUI](https://openwebui.com/) is a chat page you run yourself. Your team can share it, and each person signs in to Leantime with their own account. It works with AI models on your own computer, for example in [Ollama](https://ollama.com/).

> Tested on December 30, 2026 with Open WebUI 0.14.3, Ollama 0.40.26, the Qwen 3.5 9B model, Leantime 3.19.1 and MCP Server 2.3.0. Everything ran on one Mac with an M5 chip and 24 GB of memory. It also worked with no internet connection. We haven't tested Open WebUI on a second computer.

Signing in needs Leantime Cloud, or self-hosted Leantime 3.16 or later.

**An administrator adds Leantime once:**

1. In Open WebUI, open **Settings → Integrations**. Click **+** next to **Connectors** and choose **MCP**.
2. Enter "Leantime" as the name and `https://your-leantime-url/mcp` as the URL.
3. Under **Auth**, choose **OAuth 2.1** and click **Register Client**. It should say **Registered**.
4. Open **Advanced**. Under **Function Name Filter List**, enter the tools you need (see [Which tools should a local AI have?](#which-tools-should-a-local-ai-have)).
5. Click **Access** and change **Private** to **Public**, so everyone on your Open WebUI can use it. Or add only some people or groups.
6. Click **Save**.

![Adding Leantime in Open WebUI: the name, the Leantime address, OAuth 2.1 with Registered next to it, the list of tools and the Access button](/_images/installation/leantime-mcp-open-webui-connector.webp)

The picture shows a shorter list of tools, as an example.

**Then each person signs in:**

1. In a new chat, click **+**, then **Tools**, and turn on **Leantime**.
2. Leantime opens. Sign in with your own account and click **Allow access**. Leantime warns that it hasn't verified the app: see [Why does Leantime say it hasn't verified the app?](#why-does-leantime-say-it-hasnt-verified-the-app)

Now each person sees and changes only what their own Leantime account can.

### Does Open WebUI ask before it changes something?

Not until you set it up. At first, it adds and changes to-dos right away. To have it ask:

1. An administrator opens **Settings → Features**, turns on **Tool Permissions** and saves. Open WebUI marks this setting as experimental.
2. Each person clicks **+** in a chat, then **Tool Permissions**, and chooses **Ask for approval**.

<img src="/_images/installation/leantime-mcp-open-webui-ask-for-approval.webp" alt="The Tool Permissions menu in an Open WebUI chat, with Full access and Ask for approval" width="340" />

Open WebUI then asks before each tool it uses, also when it only reads.

### Can people sign in when Open WebUI has its own web address?

Yes, on self-hosted Leantime. It needs an `https://` address, and your administrator has to allow it with `LEAN_OAUTH_REDIRECT_DOMAINS`. The address in the browser decides if you need this:

| You open Open WebUI at | What to do |
|---|---|
| `http://localhost` with any port | Nothing. Signing in works. |
| An `https://` address, like `https://chat.example.com` | Add the address to `LEAN_OAUTH_REDIRECT_DOMAINS` in Leantime's `config/.env` file. Until then, **Register Client** fails. |
| An `http://` address on your network, like `http://192.168.1.20:3000` | Signing in doesn't work here, even with the setting. Give Open WebUI an `https://` address. |

```ini
LEAN_OAUTH_REDIRECT_DOMAINS = 'https://chat.example.com'
```

With this setting, Leantime accepted an `https://` address and Open WebUI could register. We haven't tested the full sign-in at such an address yet.

**On Leantime Cloud,** you can't change this setting. Open WebUI at `http://localhost` can sign in. At another address, use a token under **Auth → Bearer**, but only if you're the only person using that Open WebUI.

**Can you use one token for everyone instead?** Don't. Open WebUI also takes a token under **Auth → Bearer**, but then everyone works as the person who made it (see [Why should everyone connect as themselves?](/ai/use-ai-safely/#why-should-everyone-connect-as-themselves)).

### Which tools should a local AI have?

Only the ones you use. Leantime has up to 145 tools, and the AI reads the whole list before it answers. That's a lot for a model on your own computer.

In our test, answers took about 80 seconds with every tool on. With 12 tools, most took less than 40 seconds. This list covers finding, adding and changing to-dos:

```
findTasks,getTicket,getComingUp,getWeekAhead,getNextWork,addTask,editTask,getAllProjects,findProject,addComment,getStatusLabels,search
```

In LM Studio, leave these ticked. In Open WebUI, paste the list. For what each one does, see [What the assistant can do](#what-the-assistant-can-do).

**Say the year when you give a date.** Small models can get it wrong. When we asked for a to-do due "January 9" at the end of December 2026, it was saved for January 2025. With the year in the request, the date was right.

### Any other assistant

Any assistant that supports **Streamable HTTP** MCP servers with custom headers works. Give it the URL `https://your-leantime-url/mcp` and the `Authorization: Bearer …` header. Assistants that only support local (stdio) servers can use `mcp-remote` as shown for Claude Desktop.

**Does your app offer both a token and signing in (OAuth)?** A token always works. It may be called Bearer, API key or custom header. Signing in works for:

- Claude and ChatGPT
- apps you open on your own computer at `localhost`, like [Open WebUI](#open-webui)
- on self-hosted Leantime, web apps that your administrator allowed with `LEAN_OAUTH_REDIRECT_DOMAINS` (see [Settings for administrators](#settings-for-administrators))

Leantime refuses other web apps, so a stranger's app can't collect sign-ins.

## Step 4: Check the connection

Ask your assistant:

> Which Leantime projects can you see?

It should call `getAllProjects` and list your projects. If it does, you're done.

### What to try first

Most people start with one of these two:

- **Look around:** "Show me my projects and what's due in each one this week."
- **Set up a project from a plan:** paste your plan, notes or a list. Then ask: "Set this up as a project in Leantime. Make a milestone for each phase and the to-dos under each one. Show me the plan first."

Step-by-step guides:

- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Turn a brain dump into a project](/ai/brain-dump-to-project/)

For more to ask, see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/).

### Checking from a terminal

If the assistant can't list your projects, test the server directly from a terminal:

```bash
curl https://your-leantime-url/mcp \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

| Result | Meaning |
|---|---|
| JSON with `"serverInfo":{"name":"Leantime MCP Server"` | The server and your token work. Check the assistant's configuration. |
| `401` | The token is wrong, revoked, or a proxy removed the header. See [Troubleshooting](#troubleshooting). |
| `404` or a Leantime web page | The plugin isn't enabled, or the URL is missing a subfolder. |
| `429` | Too many requests. Wait a minute. |

## What the assistant can do

You don't call these tools yourself. The assistant picks them from what you ask. The list shows what's possible, and what each tool can change in your Leantime.

**Type** says what a tool does to your data. **Reads** only looks. **Adds** creates something new. **Changes** edits something that exists. **Deletes** removes it.

Leantime has 114 tools. Six plugins add 31 more, 145 in all. Tools marked **(3.18)** need Leantime Cloud, or Leantime 3.18 or later with MCP Server plugin 2.2.0 or later. Tools marked **(3.19)** need Leantime Cloud, or Leantime 3.19 or later with MCP Server plugin 2.3.0 or later. Plugin tools also need the latest version of their plugin.

A tool can only do what your role allows in that project. For example, a Read Only user can use the "Reads" tools but can't change to-dos.

Using an assistant at all needs the **Use AI assistants (MCP)** permission. Every role has it by default. An administrator can switch it off for a role (3.19, see [Choose who can use assistants](/ai/use-ai-safely/#choose-who-can-use-assistants)). The assistant can then still connect, but Leantime refuses everything it asks and says why.

A few tools need more than a role in the project. By default:

- **Creating or changing projects** needs the Company Manager role or higher.
- **Inviting people** needs the Company Manager role or higher.
- **Adding, renaming, hiding or moving statuses** needs the Company Manager role or higher.
- **Listing or adding clients** needs the Administrator role or higher.
- **Creating custom fields** needs the Administrator role or higher.
- **Reading, changing or deleting other people's time** needs a role that can manage timesheets: Company Manager or higher, or a custom role with that permission. Your own time needs no extra role. Before 3.19, a manager role in the project could also read the project's time.

### Leantime

#### To-dos

| Tool | What it does | Type |
|---|---|---|
| `findTasks` | Finds to-dos across your projects | Reads |
| `getTicket` | Shows one to-do | Reads |
| `getTaskStatusSummary` | Counts a project's to-dos by status | Reads |
| `getNextWork` | Lists open to-dos in the order to work on them, for you or anyone (3.18) | Reads |
| `getStatusLabels` | Lists a project's statuses | Reads |
| `getAllStatusLabelsByUserId` | Lists the statuses of all your projects | Reads |
| `addTask` | Creates a to-do | Adds |
| `bulkAddTasks` | Creates several to-dos at once | Adds |
| `addSubtask`, `createSubtasksForTask` | Adds subtasks to a to-do | Adds |
| `editTask` | Changes a to-do | Changes |
| `bulkEditTasks` | Changes several to-dos at once | Changes |
| `bulkScheduleTasks` | Sets when several to-dos are planned | Changes |
| `changeTaskTags` | Adds or removes a to-do's tags (3.18) | Changes |
| `addStatus`, `renameStatus` | Adds or renames a project status (3.18) | Adds, Changes |
| `editStatus` | Shows or hides a status on the board, or moves it (3.19) | Changes |
| `attachFile` | Attaches a file to a to-do or project (3.18) | Adds |
| `getFiles` | Lists the files on a to-do or project (3.19) | Reads |
| `getFile` | Reads a text file, up to 200 KB (3.19) | Reads |
| `archiveTask` | Archives a to-do (3.18) | Changes |
| `deleteTask` | Archives a to-do. Before 3.19, deletes it after you confirm (3.18) | Changes |
| `restoreTask` | Brings back an archived to-do (3.19) | Changes |

#### Milestones

| Tool | What it does | Type |
|---|---|---|
| `findMilestones` | Lists a project's milestones | Reads |
| `getMilestone` | Shows one milestone | Reads |
| `addMilestone` | Creates a milestone | Adds |
| `addMilestonesForProject` | Creates several milestones at once | Adds |
| `editMilestone` | Changes a milestone | Changes |

#### Projects

| Tool | What it does | Type |
|---|---|---|
| `getAllProjects` | Lists your projects | Reads |
| `findProject` | Finds a project by name | Reads |
| `getProject` | Shows one project | Reads |
| `getFullProjectOverview` | Shows a project's overview | Reads |
| `getProjectsAssignedToUser` | Lists the projects you're on | Reads |
| `getUsersAssignedToProject` | Lists a project's team | Reads |
| `getClients` | Lists your clients (3.18) | Reads |
| `createClient` | Adds a client (3.19) | Adds |
| `addProject` | Creates a project | Adds |
| `editProject`, `patchProject` | Changes a project | Changes |
| `addUserToProject` | Adds someone to a project's team | Changes |
| `removeUserFromProject` | Takes someone off a project's team | Changes |
| `inviteUser` | Invites someone to Leantime, after you confirm (3.18) | Adds |

#### Standups and summaries

| Tool | What it does | Type |
|---|---|---|
| `getStandup` | Gets a project's standup (3.18) | Reads |
| `getProjectUpdates` | Lists the project updates from a period (3.18) | Reads |
| `getWeekAhead` | Shows your week ahead (3.18) | Reads |

There are also ready-made prompts: **standup** and **weekly-summary** (3.18), and **start-work**, **close-day**, **clear-out** and **notes-to-todos** (MCP Server 2.3.0). In Claude Code, type `/mcp__leantime__` and the name, like `/mcp__leantime__standup`. Other assistants show them in their prompt or attachment menu. For start-work and close-day, see [Start and close your workday with your AI assistant](/ai/start-and-close-your-day/). For clear-out, see [Keep your to-do list clear when AI agents work for you](/ai/keep-your-list-clear/).

#### Goals

| Tool | What it does | Type |
|---|---|---|
| `getAllGoals` | Lists a project's goals | Reads |
| `getGoal` | Shows one goal | Reads |
| `getGoalsByMilestone` | Lists the goals linked to a milestone | Reads |
| `getChildGoals`, `getParentKPIs` | Shows how goals roll up | Reads |
| `createGoalboard` | Creates a goal board | Adds |
| `createGoal` | Creates a goal | Adds |
| `editGoal` | Changes a goal | Changes |
| `linkGoalToMilestone`, `unlinkGoalFromMilestone` | Links a goal to a milestone, or unlinks it (3.18) | Changes |

#### Ideas and docs

| Tool | What it does | Type |
|---|---|---|
| `getIdeaBoards`, `getIdeas` | Lists idea boards, or the ideas on one (3.18) | Reads |
| `createIdeaBoard`, `createIdea` | Creates an idea board, or an idea (3.18) | Adds |
| `editIdea` | Changes an idea (3.18) | Changes |
| `getDocs`, `getDoc` | Lists a project's docs, or reads one (3.18) | Reads |
| `createDoc` | Creates a doc (3.18) | Adds |
| `appendToDoc` | Adds to the end of a doc (3.18) | Changes |
| `editDoc` | Changes a doc (3.19) | Changes |
| `deleteDoc` | Deletes a doc, after you confirm (3.19) | **Deletes** |

#### Sprints

| Tool | What it does | Type |
|---|---|---|
| `getSprints`, `getSprint` | Lists a project's sprints, or shows how one is going (3.19) | Reads |
| `createSprint` | Creates a sprint (3.19) | Adds |
| `editSprint` | Renames a sprint or moves its dates (3.19) | Changes |
| `deleteSprint` | Deletes a sprint, after you confirm. Its to-dos stay (3.19) | **Deletes** |

#### Blueprints

Boards like a SWOT analysis, a Lean Canvas or a retrospective (see [Blueprints](/using-leantime/blueprints/)).

| Tool | What it does | Type |
|---|---|---|
| `getBlueprintTypes` | Lists the board types and their boxes (3.19) | Reads |
| `getBlueprints`, `getBlueprint` | Lists a project's boards, or shows one (3.19) | Reads |
| `createBlueprint` | Creates a board (3.19) | Adds |
| `addBlueprintItems` | Adds items to a board (3.19) | Adds |
| `editBlueprintItem` | Changes an item (3.19) | Changes |
| `deleteBlueprintItem` | Deletes an item, after you confirm (3.19) | **Deletes** |

#### Calendar and planning

These work on **your own** calendar.

| Tool | What it does | Type |
|---|---|---|
| `getCalendar` | Shows your calendar | Reads |
| `getICalUrl` | Gives your calendar's subscription address | Reads |
| `addEvent`, `bulkAddEvents` | Creates calendar events | Adds |
| `editEvent`, `bulkEditEvents` | Changes calendar events | Changes |
| `deleteEvent` | Deletes a calendar event | **Deletes** |
| `scheduleTaskOnCalendar` | Blocks time for a to-do | Changes |
| `scheduleDay` | Plans your day | Adds, Changes |
| `breakdownTask` | Breaks a to-do into scheduled steps | Adds |

#### Reminders

These work on **your own** summaries and reminders. They need Leantime Cloud, or Leantime 3.17 or later with MCP Server plugin 2.1.0 or later.

| Tool | What it does | Type |
|---|---|---|
| `getComingUp` | Shows what's coming up for you | Reads |
| `setTaskReminder` | Sets how often a to-do reminds you | Changes |
| `getReminderSettings` | Shows your summary settings | Reads |
| `updateReminderSettings` | Changes your summary settings | Changes |

#### Comments, updates and decisions

| Tool | What it does | Type |
|---|---|---|
| `getComments` | Shows the comments on something | Reads |
| `getAllProjectComments` | Shows a project's status updates | Reads |
| `pollComments` | Shows recent comments across your projects | Reads |
| `addComment` | Adds a comment, or a reply to one (replies: 3.18) | Adds |
| `addProjectStatusUpdate` | Posts a project status update | Adds |
| `logDecision` | Records a decision (3.18) | Adds |
| `logWorkSummary` | Records a summary of finished work (3.18) | Adds |
| `getDecisionLog` | Shows a project's decisions (3.18) | Reads |

#### Time tracking

| Tool | What it does | Type |
|---|---|---|
| `startTimer`, `stopTimer` | Starts or stops your timer | Changes |
| `logTime` | Logs time on a to-do | Adds, Changes |
| `getUserTimesheets` | Shows your time entries | Reads |
| `getWeeklyTimesheets` | Shows a week of time entries | Reads |
| `getTimesheetSummary` | Totals hours | Reads |
| `getProjectTimesheets` | Shows a project's time entries | Reads |
| `getTimeEntries` | Lists time entries one by one, with what's not invoiced yet (3.19) | Reads |
| `editTimeEntry` | Changes a time entry (3.19) | Changes |
| `deleteTimeEntry` | Deletes a time entry, after you confirm (3.19) | **Deletes** |
| `markTimeInvoiced` | Marks time entries as invoiced or paid (3.19) | Changes |

#### Imports

For Administrators and Owners (see [Import from Jira, Trello, Asana, ClickUp, monday.com, Excel or CSV](/using-leantime/import-csv/)).

| Tool | What it does | Type |
|---|---|---|
| `previewImport` | Previews an import (3.18) | Reads |
| `importRows` | Imports, after you agree (3.18) | Adds, Changes |

#### Search

| Tool | What it does | Type |
|---|---|---|
| `search` | Searches your Leantime | Reads |

For questions about Leantime itself, point your assistant to these docs. [`docs.leantime.io/llms.txt`](https://docs.leantime.io/llms.txt) lists them in a form it can read.

### Programs plugin

| Tool | What it does | Type |
|---|---|---|
| `createProgram` | Creates a program | Adds |
| `getProgramResources` | Shows a program's resources | Reads |
| `addBudgetLine`, `updateBudgetLine` | Adds or changes a budget line | Adds, Changes |
| `setPersonAllocation` | Sets someone's hours on a program | Changes |
| `addDependency`, `updateDependency` | Adds or changes a dependency | Adds, Changes |
| `removeResourceItem` | Removes a resource | **Deletes** |
| `seedResourcesFromProjects` | Fills a program's resources from its projects | Adds |
| `getProgramReport` | Gets the program report | Reads |

### Strategy Pro plugin

| Tool | What it does | Type |
|---|---|---|
| `createStrategy` | Creates a strategy | Adds |
| `getLogicModel` | Shows a strategy's Logic Model | Reads |
| `addLogicModelItems` | Adds items to the Logic Model | Adds |
| `linkLogicModelItem` | Links a Logic Model item to work in Leantime | Changes |
| `rateLogicModelLink` | Rates a link between stages | Changes |
| `getStrategyReport` | Gets the strategy report | Reads |
| `createLogicModel` | Creates a strategy's Logic Model board (Strategy Pro 1.8.0) | Adds |

### Whiteboards plugin

| Tool | What it does | Type |
|---|---|---|
| `getWhiteboards`, `getWhiteboardText` | Lists whiteboards, or reads one | Reads |
| `createWhiteboard` | Creates a whiteboard | Adds |
| `addWhiteboardNotes` | Adds sticky notes to a whiteboard | Adds |
| `addWhiteboardDiagram` | Adds a diagram, like a flowchart, to a whiteboard (Whiteboards 1.7.0) | Adds |

### Custom Fields plugin

Custom Fields 1.8.0 or later (see [Custom fields](/using-leantime/custom-fields/)).

| Tool | What it does | Type |
|---|---|---|
| `getTaskCustomFields` | Shows a to-do's custom fields | Reads |
| `setTaskCustomFields` | Fills in or clears a to-do's custom fields | Changes |
| `createCustomField` | Creates a custom field, for administrators | Adds |

### Notes plugin

Notes 1.6.0 or later. These work on **your own** notes, which only you can see (see [Notes](/using-leantime/notes/)).

| Tool | What it does | Type |
|---|---|---|
| `getNotebooks` | Lists your notebooks | Reads |
| `getNotes`, `getNote` | Lists your notes, or reads one | Reads |
| `createNote` | Saves a new note | Adds |

### Recurring to-dos plugin

| Tool | What it does | Type |
|---|---|---|
| `getTaskRecurrence` | Shows how a to-do repeats | Reads |
| `setTaskRecurrence` | Sets how a to-do repeats | Changes |

## Getting good results

The assistant works best when you are specific about **which project** and **what you want back**.

**Name the project, or ask the assistant to find it first.** "Create a task in the Website Redesign project" works better than "create a task". Otherwise the assistant has to guess.

**Use task numbers when you have them.** "Mark #123 as done" is faster and safer than "mark the budget task as done".

**Ask for a plan before big changes.** For anything that changes many tasks, say "show me what you'd change first". Most assistants ask for approval before each change. Keep that switched on until you trust the setup.

**Ask for big jobs in one go.** "Create these 20 tasks" is faster than asking 20 times.

**Status names are per project.** Each project can have its own statuses. If "move to In Review" doesn't work, ask "what statuses does this project have?" first.

**Questions about Leantime itself?** Your assistant can read these docs. Give it https://docs.leantime.io/llms.txt. For one page, end its address with `.md` instead of the slash: `https://docs.leantime.io/installation/docker.md`. See [Working with AI assistants](/ai/working-with-ai/).

### What to ask

For examples and routines, see [Use Leantime from your AI assistant](/ai/use-leantime-from-your-ai-assistant/). They include updating to-dos by telling the assistant what you did, turning meeting notes into assigned to-dos, and starting a new project in one message.

For step-by-step guides, see [AI guides for Leantime](/ai/guides/). They include turning meeting notes into to-dos, a standup report every morning and handing to-dos to a coding agent.

## Step-by-step guides

Each guide is one job, start to finish: what to ask, what you get back and what to check. They work with Claude, ChatGPT or any assistant that supports MCP. All of them are on [AI guides for Leantime](/ai/guides/).

**For work:**
- [Turn your notes into to-dos](/ai/meeting-notes-to-todos/)
- [Turn a photo of your whiteboard or notebook into to-dos](/ai/photo-to-todos/)
- [Turn a plan into a milestone you can track](/ai/plan-to-milestone/)
- [Get a standup report every morning](/ai/standup-report/)
- [Get a weekly project summary](/ai/weekly-summary/)
- [Turn emails into tasks](/ai/emails-to-tasks/)
- [Set up a project for someone else](/ai/project-for-someone-else/)
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/)
- [Set goals and check in on them every week](/ai/goals-check-in/)
- [Turn a brain dump into a project](/ai/brain-dump-to-project/)
- [Get unstuck: find the first step that fits your energy](/ai/get-unstuck/)
- [Plan your week with your AI assistant](/ai/set-up-my-week/)
- [Find a reason to start a to-do you keep putting off](/ai/find-your-why/)
- [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/)
- [Track research progress with a number](/ai/research-goal-numbers/)
- [Turn advisor or funder meetings into to-dos](/ai/advisor-meeting-to-todos/)
- [Draft a research update and post it to the project](/ai/research-update/)
- [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)
- [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/)
- [Give each AI agent its own to-do list](/ai/agent-todo-lists/)

**For developers:**
- [Hand to-dos to a coding agent](/ai/coding-agent/)

**For life outside work:**
- [Plan a party or a wedding](/ai/plan-a-party/)
- [Keep track of bills and money dates](/ai/bills-and-money-dates/)
- [Run a home project, on your own or with a contractor](/ai/home-project/)
- [Share home plans with your partner](/ai/share-with-your-partner/)

## Running an AI agent as a team member

You can have an AI agent pick up and work on tasks next to your team. Set it up so its work is visible and easy to undo:

1. **Create a separate Leantime user for the agent**, for example "AI Assistant" with its own email. Give it the **Editor** role, not Company Manager or Administrator.
2. **Add that user only to the projects it should work in.**
3. **Sign in as that user once, and create a Personal Access Token** for it (Step 2). Configure the agent with that token.
4. Assign tasks to the agent user. Everything it creates, edits or comments on shows its name, so the team can see what was done by the agent.

Then give the agent clear working rules in its instructions, for example:

```
You work in the Leantime project "Support Backlog".
1. Find tasks assigned to you with status "New".
2. Before starting a task, set it to "In Progress" and add a comment saying what you plan to do.
3. When done, add a comment with the result and set the status to "Review".
4. If something is unclear, add a comment with your question and assign the task back to its creator.
```

"Review" lets you check the work first. Want the agent to finish its own to-dos? Change it to "Done".

For step-by-step guides where agents pick up to-dos you tag for them, see [Hand to-dos to a coding agent](/ai/coding-agent/) and [Give each AI agent its own to-do list](/ai/agent-todo-lists/).

Running more than one agent or chat? See [Run a team of AI agents that hand work to each other](/ai/agents-hand-off/). Each one picks up its own work, hands finished work to the next and sends approvals to you.

Leantime doesn't run the agent on a schedule. The agent runs when you (or your automation) start it. Use your agent platform's scheduler if you want a daily digest or a regular check (see [Have your AI assistant check in on a schedule](/ai/assistant-on-a-schedule/)).

## Security and privacy

The steps for everyday use are on [Use AI assistants and agents safely](/ai/use-ai-safely/). Admins setting it up for a team can follow [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/). The details:

- **Same permissions as the app.** Every request runs as the user who signed in or owns the token, with that user's role and project access. Tools are built to return only the projects, tasks and entries that user can access. If you find a tool returning something the user can't open in Leantime, please [report it](https://github.com/Leantime/leantime/security/policy) privately.
- **Tokens are full-access keys.** A token can do everything its user can. There are no read-only tokens yet. Treat tokens like passwords. Never paste them into a chat or commit them to a repository. Use a separate, limited user (see above) for agents.
- **Apps you sign in to act as you.** When Claude or ChatGPT connects, Leantime shows the app's name and asks you to allow access. Only allow it if you just started connecting from that app. Its access renews itself every hour. It ends when you click **Disconnect**, change your password, or your account is deactivated.
- **Keep approvals on.** Most assistants ask before running a tool that changes data. Leantime marks each tool as reading, adding or changing data. That's how your assistant tells them apart. From 3.19, `deleteTask` archives instead of deleting, and every tool that deletes asks the assistant to check with you first: `deleteEvent`, `deleteDoc`, `deleteSprint`, `deleteTimeEntry`, `deleteBlueprintItem` and `removeResourceItem`. An assistant can skip that check, so keep approvals on.
- **Watch for prompt injection.** Text the assistant reads can contain instructions written to steer it. That includes to-do descriptions, comments, emails and web pages. Anyone who can comment in your projects can add such text. Keep approvals on for changes and deletes. Give an agent that reads emails or web pages its own limited user.
- **Data goes to your AI provider.** The results of every tool call (task titles, descriptions, comments, time entries) become part of the conversation with the AI provider you use.
- **Use HTTPS.** The token is sent with every request.
- **Rate limits.** Each user and IP can make 300 MCP requests per minute by default.
- **Remove what you don't use** under **My Profile → Personal Access Tokens**: tokens at the top, apps under **Connected apps**. Delete API keys under **Company Settings → API Keys**.

## Settings for administrators

Self-hosted only. Set these in `config/.env`:

| Variable | Default | What it does |
|---|---|---|
| `LEAN_RATELIMIT_MCP` | `300` | MCP requests per minute, per user and IP. |
| `LEAN_OAUTH_ENABLED` | `true` | Lets Claude, ChatGPT and apps on your own computer connect by signing in. To allow other web apps, use `LEAN_OAUTH_REDIRECT_DOMAINS`. Set to `false` to switch sign-in off. Tokens keep working. |
| `LEAN_OAUTH_REDIRECT_DOMAINS` | empty | Extra web addresses that apps may return to after sign-in, comma separated. Each has to start with `https://`, like `https://app.example.com`. Leantime ignores the others. Claude, ChatGPT and your own computer (`localhost`) are always allowed. |
| `LEAN_OAUTH_CUSTOM_SCHEMES` | empty | App addresses like `cursor` or `vscode` to allow for sign-in, comma separated. |
| `LEAN_RATELIMIT_OAUTH_REGISTER` | `10` | How many new apps one IP address can register per hour. |
| `LEAN_OAUTH_PRIVATE_KEY`, `LEAN_OAUTH_PUBLIC_KEY` | empty | The key pair that signs sign-in tokens. Leave empty: Leantime creates one and stores it encrypted in the database. |

**Reverse proxies.** If Leantime runs behind nginx, Apache, Traefik, Cloudflare or a load balancer, make sure the `Authorization` header is passed through (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)). Apache with PHP-FPM or FastCGI often drops it. Add this to your virtual host or `.htaccess`:

```apache
SetEnvIf Authorization "(.*)" HTTP_AUTHORIZATION=$1
```

Also make sure the proxy doesn't buffer or time out short requests to `/mcp`. Requests to `/.well-known/oauth-…` and `/oauth/…` must reach Leantime. `LEAN_APP_URL` must be set to the public address.

**Sign-in keys.** `php bin/leantime oauth:keys` shows the key Leantime signs sign-in tokens with. `--rotate` replaces it. This disconnects every connected app. `--export` prints the key as `LEAN_OAUTH_*` lines, for example to use the same key on several servers.

**Updates.** After updating Leantime, finish the database update in the browser before using MCP again (see [The connector signed out or stopped working after a Leantime update](#troubleshooting)).

## Troubleshooting

**Claude or ChatGPT can't connect, or the sign-in fails**
- Self-hosted: sign-in needs Leantime 3.16 or later, with `LEAN_OAUTH_ENABLED` not set to `false`.
- Leantime has to be reachable from the internet over HTTPS. Claude and ChatGPT connect from their own servers, so an address that only works in your office or over VPN won't do.
- Claude only connects on the standard HTTPS port. If your address has a port, like `:8443`, put Leantime behind a [reverse proxy](/installation/reverse-proxy/) on port 443.
- In Claude, the connector must use **Register automatically**. If you chose **Use Claude's published identity**, remove the connector and add it again.
- Sign-in doesn't work when Leantime is installed in a subfolder (`https://example.com/leantime`): the apps look for sign-in details at the root of the domain. Use a subdomain instead, or connect with a token.
- Check `LEAN_APP_URL` and your proxy (see [Settings for administrators](#settings-for-administrators)).
- "This sign-in link has expired": start connecting again from the app.

**"This redirect URL is not allowed", "Failed to register OAuth client" or a `400` error when you connect**
- Your app tried to connect by signing in, and Leantime doesn't allow its address. Connect with a [personal access token](#personal-access-token-recommended) instead.
- On your own server, an administrator can allow the app with `LEAN_OAUTH_REDIRECT_DOMAINS` (see [Settings for administrators](#settings-for-administrators)). Only add apps you trust.
- For Open WebUI, on your own server or on Leantime Cloud, see [Can people sign in when Open WebUI has its own web address?](#can-people-sign-in-when-open-webui-has-its-own-web-address)

**`401 Unauthorized`**
- Check that you didn't mix up the two secrets. A key that starts with `lt_` is an API key and only works in the `x-api-key` header. After `Bearer`, Leantime expects a personal access token (see [Step 2](#step-2-create-a-token)).
- Check the header format: `Authorization: Bearer <token>` (with a space after `Bearer`) or `x-api-key: lt_...`.
- The token may have been revoked. Create a new one.
- A reverse proxy may be removing the `Authorization` header. See [Settings for administrators](#settings-for-administrators). Test with the curl command from Step 4 on the server itself.

**LM Studio: "exceeds the available context size" or "This message contains no content"**
- The list of tools is too long for the model's memory. Untick the tools you don't need (see [Which tools should a local AI have?](#which-tools-should-a-local-ai-have)).
- Or click the gear next to the model's name, raise **Context Length** and click **Reload to apply changes**. All 145 tools worked with 40,960. A higher number uses more of your computer's memory.

**Ollama: the assistant ignores Leantime or forgets what you asked**
- Ollama gives the model a small memory on many computers. Use fewer tools, or raise it (see Ollama's page on [context length](https://docs.ollama.com/context-length)).

**Open WebUI: "Failed to create MCP client"**
- Open WebUI doesn't trust your Leantime's HTTPS certificate. This happens with a certificate you made yourself. Use one from a public authority like Let's Encrypt, or make the computer that runs Open WebUI trust yours.

**`404 Not Found` on `/mcp`**
- Self-hosted: the MCP Server plugin isn't installed or enabled.
- Leantime is in a subfolder: use `https://example.com/leantime/mcp`.

**The assistant connects, but finds nothing**
- The token's user isn't assigned to that project. MCP uses the same access as the app.
- With an API key, "my tasks" means the API user's tasks. Use a Personal Access Token.

**"Not allowed" or "module is switched off"**
- The project has that feature (for example Goals or Time tracking) switched off in **Project Settings → Modules**, or your role can't do that action in the app either.

**"Your role can't use AI assistants in Leantime"**
- An administrator switched off **Use AI assistants (MCP)** for your role (3.19). The assistant stays connected but can't read or change anything. Ask an administrator, or see [Choose who can use assistants](/ai/use-ai-safely/#choose-who-can-use-assistants).

**Dates or times are off by some hours**
- Times are interpreted in your Leantime timezone (**My Profile → Settings**). Tell the assistant the timezone if it guesses wrong, for example "tomorrow 9:00 Berlin time".

**`429 Too Many Requests`**
- Wait a minute. Ask the assistant to use the bulk tools for large jobs, or (self-hosted) raise `LEAN_RATELIMIT_MCP`.

**The connector signed out or stopped working after a Leantime update**
- Leantime has a database update to finish. Until it's done, every request goes to Leantime's update page. The assistant can't connect.
- Open your Leantime address in the browser and select **Update Now!**. It shows before you sign in, on Leantime Cloud and self-hosted alike.
- Then connect the assistant again. In Claude or ChatGPT, that can mean removing the connector and adding it again.

**The assistant doesn't see new tools after an update**
- Finish the database update first (see above).
- Assistants may keep the tool list for up to 15 minutes. Restart the assistant or reconnect the server.

**Project or event edits go wrong on an older Leantime**
- Before Leantime 3.18, editing a project through the assistant also resets the settings you don't mention. Change project settings in Leantime itself.
- Before Leantime 3.18, editing a calendar event makes it an all-day event.
- Adding or removing people on a project's team needs Leantime 3.16 and MCP Server plugin 2.1.0 or later.

**Claude Desktop shows "Server disconnected"**
- Check that Node.js 18+ is installed (`node -v`).
- Read the log: `~/Library/Logs/Claude/mcp-server-leantime.log` (macOS) or `%APPDATA%\Claude\logs\mcp-server-leantime.log` (Windows).
- Local development with a self-signed certificate only: add `"NODE_TLS_REJECT_UNAUTHORIZED": "0"` to `env`. Never do this in production.

**Server logs**
- Self-hosted: `storage/logs/` in your Leantime installation.

## FAQ

### Is it available on Leantime Cloud?

Yes. Use the address you open Leantime Cloud with, plus `/mcp`. Connect Claude, ChatGPT or Open WebUI on your own computer by signing in. Most other assistants use a Personal Access Token.

### Can I use it with ChatGPT or Claude.ai in the browser, or on my phone?

Yes, on Leantime Cloud and on self-hosted Leantime 3.16 or later: add it as a connector and sign in (see [Step 3](#step-3-connect-your-ai-assistant)). A Claude connector you add on the web also works in the Claude phone apps. Your Leantime has to be reachable from the internet over HTTPS, and not installed in a subfolder.

### Can I use it with an AI that runs on my own computer?

Yes. [LM Studio](#lm-studio) and [Open WebUI](#open-webui) both work with a model on your own computer. Your Leantime doesn't have to be reachable from the internet. Keep the list of tools short, and check the dates it saves.

### Can I give the assistant read-only access?

Not with a token setting yet. Use your assistant's tool approval settings to allow only the read tools, or connect with a separate user that has the **Read Only** role. (In the current version, a Read Only user can still add, edit and delete events on their own calendar through MCP.)

### Can the assistant delete my to-dos or projects?

Projects no. To-dos only on 3.18.

- **From Leantime 3.19,** `deleteTask` archives the to-do instead. It leaves boards and lists but keeps its time and comments. `restoreTask` brings it back, so you can say "undo that". To delete a to-do for good, do it in Leantime yourself.
- **On Leantime 3.18,** `deleteTask` deletes a to-do for good, after you confirm. It can't delete a to-do with logged time. `archiveTask` is the safer choice there.

Other tools delete for good, after you confirm: calendar events, docs, sprints, time entries, Blueprints items and a program's resources. The assistant can also change a to-do's status, owner or dates. So keep approvals on for changes.

### I used the `leantime-mcp` npm package before. Do I need to change anything?

Yes. The npm bridge is deprecated. Replace it with one of the configurations in Step 3. Your existing token keeps working. Then remove the old package with `npm uninstall -g leantime-mcp`.

### Is there an MCP server that works without the plugin?

[daniel-eder/leantime-mcp](https://github.com/daniel-eder/leantime-mcp) is a community project that uses Leantime's [JSON-RPC API](/api/usage/) with an API key. It isn't maintained by the Leantime team.

## Resources

- [MCP Server plugin](https://marketplace.leantime.io/product/mcp-server/) on the Leantime Marketplace
- [Introducing the Leantime MCP server](https://leantime.io/introducing-the-leantime-mcp-server-what-should-i-work-on-next/) on the Leantime blog
- [AI in project management](https://leantime.io/ai-in-project-management/): what an AI assistant can take on
- [Model Context Protocol](https://modelcontextprotocol.io/) specification
- [Leantime JSON-RPC API](/api/usage/)
- [Report a bug](https://github.com/Leantime/leantime/issues/new)
