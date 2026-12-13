---
title: "Import review API"
description: "Reference for the Leantime import review JSON-RPC service: check rows for an import without saving, then import them, with every parameter."
---

Import rows from another tool in one call, the way the CSV & Excel import page does. `reviewRows` checks the rows and saves nothing. `importRows` imports them when nothing needs a fix or a choice. New in Leantime 3.18. Needs the right to manage integrations (Administrator or Owner). See [Import from Jira, Trello, Asana, Excel or CSV](/using-leantime/import-csv/).

`leantime.rpc.Connector.ImportReview.`


## Available Methods
### `leantime.rpc.Connector.ImportReview.reviewRows`

Checks rows for import and saves nothing. The columns start with the matches the import page suggests, and values with the recognised tool's translations, like Jira's Highest becoming Critical. `matches` and `choices` change them.

```json
{
    "method": "leantime.rpc.Connector.ImportReview.reviewRows",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "rows": array,
        "entity": string,
        "matches": object,
        "choices": array,
        "projectId": int|null,
        "importedBefore": string,
        "epics": string,
        "newSprints": string,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `rows` | **array** | The rows, each keyed by column heading. |
| `entity` | **string** | What each row becomes: `tickets`, `milestones`, `projects`, `users`, `ideas` or `goals`. Default `tickets`. |
| `matches` | **object** | Column heading → Leantime field key, over the suggestions. |
| `choices` | **array** | Values to change for every row that has them: `{column, from, to}`. `from` "" means empty cells. `to` "" undoes a translation. |
| `projectId` | **int\|null** | The project for rows that name none. |
| `importedBefore` | **string** | For rows a former import of the same file made: `update` or `new`. |
| `epics` | **string** | What Jira epics become: `milestones` or `todos`. |
| `newSprints` | **string** | For sprint names the projects don't have: `create` or `leave`. |


**Returns:**
The review: what's ready, what needs a fix or a choice, and the matches used.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array
}
```



---
### `leantime.rpc.Connector.ImportReview.importRows`

Checks rows as `reviewRows` does and imports them when nothing needs a fix or a choice. The project team gets one summary per project.

```json
{
    "method": "leantime.rpc.Connector.ImportReview.importRows",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "rows": array,
        "entity": string,
        "matches": object,
        "choices": array,
        "projectId": int|null,
        "importedBefore": string,
        "epics": string,
        "newSprints": string,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `rows` | **array** | See `reviewRows`. |
| `entity` | **string** | See `reviewRows`. |
| `matches` | **object** | See `reviewRows`. |
| `choices` | **array** | See `reviewRows`. |
| `projectId` | **int\|null** | See `reviewRows`. |
| `importedBefore` | **string** | See `reviewRows`. |
| `epics` | **string** | See `reviewRows`. |
| `newSprints` | **string** | See `reviewRows`. |


**Returns:**
The outcome per row, or null when nothing was imported, and the review.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array{result: object|null, review: array}
}
```



---
