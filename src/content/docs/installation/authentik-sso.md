---
title: "Set up Authentik single sign-on (SSO)"
description: "Set up Authentik SSO for self-hosted Leantime with OpenID Connect (OIDC): create the application, send verified emails and set the LEAN_OIDC variables."
head:
  - tag: title
    content: "Authentik SSO for Leantime: OIDC setup guide"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "Self-hosted Leantime"
    - "An Authentik server, with an administrator account"
  where:
    - "Authentik's admin interface"
    - "Leantime's `.env` file, or the Leantime container's environment"
    - "Leantime's login page, in a private browser window"
  result: "A **Sign in with OIDC** button on Leantime's login page that signs people in with Authentik. People who sign in for the first time get a Leantime account automatically, if you allow it."
---

Your team can sign in to Leantime with their Authentik accounts. Leantime's built-in OpenID Connect (OIDC) support does it, so the web app needs no plugin.

One Authentik default blocks the first sign-in. It marks every email address as unverified, and Leantime refuses those. Step 2 fixes that.

:::note
Checked with Leantime 3.18 and Authentik 2026.11. The errors you're most likely to see are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does Authentik sign-in work?

Three addresses matter. Write yours down before you start:

| What | Example | Where you'll use it |
|---|---|---|
| Leantime's address | `https://projects.example.com` | `LEAN_APP_URL` in Leantime |
| Leantime's callback address | `https://projects.example.com/oidc/callback` | **Redirect URIs/Origins** in Authentik |
| The application's issuer in Authentik | `https://auth.example.com/application/o/leantime/` | `LEAN_OIDC_PROVIDER_URL` in Leantime |

When someone clicks **Sign in with OIDC**, Leantime sends them to Authentik. They sign in there. Authentik sends them back to the callback address. Leantime then logs them in by their email address.

## Step 1: Create the application in Authentik

1. Open Authentik's admin interface and go to **Applications → Applications**.
2. Click **New Application**. A wizard opens.
3. **Application:** enter `Leantime` as **Application Name**. The **Slug** fills in as `leantime`. Click **Next**.
4. **Choose a Provider:** click **OAuth2/OpenID Provider**, then **Next**.
5. **Configure Provider:**
   - **Authorization Flow:** choose `default-provider-authorization-explicit-consent`. People then confirm once that Leantime may see their email and profile.
   - Leave **Client Type** on **Confidential**.
   - Copy the **Client ID** and the **Client Secret**. Treat the secret like a password.
   - Under **Redirect URIs/Origins (RegEx)**, click **Add entry**. Leave **Strict** and **Authorization**, and enter `https://projects.example.com/oidc/callback`.
   - Leave **Signing Key** on **authentik Self-signed Certificate**. Leantime needs tokens signed with an RSA key (RS256), and this certificate is one.
   - Click **Next**.
6. **Configure Bindings:** click **Next**. Without bindings, everyone in Authentik can use Leantime.
7. **Review and Submit Application:** click **Create Application**, then **Finish**.

To see the issuer, open **Applications → Providers → Provider for Leantime**. It's under **OpenID Configuration Issuer**.

## Step 2: Send verified email addresses

Leantime finds the account by email address, so it refuses addresses that the provider marks as unverified. Authentik's default email mapping marks every address as unverified. Replace it with your own:

1. Go to **Customization → Property Mappings** and click **New Property Mapping**.
2. Choose **Scope Mapping**.
3. Fill in:
   - **Mapping Name:** `Leantime email (verified)`
   - **Scope name:** `email`
   - **Description:** `Email address`. People see it when they confirm.
   - **Expression:**

     ```python
     return {"email": request.user.email, "email_verified": True}
     ```

4. Click **Create**.
5. Go to **Applications → Providers**, open **Provider for Leantime** and click **Edit**.
6. Open **Advanced protocol settings**. Under **Scopes**, select **authentik default OAuth Mapping: OpenID 'email'** in the selected list and click **Remove**. Select **Leantime email (verified)** and click **Add**.
7. Click **Save Changes**.

This mapping treats every email address in Authentik as verified. Use it when you or your directory set the addresses. Can people type in their own address without confirming it? Then use a mapping that checks it (see Authentik's guide [Verify email addresses](https://docs.goauthentik.io/add-secure-apps/providers/oauth2/verify-email-address/)).

## Step 3: Connect Leantime to Authentik

Add these to Leantime's `.env` file, or to the environment of the Leantime container:

```ini
LEAN_APP_URL = 'https://projects.example.com'
LEAN_OIDC_ENABLE = true
LEAN_OIDC_PROVIDER_URL = 'https://auth.example.com/application/o/leantime/'
LEAN_OIDC_CLIENT_ID = '<client ID from step 1>'
LEAN_OIDC_CLIENT_SECRET = '<client secret from step 1>'
LEAN_OIDC_CREATE_USER = true
LEAN_OIDC_DEFAULT_ROLE = 20
```

- `LEAN_OIDC_PROVIDER_URL` is the **OpenID Configuration Issuer** from step 1, with nothing added.
- `LEAN_OIDC_CREATE_USER = true` creates a Leantime account the first time someone signs in. With `false`, only people who already have a Leantime account with the same email can sign in.
- `LEAN_OIDC_DEFAULT_ROLE` is the role for new accounts: 5 Read Only, 10 Commenter, 20 Editor, 30 Company Manager, 40 Administrator.

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 4: Test it

1. Open Leantime's login page in a private browser window. Below the login form you'll see **Sign in with OIDC** (**OIDC Login** before Leantime 3.19).
2. Click it and sign in with an Authentik user who has an email address.
3. Authentik asks once: "You're about to sign into Leantime." Click **Continue**. You land on the Leantime dashboard.
4. As an administrator, open **Company → User Management** in Leantime. The new person is there with the default role. Change their role or add them to projects as usual.

**Names:** Authentik sends a person's full name, not first and last name apart. So Leantime puts the whole name in **First name** and leaves **Last name** empty. An administrator can change it in [User Management](/using-leantime/user-management/#how-do-i-change-someones-role-or-details).

## Errors and how to fix them

### Why does Leantime say "Your identity provider reports that the email address of your account is not verified"?
The provider still uses Authentik's default email mapping. Replace it as in step 2. Keep only one email mapping on the provider.

### Why does Leantime say "The received provider … does not match the local setting …"?
`LEAN_OIDC_PROVIDER_URL` isn't exactly the issuer. Copy **OpenID Configuration Issuer** from the provider's page in Authentik and paste it as the setting.

### Why does Authentik say the redirect URI is invalid?

The callback address in **Redirect URIs/Origins** doesn't match Leantime's. Check `LEAN_APP_URL`: Leantime builds the callback from it, so `http://` versus `https://` or a missing port makes them differ.

### What do "Undefined array key kid" and "JWT could not be decoded" mean?

The provider has no **Signing Key**, an elliptic-curve (EC) one, or an **Encryption Key**. Choose an RSA signing key, like **authentik Self-signed Certificate**, and leave **Encryption Key** empty.

### Why doesn't the Sign in with OIDC button appear?

`LEAN_OIDC_ENABLE` isn't `true`, or the container wasn't recreated after you changed `.env`.

## Can an AI assistant set this up?

Yes. An AI assistant that can run commands (Claude Code, Cursor, Codex or similar) can do most of this setup. A chat assistant (Claude, ChatGPT) can guide you step by step. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/authentik-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with Authentik, using
Leantime's built-in OIDC support. Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Authentik 2026.11 runs at https://auth.example.com
- New users should get a Leantime account as Editor.

Walk me through it one step at a time and wait for me to confirm each step.
Use only setting names and menu labels from the guide. Remember the email
mapping in step 2. Don't ask me for
the client secret; I'll put it into .env myself.
```

**3. When something fails, give it the exact error.** Copy the message from Leantime's login page or the last lines of `docker compose logs leantime`, and ask what it means according to the guide.

**What not to paste into an AI chat:** the client secret, your `.env` file with passwords, admin passwords, or tokens. Replace them with `<client secret>` and so on. The assistant doesn't need them to help.

## Does this work with the Leantime mobile app?

Yes. The app shows **Sign in with SSO** when your server uses Leantime's built-in OIDC sign-in. It also needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin on your server. See [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every OIDC setting
- [Set up Keycloak single sign-on](/installation/keycloak-sso/)
- [Advanced Authentication plugin](/plugins/advanced-authentication/): sign-in buttons for several providers, SAML, and mobile app sign-in
