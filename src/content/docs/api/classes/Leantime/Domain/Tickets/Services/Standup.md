---
title: "Standup API"
description: "Reference for the Leantime Standup JSON-RPC service: a project's standup and its project updates for a period, with parameters and return values."
---

A project's standup for a period: what got done, what's open, what's coming up or overdue, milestones, project updates and time. New in Leantime 3.18. Each method checks that you can see the project.

`leantime.rpc.Tickets.Standup.`


## Available Methods
### `leantime.rpc.Tickets.Standup.getStandup`

The standup of one project for a period.

```json
{
    "method": "leantime.rpc.Tickets.Standup.getStandup",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "projectId": int,
        "since": string|null,
        "until": string|null,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `projectId` | **int** | The project. |
| `since` | **string\|null** | Start of the period, ISO 8601 in your timezone. Default: the start of the previous working day. |
| `until` | **string\|null** | End of the period, ISO 8601 in your timezone. Default: now. |


**Returns:**
The project, the period, and what's done, open, coming up and overdue, with milestones, project updates and time.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array
}
```



---
### `leantime.rpc.Tickets.Standup.getProjectUpdates`

The project updates posted on a project's overview within a period, newest first.

```json
{
    "method": "leantime.rpc.Tickets.Standup.getProjectUpdates",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "projectId": int,
        "since": string|null,
        "until": string|null,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `projectId` | **int** | The project. |
| `since` | **string\|null** | Start, ISO 8601 in your timezone. Default: 7 days ago. |
| `until` | **string\|null** | End, ISO 8601 in your timezone. Default: now. |


**Returns:**
The updates, each with id, date, author, status and text.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array
}
```



---
