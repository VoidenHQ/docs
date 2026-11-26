---
id: request-list
title: "Request List"
sidebar_label: "Request List"
description: "A Postman-style sidebar: every request in your project as a folder tree, with a badge for its type (GET, POST, WS, gRPC, GQL, MCP…)."
custom_edit_url: "https://github.com/serawwerastat/voiden-request-list"
---

:::info Plugin Info
**Author:** Artur Filatov &nbsp;|&nbsp; **Version:** 1.1.0 &nbsp;|&nbsp; **Repository:** [serawwerastat/voiden-request-list](https://github.com/serawwerastat/voiden-request-list)
:::


A Postman-style request sidebar for [Voiden](https://voiden.md): every request in your project as a folder tree, each with a badge showing what kind of request it is.

```
▼ users                       3
    GET     List users
    POST    Create user
    DELETE  Delete user
▼ realtime                    2
    WS      Chat
    gRPC    Orders stream
  GQL     Search products
  MCP     Docs server
  DOC     API overview
```

## Why this exists

Voiden keeps requests as plain `.void` files, which is what makes it Git-friendly. But its sidebar is a file explorer, so a project of requests looks like a list of file names:

```
∞ Create-user.void
∞ Delete-user.void
∞ List-users.void
```

That makes you open files to answer simple questions. Is this a GET or a POST? Is it REST or a WebSocket? Which one was "Export (copy)"? This is especially noticeable after importing a Postman collection: Postman shows the method next to every request, while Voiden shows dash-separated file names.

Request List adds a second view of the same files, built for finding requests rather than files:

- **A badge for every request type.** It covers REST methods, WebSocket, gRPC, GraphQL (queries/mutations vs subscriptions), MCP connections, MCP tools and Stitch runs, so you can tell them apart at a glance.
- **Request titles instead of file names.** "Create user" rather than `Create-user.void`, with a toggle to switch back.
- **The open request is highlighted**, and its folders expand and scroll into view, however you opened it.

It only reads files. It doesn't change your project or Voiden's own file explorer.

## Features

| | |
|---|---|
| **Folder tree** | Nested like your project folders, with a request count per folder. Folders are listed before requests, both alphabetically. |
| **Type badges** | `GET` `POST` `PUT` `PATCH` `DELETE` `HEAD` `OPTIONS` · `WS` · `gRPC` · `GQL` · `SUB` (GraphQL subscription) · `MCP` · `TOOL` (MCP tool) · `RUN` (Stitch) · `DOC` (no request in the file). |
| **Theme colours** | Badges use the same CSS variables Voiden uses on the request page (`--http-get`, `--http-post`, …), so they follow your theme and any Theme Creator changes. Types with no Voiden label colour use the theme's syntax colours. |
| **Titles** | Read from the request's first heading (`# Title`, `## Title`, or a Voiden heading block). Files without a heading show their file name. **Aa** toggles between titles and file names. |
| **Active request** | Highlighted, with its folders expanded and scrolled into view. |
| **Filter** | Matches title, file name, type and folder. Typing `post` shows every POST; `admin` shows everything in admin folders. |
| **Collapse** | Click a folder to collapse it; **⊟** collapses all. Collapsed folders are remembered per project, across restarts. |
| **Refresh** | Automatic when a file is saved or deleted, a folder is deleted, or the project changes. New files appear when they're first saved. **↻** refreshes by hand. |

Skipped: `.voiden-inherited` config files, and anything inside hidden folders (`.voiden`, `.git`, …) or `node_modules`.

## Install

**From Voiden:** open **Extensions**, find **Request List** among the community plugins, and install it.

**From a release:** download `request-list.zip`, or build it yourself (see below). Then in Voiden choose **Extensions → ⋯ → Install from file**.

After installing, a list icon appears in the row of tabs at the top of the left panel. If it doesn't show up, restart Voiden.

## How request types are detected

Each `.void` file is Markdown with fenced `void` blocks. The plugin looks at the top-level block types written by Voiden's protocol plugins:

| Block | Badge |
|---|---|
| `request` | its `method` (GET, POST, …) |
| `socket-request` | `WS` for WSS/WS, `gRPC` for GRPC/GRPCS (or a `grpc://` URL) |
| `gqlquery` | `GQL`, or `SUB` when `operationType: subscription` |
| `mcp-connection` | `MCP` |
| `tool` | `TOOL` (takes precedence over the REST request inside it) |
| `stitch` | `RUN` |
| `linkedBlock` (an `@` import) | whatever the imported block is |
| none of these | `DOC` |

In files with several requests, the first one decides.

A request assembled from blocks imported with `@` (Voiden's `linkedBlock`) gets the badge of the request it imports: a file that pulls in a `POST` block from `blocks/json.void` shows `POST`, even if nothing else in it is a request. Imports of imports are followed (four levels deep); an import whose source file or block no longer exists is ignored.

## Permissions

| Permission | Used for |
|---|---|
| `events` | Refreshing the list when files change or the project switches, and following tab switches |

The project's files are listed through Voiden's project API, which needs no extra permission.

## Development

```bash
npm install
npm run typecheck   # strict TypeScript
npm test            # unit tests (Node's built-in test runner)
npm run package     # dist/request-list.js + dist/request-list.zip
```

| Path | |
|---|---|
| `src/plugin.tsx` | Entry point: registers the sidebar tab |
| `src/RequestListPanel.tsx` | The sidebar UI |
| `src/parse.ts` | Request type and title detection |
| `src/tree.ts` | Building the folder tree |
| `build.mjs` | esbuild bundle. React comes from Voiden at runtime, as in the official plugin template |
| `zip.mjs` | Packages the zip (pure Node, works on Windows too) |

Releases are built by GitHub Actions when a `v*` tag is pushed (`.github/workflows/release.yml`). The tag must match the version in `manifest.json`.

## License

[MIT](https://github.com/serawwerastat/voiden-request-list/blob/main/LICENSE)

