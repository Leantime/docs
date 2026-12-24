---
title: "Clients"
description: "Group Leantime projects by customer, product or department, and let each customer's people see only their own projects."
head:
  - tag: title
    content: "Clients in Leantime: group projects by customer or department"
checked: "3.14"
---

A client groups projects and the people who work on them. Agencies and consultants use clients for their customers. Product teams use them for products or departments, such as marketing or operations. That's why Leantime calls the field **Client / Product**. Administrators and Owners manage clients.

## How do I add a client in Leantime?

1. **Open Company** in the top menu, then **All Clients** under **Management** in the left menu.

   ![Leantime's All Clients list with two clients, and the New Client button outlined](/_images/using-leantime/leantime-clients-list.webp)

2. **Click New Client.**
3. **Fill in the client's details.** Only **Name** is required. You can add an email, website, address and phone number.
4. **Click Save.** Leantime opens the client's page.

## How do I connect a project to a client?

Open the project's **Project Settings**. On the **Project Details** tab, choose the client under **Client / Product** and click **Save**. You can also choose the client when you [create the project](/using-leantime/managing-projects/#how-do-i-create-a-project-in-leantime).

Each project belongs to one client. **All Clients** shows how many projects each client has.

## How do I let a client see only their own projects in Leantime?

People who belong to a client can see that client's projects when a project's **Who can access this project?** setting is **Everyone assigned to this client**. This is a good way to let a customer follow their own projects without seeing anyone else's.

To add someone to a client:

1. **Open the client** from **All Clients**.
2. **Click Add User** under **Users assigned to this client.** The new user form opens with the client already chosen.
3. **Fill in the person's name, email and role, and click Invite User.** Leantime emails them a link to set their password.

![A client's page: its details, and Add User outlined above the users assigned to the client](/_images/using-leantime/leantime-client-details.webp)

You can also change an existing user's client in **Company → User Management** (see [User Management](/using-leantime/user-management/)).

:::tip
For a customer who should follow along and leave comments, give them the **Commenter** role. **Read Only** lets them look but not comment.
:::

## What else is on a client's page?

- **Client Details:** the client's contact details and the users assigned to it.
- **Discussion:** comments about the client, for your team.
- **Files:** files that belong to the client, such as contracts.

## How do I delete a client?

Open the client and click **Delete** at the bottom of the page. **Deleting a client also deletes its projects.** Move any project you want to keep to another client first.

Leantime won't delete a client while its projects still have to-dos ("Client has to-dos & projects assigned"). First move those projects to another client, or delete them.

## What if something goes wrong?

- **I don't see All Clients.** Managing clients needs the Administrator or Owner role.
- **A client's user can't see a project.** Check that the project belongs to their client. Also check that **Who can access this project?** is **Everyone assigned to this client**. Or add them to the project's **Team** tab.

## Related

- [Organize client work: MSPs, agencies and consultancies](/getting-started/client-work/)
- [Set up a new client and their first project](/ai/new-client-project/): with your AI assistant
- [Who can see a project?](/using-leantime/user-management/#who-can-see-a-project)
