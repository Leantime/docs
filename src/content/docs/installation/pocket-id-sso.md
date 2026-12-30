---
title: "Set up Pocket ID single sign-on (SSO)"
description: "Set up Pocket ID SSO for self-hosted Leantime with OpenID Connect (OIDC) and passkeys: add the client, allow people, verify emails, set LEAN_OIDC."
head:
  - tag: title
    content: "Pocket ID SSO for Leantime: OIDC with passkeys"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "Pocket ID on an `https://` address, with an administrator account"
    - "Leantime on an `https://` address"
  where:
    - "Pocket ID's **Administration** pages"
    - "Leantime's `.env` file, or the Leantime container's environment"
    - "Leantime's login page, in a private browser window"
  result: "A **Sign in with OIDC** button on Leantime's login page that signs people in with Pocket ID and their passkeys."
---

Pocket ID is a small, self-hosted sign-in service. People sign in with passkeys instead of passwords. A passkey is Face ID, Touch ID or a security key. Leantime's built-in OpenID Connect (OIDC) support connects to it, so the web app needs no plugin.

Three things are easy to miss. Pocket ID and Leantime both have to be on `https://` addresses. A new client lets no one sign in until you allow people. And Leantime only accepts verified email addresses (step 3).

:::note
Checked with Leantime 3.18 and Pocket ID 3.3. The errors you're most likely to see are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does Pocket ID sign-in work?

Three addresses matter. Write yours down before you start:

| What | Example | Where you'll use it |
|---|---|---|
| Leantime's address | `https://projects.example.com` | `LEAN_APP_URL` in Leantime |
| Leantime's callback address | `https://projects.example.com/oidc/callback` | **Callback URLs** in Pocket ID |
| Pocket ID's address (the issuer) | `https://id.example.com` | `LEAN_OIDC_PROVIDER_URL` in Leantime |

When someone clicks **Sign in with OIDC**, Leantime sends them to Pocket ID. They sign in there with their passkey. Pocket ID sends them back to the callback address. Leantime then logs them in by their email address.

**Both need HTTPS.** Pocket ID only runs on `https://` or on `localhost`. Browsers block passkeys on other `http://` addresses. It also refuses a callback address on `http://`. Put Leantime behind a [reverse proxy](/installation/reverse-proxy/) with a certificate first.

## Step 1: Add Leantime as a client

1. In Pocket ID, open **Administration → Clients** and click **Add client**.
2. Fill in:
   - **Name:** `Leantime`
   - Leave **Confidential** selected.
   - **Callback URL:** `https://projects.example.com/oidc/callback`
3. Click **Create client**.
4. Copy the **Client secret** right away. Pocket ID shows it only once. Treat it like a password.
5. Under **Connection details**, copy the **Client ID** and the **Issuer**.

## Step 2: Choose who can sign in

A new client starts with "No one can sign in".

1. Open the client's **Access** tab.
2. Under **Who can sign in**, choose one:
   - **All users:** everyone with a Pocket ID account. Confirm with **Allow all users**.
   - **Selected groups:** only members of the groups you add with **Allow groups**.

## Step 3: Send verified email addresses

Leantime finds the account by email address, so it refuses addresses that the provider marks as unverified. In Pocket ID, an address an administrator types in counts as unverified.

1. Open **Administration → Configuration** and the **Email** tab.
2. Turn on **Treat new addresses as verified** and click **Save**.

This counts for addresses added from now on, including people who sign up themselves. Add people after you turn it on. For accounts that already exist, let people verify their address by email. That needs **Enable emails** on the same tab, with your mail server, and then **Email verification** set to **Optional**. Click **Save**.

**Make sure only admins set addresses.** With **Treat new addresses as verified** on, anyone who can set their own address could use a colleague's address and sign in to Leantime as that colleague. Before you turn it on:

- On the **Sign-up** tab, set **Who can sign up** to **Only admins**.
- On the **General** tab, turn off **Self-service account editing**.

If people should sign up or edit their own accounts, leave **Treat new addresses as verified** off. Use real email verification instead.

## Step 4: Connect Leantime to Pocket ID

Add these to Leantime's `.env` file, or to the environment of the Leantime container:

```ini
LEAN_APP_URL = 'https://projects.example.com'
LEAN_OIDC_ENABLE = true
LEAN_OIDC_PROVIDER_URL = 'https://id.example.com'
LEAN_OIDC_CLIENT_ID = '<client ID from step 1>'
LEAN_OIDC_CLIENT_SECRET = '<client secret from step 1>'
LEAN_OIDC_CREATE_USER = true
LEAN_OIDC_DEFAULT_ROLE = 20
```

- `LEAN_OIDC_PROVIDER_URL` is the **Issuer** from step 1, exactly as shown.
- `LEAN_OIDC_CREATE_USER = true` creates a Leantime account the first time someone signs in. With `false`, only people who already have a Leantime account with the same email can sign in.
- `LEAN_OIDC_DEFAULT_ROLE` is the role for new accounts: 5 Read Only, 10 Commenter, 20 Editor, 30 Company Manager, 40 Administrator.

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 5: Test it

1. Open Leantime's login page in a private browser window. Below the login form you'll see **Sign in with OIDC** (**OIDC Login** before Leantime 3.19).
2. Click it and sign in to Pocket ID with a passkey.
3. Pocket ID asks once: "Allow access. Leantime wants to use your account." Click **Continue to Leantime**. You land on the Leantime dashboard.
4. As an administrator, open **Company → User Management** in Leantime. The new person is there with their first and last name and the default role. Change their role or add them to projects as usual.

## Errors and how to fix them

### Why does Leantime say "Your identity provider reports that the email address of your account is not verified"?
The person's address in Pocket ID isn't verified. Turn on **Treat new addresses as verified** before you add people (step 3), or let them verify their address by email.

### Why does the sign-in fail with "Redirect URL is using an insecure protocol"?

Leantime's callback is on `http://`. Pocket ID only accepts `https://` callbacks. Put Leantime on HTTPS and set `LEAN_APP_URL` to the `https://` address. Then update **Callback URLs** in Pocket ID.

### Why does Pocket ID say "Something went wrong" and ask for HTTPS?

Pocket ID itself runs on an `http://` address. Open it over HTTPS and set its `APP_URL` to that address.

### Why does Leantime say "The received provider … does not match the local setting …"?
`LEAN_OIDC_PROVIDER_URL` isn't exactly the issuer. Copy **Issuer** from the client's **Connection details** in Pocket ID.

### Why doesn't the Sign in with OIDC button appear?

`LEAN_OIDC_ENABLE` isn't `true`, or the container wasn't recreated after you changed `.env`.

## Can an AI assistant set this up?

Yes. An AI assistant that can run commands (Claude Code, Cursor, Codex or similar) can do most of this setup. A chat assistant (Claude, ChatGPT) can guide you step by step. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/pocket-id-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with Pocket ID, using
Leantime's built-in OIDC support. Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Pocket ID 3.3 runs at https://id.example.com
- New users should get a Leantime account as Editor.

Walk me through it one step at a time and wait for me to confirm each step.
Use only setting names and menu labels from the guide. Remember the access
setting in step 2 and the email setting in step 3. Don't ask me for the client
secret; I'll put it into .env myself.
```

**3. When something fails, give it the exact error.** Copy the message from Leantime's login page or the last lines of `docker compose logs leantime`, and ask what it means according to the guide.

**What not to paste into an AI chat:** the client secret, your `.env` file with passwords, admin passwords, or tokens. Replace them with `<client secret>` and so on. The assistant doesn't need them to help.

## Does this work with the Leantime mobile app?

Yes. The app shows **Sign in with SSO** when your server uses Leantime's built-in OIDC sign-in. It also needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin on your server. See [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every OIDC setting
- [Set up Keycloak single sign-on](/installation/keycloak-sso/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
