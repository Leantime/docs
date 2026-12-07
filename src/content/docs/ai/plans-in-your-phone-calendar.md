---
title: "See your plans in your phone's calendar"
description: "What your AI assistant plans in Leantime can show in Apple Calendar, Google Calendar or on Android: due to-dos, planned work and events, read-only or both ways."
head:
  - tag: title
    content: "See your Leantime plans in your phone's calendar"
plugin:
  name: "CalDAV Calendar Sync"
  url: "https://marketplace.leantime.io/product/caldav-calendar-sync/"
checked: "3.17"
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "A calendar app on your phone or computer"
    - "To add and change events from your calendar app, the **CalDAV Calendar Sync plugin**. Leantime Cloud: included. Your own server: free on the [Marketplace](https://marketplace.leantime.io/product/caldav-calendar-sync/). Without it: subscribe to the read-only link."
  where:
    - "Leantime, under **My Calendar**"
    - "Your calendar app's settings"
  result: "Your Leantime events, due to-dos and planned work in the calendar you already check"
---

Your AI assistant plans in Leantime: due dates, time for each step, and events like a party. Connect your phone's calendar once, and all of it shows up where you already look.

## What shows up

Your calendar app shows the same things as your Leantime calendar:

- **Your events**, like the party the assistant added.
- **Your to-dos' due dates.**
- **Your planned work**, like the painting steps you asked the assistant to put on Saturday.

Each person sees their own calendar. Your partner sees the to-dos given to them, not your events. See [What's on my calendar?](/using-leantime/calendars/#whats-on-my-calendar)

## Pick a way to connect

| | Subscribe to a link | CalDAV |
| --- | --- | --- |
| Works with | Google Calendar, Outlook, Apple Calendar | Apple Calendar (iPhone, iPad, Mac), DAVx5 on Android, Thunderbird |
| Add and change events from the app | No, read-only | Yes |
| Changes show up | When the app checks, which can take a few hours | When the app syncs |
| Needs | Nothing extra | The free [CalDAV Calendar Sync](/plugins/caldav/) plugin, and an app password |

**On an iPhone, pick CalDAV** if you can: events you add on your phone go into Leantime too. **With Google Calendar, subscribe to the link.** Google Calendar doesn't connect to CalDAV accounts.

### Subscribe to a link

1. **Open My Calendar and click Export.**
2. **Click Generate iCal URL** and copy the address.
3. **Add it to your calendar app as a subscription.** In Google Calendar: next to **Other calendars**, click **+**, then **From URL**.

The steps for Outlook and Apple Calendar are in [How do I see my Leantime calendar in Google, Outlook or Apple Calendar?](/using-leantime/calendars/#how-do-i-see-my-leantime-calendar-in-google-outlook-or-apple-calendar)

Keep the address private: anyone who has it can see your calendar. Copy it from Leantime rather than asking your AI assistant for it, so it doesn't sit in your chat.

### Connect with CalDAV

1. **Open My Calendar, then Calendar Settings.** Under **CalDAV Integration** is the address to use.
2. **Create an app password** under **CalDAV Accounts → App passwords**, and copy it.
3. **Add a CalDAV account in your calendar app.** On an iPhone, in the Calendar settings: **Add Account → Other → Add CalDAV Account**. Use the address, your Leantime email and the app password.

The details, and what to do if it doesn't connect, are in [How do I see Leantime in my calendar app (with CalDAV)?](/using-leantime/calendars/#how-do-i-see-leantime-in-my-calendar-app-with-caldav)

To-dos show in the calendar app read-only. Change them in Leantime, or ask the assistant.

## Then just ask

Once your calendar is connected, plan in plain words and check your phone:

- "Put the party on my calendar, Saturday 7 to 11pm."
- "Put the painting steps on Saturday: buy paint 9 to 10, prep 10 to 11:30, first coat 11:30 to 1:30."
- "What's on my calendar this weekend?"

## What can go wrong?

- **An event's time changed to all day:** in the current version, changing an event through the assistant turns it into an all-day event. Change event times in Leantime or in your calendar app. Creating and deleting events through the assistant works.
- **Changes are slow to show up in Google Calendar:** subscriptions refresh on Google's schedule, which can take hours.
- **The iPhone can't connect:** use the app password, not your Leantime password. Check the address ends in `/caldav/server/`.

## Related

- [Things your AI assistant can do in Leantime](/ai/recipes/): more recipes
- [Calendars](/using-leantime/calendars/)
- [CalDAV Calendar Sync](/plugins/caldav/)
- [Plan a party or a wedding](/ai/plan-a-party/)
