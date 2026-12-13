---
title: "Reminders API"
description: "Reference for the Leantime Reminders JSON-RPC service: every leantime.rpc.Notifications.Reminders method with its parameters and return values."
---

Reminders for the person who is signed in: their morning summary as data, their reminder
settings, and the reminders on one to-do. Every method acts for the session user only; none
takes another person's id. Methods about a to-do check that the person can see it.

`leantime.rpc.Notifications.Reminders.`

:::note[Moved in Leantime 3.18]
Before 3.18, these methods were under `leantime.rpc.Reminders.Reminders`. Change the method names when you update. The methods themselves work the same.
:::


## Available Methods
### `leantime.rpc.Notifications.Reminders.getSummary`

What is coming up for you today: the same list the morning summary sends.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.getSummary",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "limit": int,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `limit` | **int** | How many items to list: 5 by default (as the morning summary does, the<br />rest counted in moreCount); 0 for the whole list. The routine line,<br />counts and item fields are the same either way. |


**Returns:**
See {@see \Leantime\Domain\Reminders\Services\SummaryBuilder::build()}.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array<string,mixed>
}
```



---
### `leantime.rpc.Notifications.Reminders.getSettings`

Your reminder settings, plus whether the workspace has reminders turned off.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.getSettings",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
    }
}
```









**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{summary: bool, summaryTime: string, taskPreset: string, timezone: string, weekly: bool, weeklyDay: int, weeklyTime: string, weeklyLookBack: bool, workspaceEnabled: bool}
}
```



---
### `leantime.rpc.Notifications.Reminders.saveSettings`

Changes your reminder settings. Leave a value out to keep it.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.saveSettings",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "summary": bool|null,
        "summaryTime": string|null,
        "taskPreset": string|null,
        "weekly": bool|null,
        "weeklyDay": int|null,
        "weeklyTime": string|null,
        "weeklyLookBack": bool|null,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `summary` | **bool\|null** | Morning summary on or off. |
| `summaryTime` | **string\|null** | HH:MM in your timezone. |
| `taskPreset` | **string\|null** | Your default for to-dos: default, more, less or off. |
| `weekly` | **bool\|null** | Weekly summary on or off. Leantime 3.18 and later. |
| `weeklyDay` | **int\|null** | The weekly summary's day: 1 (Monday) to 7 (Sunday). |
| `weeklyTime` | **string\|null** | The weekly summary's time, HH:MM in your timezone. |
| `weeklyLookBack` | **bool\|null** | Whether the weekly summary includes what you finished last week. |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{summary: bool, summaryTime: string, taskPreset: string, timezone: string, weekly: bool, weeklyDay: int, weeklyTime: string, weeklyLookBack: bool, workspaceEnabled: bool}
}
```



---
### `leantime.rpc.Notifications.Reminders.getTaskReminders`

How often one to-do reminds you.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.getTaskReminders",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "ticketId": int,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `ticketId` | **int** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{preset: string, chosen: bool, inherited: string, defaultPreset: string, hasDueDate: bool, summary: bool, workspaceEnabled: bool, isYours: bool}
}
```



---
### `leantime.rpc.Notifications.Reminders.chooseTaskReminder`

Picks how often one to-do reminds you (default, more, less or off). Picking what the to-do
already follows removes the choice (on someone else's to-do, picking off stops the
reminders). With $forAllMyTodos the pick becomes your default for every to-do of yours, and
this to-do follows it (or keeps the pick when it would inherit something else, as a routine
does); it is refused on a to-do that isn't yours.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.chooseTaskReminder",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "ticketId": int,
        "preset": string,
        "forAllMyTodos": bool,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `ticketId` | **int** |  |
| `preset` | **string** |  |
| `forAllMyTodos` | **bool** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{preset: string, chosen: bool, inherited: string, defaultPreset: string, hasDueDate: bool, summary: bool, workspaceEnabled: bool, isYours: bool}
}
```



---
### `leantime.rpc.Notifications.Reminders.setTaskPreset`

Chooses how often one to-do reminds you: default, more, less or off. "inherit" removes the
choice so your own default applies again.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.setTaskPreset",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "ticketId": int,
        "preset": string,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `ticketId` | **int** |  |
| `preset` | **string** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": bool
}
```



---
### `leantime.rpc.Notifications.Reminders.getWeeklySummary`

Your week as data: the same sections as your weekly summary email. **This week** covers today and the next six days. **Last week** covers the seven days before today, when you have it on and finished something.

```json
{
    "method": "leantime.rpc.Notifications.Reminders.getWeeklySummary",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "includeToday": bool,
        "limit": int,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `includeToday` | **bool** | Add today's morning summary as a Today section. Default false. |
| `limit` | **int** | How many items **This week** lists. Default 5, 0 for all. |


**Returns:**
The week's dates and its sections: today, ahead, lookBack, and the same sections in order. `isEmpty` is true when there's nothing to show. Use it to check for an empty week: `sections` still holds `ahead` then.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{week: array, today: array|null, ahead: array, lookBack: array|null, sections: array, isEmpty: bool}
}
```



---
