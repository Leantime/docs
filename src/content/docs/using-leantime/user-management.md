---
title: "User management"
description: "Invite people to Leantime, choose a role from Read Only to Owner, give clients access to only their projects, set work hours and turn on two-factor login."
head:
  - tag: title
    content: "Leantime users and roles: invite people, set permissions"
---

Everyone who works in Leantime has a user account with a role. The role decides what they can do: look, comment, change things, or run the projects and the company. On each project, you choose who's on the team. You can also give someone a different role there.

![Leantime's User Management page: four people with their email, role, status and two-factor authentication, and Add User outlined](/_images/using-leantime/leantime-user-management.webp)

## How do I add someone to Leantime?

1. **Click Company** at the top of the page, then **User Management** in the left menu.
2. **Click Add User.**
3. **Fill in their first name, last name and email.** Job title, department and phone are optional.
4. **Choose their Role** (see [Roles](#roles)). You can only give a role up to your own.
5. **Optional:** choose a **Client**, and tick the projects they should join under **Project Assignment**.
6. **Click Invite User.**

Leantime emails them an invitation. They set their own password when they accept it. Until then, their status is **Invited**. To send the invitation again, or to copy the link and send it yourself, open their profile and use **Resend Invite** or **Copy Invitation Link**. If the invitation never arrives, see [Not getting emails from Leantime](/using-leantime/missing-emails/).

User Management needs the Administrator role or higher. A Company Manager can invite people from a project's **Team** tab instead (see below).

You can also ask an AI assistant connected to Leantime to invite someone and give them their first to-dos. See [Welcome a new teammate with your AI assistant](/ai/welcome-a-new-teammate/).

## How do I add someone to a project?

1. **Open the project**, click **Project Settings** at the bottom of the menu, and open the **Team** tab.
2. **Tick the people** under **Assign additional users to this project**. Untick someone under **Current Team Members** to take them off the project.
3. **Optional:** pick a different role for this project from the dropdown on their card (see the next section).
4. **Click Save.**

Someone who isn't in Leantime yet? Click **Create new user** on the same tab to invite them, or **Invite User** in the **Team** box on the project's dashboard.

![A project's Team tab: four team members, with one person's project role (Editor) outlined](/_images/using-leantime/leantime-project-team-roles.webp)

Changing a project's team needs the Company Manager role or higher.

## Who can see a project?

In the project's **Project Details**, **Who can access this project?** decides who can open it. The project's team members can always open it. The other two options let more people in:

- **Only the users I choose under 'Team'** (the default): only the team members.
- **Everyone assigned to this client:** the team members, plus everyone whose user account has the project's client.
- **Everyone in this organization:** everyone with a Leantime account.

Administrators and Owners can open every project, whatever this is set to.

## Roles

Each person has one role for all of Leantime. Every role can do everything the roles below it can.

| Role | What they can do |
| --- | --- |
| **Read Only** | See the projects they're on: to-dos, milestones, goals, ideas, blueprints, docs and files |
| **Commenter** | Also comment, and upload files |
| **Editor** | Also create, change and delete to-dos, milestones, goals, ideas, blueprints and docs, and log their own time |
| **Company Manager** | Also create, change and delete projects, manage project teams, invite people to their projects, see and manage everyone's timesheets, and edit or delete anyone's comments |
| **Administrator** | Also see every project, manage all users and clients, install plugins, and change company settings |
| **Owner** | Everything |

The built-in roles can't be changed. Need a role that can do more or less? Use [custom roles](/using-leantime/custom-roles/).

### Can someone have a different role on one project?

Yes, for people whose company role is Editor or below. On the project's **Team** tab, pick their role for this project from the dropdown on their card. **Inherit** (the default) keeps their company role.

A project role can go up or down: a Commenter can be an Editor on one project, and an Editor can be Read Only on another. Company Managers, Administrators and Owners always keep their company role on every project. Creating projects and changing project settings always depends on the company role.

## How do I change someone's role or details?

Open **Company → User Management** and click their name. Change their details, **Role**, **Client** or **Project Assignment**, and click **Save**. A new role or client applies from the person's next click. They don't need to sign in again.

## How do I set how many hours someone works?

Weekly hours tell Leantime how much time someone has to plan with. You set them once, on their user. Resource planning uses them everywhere.

1. **Open Company → User Management** and click their name.
2. **Under Capacity, enter their Weekly hours**, like 40. Use whole hours: 37.5 is saved as 38.
3. **Choose their Employment type.** It says what the hours mean:
   - **Full-time:** the hours they're expected to work.
   - **Part-time:** the most hours they've agreed to work.
   - **Contractor:** the most hours you can bill for.
   - **Volunteer:** the hours they can give, as best they can.
4. **Click Save.**

![A user's Capacity section (outlined): 24 weekly hours, part-time](/_images/using-leantime/leantime-user-capacity.webp)

Both fields are optional and start empty. Only people who can edit users see them: the Administrator role or higher.

**Where are the hours used?** In a program's **Resources** page (see [How do I plan people's time with Resources?](/using-leantime/programs/#how-do-i-plan-peoples-time-with-resources)), where you plan people across a program's projects. It shows each person's weekly hours and employment type. It adds up the hours they're booked for on every project, in this program and others. Anyone booked for more than their hours is flagged. Without weekly hours on their user, a planner types each person's hours on the Resources page instead. On the Leantime Marketplace, the plugin is called [Program Plans](https://marketplace.leantime.io/product/leantime-program-plans/). It's already on in Leantime Cloud.

## How do I deactivate or delete someone?

- **Deactivate:** open their profile, set **Status** to **Deactivated** and click **Save**. They can't sign in anymore. Their to-dos, comments and time entries stay as they were. Set them back to **Active** any time.
- **Delete:** click **Delete** next to their name on the User Management page, and confirm. Use this only for accounts that should go completely. When someone leaves, deactivating keeps your history readable.

Both need the Administrator role or higher.

## What about two-factor authentication?

The **Two-Factor Authentication** column shows who has it on. Each person turns it on or off under their own profile. An administrator can't do it for them. If someone loses the phone with their authenticator app, see [What if I lose my phone?](/using-leantime/account-settings/#what-if-i-lose-my-phone)

## Related

- [Welcome a new teammate with your AI assistant](/ai/welcome-a-new-teammate/)
- [Clients](/using-leantime/managing-clients/)
- [Projects](/using-leantime/managing-projects/)
- [Authentication](/installation/authentication-configuration/): signing in with OIDC or LDAP
- [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/)
