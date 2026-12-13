---
title: "Files API"
description: "Reference for the Leantime Files JSON-RPC service: every leantime.rpc.Files method with its parameters and return values."
---

`leantime.rpc.Files.Files.`


## Available Methods
### `leantime.rpc.Files.Files.getFilesByModule`

Lists files for a module/entity, fail-closed against the entity's owning project.

```json
{
    "method": "leantime.rpc.Files.Files.getFilesByModule",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "module": string,
        "entityId": mixed,
        "userId": mixed,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `module` | **string** |  |
| `entityId` | **mixed** |  |
| `userId` | **mixed** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": false|array
}
```



---
### `leantime.rpc.Files.Files.upload`

Stores an uploaded file against a module/moduleId after authorizing the target via
userCanUploadToModule() (empty or unknown modules are denied).

```json
{
    "method": "leantime.rpc.Files.Files.upload",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "file": mixed,
        "module": mixed,
        "moduleId": mixed,
        "entity": mixed,
        "disk": mixed,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `file` | **mixed** |  |
| `module` | **mixed** |  |
| `moduleId` | **mixed** |  |
| `entity` | **mixed** |  |
| `disk` | **mixed** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array|string|false
}
```



---
### `leantime.rpc.Files.Files.deleteFile`

Delete a file. The uploader may always delete their own file; otherwise the caller needs
files.delete (editor+) IN THE FILE'S OWN PROJECT.

```json
{
    "method": "leantime.rpc.Files.Files.deleteFile",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "fileId": mixed,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `fileId` | **mixed** |  |


**Returns:**

```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": bool
}
```



---
### `leantime.rpc.Files.Files.getImageExtensions`

Returns the list of image file extensions treated as previewable images.

```json
{
    "method": "leantime.rpc.Files.Files.getImageExtensions",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
    }
}
```









**Returns:**
The whitelisted image extensions.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array<int,string>
}
```



---
### `leantime.rpc.Files.Files.getFileForUser`

Resolves a file by its encoded name, authorizes the CURRENT (session) user, and returns
the file response.

**Limit:** Over the API this method doesn't return the file or image. The result is an empty or internal object, and a missing file comes back as a result, not an error.

```json
{
    "method": "leantime.rpc.Files.Files.getFileForUser",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "encName": string,
        "userId": int,
    }
}
```








**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `encName` | **string** | The encoded (hashed) filename without extension. |
| `userId` | **int** | Retained for signature/RPC compatibility; not used for authorization. |


**Returns:**
The file content response, 403 if unauthorized, or 404 if not found.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": \Symfony\Component\HttpFoundation\Response
}
```



---
### `leantime.rpc.Files.Files.attachFileContent`

Attaches a file whose contents you send, base64-encoded, to a to-do, a project or a doc. The same checks as an upload apply: upload rights, the size limit and blocked file types.

```json
{
    "method": "leantime.rpc.Files.Files.attachFileContent",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "module": string,
        "moduleId": int,
        "fileName": string,
        "base64Content": string,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `module` | **string** | `ticket`, `project` or `wiki`. |
| `moduleId` | **int** | The to-do, project or doc id. |
| `fileName` | **string** | The name to show, with its extension, like `quote.pdf`. |
| `base64Content` | **string** | The file's contents, base64-encoded. |


**Returns:**
The stored file (with fileId), a message saying why not, or false.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array|string|false
}
```



---
### `leantime.rpc.Files.Files.attachFileFromUrl`

Downloads a file from a link and attaches it, like `attachFileContent`. Links to internal or private addresses are refused.

```json
{
    "method": "leantime.rpc.Files.Files.attachFileFromUrl",
    "jsonrpc": "2.0",
    "id": 1,
    "params": {
        "module": string,
        "moduleId": int,
        "url": string,
        "fileName": string|null,
    }
}
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `module` | **string** | `ticket`, `project` or `wiki`. |
| `moduleId` | **int** | The to-do, project or doc id. |
| `url` | **string** | An http(s) link to the file. |
| `fileName` | **string\|null** | The name to show. Default: the link's file name. |


**Returns:**
The stored file (with fileId), a message saying why not, or false.
```json
{
    "jsonrpc": "2.0",
    "id": 1,
    "result": array|string|false
}
```



---
