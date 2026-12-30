---
title: "Set up LDAP sign-in with lldap or OpenLDAP"
description: "LDAP sign-in (SSO) for self-hosted Leantime with lldap or OpenLDAP: the LEAN_LDAP settings, names, roles from groups and the OpenLDAP memberOf fixes."
head:
  - tag: title
    content: "LDAP SSO for Leantime with lldap or OpenLDAP"
edition: self-hosted
checked: "3.18"
glance:
  minutes: 20
  level: "Some experience"
  needs:
    - "An lldap or OpenLDAP server that Leantime can reach"
    - "Self-hosted Leantime. The official Docker image already has PHP's LDAP extension."
  where:
    - "Leantime's `.env` file, or the Leantime container's environment"
    - "For OpenLDAP: its configuration (`cn=config`), as its administrator"
    - "Leantime's login page"
  result: "People sign in to Leantime with their directory username and password. Their account, name and role are created on the first sign-in."
---

Leantime can check sign-ins against your LDAP directory. People type their directory username and password on Leantime's normal login page. On their first sign-in, Leantime creates their account with their name, email and a role from their groups.

This guide covers lldap and OpenLDAP. For Active Directory, see [LDAP Configuration](/installation/authentication-configuration/#ldap-configuration).

:::note
Checked with Leantime 3.18, lldap 0.6 and OpenLDAP 2.6. The catches are in [Errors and how to fix them](#errors-and-how-to-fix-them)
:::

## How does LDAP sign-in work?

When someone signs in, Leantime connects to your directory as that person. It uses `uid=<what they typed>,<LEAN_LDAP_DN>` and the password they typed. If that works, Leantime reads their own entry: email, name and groups.

Two things follow from that:

- **People sign in with their username, not their email.** The login box says "Enter username or email", but with lldap and OpenLDAP only the username works.
- **People must be able to read their own email, name and groups** in the directory. lldap allows that. OpenLDAP may hide groups (see step 3).

## Step 1: Find your directory's details

| What | lldap | OpenLDAP |
|---|---|---|
| Host and port | the lldap server, port `3890` | your server, usually port `389` |
| Where people are (`LEAN_LDAP_DN`) | `ou=people,dc=example,dc=com` | for example `ou=people,dc=example,dc=org` |
| Username attribute | `uid` | usually `uid` |
| First and last name | `givenName`, `sn` | `givenName`, `sn` |
| Groups | `memberOf`, always on | `memberOf` only with the memberOf overlay (step 3) |

For lldap, `dc=example,dc=com` is the base DN you chose with `LLDAP_LDAP_BASE_DN`.

## Step 2: Connect Leantime to the directory

Add these to Leantime's `.env` file, or to the environment of the Leantime container. This example is for lldap:

```ini
LEAN_LDAP_USE_LDAP = true
LEAN_LDAP_LDAP_TYPE = 'OL'
LEAN_LDAP_HOST = 'lldap.example.com'
LEAN_LDAP_PORT = 3890
LEAN_LDAP_DN = 'ou=people,dc=example,dc=com'
LEAN_LDAP_KEYS = '{"username":"uid","groups":"memberof","email":"mail","firstname":"givenname","lastname":"sn"}'
LEAN_LDAP_GROUP_ASSIGNMENT = '{"30":{"ltRole":"manager","ldapRole":"cn=leantime-managers"},"40":{"ltRole":"admin","ldapRole":"cn=leantime-admins"}}'
LEAN_LDAP_DEFAULT_ROLE_KEY = 20
```

- `LEAN_LDAP_LDAP_TYPE = 'OL'` is right for both lldap and OpenLDAP.
- `LEAN_LDAP_KEYS` maps first and last name. Without it, Leantime puts the whole display name in **First name** and leaves **Last name** empty. Write it on one line, in single quotes.
- `LEAN_LDAP_GROUP_ASSIGNMENT` gives members of a group a higher role. The group name is matched as text inside their `memberOf` values. Roles: 30 Manager, 40 Administrator, 50 Owner.
- `LEAN_LDAP_DEFAULT_ROLE_KEY` is the role for everyone else: 20 Editor.
- **Is the directory on another server? Use LDAPS.** With host and port, passwords travel to the directory unencrypted. That's only fine on the same machine or on a private network you trust. For LDAPS, set `LEAN_LDAP_URI = 'ldaps://ldap.example.com:636'` instead of host and port (see [LDAPS](/installation/authentication-configuration/#basic-configuration)).

Then apply the settings. With Docker Compose, run `docker compose up -d`. With `docker run`, start a new container with the settings, as for an [update](/installation/docker/#how-do-i-update-leantime-in-docker). A restart alone keeps the old settings. On a server, reload PHP-FPM or your web server.

## Step 3 (OpenLDAP only): Make groups visible

lldap needs nothing here. A plain OpenLDAP doesn't send `memberOf`, so roles from groups don't work: everyone gets the default role. Two changes fix it. Run them as OpenLDAP's configuration administrator (`cn=admin,cn=config` in many setups). Replace `{1}mdb` with your database if it differs.

1. **Turn on the memberOf overlay.** This example is for groups of type `groupOfUniqueNames`. For `groupOfNames`, use `groupOfNames` and `member`:

   ```text
   dn: cn=module{0},cn=config
   changetype: modify
   add: olcModuleLoad
   olcModuleLoad: memberof.so

   dn: olcOverlay=memberof,olcDatabase={1}mdb,cn=config
   changetype: add
   objectClass: olcOverlayConfig
   objectClass: olcMemberOf
   olcOverlay: memberof
   olcMemberOfGroupOC: groupOfUniqueNames
   olcMemberOfMemberAD: uniqueMember
   olcMemberOfMemberOfAD: memberOf
   olcMemberOfRefint: TRUE
   ```

   The overlay only notices group changes made after you turn it on. Add the members of existing groups again, or create the groups again.

2. **Let people read their own groups.** Leantime reads the entry as the person who signs in. If your access rules list the attributes people may read, add `memberOf`. For example, add this rule before the final `to * by * none`:

   ```text
   dn: olcDatabase={1}mdb,cn=config
   changetype: modify
   add: olcAccess
   olcAccess: {3}to attrs=memberOf by self read by * break
   ```

   The number in `{3}` is the rule's position. Pick the position just before your last rule.

To check, search as the person, not as the administrator. Run this on the directory server, or use your `ldaps://` address, so the password isn't sent unencrypted:

```bash
ldapsearch -x -H ldap://ldap.example.org -D "uid=sam,ou=people,dc=example,dc=org" -W -b "ou=people,dc=example,dc=org" "(uid=sam)" memberOf
```

You should see a `memberOf:` line for each group.

## Step 4: Test it

1. Open Leantime's login page in a private browser window.
2. Type a directory **username** (not the email address) and its password, and click **Sign in** (**Login** before Leantime 3.19). You land on the Leantime dashboard.
3. As an administrator, open **Company → User Management**. The person is there with their first and last name, and the role from their group.

## Errors and how to fix them

### Why does Leantime say "That email or password didn't match" with the right password?

Before Leantime 3.19, the message is "Username or password incorrect!". The usual causes:

- The person typed their email address. With lldap and OpenLDAP, only the username works.
- `LEAN_LDAP_DN` doesn't point to where people are. Leantime looks for `uid=<username>,<LEAN_LDAP_DN>`.
- Leantime can't reach the server. Turn on `LEAN_DEBUG=1`: LDAP errors only reach the log in debug mode.

### Why does everyone get the default role?

- OpenLDAP: the memberOf overlay is off, or people can't read their own `memberOf` (step 3).
- The `ldapRole` text doesn't appear in the person's `memberOf` values.
- The account already existed. Leantime gives roles from groups **only when it creates the account**. Later group changes, including removal from an admin group, don't change the role. Change it in [User Management](/using-leantime/user-management/#how-do-i-change-someones-role-or-details).

### Why do new accounts have the full name as first name?

`LEAN_LDAP_KEYS` is missing or doesn't name `givenname` and `sn`. Fix existing accounts in User Management.

## Can people still sign in with a Leantime password?

Yes. Accounts that exist only in Leantime still sign in with their Leantime email and password. An example is the owner account from the installation. Leantime tries the directory first, then its own accounts. Keep one such administrator account, so you can get in when the directory is down.

## Can an AI assistant set this up?

Yes. An AI assistant that can edit files (Claude Code, Cursor, Codex or similar) can do most of this. A chat assistant (Claude, ChatGPT) can write the settings and LDIF for you. Either way, give it the facts first, so it doesn't guess setting names.

**1. Give it this guide.** Give it the Markdown address `https://docs.leantime.io/installation/ldap-sso.md`, or open that address and paste the text into the chat.

**2. Tell it your setup.** For example:

```text
I want my team to sign in to our self-hosted Leantime with our LDAP directory.
Follow the guide I pasted.

- Leantime 3.18 runs in Docker Compose at https://projects.example.com
- Our directory is OpenLDAP 2.6 at ldap.example.org; people are in
  ou=people,dc=example,dc=org; groups are groupOfUniqueNames
- Members of cn=leantime-admins should become Leantime administrators;
  everyone else Editor.

Walk me through it one step at a time and wait for me to confirm each step.
Use only setting names and LDIF from the guide. Don't ask me for passwords.
```

**3. When something fails, give it the exact error.** Copy it from Leantime's login page or from `docker compose logs leantime`. Turn on `LEAN_DEBUG=1` first, so LDAP errors reach the log.

**What not to paste into an AI chat:** directory admin passwords, people's passwords, or your `.env` file. Replace them with `<password>`. The assistant doesn't need them to help.

## Related

- [Authentication: OIDC, LDAP and single sign-on](/installation/authentication-configuration/): every LDAP setting, and Active Directory
- [User Management](/using-leantime/user-management/)
- [Secure your Leantime server](/installation/security-checklist/)
