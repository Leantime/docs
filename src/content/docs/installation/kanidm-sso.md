---
title: "Set up Kanidm single sign-on (SSO)"
description: "Set up Kanidm SSO for self-hosted Leantime with OpenID Connect (OIDC): the kanidm oauth2 commands, the RS256 switch Leantime needs and LEAN_OIDC."
head:
  - tag: title
    content: "Kanidm SSO for Leantime: OAuth2 and OIDC setup"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "A Kanidm server and the `kanidm` command-line tool, signed in as `idm_admin`"
  where:
    - "A terminal with the `kanidm` tool"
    - "Leantime's `.env` file, or the Leantime container's environment"
    - "Leantime's login page, in a private browser window"
  result: "A **Sign in with OIDC** button on Leantime's login page that signs people in with Kanidm."
---

Your team can sign in to Leantime with their Kanidm accounts. Leantime's built-in OpenID Connect (OIDC) support does it, so the web app needs no plugin. You set up the Kanidm side with the `kanidm` command-line tool.

One Kanidm default blocks the sign-in: Kanidm signs with elliptic-curve keys (ES256), and Leantime needs RSA (RS256). Step 2 switches that for Leantime's client only.

:::note
Checked with Leantime 3.18 and Kanidm 1.12. The errors you're most likely to see are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does Kanidm sign-in work?

Three addresses matter. Write yours down before you start:

| What | Example | Where you'll use it |
|---|---|---|
| Leantime's address | `https://projects.example.com` | `LEAN_APP_URL` in Leantime, and the client's landing page in Kanidm |
| Leantime's callback address | `https://projects.example.com/oidc/callback` | The client's redirect URL in Kanidm |
| The client's issuer in Kanidm | `https://idm.example.com/oauth2/openid/leantime` | `LEAN_OIDC_PROVIDER_URL` in Leantime |

When someone clicks **Sign in with OIDC**, Leantime sends them to Kanidm. They sign in there. Kanidm sends them back to the callback address. Leantime then logs them in by their email address.

## Step 1: Create a group and the client

Run these with the `kanidm` tool, signed in as `idm_admin` (`kanidm login -D idm_admin`). Replace the addresses with yours.

1. **Make a group** for the people who may use Leantime, and add them:

   ```bash
   kanidm group create leantime_users -D idm_admin
   kanidm group add-members leantime_users alex sam -D idm_admin
   ```

2. **Create the client.** `leantime` is the client name. `Leantime` is what people see. The address is Leantime's landing page:

   ```bash
   kanidm system oauth2 create leantime "Leantime" https://projects.example.com -D idm_admin
   ```

3. **Add the callback address:**

   ```bash
   kanidm system oauth2 add-redirect-url leantime https://projects.example.com/oidc/callback -D idm_admin
   ```

4. **Allow the group and the scopes Leantime asks for:**

   ```bash
   kanidm system oauth2 update-scope-map leantime leantime_users openid email profile -D idm_admin
   ```

   Only members of `leantime_users` get these scopes for Leantime.

5. **Show the client secret.** Treat it like a password:

   ```bash
   kanidm system oauth2 show-basic-secret leantime -D idm_admin
   ```

Everyone who signs in needs an email address in Kanidm, for example `kanidm person update alex --mail alex@example.com -D idm_admin`. Leantime finds the account by email.

## Step 2: Sign Leantime's tokens with RS256

Kanidm signs with ES256 by default. Leantime only accepts RS256, so switch this client to it:

```bash
kanidm system oauth2 warning-enable-legacy-crypto leantime -D idm_admin
```

This only changes the Leantime client. To check, open `https://idm.example.com/oauth2/openid/leantime/.well-known/openid-configuration`: `id_token_signing_alg_values_supported` now says `RS256`.

## Step 3: Connect Leantime to Kanidm

Add these to Leantime's `.env` file, or to the environment of the Leantime container:

```ini
LEAN_APP_URL = 'https://projects.example.com'
LEAN_OIDC_ENABLE = true
LEAN_OIDC_PROVIDER_URL = 'https://idm.example.com/oauth2/openid/leantime'
LEAN_OIDC_CLIENT_ID = 'leantime'
LEAN_OIDC_CLIENT_SECRET = '<secret from step 1>'
LEAN_OIDC_CREATE_USER = true
LEAN_OIDC_DEFAULT_ROLE = 20
LEAN_OIDC_FIELD_FIRSTNAME = 'name'
```

- `LEAN_OIDC_PROVIDER_URL` is Kanidm's address, then `/oauth2/openid/`, then the client name from step 1.
- `LEAN_OIDC_CLIENT_ID` is that client name.
- `LEAN_OIDC_FIELD_FIRSTNAME = 'name'` takes the person's display name from Kanidm. Kanidm doesn't send first and last name apart. So the whole name goes in **First name**, and **Last name** stays empty. Without this setting, both stay empty.
- `LEAN_OIDC_CREATE_USER = true` creates a Leantime account the first time someone signs in. With `false`, only people who already have a Leantime account with the same email can sign in.
- `LEAN_OIDC_DEFAULT_ROLE` is the role for new accounts: 5 Read Only, 10 Commenter, 20 Editor, 30 Company Manager, 40 Administrator.

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 4: Test it

1. Open Leantime's login page in a private browser window. Below the login form you'll see **Sign in with OIDC** (**OIDC Login** before Leantime 3.19).
2. Click it and sign in to Kanidm as a member of `leantime_users`.
3. Kanidm asks once: "Consent to Proceed to Leantime". Click **Proceed**. You land on the Leantime dashboard.
4. As an administrator, open **Company → User Management** in Leantime. The new person is there with the default role. Change their role or add them to projects as usual.

## Errors and how to fix them

### Why does Leantime say "Your identity provider signs tokens with an EC (elliptic-curve) key, which Leantime does not support yet"?
The client still signs with ES256. Run the command in step 2, then sign in again.

### Why does Leantime say "The received provider … does not match the local setting …"?
`LEAN_OIDC_PROVIDER_URL` isn't exactly the issuer. It must end in `/oauth2/openid/` and the client name. Copy `issuer` from the client's `/.well-known/openid-configuration` address.

### Why do new accounts have no name?

Set `LEAN_OIDC_FIELD_FIRSTNAME = 'name'` (step 3). Fix accounts that already exist in [User Management](/using-leantime/user-management/#how-do-i-change-someones-role-or-details).

### Why doesn't the Sign in with OIDC button appear?

`LEAN_OIDC_ENABLE` isn't `true`, or the container wasn't recreated after you changed `.env`.

## Can an AI assistant set this up?

Yes. Kanidm is set up with commands, so an AI assistant that can run commands (Claude Code, Cursor, Codex or similar) can do most of this. A chat assistant (Claude, ChatGPT) can give you each command to run. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/kanidm-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with Kanidm, using
Leantime's built-in OIDC support. Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Kanidm 1.12 runs at https://idm.example.com; I can run the kanidm tool as idm_admin
- People in the Kanidm group leantime_users should get a Leantime account as Editor.

Walk me through it one step at a time and wait for me to confirm each step.
Use only commands and setting names from the guide, including the RS256
switch in step 2. Don't ask me for the client secret; I'll put it into .env
myself.
```

**3. When something fails, give it the exact error.** Copy the message from Leantime's login page or the last lines of `docker compose logs leantime`, and ask what it means according to the guide.

**What not to paste into an AI chat:** the client secret, your `.env` file with passwords, admin passwords, or tokens. Replace them with `<client secret>` and so on. The assistant doesn't need them to help.

## Does this work with the Leantime mobile app?

Yes. The app shows **Sign in with SSO** when your server uses Leantime's built-in OIDC sign-in. It also needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin on your server. See [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every OIDC setting
- [Set up Keycloak single sign-on](/installation/keycloak-sso/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
