---
title: "Export your data"
description: "Download your to-dos and time as CSV files, export boards and your calendar, and move your workspace between Leantime Cloud and your own server."
head:
  - tag: title
    content: "Export data from Leantime: to-dos, timesheets and moves"
checked: "3.17"
glance:
  minutes: 5
  level: "Beginner"
  needs:
    - "A Leantime account that can see the work you want to export"
    - "The Company Manager role or higher, to export everyone's time"
  where:
    - "Leantime, on the screen you want to export: **To-Dos**, **Timesheets**, a board or **My Calendar**"
  result: "Your work as CSV, XML or image files you can open anywhere, or a request to move your whole workspace."
---

You can download most of your work from Leantime yourself. Each export covers one part of your work, like a project's to-dos or your team's time. There's no single button that exports a whole workspace.

To move a whole workspace between Leantime Cloud and your own server, write to us. We do the move for you (see [Can I move from Leantime Cloud to my own server?](#can-i-move-from-leantime-cloud-to-my-own-server)).

## What can I export myself?

| What | Where | You get |
| --- | --- | --- |
| A project's to-dos | **To-Dos → Table → Export** | A CSV file |
| A project's milestones | **Milestones → Table → Export** | A CSV file |
| Your own time | **My Timesheets → List View → Export** | A CSV file |
| Everyone's time | **Company → All Timesheets → Export** | A CSV file |
| A Blueprint board, like a Lean Canvas or SWOT | The board's **⋮** menu → **Export** | An XML file |
| A whiteboard | The **☰** menu on the canvas | An image or a whiteboard file |
| Your calendar | **My Calendar → Export → Generate iCal URL** | A link your calendar app reads |
| A report | Your browser's **Print**, then **Save as PDF** | A PDF file |

CSV files open in Excel, Google Sheets and Numbers.

## How do I export my to-dos?

1. **Open the project** and click **To-Dos**.
2. **Choose Table** at the top.
3. **Turn off Group By** if it's on. With groups, the file only has the first group.
4. **Filter the list** if you want fewer to-dos. The file has the to-dos the table shows.
5. **Click Export.** Leantime downloads a CSV file.

The file has one row per to-do. It has every column in the table, even ones you hid with **Columns**. It also has each to-do's description, which the table doesn't show.

Each export covers one project. To export several projects, repeat the steps in each one.

## How do I export time?

- **Your own time:** open **My Timesheets** and choose **List View**. Set the dates and click **Search**. Then click **Export**.
- **Everyone's time:** open **Company → All Timesheets**. Set the dates and any other filters, and click **Search**. Then click **Export**. This needs the Company Manager role or higher.

Both lists start at the current week. The file has only what the list shows, so click **Search** after you change the dates.

The file has one row per entry, with its date, hours, to-do and project. It also says whether the time is invoiced, approved and paid (see [Time tracking](/using-leantime/timesheets/)).

## How do I export milestones, boards and my calendar?

- **Blueprint boards:** open the board, click **⋮** at the top right and choose **Export**. You get an XML file of the board and its cards (see [Blueprints](/using-leantime/blueprints/)).
- **Whiteboards:** open the **☰** menu at the top left of the canvas. Save the drawing as an image, or export it as a file you can open again later (see [Can I export a whiteboard?](/using-leantime/whiteboards/#can-i-export-a-whiteboard)).
- **Milestones:** open the project's **Milestones** and choose **Table**. Turn off **Group By** if it's on, because with groups the file only has the first group. Then click **Export**. You get a CSV file with each milestone's status, owner, dates and progress (see [Milestones](/using-leantime/roadmap-planning/)).
- **Your calendar:** open **My Calendar** and click **Export**. Click **Generate iCal URL** and copy the link. Add it to Google Calendar, Outlook or Apple Calendar as a subscription. It stays up to date. It isn't a file (see [How do I see my Leantime calendar in Google, Outlook or Apple Calendar?](/using-leantime/calendars/#how-do-i-see-my-leantime-calendar-in-google-outlook-or-apple-calendar)).
- **Docs:** there's no export yet. Copy the text of each doc into another tool.

## Can I move from Leantime Cloud to my own server?

Yes. Write to us at [support@leantime.io](mailto:support@leantime.io) with your workspace's address. We export your workspace's data so you can bring it into your own Leantime. There's a small fee. Ask us about it, and about your uploaded files, when you write.

Set up your own server first (see [Install Leantime](/installation/installation-types/)). Then cancel your Cloud plan once your data is moved (see [Leantime Cloud billing](/using-leantime/cloud-billing/)).

## Can I move from my own server to Leantime Cloud?

Yes. Write to us at [support@leantime.io](mailto:support@leantime.io). Send us your Leantime database, and we move it into a new Cloud workspace for you. There's a small fee. Ask us about it when you write.

Uploaded files aren't in the database. They're in the `userfiles/` and `public/userfiles/` folders, or your S3 bucket. Ask us about them when you write. To make the database copy, see [Backup & Restore](/installation/backup-restore/).

## How do I back up my own server?

On your own server, a backup is the full copy: the database and the uploaded files. See [Backup & Restore](/installation/backup-restore/). To move to another server, see [Move to a new server](/installation/move-server/).

## Related

- [Import from Jira, Trello, Asana or a spreadsheet](/using-leantime/import-csv/)
- [Delete your Leantime Cloud account](/using-leantime/delete-cloud-account/)
- [Time tracking](/using-leantime/timesheets/)
- [Backup & Restore](/installation/backup-restore/)
