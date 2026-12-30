---
title: "Fill your grant budget template from logged hours"
description: "Keep your funder's budget template. Your AI assistant adds this quarter's staff hours and costs from Leantime, line by line, so finance stops chasing you."
head:
  - tag: title
    content: "Fill your grant budget from logged hours in Leantime"
plugin:
  name: "MCP Server"
  url: "https://marketplace.leantime.io/product/mcp-server/"
checked: "3.18"
alsoNeeds:
  - need: files
    without: "ask for the rows as a table, and paste them into your sheet"
  - need: programs
    for: "for the Budget tab"
    without: "keep the budget in your sheet only"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An AI assistant connected to Leantime"
    - "Your funder's budget template as a spreadsheet, with an hourly rate for each person"
    - "Time logged in Leantime on the grant's projects"
    - "The Company Manager role or higher, to read your team's hours"
    - "For the program's budget: Leantime Cloud, or 3.18 with MCP Server 2.2.0"
  result: "The personnel rows of your grant budget filled from real hours, and a list of what changed"
---

You can fill a grant budget template with an AI assistant like Claude in Leantime. The assistant adds up the hours each person logged on the grant's work. It multiplies them by the rates in your sheet and fills in the personnel rows. You keep your funder's template exactly as it is.

Finance asks for this every quarter, and it usually means digging through time sheets. When your team logs time in Leantime, the hours are already sorted by person and project. Leantime connects your AI assistant to those real hours, so the numbers come from what happened instead of from guesses.

## How do I fill a grant budget with AI?

Attach your budget sheet (Excel or Google Sheets, saved as a file), or connect your assistant to where it lives. Then copy this. Change the names and dates to yours.

```
Here's our "City Youth Grant FY26" budget sheet. For Oct to Dec,
add the staff hours from the program "After-School Tutoring" by
person, multiply by the rates in column C and fill the Personnel
rows. Tell me which totals changed before you save.
```

The assistant reads the hours logged on each of the program's projects in those months. It totals them per person and fills the rows, something like this:

| Person | Role | Hours, Oct to Dec | Rate | Cost |
| --- | --- | --- | --- | --- |
| Jordan Lee | Tutoring Coordinator | 312 | $28 | $8,736 |
| Sam Rivera | Volunteer Manager | 141 | $24 | $3,384 |
| Maya Ortiz | Program Director | 38 | $40 | $1,520 |

Then it tells you what changed, like "Personnel went from $9,850 to $13,640." Check it against what you expected before you send the sheet on.

The hours are only as good as your team's time logs. If someone forgot to log a week, the sheet will be short too.

## Update the program's budget in Leantime

If you track the grant on the program's **Budget** tab, the assistant can update **spent** for you:

```
Add this quarter's personnel total to spent on the City Youth Grant
tutor stipends line. Show me the new total before you change it.
```

**Spent** is the total so far, not this quarter's. So the assistant adds the quarter to what's there, and shows you the new total first. Changing a program's budget needs edit rights in the program. You can also type the new total on the **Budget** tab yourself. Open **Resources** in the program's menu, then **Budget**, and click the spent amount.

![A program's Budget tab in Leantime: $32K spent of $46K, the City Youth Grant tutor stipends line at 66%, and tutor training at 92% marked at-risk](/_images/ai/leantime-ai-grant-budget-tab.webp)

A line turns **at-risk** once 90% of it is spent. That's your early warning, months before the final report. See [How do I track the program's budget?](/using-leantime/programs/#how-do-i-track-the-programs-budget)

## What should I check?

Look over these before you rely on the result:

- **The right projects.** The assistant counts hours on the program's projects. If some grant work sits in another project, name it in your request.
- **Split roles.** If a person is paid partly from another grant, say so: "Jordan is 75% on this grant." The assistant applies it.
- **The rates.** The assistant uses the rates in your sheet, not anything in Leantime. Check column C first.

## What if something goes wrong?

Most problems come down to one of these:

- **The assistant only sees your own hours:** reading your team's hours needs the Company Manager role or higher. Ask an administrator, or ask someone with that role to follow this guide.
- **A person shows zero hours:** they logged time on a project outside the program, or not at all. Ask "Where did Jordan log time in October?"
- **The assistant can't open the sheet:** save it as .xlsx or .csv and attach it again, or paste the rows in.
- **The numbers don't match payroll:** Leantime counts logged hours, not paid hours. Use it to check payroll, not to replace it.

## Questions people ask

### Can AI fill in a grant budget?

Yes. An AI assistant connected to Leantime adds up the hours your team logged on the grant's work and fills the personnel rows of your template. You check the totals and send the sheet as usual.

### Can ChatGPT fill in my grant budget?

Yes. Leantime works with Claude, ChatGPT or any AI assistant that supports MCP. Connect it once (see [Connect your AI assistant](/installation/leantime-mcp/)), then attach your sheet and use the same request.

### Does Leantime track spending?

Leantime tracks the hours people log. The Programs plugin (Program Plans on the marketplace) adds a budget per program, with spending you enter yourself. It's on in Leantime Cloud.

## Related

- [Mark which grant pays for each to-do](/ai/grant-fields-on-todos/)
- [Turn timesheets into an invoice](/ai/invoice-from-timesheets/)
- [Log your time and the work you already did](/ai/log-finished-work/)
- [Prepare a quarterly board report](/ai/board-report/)
- [Programs](/using-leantime/programs/)
- [Leantime for non-profits](/getting-started/nonprofits/)
- [Grant management template](https://leantime.io/grant-management-template/) on leantime.io
