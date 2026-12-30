---
title: "Set up Authelia single sign-on (SSO)"
description: "Set up Authelia SSO for self-hosted Leantime with OpenID Connect (OIDC): the client for configuration.yml, the two settings Leantime needs and LEAN_OIDC."
head:
  - tag: title
    content: "Authelia SSO for Leantime: OIDC client configuration"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "Authelia with its OpenID Connect provider set up (`identity_providers.oidc`, with an RSA key in `jwks`)"
    - "Access to Authelia's `configuration.yml`"
  where:
    - "Authelia's `configuration.yml`"
    - "A terminal, to hash the client secret and restart Authelia"
    - "Leantime's `.env` file, or the Leantime container's environment"
  result: "A **Sign in with OIDC** button on Leantime's login page that signs people in with Authelia."
---

Your team can sign in to Leantime with their Authelia accounts. Leantime's built-in OpenID Connect (OIDC) support does it, so the web app needs no plugin. You add Leantime as a client in Authelia's `configuration.yml`.

Two Authelia defaults block the sign-in, and both are fixed in the client below:

- Authelia expects the client secret in a header. Leantime sends it in the request body.
- Authelia doesn't put the email address in the ID token. Leantime reads the email from there.

:::note
Checked with Leantime 3.18 and Authelia 4.39. The errors you're most likely to see are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does Authelia sign-in work?

Three addresses matter. Write yours down before you start:

| What | Example | Where you'll use it |
|---|---|---|
| Leantime's address | `https://projects.example.com` | `LEAN_APP_URL` in Leantime |
| Leantime's callback address | `https://projects.example.com/oidc/callback` | `redirect_uris` in Authelia |
| Authelia's address (the issuer) | `https://auth.example.com` | `LEAN_OIDC_PROVIDER_URL` in Leantime |

When someone clicks **Sign in with OIDC**, Leantime sends them to Authelia. They sign in there. Authelia sends them back to the callback address. Leantime then logs them in by their email address.

This guide assumes Authelia's OpenID Connect provider already runs: `identity_providers.oidc` has an `hmac_secret` and an RSA key under `jwks`. Leantime only accepts RS256 signatures, so the key must be RSA. See Authelia's [OpenID Connect provider](https://www.authelia.com/configuration/identity-providers/openid-connect/provider/) documentation if you haven't set it up.

## Step 1: Make a client secret

Choose a long random secret, for example with `openssl rand -hex 32`. Keep it for Leantime in step 3.

Authelia stores only a hash of it. Make the hash with Authelia's own tool:

```bash
docker run --rm authelia/authelia authelia crypto hash generate pbkdf2 --variant sha512 --password '<your secret>'
```

Copy the line after `Digest:`. It starts with `$pbkdf2-sha512$`.

## Step 2: Add Leantime to configuration.yml

Under `identity_providers.oidc`, add a claims policy and the client. Replace the addresses and the hash with yours:

```yaml
identity_providers:
  oidc:
    # hmac_secret and jwks stay as they are
    claims_policies:
      leantime:
        id_token: ['email', 'email_verified', 'name', 'given_name', 'family_name', 'preferred_username']
    clients:
      - client_id: 'leantime'
        client_name: 'Leantime'
        client_secret: '$pbkdf2-sha512$...'   # the hash from step 1
        public: false
        authorization_policy: 'two_factor'
        claims_policy: 'leantime'
        require_pkce: true
        pkce_challenge_method: 'S256'
        redirect_uris:
          - 'https://projects.example.com/oidc/callback'
        scopes: ['openid', 'email', 'profile']
        response_types: ['code']
        grant_types: ['authorization_code']
        token_endpoint_auth_method: 'client_secret_post'
```

What the important lines do:

- `token_endpoint_auth_method: 'client_secret_post'` matches how Leantime sends the secret. Without it, the sign-in fails with `invalid_client`.
- `claims_policy: 'leantime'` puts the email and name in the ID token. Without it, the sign-in fails with "Unable to read email to log you in".
- `authorization_policy: 'two_factor'` makes Authelia ask for a second step, like a code from a phone. From version 3.19.1, Leantime doesn't ask for its own two-factor code after this sign-in. Use `one_factor` only if a password alone is enough for your team.
- `require_pkce` is safe to keep on. Leantime sends PKCE.

Restart Authelia to load the change, for example with `docker compose restart authelia`. If the file has a mistake, Authelia's log says what's wrong.

## Step 3: Connect Leantime to Authelia

Add these to Leantime's `.env` file, or to the environment of the Leantime container:

```ini
LEAN_APP_URL = 'https://projects.example.com'
LEAN_OIDC_ENABLE = true
LEAN_OIDC_PROVIDER_URL = 'https://auth.example.com'
LEAN_OIDC_CLIENT_ID = 'leantime'
LEAN_OIDC_CLIENT_SECRET = '<your secret from step 1, not the hash>'
LEAN_OIDC_CREATE_USER = true
LEAN_OIDC_DEFAULT_ROLE = 20
```

- `LEAN_OIDC_PROVIDER_URL` is Authelia's address, the same as `authelia_url` in its session settings.
- `LEAN_OIDC_CLIENT_SECRET` is the secret itself. The hash only goes into Authelia.
- `LEAN_OIDC_CREATE_USER = true` creates a Leantime account the first time someone signs in. With `false`, only people who already have a Leantime account with the same email can sign in.
- `LEAN_OIDC_DEFAULT_ROLE` is the role for new accounts: 5 Read Only, 10 Commenter, 20 Editor, 30 Company Manager, 40 Administrator.

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 4: Test it

1. Open Leantime's login page in a private browser window. Below the login form you'll see **Sign in with OIDC** (**OIDC Login** before Leantime 3.19).
2. Click it and sign in to Authelia.
3. Authelia shows a **Consent Request** for Leantime, with openid, profile and email. Click **Accept**. You land on the Leantime dashboard.
4. As an administrator, open **Company → User Management** in Leantime. The new person is there with their first and last name and the default role. Change their role or add them to projects as usual.

## Errors and how to fix them

### Why does Leantime say "Failed to retrieve tokens: … invalid_client …"?
The client doesn't have `token_endpoint_auth_method: 'client_secret_post'`. Authelia's log says the same: the request used `client_secret_post`, but the client only supports `client_secret_basic`. Add the line and restart Authelia. This also shows when `LEAN_OIDC_CLIENT_SECRET` doesn't match the hash in Authelia.

### Why does Leantime say "Unable to read email to log you in"?
The client has no claims policy that puts the email in the ID token. Add `claims_policies` and `claims_policy` as in step 2. It also shows when the person has no email address in Authelia.

### Why does Leantime say "The received provider … does not match the local setting …"?
`LEAN_OIDC_PROVIDER_URL` isn't exactly Authelia's address. Copy `issuer` from `https://auth.example.com/.well-known/openid-configuration`.

### Why doesn't the Sign in with OIDC button appear?

`LEAN_OIDC_ENABLE` isn't `true`, or the container wasn't recreated after you changed `.env`.

## Can an AI assistant set this up?

Yes. Authelia is set up in a YAML file. So an AI assistant that can edit files (Claude Code, Cursor, Codex or similar) can do most of this. A chat assistant (Claude, ChatGPT) can write the client block for you. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/authelia-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with Authelia, using
Leantime's built-in OIDC support. Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Authelia 4.39 runs at https://auth.example.com; its OIDC provider is set up
- New users should get a Leantime account as Editor.

Add the Leantime client to configuration.yml exactly as in step 2, including
client_secret_post and the claims policy. Don't ask me for the client secret;
I'll make the hash and put the secret into .env myself.
```

**3. When something fails, give it the exact error.** Copy the message from Leantime's login page or the last lines of the logs. Ask what it means according to the guide. Authelia's log often names the exact setting.

**What not to paste into an AI chat:** the client secret, your `.env` file, Authelia's `hmac_secret` and private key, passwords and tokens. Replace them with `<client secret>` and so on. The assistant doesn't need them to help.

## Does this work with the Leantime mobile app?

Yes. The app shows **Sign in with SSO** when your server uses Leantime's built-in OIDC sign-in. It also needs the [Advanced Authentication](/plugins/advanced-authentication/) plugin on your server. See [Set up the mobile app on a self-hosted server](/installation/mobile-app-setup/#how-does-my-team-sign-in).

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every OIDC setting
- [Authelia's own Leantime integration guide](https://www.authelia.com/integration/openid-connect/clients/leantime/): the same two settings, from Authelia's side
- [Set up Keycloak single sign-on](/installation/keycloak-sso/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
