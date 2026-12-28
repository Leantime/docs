---
title: "Your account and settings"
description: "Change your Leantime profile, photo, password and two-factor authentication, language, time zone and work hours, and the theme, font and colors."
head:
  - tag: title
    content: "Leantime account settings: password, 2FA, language, theme"
checked: "3.15"
---

Account Settings is where you change your own details: your name, email and photo, your password and two-factor authentication, your language, time zone and work hours, how Leantime looks, and which notifications you get. Changes here only affect you.

## How do I open my account settings?

Click your profile picture (or your initials) at the top right, then **My Profile**. **Account Settings** opens. The same menu also goes straight to **Theme**, **Background** and **Settings**. **Sign Out** is there too.

![Leantime's account menu under the profile picture: My Profile, Theme, Background, Settings, Support Leantime and Sign Out](/_images/using-leantime/leantime-account-menu.webp)

| Tab | What you change there |
| --- | --- |
| **Profile information** | Your name, email, phone and photo |
| **Security** | Your password and two-factor authentication |
| **Settings** | Language, date format, time format, time zone and work hours |
| **Notifications** | Which notifications you get, by email and on your phone (see [Notifications](/using-leantime/notifications/)) |
| **Webhooks** | Sending your notifications to a web address of your own (see [Can I get notifications in Slack, Discord or another chat tool?](/using-leantime/notifications/#can-i-get-notifications-in-slack-discord-or-another-chat-tool)) |
| **Theme** | Light or dark mode, the font and the colors |
| **Background** | The color gradient or a picture behind your pages |
| **Personal Access Tokens** | Tokens for your own scripts and tools (see [Use the Leantime API](/api/usage/#how-do-i-create-a-personal-access-token)) |

## How do I change my name, email or photo?

Open the **Profile information** tab.

![The Profile information tab: name, email and phone, the profile photo upload, and Employee Information](/_images/using-leantime/leantime-account-profile.webp)

- **Name, email and phone:** change them and click **Save**. Your email is also what you sign in with. Use the new address the next time you sign in. Each email can belong to only one person in Leantime.
- **Photo:** on the right, click **Select File** and choose a JPG, PNG, GIF or WebP picture. Move and zoom it until it fits the circle. Then click **Save** under it.
- **Job title, job level and department** (under **Employee Information**) are set by an administrator in [User Management](/using-leantime/user-management/#how-do-i-change-someones-role-or-details).

If your company signs you in with LDAP or single sign-on, your name, email and phone are grayed out. Change them in your company's sign-in system. If your email changes there, ask an administrator to change it in Leantime's [User Management](/using-leantime/user-management/#how-do-i-change-someones-role-or-details) before you next sign in. Leantime finds your account by email. With the new address, it refuses the sign-in or creates a second account.

## How do I change my password?

1. Open the **Security** tab.
2. Enter your **Old Password**, then your **New Password** twice.
3. Click **Save**.

A password needs at least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character.

In Leantime 3.16 and later, changing your password also disconnects the apps you connected by signing in, like an AI assistant connected with OAuth. Connect them again afterwards (see [Which apps are connected?](/installation/leantime-mcp/#which-apps-are-connected)). Personal access tokens you created yourself keep working.

Forgot your password? Click **Forgot password?** on the sign-in page. Leantime emails you a link to set a new one. No email? See [Not getting emails from Leantime](/using-leantime/missing-emails/).

If your company signs you in with LDAP or single sign-on, you can't change your password here. Change it in your company's sign-in system.

## How do I turn on two-factor authentication?

Two-factor authentication asks for a code from your phone each time you sign in with your password. That way, a stolen password isn't enough to get in. Signing in with Google, Microsoft or your company's login? Then Leantime doesn't ask for its code (Leantime 3.19.1, and Advanced Authentication 1.6.1 for provider buttons). A second step there depends on how that login is set up: ask your administrator to turn it on.

1. Install an authenticator app on your phone, like Google Authenticator, Microsoft Authenticator or 1Password.
2. Open the **Security** tab and click **Manage two-factor authentication**.
3. Scan the QR code with the app. If you can't scan it, type the **Secret** under it into the app instead.
4. Enter the 6-digit code the app shows, and click **Save**.

From now on, after your password, Leantime asks for the code from the app.

To turn it off, open **Manage two-factor authentication** again and click **Remove**.

### What if I lose my phone?

Leantime has no backup codes. An administrator can't switch two-factor authentication off for you in User Management.

- **Leantime Cloud:** email [support@leantime.io](mailto:support@leantime.io) from the address you sign in with.
- **Your own server:** an administrator with access to the database can switch it off for you. Replace the email address with yours:

  ```sql
  UPDATE zp_user SET twoFAEnabled = 0, twoFASecret = NULL WHERE username = 'you@example.com';
  ```

  Then sign in with your password and set up two-factor authentication again on your new phone.

## How do I change my language, date format or time zone?

Open the **Settings** tab, choose them and click **Save**:

- **Language:** 44 languages. Found a wrong translation? You can fix it (see [Translate Leantime](/development/translations/)).
- **Date Format** and **Time Format:** how dates and times look everywhere in Leantime, like `11/22/2026` or `2026-11-22`, and `01:00 PM` or `13:00`.
- **Timezone:** the times you see and enter are in this time zone. Until you choose one, Leantime uses your company's default.

## How do I set my work hours?

Your work hours tell Leantime when your day starts and ends. The [Leantime phone app](/using-leantime/mobile-app/) starts your daily reminders at these times.

To set them, open the **Settings** tab. Under **Timezone**, choose your hours and click **Save**:

- **Work day starts:** the hour you usually start, in your time zone.
- **Work day ends:** the hour you usually stop. It can be after midnight, like 10 PM to 6 AM for a night shift. It can't be the same as the start.

:::note[Which version?]
You can set your work hours here on Leantime Cloud and Leantime 3.19. On Leantime 3.18 or older, you set them once when you accept your invite. From 3.19, the sign-up screens no longer ask (see [What happens when I first sign in?](/getting-started/get-started/#what-happens-when-i-first-sign-in)).
:::

## How do I change how Leantime looks?

Open the **Theme** tab, choose and click **Save**:

- **Optimal Stimulation:** **Less** is a calmer, simpler look. **More** is the full Leantime look, with more color.
- **Color Mode:** **Light** or **Dark**.
- **Font:** **Roboto**, **Atkinson Hyperlegible** (made to be easy to read, with letters that are hard to mix up) or **Shantell Sans** (a friendly, handwritten look).
- **Color Scheme:** Leantime's colors, your company's colors (**Company Colors**), or one of 13 other schemes.

![The Theme tab: Less or More, light or dark mode, and the fonts Roboto, Atkinson Hyperlegible and Shantell Sans](/_images/using-leantime/leantime-theme-dark-mode-settings.webp)

To change what's behind your pages, open the **Background** tab. Choose the **Color gradient** of your color scheme, or upload a picture (JPG, PNG, GIF or WebP).

Each person picks their own look. It doesn't change what anyone else sees. For the choices that make Leantime easier to read, see [Accessibility](/using-leantime/accessibility/).

## What if something goes wrong?

- **The fields are gray and won't change:** your company signs you in with LDAP or single sign-on. Change your details in that system. If that changes your email, have an administrator change it in Leantime first, before you sign in again.
- **"Old password is incorrect":** check the **Old Password**. If you've forgotten it, sign out and use **Forgot password?** on the sign-in page.
- **The new password isn't accepted:** it needs at least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character.
- **"This email address is already used" or "Not a valid email address":** someone else in your Leantime already has that email, or there's a typo in it.
- **The code from the app isn't accepted:** check that your phone's time is set automatically. The codes depend on the time.

## Related

- [Notifications](/using-leantime/notifications/)
- [Accessibility](/using-leantime/accessibility/)
- [Keyboard shortcuts](/using-leantime/keyboard-shortcuts/)
- [Use the Leantime API](/api/usage/)
- [User Management](/using-leantime/user-management/)
- [Leantime on your phone](/using-leantime/mobile-app/)
