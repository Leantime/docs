---
title: "Custom roles"
description: "Make your own user roles in Leantime and choose their permissions: start from a built-in role, change what it can do and give it to people."
head:
  - tag: title
    content: "Custom roles in Leantime: your own user roles and permissions"
plugin:
  name: "Custom Roles"
  url: "https://marketplace.leantime.io/product/custom-roles/"
checked: "3.18"
glance:
  minutes: 10
  level: Some experience
  needs:
    - The Administrator or Owner role, or a role with **Manage roles and permissions**
  where:
    - Leantime, under **Company → Roles & Permissions**
    - Leantime, under **Company → User Management**, to give the role to people
  result: A role of your own, with the permissions you chose, given to the people who need it.
---

Custom roles in Leantime let you make your own user roles and choose exactly which permissions each one has. Start from one of the six built-in roles, then add or remove permissions. Give the new role to people like any other role.

Open it from **Company → Roles & Permissions**, under **Administration**.

![Leantime's Roles & Permissions page: the built-in roles and three custom roles with what they're based on and who has them, and Recent changes on the right](/_images/using-leantime/leantime-custom-roles.webp)

On Leantime Cloud it's already on. On your own server it's a plugin (see [Custom Roles plugin](/plugins/custom-roles/)).

## When do I need a custom role?

When a built-in role is almost right but not quite. For example:

- **An Editor who shouldn't delete to-dos.** Start from Editor and remove **Delete to-dos**.
- **A bookkeeper** who reads projects and handles timesheets. Start from Commenter and add **Manage timesheets company-wide**.
- **A volunteer** who should see their projects and comment, nothing more. Start from Read Only and add **Add comments**.

The built-in roles stay as they are (see [Roles](/using-leantime/user-management/#roles)). They can't be changed.

## How do I create a role?

Start from a built-in role and give the new one a name:

1. **Open Company → Roles & Permissions.**
2. **Click New role.**
3. **Give it a name**, and a description if you like.
4. **Under Start from, pick a built-in role.** The new role starts with its permissions.
5. **Click Create role.** Leantime opens the new role's page.

![The New role dialog: Name, Description, and Start from with Editor chosen](/_images/using-leantime/leantime-custom-roles-new-role.webp)

To start from a role you already made, open the **⋮** next to it and choose **Clone**. The copy has the same permissions and the same base role.

## How do I choose what a role can do?

The role's page lists every permission in one table. They're grouped by area, like To-Dos, Projects and Timesheets.

1. **Tick the permissions** the role should have. Clear the ones it shouldn't.
2. **Click Save permissions.** The change applies on people's next click. Nobody needs to sign in again.

![A role's page: the permissions table with Removed next to Delete canvas boards and items and Added next to Manage any user's calendar, and Details, Who has this role and History on the right](/_images/using-leantime/leantime-custom-roles-permissions.webp)

- **Applies in** says where a permission counts. **Projects** means in the projects a person is on. **Whole company** means across Leantime.
- **Compared to** shows how the role differs from its base role: **Added** or **Removed**.
- **Reset to … permissions** gives the role its base role's permissions again.
- **Use AI assistants (MCP)**, under **Whole company**, decides whether people with the role can use an AI assistant with Leantime. Without it, an assistant can still connect, but Leantime refuses everything it asks. Every role has it at first. Leantime VERSION_TBD and later (see [Step 1: Choose which roles can use assistants](/ai/set-up-ai-for-your-team/#step-1-choose-which-roles-can-use-assistants)).

### What does "based on" mean?

Every custom role is based on a built-in role. It starts with that role's permissions. Where Leantime still compares roles by rank, it ranks like its base role. For example, someone can only give out roles up to their own rank.

## How do I give a role to someone?

Custom roles show wherever you choose a role:

- **For a person:** open **Company → User Management** and click their name. Choose the role under **Role** and click **Save** (see [How do I change someone's role or details?](/using-leantime/user-management/#how-do-i-change-someones-role-or-details)).
- **For one project:** open the project's **Team** tab. Pick the role from the dropdown on the person's card (see [Can someone have a different role on one project?](/using-leantime/user-management/#can-someone-have-a-different-role-on-one-project)).
- **For an API key:** choose the role when you create the key.

![A project's Team tab: each person's project role dropdown, with Inherit and the custom roles Volunteer, Bookkeeper and Shift lead](/_images/using-leantime/leantime-custom-roles-project-team.webp)

Roles that rank as Administrator or higher apply to the whole company. You can't set them for one project.

The role's page lists who has it, under **Who has this role**.

## How do I delete a role?

First choose what its people get instead. Then delete it:

1. **Open the role**, or its **⋮** on **Roles & Permissions**.
2. **Click Delete.**
3. **Choose what its people get instead.** **Users and API keys get** a role you pick. **Project memberships get** another role, or **Inherit** to follow each person's own role.
4. **Click Delete role.**

The move and the delete happen together. Deleting a role can't be undone.

![Delete Shift lead: how many users, API keys and project memberships have it, and what they get instead](/_images/using-leantime/leantime-custom-roles-delete.webp)

## Where do I see what changed?

Every change is recorded with who made it and when. That includes creating, cloning, renaming, changing permissions and deleting.

- **One role:** **History** on the role's page.
- **All roles:** **Recent changes** on **Roles & Permissions**.

## What can't I do?

Leantime stops anyone from giving away more than they have:

- **You can't work with roles ranked above your own.** You can view them. You can't change, clone, delete or give them.
- **You can only grant permissions you hold.** The others show, but locked.
- **You can't lock yourself out.** You can't take **Manage roles and permissions** away from your own role, or delete the role you hold.
- **The Owner role always keeps every permission.**

## Frequently asked questions

### Can I change the built-in roles?

No. Create a role from it and change that instead.

### Who can manage roles?

Administrators and Owners, by default. You can give **Manage roles and permissions** to a custom role too.

### What happens if the plugin is switched off?

Custom roles keep working and stay with the people who have them. Only the **Roles & Permissions** pages go away. Switch the plugin on again to change them.

### Leantime says a role "can't see anything"

You saved a role without a single "View" permission. People with it would find Leantime empty. Add at least one, like **View a project**.

## Related

- [Users and roles](/using-leantime/user-management/)
- [Custom Roles plugin](/plugins/custom-roles/)
- [Company settings](/using-leantime/company-settings/)
- [Set up AI assistants safely for your team](/ai/set-up-ai-for-your-team/)
