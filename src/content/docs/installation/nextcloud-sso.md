---
title: "Sign in to Leantime with Nextcloud (SSO)"
description: "Nextcloud SSO for self-hosted Leantime: use Nextcloud as the OIDC provider with the OIDC Identity Provider app, the two settings it needs and LEAN_OIDC."
head:
  - tag: title
    content: "Nextcloud SSO for Leantime: Nextcloud as OIDC provider"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "Nextcloud 32 or later, with an administrator account"
    - "Self-hosted Leantime"
  where:
    - "Nextcloud's **Apps** and **Administration settings**"
    - "Leantime's `.env` file, or the Leantime container's environment"
    - "Leantime's login page, in a private browser window"
  result: "A **Sign in with OIDC** button on Leantime's login page that signs people in with their Nextcloud accounts."
---

If your team already has Nextcloud accounts, they can use them to sign in to Leantime. Nextcloud becomes the sign-in provider through the **OIDC Identity Provider** app. Leantime's built-in OpenID Connect (OIDC) support does the rest, so the web app needs no plugin.

With its default settings, the app doesn't send what Leantime needs. Step 2 changes two settings.

:::note
Checked with Leantime 3.18, Nextcloud 35 and OIDC Identity Provider 2.6.5. The errors you're most likely to see are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does Nextcloud sign-in work?

Three addresses matter. Write yours down before you start:

| What | Example | Where you'll use it |
|---|---|---|
| Leantime's address | `https://projects.example.com` | `LEAN_APP_URL` in Leantime |
| Leantime's callback address | `https://projects.example.com/oidc/callback` | **Redirection URI** in Nextcloud |
| Nextcloud's address | `https://cloud.example.com` | `LEAN_OIDC_PROVIDER_URL` in Leantime |

When someone clicks **Sign in with OIDC**, Leantime sends them to Nextcloud. They sign in there. Nextcloud sends them back to the callback address. Leantime then logs them in by their email address.

## Step 1: Install the app and add Leantime as a client

1. In Nextcloud, open **Apps** and install **OIDC Identity Provider**. From the command line, it's `php occ app:install oidc`.
2. Open **Administration settings → OpenID Connect Provider**.
3. On the **OpenID Connect clients** tab, click **Add client**.
4. Fill in:
   - **Name:** `Leantime`
   - **Redirection URI:** `https://projects.example.com/oidc/callback`
   - Leave **Signing Algorithm** on **RS256** and **Client Type** on **Confidential**.
5. Click **Add**. Click **Leantime** in the **List of clients** to see its client identifier and secret. Treat the secret like a password.

## Step 2: Change two settings

Open the **Settings** tab on the same page. Changes save as soon as you pick them.

- **Always Include Scope Claims:** choose **Always include scope claims**. Otherwise Nextcloud leaves the email address out of what it sends at sign-in, and Leantime can't find the account.
- **Email Verified Flag:** choose **Set to always verified**. Leantime refuses addresses that the provider marks as unverified. Email addresses an administrator types in for people count as unverified in Nextcloud.

**Set to always verified** treats every email address in Nextcloud as verified. Use it when administrators set the addresses. Can people change their own address without confirming it? Then choose **Use Nextcloud account information** instead, and make sure everyone's address is verified.

## Step 3: Connect Leantime to Nextcloud

Add these to Leantime's `.env` file, or to the environment of the Leantime container:

```ini
LEAN_APP_URL = 'https://projects.example.com'
LEAN_OIDC_ENABLE = true
LEAN_OIDC_PROVIDER_URL = 'https://cloud.example.com'
LEAN_OIDC_CLIENT_ID = '<client identifier from step 1>'
LEAN_OIDC_CLIENT_SECRET = '<secret from step 1>'
LEAN_OIDC_CREATE_USER = true
LEAN_OIDC_DEFAULT_ROLE = 20
```

- `LEAN_OIDC_PROVIDER_URL` is Nextcloud's address, exactly as Nextcloud reports it. To check, open `https://cloud.example.com/.well-known/openid-configuration` and copy the `issuer` value.
- `LEAN_OIDC_CREATE_USER = true` creates a Leantime account the first time someone signs in. With `false`, only people who already have a Leantime account with the same email can sign in.
- `LEAN_OIDC_DEFAULT_ROLE` is the role for new accounts: 5 Read Only, 10 Commenter, 20 Editor, 30 Company Manager, 40 Administrator.

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 4: Test it

1. Open Leantime's login page in a private browser window. Below the login form you'll see **Sign in with OIDC** (**OIDC Login** before Leantime 3.19).
2. Click it and sign in with a Nextcloud account that has an email address.
3. Nextcloud asks once: "Leantime is requesting access to your account." Click **Allow**. You land on the Leantime dashboard.
4. As an administrator, open **Company → User Management** in Leantime. The new person is there with their first and last name and the default role. Change their role or add them to projects as usual.

## Errors and how to fix them

### Why does Leantime say "Unable to read email to log you in"?
**Always Include Scope Claims** is still on its default. Choose **Always include scope claims** (step 2). This also shows when the Nextcloud account has no email address.

### Why does Leantime say "Your identity provider reports that the email address of your account is not verified"?
Nextcloud marks the address as unverified. Change **Email Verified Flag** (step 2). Only if you fully trust every address can you skip the check in Leantime instead, with `LEAN_OIDC_REQUIRE_VERIFIED_EMAIL = false`.

### Why does Leantime say "The received provider … does not match the local setting …"?
`LEAN_OIDC_PROVIDER_URL` isn't exactly Nextcloud's issuer. Copy `issuer` from `https://cloud.example.com/.well-known/openid-configuration`. Is Nextcloud behind a reverse proxy? Then its own address settings must be right. Otherwise the issuer can start with `http://` (see Nextcloud's [reverse proxy guide](https://docs.nextcloud.com/server/latest/admin_manual/configuration_server/reverse_proxy_configuration.html)).

### Why doesn't the Sign in with OIDC button appear?

`LEAN_OIDC_ENABLE` isn't `true`, or the container wasn't recreated after you changed `.env`.

## Can an AI assistant set this up?

Yes. An AI assistant that can run commands (Claude Code, Cursor, Codex or similar) can do most of this setup. A chat assistant (Claude, ChatGPT) can guide you step by step. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/nextcloud-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with Nextcloud, using
Leantime's built-in OIDC support. Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Nextcloud 35 runs at https://cloud.example.com
- New users should get a Leantime account as Editor.

Walk me through it one step at a time and wait for me to confirm each step.
Use only setting names and menu labels from the guide. Remember the two
app settings in step 2. Don't ask me for
the client secret; I'll put it into .env myself.
```

**3. When something fails, give it the exact error.** Copy the message from Leantime's login page or the last lines of `docker compose logs leantime`, and ask what it means according to the guide.

**What not to paste into an AI chat:** the client secret, your `.env` file with passwords, admin passwords, or tokens. Replace them with `<client secret>` and so on. The assistant doesn't need them to help.

## Does this work with the Leantime mobile app?

Yes. The app shows **Sign in with SSO** when your server uses Leantime's built-in OIDC sign-in. It also needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin on your server. See [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## Related

- [Use Leantime with Nextcloud](/installation/nextcloud/): running both, and calendar sync
- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every OIDC setting
- [Set up Keycloak single sign-on](/installation/keycloak-sso/)
