---
title: "Link commits and pull requests to Leantime to-dos"
description: "Put a to-do's number like LT-42 in a commit, pull request or branch name. A small CI step comments the link on the to-do and can mark it done."
head:
  - tag: title
    content: "Link GitHub, GitLab or Bitbucket commits to Leantime to-dos"
checked: "3.18"
glance:
  minutes: 15
  level: "Some experience"
  needs:
    - "A Leantime API key with the Editor role on your projects"
    - "A repository on GitHub, GitLab or Bitbucket, with its CI switched on"
    - "Leantime reachable from the internet, or a runner inside your network"
  where:
    - "Leantime, under **Company Settings → API Keys**"
    - "Your repository: a script and one CI file"
  result: "Each to-do you name gets a comment with the link to the pull request or commit. Merged work can mark the to-do done."
---

Leantime doesn't connect to your Git host directly. A small step in your CI pipeline does it for you. Name a to-do in a commit message, a pull request title or a branch name, like `LT-42`. The step finds the number and adds a comment to that to-do in Leantime, with a link to the change. When the work is merged, it can also mark the to-do done.

It works with GitHub, GitLab and Bitbucket. It uses the [Leantime API](/api/usage/), so there's nothing to install in Leantime.

Do you have an AI coding agent working from your to-dos? It can link its own pull requests (see [Hand to-dos to a coding agent](/ai/coding-agent/)). This page covers the work people push themselves.

## How do I name a to-do in a commit?

Write `LT-` and the to-do's number anywhere in the text. Every to-do has a number: it's on the Kanban card and at the top of the to-do, like **Task #42**.

- **A branch:** `lt-42-dark-mode`
- **A pull request title:** `Add a dark mode toggle (LT-42)`
- **A commit message:** `Fix the toggle colors, LT-42`

Capital or small letters both work. Name several to-dos and each one gets the comment. Text without `LT-` is ignored. So `#42` on its own still means GitHub's issue 42, not your to-do.

**Where the examples look:** the GitHub example reads the pull request title and the branch name. It doesn't read each commit message. The GitLab and Bitbucket examples read the newest commit message only. If you push several commits at once, put the number in the last one or in the merge commit.

## Step 1: Create an API key

1. **Open Company Settings** in Leantime and go to the **API Keys** tab (see [How do I create an API key?](/api/usage/#how-do-i-create-an-api-key)).
2. **Name it** after what uses it, like `GitHub`. The comments show this name as their author.
3. **Choose the Editor role.** It needs to write comments and change statuses.
4. **Tick the projects** whose to-dos you'll name.
5. **Copy the key.** You only see it once.

## Step 2: Store the key in your repository

Store two settings with your repository's CI. Never put the key itself in a file.

| Name | Value | Where |
| --- | --- | --- |
| `LEANTIME_URL` | Your Leantime address, like `https://leantime.example.org` | A variable |
| `LEANTIME_API_KEY` | The key from step 1 | A secret (GitHub), a masked variable (GitLab), a secured variable (Bitbucket) |

## Step 3: Add the script

Save this as `scripts/leantime-link.sh` in your repository. It needs `bash`, `curl` and `jq`.

```bash
#!/usr/bin/env bash
# Comments on each Leantime to-do named like LT-42 in a commit message, pull request title or branch name.
# Needs: LEANTIME_URL, LEANTIME_API_KEY, LT_TEXT (the message or title), LT_LINK (a link to the change).
# Optional: LT_BRANCH (searched for to-do numbers too), LT_DONE=true (also marks the to-dos done).
set -euo pipefail

if [ -z "${LEANTIME_API_KEY:-}" ]; then
  echo "LEANTIME_API_KEY is empty, for example on a pull request from a fork. Skipping."
  exit 0
fi

ids=$(printf '%s\n%s' "$LT_TEXT" "${LT_BRANCH:-}" | grep -oiE '(^|[^[:alnum:]])lt-[0-9]+' | grep -oE '[0-9]+$' | sort -un || true)
if [ -z "$ids" ]; then
  echo "No LT-<number> found. Nothing to do."
  exit 0
fi

# Leantime sends most errors with HTTP status 200, so the answer is checked too.
call() {
  local answer
  answer=$(curl -sS --fail-with-body "$LEANTIME_URL/api/jsonrpc" \
    -H "x-api-key: $LEANTIME_API_KEY" \
    -H "Content-Type: application/json" \
    -d "$1") || { echo "$answer"; exit 1; }
  echo "$answer"
  case "$(jq -r '.error.code // empty' <<<"$answer")" in
    "") return 0 ;;
    -32002) return 1 ;; # no such to-do, or the key can't see it: go on with the next one
    *) echo "Leantime returned an error. Stopping."; exit 1 ;;
  esac
}

title=$(printf '%s' "$LT_TEXT" | head -n 1)
[ "${LT_DONE:-false}" = "true" ] && title="Done: $title"

for id in $ids; do
  echo "To-do #$id:"
  call "$(jq -n --arg title "$title" --arg link "$LT_LINK" --argjson id "$id" '{
    jsonrpc: "2.0", id: 1, method: "leantime.rpc.comments.addComment",
    params: {
      module: "ticket", entityId: $id,
      values: {text: "<p>\($title | @html)</p><p><a href=\"\($link | @html)\">\($link | @html)</a></p>"}
    }}')" || continue
  if [ "${LT_DONE:-false}" = "true" ]; then
    call "$(jq -n --argjson id "$id" '{
      jsonrpc: "2.0", id: 2, method: "leantime.rpc.tickets.markTicketDone", params: {id: $id}}')" || continue
  fi
done
```

The script reads these settings:

| Setting | What it is |
| --- | --- |
| `LT_TEXT` | The commit message or pull request title. Its first line goes into the comment. |
| `LT_LINK` | The link to the pull request or commit. |
| `LT_BRANCH` | Optional. The branch name, searched for to-do numbers too. |
| `LT_DONE` | Optional. `true` also marks each to-do done. |

## Step 4: Run it from your CI

Pick your Git host. Each example comments when work lands, and marks the to-do done. Leave out `LT_DONE` to keep the status as it is. That helps when someone still checks the work after the merge.

### GitHub Actions

Save as `.github/workflows/leantime.yml`. It comments when a pull request opens, and again when it's merged.

```yaml
name: Leantime
on:
  pull_request:
    types: [opened, closed]

jobs:
  link:
    if: github.event.action == 'opened' || github.event.pull_request.merged == true
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Comment on the Leantime to-dos
        env:
          LEANTIME_URL: ${{ vars.LEANTIME_URL }}
          LEANTIME_API_KEY: ${{ secrets.LEANTIME_API_KEY }}
          LT_TEXT: ${{ github.event.pull_request.title }}
          LT_BRANCH: ${{ github.head_ref }}
          LT_LINK: ${{ github.event.pull_request.html_url }}
          LT_DONE: ${{ github.event.pull_request.merged }}
        run: bash scripts/leantime-link.sh
```

The pull request title goes in through `env`, never straight into `run`. That keeps a title like `$(rm -rf ~)` from running as a command.

### GitLab CI/CD

Add this job to `.gitlab-ci.yml`. It runs when a commit lands on your default branch, for example after a merge request is merged. GitLab's merge commit names the source branch, so `lt-42-dark-mode` is enough.

```yaml
leantime:
  image: alpine:3.20
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  before_script:
    - apk add --no-cache bash curl jq
  script:
    - export LT_TEXT="$CI_COMMIT_MESSAGE"
    - export LT_LINK="$CI_PROJECT_URL/-/commit/$CI_COMMIT_SHA"
    - export LT_DONE=true
    - bash scripts/leantime-link.sh
```

### Bitbucket Pipelines

Add this to `bitbucket-pipelines.yml`, with `main` as your main branch. Bitbucket's merge commit starts with `Merged in` and the branch name.

```yaml
pipelines:
  branches:
    main:
      - step:
          name: Comment on the Leantime to-dos
          image: atlassian/default-image:4
          script:
            - command -v jq || (apt-get update && apt-get install -y jq)
            - export LT_TEXT="$(git log -1 --pretty=%B)"
            - export LT_LINK="https://bitbucket.org/$BITBUCKET_REPO_FULL_NAME/commits/$BITBUCKET_COMMIT"
            - export LT_DONE=true
            - bash scripts/leantime-link.sh
```

## What do I see in Leantime?

A comment on the to-do, from your API key's name. It has the title and a link to the change. With `LT_DONE`, the title starts with **Done:** and the to-do moves to the project's first done status.

## What if something goes wrong?

The script prints each answer from Leantime in the job's log. A wrong to-do number doesn't fail your pipeline. The script carries on with the next one. A wrong key, an unreachable Leantime or any other error does fail the step, so you notice.

- **"Could not find ticket #42, or you do not have access to it."** The number is wrong, or the API key isn't on that to-do's project. Edit the key and tick the project.
- **"You are not allowed to perform this action."** The API key's role is too low. Give it the Editor role.
- **"No LT-<number> found."** The text had no `LT-` number. Check the branch name and the title.
- **"LEANTIME_API_KEY is empty."** The secret isn't set, or the run comes from a fork. GitHub doesn't share secrets with pull requests from forks.
- **`curl: (6) Could not resolve host` or a timeout.** The CI runner can't reach your Leantime. A server on a private network needs a runner inside that network. See [Run Leantime on a VPN or private network](/installation/private-network/).
- **`error: 401` and `{"error":"Unauthorized"}`.** The key is wrong or deactivated. Check it under **Company Settings → API Keys**, and the `LEANTIME_API_KEY` secret.

## Related

- [Use the Leantime API](/api/usage/): keys, tokens and your first call
- [Hand to-dos to a coding agent](/ai/coding-agent/): an agent that links its own pull requests
- [Sprints](/using-leantime/sprints/)
- [Leantime as a Jira alternative](https://leantime.io/jira-data-center-alternative/)
