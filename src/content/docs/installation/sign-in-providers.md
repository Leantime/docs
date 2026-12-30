---
title: "Single sign-on for Leantime: choose a provider"
description: "Self-hosted SSO for Leantime: which OIDC and LDAP providers work, tested setup guides for each, and what each sign-in error message means and how to fix it."
head:
  - tag: title
    content: "Self-hosted SSO for Leantime: providers and error fixes"
edition: self-hosted
checked: "3.18"
---

Self-hosted Leantime can let people sign in with the accounts they already have. Three ways are built in or available:

- **OpenID Connect (OIDC)**, built in: works with Keycloak, Authentik, Pocket ID, Kanidm, Authelia, Nextcloud and other OIDC providers.
- **LDAP**, built in: works with lldap, OpenLDAP and Active Directory.
- **The [Advanced Authentication](/plugins/advanced-authentication/) plugin**: sign-in buttons for Google, Microsoft, GitHub and others, and SAML 2.0.

This page compares the providers, links a tested guide for each, and explains the sign-in error messages Leantime shows.

## Which providers have a tested guide?

Each guide was tested with a real sign-in. Most providers need one or two settings changed from their defaults. The last column says which.

| Provider | Guide | What to change from the defaults | Checked with |
|---|---|---|---|
| Keycloak | [Keycloak SSO](/installation/keycloak-sso/) | Mark users' emails as verified | Keycloak 26.8 |
| Authentik | [Authentik SSO](/installation/authentik-sso/) | A custom email mapping that sends verified emails | Authentik 2026.11 |
| Nextcloud | [Sign in with Nextcloud](/installation/nextcloud-sso/) | Two settings in the OIDC Identity Provider app | Nextcloud 35 |
| Pocket ID | [Pocket ID SSO](/installation/pocket-id-sso/) | HTTPS on both sides. Choose who may sign in. Let only admins set email addresses, then treat them as verified. | Pocket ID 3.3 |
| Kanidm | [Kanidm SSO](/installation/kanidm-sso/) | Switch the client to RS256 | Kanidm 1.12 |
| Authelia | [Authelia SSO](/installation/authelia-sso/) | `client_secret_post` and a claims policy | Authelia 4.39 |
| lldap, OpenLDAP | [LDAP sign-in](/installation/ldap-sso/) | OpenLDAP only: memberOf overlay and an access rule, for roles from groups | lldap 0.6, OpenLDAP 2.6 |

Google, Microsoft Entra ID, GitHub and Active Directory have settings on the [Authentication](/installation/authentication-configuration/) page.

## Which one should I use?

Use the one your team already has. If you're choosing a new one, pick by what you need:

- **You want passkeys and little to run:** Pocket ID is small, and people sign in without passwords.
- **You need groups, many apps and fine-grained rules:** Keycloak or Authentik.
- **You already use Nextcloud for your team:** let Nextcloud be the provider.
- **You have a user directory but no OIDC:** use LDAP with lldap or OpenLDAP.

Leantime works the same way with all of them. It finds the account by email address. It can create the account on the first sign-in, with `LEAN_OIDC_CREATE_USER = true` for OIDC. With LDAP, accounts are always created on the first sign-in.

## What does every OIDC provider need to send?

Leantime checks these on every sign-in. Each provider guide sets them up:

- **The callback address** `https://<your Leantime>/oidc/callback`, registered with the provider.
- **The exact issuer** in `LEAN_OIDC_PROVIDER_URL`. Copy `issuer` from the provider's `/.well-known/openid-configuration`.
- **RS256 signatures.** Tokens signed with an elliptic-curve (EC) key, like ES256, are refused.
- **The email in the ID token.** Leantime reads the email and names from the ID token. It doesn't fetch them from the provider's userinfo address when an ID token is there.
- **A verified email,** or no `email_verified` claim at all. An address the provider marks as unverified is refused, unless you set `LEAN_OIDC_REQUIRE_VERIFIED_EMAIL = false`.
- **The client secret in the request body** (`client_secret_post`).

## Do people still need Leantime's two-factor code?

Not after signing in with OIDC, from Leantime 3.19.1. So turn on a second step at your provider. The same goes for the plugin's sign-in buttons (see [Advanced Authentication](/plugins/advanced-authentication/#do-people-still-need-leantimes-two-factor-code)). LDAP sign-ins still ask for Leantime's code, if the person has turned it on.

## Sign-in error messages

The messages Leantime shows on its login page, with their cause and fix.

### What does "Unable to read email to log you in" mean?
Leantime found no email in what the provider sent. The provider keeps the email out of the ID token, or the person has no email address there.
**Fix:** make the provider put the email in the ID token. See [Nextcloud](/installation/nextcloud-sso/#why-does-leantime-say-unable-to-read-email-to-log-you-in) and [Authelia](/installation/authelia-sso/#why-does-leantime-say-unable-to-read-email-to-log-you-in). For other providers, check that the `email` scope is allowed for the client.

### What does "Your identity provider reports that the email address of your account is not verified" mean?
The provider sent `email_verified: false`.
**Fix:** verify the address at the provider, or make the provider send verified addresses. See [Keycloak](/installation/keycloak-sso/#step-3-make-sure-users-have-a-verified-email), [Authentik](/installation/authentik-sso/#step-2-send-verified-email-addresses), [Nextcloud](/installation/nextcloud-sso/#step-2-change-two-settings) and [Pocket ID](/installation/pocket-id-sso/#step-3-send-verified-email-addresses).

### What does "Your identity provider signs tokens with an EC (elliptic-curve) key, which Leantime does not support yet" mean?
The provider signs with ES256 or a similar EC algorithm.
**Fix:** sign with an RSA key (RS256). For Kanidm, see [step 2 of the Kanidm guide](/installation/kanidm-sso/#step-2-sign-leantimes-tokens-with-rs256).

### What does "The used algorythm … is not yet supported" mean?
The provider signs with an algorithm other than RS256, for example HS256.
**Fix:** choose an RSA signing key (RS256) at the provider.

### What does "The received provider … does not match the local setting …" mean?
`LEAN_OIDC_PROVIDER_URL` isn't exactly the provider's issuer.
**Fix:** copy `issuer` from the provider's `/.well-known/openid-configuration` and paste it as the setting. A trailing slash doesn't matter.

### What does "Failed to retrieve tokens: … invalid_client …" mean?
The provider didn't accept Leantime's client ID or secret, or how it sent them.
**Fix:** check `LEAN_OIDC_CLIENT_ID` and `LEAN_OIDC_CLIENT_SECRET`. Leantime sends the secret in the request body (`client_secret_post`). Authelia needs that set on the client (see [Authelia](/installation/authelia-sso/#errors-and-how-to-fix-them)).

### What does "Your identity provider refused the sign-in (…)" mean?
Older versions say "refused the login". The provider sent an error back instead of a sign-in. The text in brackets is the provider's own reason, for example:

- `access_denied`: the person clicked Deny, or isn't allowed to use the app at the provider.
- `invalid_request` with "insecure protocol": the callback is on `http://`. Pocket ID only accepts `https://`.
- A redirect URI error: the callback registered at the provider doesn't match. Leantime builds it from `LEAN_APP_URL`.

### What does "User has not been created yet, please contact your workspace owner" mean?
The person has no Leantime account with that email, and `LEAN_OIDC_CREATE_USER` isn't `true`.
**Fix:** create the account in Leantime with the same email, or set `LEAN_OIDC_CREATE_USER = true`.

### What does "Leantime couldn't find your account" mean?
Leantime couldn't create an account for this person on their first sign-in.
**Fix:** check the person's email address at the provider. An administrator can also create the account in Leantime with that email.

### What does "Your Leantime account is not active. Please contact your workspace owner" mean?
The account exists in Leantime, but it's deactivated, or the person hasn't accepted their invitation yet.
**Fix:** activate the account in [User Management](/using-leantime/user-management/), or ask the person to accept the invitation first.

### What does "Sign-in with OpenID Connect is not switched on for this workspace" mean?
`LEAN_OIDC_ENABLE` isn't `true`.
**Fix:** set it, then apply the settings (in Docker, recreate the container).

### What does "The identity token from your provider is not valid for this application (…)" mean?
A check on the ID token failed. The text in brackets says which: for example `audience mismatch`, `token expired` or `nonce mismatch`.
**Fix:** `audience mismatch` means the client ID doesn't match. `token expired` or `token issued in the future` usually means a server clock is wrong. Set both servers to sync their time. For `nonce mismatch`, start the sign-in again from Leantime's login page.

### What does "The received Token could not be validated" mean?
Leantime couldn't confirm that the ID token was signed by your provider.
**Fix:** check that `LEAN_OIDC_PROVIDER_URL` points to the right provider, then try again.

### What does "The format for the public signing key is not yet supported" mean?
Leantime can't read the kind of key the provider publishes.
**Fix:** use an RSA signing key (RS256) at the provider.

### What does "The returned token types are not yet supported" mean?
The provider sent neither an ID token nor an access token.
**Fix:** check that the `openid` scope and the authorization code flow are allowed for the client.

### What does "JWT token could not be decoded" mean?
The ID token doesn't name the key it was signed with (`kid`).
**Fix:** give the provider's signing key an ID, so it's sent along with each token.

### What does "Your identity provider didn't finish the sign-in" mean?
The person came back to Leantime without a sign-in code. This can happen when they open the callback address directly, for example from a bookmark.
**Fix:** start again from Leantime's login page.

### What does "The returned state was deemed invalid" mean?
The sign-in started in one browser session and came back in another. The session cookie can also get lost.
**Fix:** start again from Leantime's login page. If it keeps happening, check `LEAN_SESSION_SECURE` and `LEAN_APP_URL` (see [Correct password, but the login page just reloads](/installation/authentication-configuration/#correct-password-but-the-login-page-just-reloads)).

### What does "That email or password didn't match" mean with LDAP?

Before Leantime 3.19, the message is "Username or password incorrect!". With lldap or OpenLDAP, people must type their **username**, not their email. Also check `LEAN_LDAP_DN`. See [LDAP sign-in](/installation/ldap-sso/#why-does-leantime-say-that-email-or-password-didnt-match-with-the-right-password).

## Can an AI assistant help with sign-in errors?

Yes. Give your assistant the Markdown copy of this page, `https://docs.leantime.io/installation/sign-in-providers.md`, and the guide for your provider. Then paste the exact error message from Leantime's login page and ask what it means according to the guide. Don't paste client secrets, passwords or your `.env` file.

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every setting
- [Advanced Authentication plugin](/plugins/advanced-authentication/)
- [Secure your Leantime server](/installation/security-checklist/)
