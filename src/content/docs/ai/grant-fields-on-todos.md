---
title: "Mark which grant pays for each to-do"
description: "Add Grant and Budget line fields to your to-dos with your AI assistant, fill them in, then total the hours by grant. One request for each step."
head:
  - tag: title
    content: "Track grant funding on each to-do with AI in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.19"
alsoNeeds:
  - need: custom-fields
    for: "for the Grant and Budget line fields"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "The Administrator or Owner role, to add the fields"
    - "The Editor role or higher, to fill them in"
    - "The Company Manager role or higher, to total your team's hours"
  where:
    - "Your AI assistant"
    - "Each to-do's Custom Fields tab"
  result: "Each to-do marked with the grant and budget line that pay for it, and the hours on each grant"
---

When two grants pay for one program, you need to know which funding each piece of work belongs to. In Leantime you can add a **Grant** field and a **Budget line** field to your to-dos. An AI assistant can add the fields, fill them in and total the hours by grant. Each step is one request.

:::note[Which version?]
This guide needs Leantime Cloud, or Leantime 3.19 with the MCP Server and Custom Fields plugins. MCP Server needs 2.3.0 or later and Custom Fields 1.8.0 or later. On older versions, add and fill in the fields [by hand](#can-i-do-it-without-ai).
:::

## How does it work?

Three requests, in this order:

| Step | You ask | The assistant |
| --- | --- | --- |
| 1 | Add the fields | Adds **Grant** and **Budget line** to the project's to-dos |
| 2 | Fill them in | Marks each to-do with its grant and budget line |
| 3 | Total the hours | Adds up the logged hours for each grant and budget line |

Step 1 is once per project. If the program has more than one project, name each one in the request. Do step 2 when new to-dos come in, and step 3 before each report.

## Step 1: Add the fields

Adding fields needs the Administrator or Owner role. Copy this into your assistant. Change the names to your grants and your project:

```
Add two dropdown fields to the to-dos in the project Tutoring 2026-27:
Grant, with the choices City Youth Grant and Library Foundation.
Budget line, with the choices Tutor stipends, Materials and Training.
```

The assistant adds both and says where they show, something like:

> Created custom field 6 (Grant). It shows on the to-dos of the project Tutoring 2026-27.
> Created custom field 7 (Budget line). It shows on the to-dos of the project Tutoring 2026-27.

The fields only show in the projects you name. Leave the project out to show them on every to-do.

Not an Administrator? Ask yours to add the fields, or to send the request for you.

## Step 2: Fill them in

Ask the assistant to mark your to-dos. Tell it what you know, and let it ask about the rest:

```
In Tutoring 2026-27, mark each to-do with its grant and budget line.
Matching and stipends go to the City Youth Grant. Reading checks and
books go to the Library Foundation, under Materials. Ask me about
any to-do you're not sure of.
```

The assistant fills in each to-do and lists what it chose:

| To-do | Grant | Budget line |
| --- | --- | --- |
| Match each student with a tutor | City Youth Grant | Tutor stipends |
| Run the mid-term reading check | Library Foundation | Materials |
| Score end-of-term assessments | City Youth Grant | Training |

The values must be one of the field's choices. If the assistant tries another one like "Snacks", nothing is saved. It tells you the choices it can use instead.

## Step 3: Total the hours by grant

Before a report, ask for the hours. Reading your team's hours needs the Company Manager role or higher.

```
Total the hours logged on Tutoring 2026-27 this year, by Grant and
by Budget line. Show the to-dos with no grant on their own line.
```

The assistant reads each to-do's fields and its logged time:

| Grant | Budget line | Hours |
| --- | --- | --- |
| City Youth Grant | Tutor stipends | 6 |
| City Youth Grant | Training | 3 |
| Library Foundation | Materials | 4.5 |
| **Total** | | **13.5** |

For each person's share of their time, see [Report time and effort on a grant](/ai/time-and-effort-reporting/). For the funder's budget template, see [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/).

## Tips

- **One grant per to-do.** If two grants pay for the same work, split it into two to-dos. Then each one's hours go to one grant.
- **Name the grants the way your funder does.** The same names then show in your reports.
- **Check the to-dos with no grant.** Step 3 lists them on their own line. Mark them before you send the report.
- **Check before you report.** The totals are only as good as the logged time. See [Check your week's time before it's approved or billed](/ai/check-your-weeks-time/).

## Can I do it without AI?

Yes. Leantime has the same steps on its own pages:

- **Add the fields:** click **Company**, then **Custom Fields**. Pick **Dropdown**, type the choices and choose the project under **Show on**. See [How do I add a custom field?](/using-leantime/custom-fields/#how-do-i-add-a-custom-field)
- **Fill them in:** open each to-do and click its **Custom Fields** tab. See [How do I fill in custom fields on a to-do?](/using-leantime/custom-fields/#how-do-i-fill-in-custom-fields-on-a-to-do)
- **Many to-dos at once:** import them with a Grant column. See [Can I import custom field values?](/using-leantime/custom-fields/#can-i-import-custom-field-values)

Custom fields don't show in the to-do lists or in exports. So the totals in step 3 are easiest with an assistant.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant can't add the fields:** adding fields needs the Administrator or Owner role. Filling them in only needs the Editor role.
- **It says a field with that name already exists:** someone added it before. Ask the assistant to use that field instead.
- **A to-do has no custom fields:** the fields only show in the projects you named in step 1. Add the project in **Company → Custom Fields**, under **Show on**.
- **A value wasn't saved:** it isn't one of the field's choices. Add the choice in **Company → Custom Fields**, or pick one that's there.

## Questions people ask

### How do I track which grant pays for which work?

Mark each to-do with the grant that pays for it. In Leantime, a **Grant** dropdown field does this. Your logged hours then add up by grant, for reports and budgets.

### Can I track grant hours by budget line?

Yes. Add a **Budget line** field next to **Grant**. The assistant then totals the hours by grant and by budget line, as in step 3.

### Is there a date field for report due dates?

Not yet. Use the to-do's due date, or a milestone for each report. See [Turn a grant or thesis timeline into milestones](/ai/research-timeline-to-milestones/).

## Related

- [Track every grant across your programs](/ai/grant-tracking/)
- [Report time and effort on a grant](/ai/time-and-effort-reporting/)
- [Fill your grant budget template from logged hours](/ai/grant-budget-from-hours/)
- [Custom fields](/using-leantime/custom-fields/)
- [Custom Fields plugin](/plugins/custom-fields/)
- [Leantime for non-profits](/getting-started/nonprofits/)
- [Grant tracking: from award to report](https://leantime.io/grant-tracking/) on leantime.io
