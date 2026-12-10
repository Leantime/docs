---
title: "Custom Fields"
description: "Add your own fields to Leantime to-dos: text, numbers, dropdowns, checkboxes, radio buttons and yes or no, in every project or only some."
head:
  - tag: title
    content: "Custom fields in Leantime: add your own fields to to-dos"
plugin:
  name: "Custom Fields"
  url: "https://marketplace.leantime.io/product/leantime-customfields/"
---

Every team tracks something Leantime doesn't have a field for: a budget code, a cost estimate, which client contact asked for it. The Custom Fields plugin lets you add your own fields to to-dos, for every project or only the ones that need them.

![A to-do's Custom Fields tab in Leantime, with a Food type choice and an Estimated cost of 850, and the Save button](/_images/plugins/leantime-custom-fields-todo.webp)

Custom fields come with the [Custom Fields](/plugins/custom-fields/) plugin. It's already on in Leantime Cloud. On your own server, install it first (see [Custom Fields](/plugins/custom-fields/)).

## How do I add a custom field?

Custom fields are set up once for your whole Leantime, by an Administrator or Owner.

1. **Click Company** at the top of the page, then **Custom Fields** under **Administration** in the left menu.
2. **Choose a type under New field** and click **Add field**.
3. **Fill in the Name**: what people see on the to-do, like "Estimated cost ($)".
4. **Optional:** add a **Hint**, the example text in the empty field. Switch on **People must fill it in** if everyone has to.
5. **For a dropdown, checkboxes or radio buttons,** type the **Choices**, one per line. For a dropdown, you can also switch on **People can pick more than one**.
6. **Choose where it shows** under **Show on** (see the next section).
7. **Click Save fields.**

![The Custom Fields settings: a Food type field with its choices and Display Conditions (outlined), shown on one project's to-dos](/_images/plugins/leantime-custom-fields-settings.webp)

## Which field types can I use?

| Type | What people enter |
| --- | --- |
| **Short text** | A short line of text |
| **Long text** | Longer text |
| **Dropdown** | One choice from a list, or several if people can pick more than one |
| **Checkboxes** | Any of the choices |
| **Radio buttons** | One of the choices |
| **Number** | A number |
| **Yes or no** | On or off |

There's no date field yet.

## How do I show a field only on some to-dos?

The rules under **Show on** decide which to-dos a field appears on. Each rule reads like a sentence, such as "Project is Website Redesign". A new field starts with one rule, "To-do is Any", which shows it on every to-do.

- **Only in one project:** choose **Project**, keep **is**, and pick the project.
- **In every project except one:** the same, with **is not**.
- **On one particular to-do:** choose **To-do** and pick the to-do.
- **On every to-do:** pick **Any**.

Click **Add a rule** for more than one. A field shows on a to-do that matches any of its rules. To remove a rule, click the **×** next to it. A field with no rules doesn't show anywhere.

## How do I fill in custom fields on a to-do?

1. **Open the to-do** and click the **Custom Fields** tab at the top.
2. **Fill in the fields** and click **Save**.

Custom fields are on the to-do's **Custom Fields** tab only. They aren't on the form for a new to-do, so save the to-do first. They don't show in the to-do lists or in exports either. Filling them in needs the Editor role or higher in the project.

## What happens when I delete a field?

Click the trash icon on the field, on the Custom Fields page. Leantime asks first. Deleting a field also deletes everything people entered in it, on every to-do.

When you copy a project, fields that show only in the original project also show in the copy.

## Related

- [Custom Fields: install and set up](/plugins/custom-fields/)
- [To-Dos](/using-leantime/task-management/)
- [Repeating to-dos](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)
- [All plugins](/installation/using-plugins/)
