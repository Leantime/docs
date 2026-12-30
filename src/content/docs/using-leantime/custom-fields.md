---
title: "Custom Fields"
description: "Add your own fields to Leantime to-dos: text, numbers, dropdowns, checkboxes, radio buttons and yes or no, in every project or only some."
head:
  - tag: title
    content: "Custom fields in Leantime: add your own fields to to-dos"
plugin:
  name: "Custom Fields"
  url: "https://marketplace.leantime.io/product/leantime-customfields/"
checked: "3.18"
glance:
  minutes: 10
  level: Beginner
  needs:
    - "The Administrator or Owner role, to add fields"
    - "The Editor role or higher, to fill them in"
  where:
    - "Leantime, under **Company → Custom Fields**"
    - "The to-do's **Custom Fields** tab"
  result: "Your own fields on to-dos, in every project or only the ones that need them."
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

Seven types, from short text to yes or no:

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

On the to-do itself, in two steps:

1. **Open the to-do** and click the **Custom Fields** tab at the top.
2. **Fill in the fields** and click **Save**.

Custom fields are on the to-do's **Custom Fields** tab only. They aren't on the form for a new to-do, so save the to-do first. They don't show in the to-do lists or in exports either. Filling them in needs the Editor role or higher in the project. An AI assistant can also fill them in and total hours by a field (see [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/)).

## Can I import custom field values?

Yes, from Leantime 3.18 with Custom Fields 1.7.0. The import fills them in (see [Import into Leantime](/using-leantime/import-csv/)).

Match the columns of a to-do file, and your custom fields are in the list. Each says "(custom field)" after its name. Pick one for a column. Each imported to-do gets that column's value.

No field for the column yet? Pick **New custom field from this column**. Leantime creates the field for the projects the to-dos go into. It picks the type from the values:

- **Number** when every value is a number.
- **Long text** when a value is longer than 255 characters or has more than one line.
- **Dropdown** when the column has 10 or fewer different values that repeat. They become the choices.
- **Short text** for anything else.

Is there already a field with the same name? Then Leantime uses that field instead of making a new one. After the import, a message says how many values were saved. They're on each to-do's **Custom Fields** tab.

### Can I turn columns from earlier imports into fields?

Yes, for to-dos imported with their key from the other tool, like Jira's issue key. Leantime 3.18 keeps the columns those imports didn't use. A spreadsheet without such a key isn't kept. Each value is kept up to 1,000 characters. A to-do with very many columns may lose the last ones.

The kept columns wait under **From your imports** on the Custom Fields page. Each one shows how many to-dos have it and the type it would become. Click **Create field**. The field is created and filled in on those to-dos.

You need to be able to edit those to-dos. If you can't edit any of them, no field is created.

## What happens when I delete a field?

Click the trash icon on the field, on the Custom Fields page. Leantime asks first. Deleting a field also deletes everything people entered in it, on every to-do.

When you copy a project, fields that show only in the original project also show in the copy.

## Related

- [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/)
- [Custom Fields: install and set up](/plugins/custom-fields/)
- [To-Dos](/using-leantime/task-management/)
- [Repeating to-dos](/using-leantime/task-management/#how-do-i-make-a-to-do-repeat)
- [All plugins](/installation/using-plugins/)
