---
id: voiden-db-connector
title: "Database Connector"
sidebar_label: "Database Connector"
description: "Run SQL against Postgres, MySQL and SQLite from a .void file, like any other request: write the query in the file, see results, tables and connection details in the response panel"
custom_edit_url: "https://github.com/HarshaanNiles010/voiden-db-connector"
---

:::info Plugin Info
**Author:** Harshaan Babra &nbsp;|&nbsp; **Version:** 0.1.0 &nbsp;|&nbsp; **Repository:** [HarshaanNiles010/voiden-db-connector](https://github.com/HarshaanNiles010/voiden-db-connector)
:::


Run SQL against Postgres, MySQL and SQLite from a `.void` file, the same way you run REST, gRPC or WebSocket requests. Results, tables and connection details open in the response panel. Nothing but the URL and the SQL is saved in the file.

Closes [VoidenHQ/voiden#632](https://github.com/VoidenHQ/voiden/issues/632).

## Use it

1. Type `/database` in a `.void` file. You get a **DATABASE** block (the connection URL) and an **SQL** block.
2. Put a connection URL in the DATABASE block:
   - `postgres://{{DB_USER}}:{{DB_PASSWORD}}@{{DB_HOST}}:5432/app`
   - `mysql://root:{{MYSQL_PASSWORD}}@localhost:3306/shop`
   - `sqlite:./data/app.db` (relative to the project folder)
3. Press ▶ or Cmd/Ctrl+Enter. The response panel shows:
   - **Results**: the rows of the last statement (or rows affected), with Copy CSV / JSON
   - **Tables**: schemas, tables and columns, with Copy SELECT per table
   - **Connection**: driver, server version, host, database, user and timings
   - **Compare**: this query's rows next to another SQL request's last result, with rows only one side has highlighted

Click the **SQL** title in the block header to name a query (for example `Active users`). The name is saved in the file and shows in the response and in Compare.

Run a DATABASE block with no SQL block to just connect and browse tables.

### Several queries

Separate requests with a request separator, like any other requests. Each request needs its own DATABASE block; an SQL block alone won't borrow one from another request. To reuse a connection, link the DATABASE block instead of retyping it. Run All runs them in order.

### Passwords

`{{variables}}` in the URL and SQL are resolved in Voiden's main process when the request runs, the same way as for REST requests: the active environment (`.voiden/env-*.yaml`), folder-level `.env` files, and secrets plugins such as `{{vault.…}}`. The page never sees the filled-in URL, and passwords are masked in the response and in error messages.

## Limits (v0.1)

- Shows at most 1000 rows per query. The full result is still read from the database, so add a `LIMIT` for big tables.
- Queries time out after 2 minutes. There's no cancel yet.
- The Runner CLI doesn't run SQL requests yet.
- No SSH tunnels.

## How it works

Needs Voiden with the plugin executor hook (`ctx.request.registerExecutor`), which lets a plugin's main process handle its own `protocolType`.

- `src/plugin.ts`: the blocks; `onBuildRequest` turns a section into `{ protocolType: "sql", url, sql }`, and `onProcessResponse` renders the result in the response panel.
- `src/main-process.ts`: registers the `sql` executor, resolves variables, runs the query and returns a JSON body. A short-lived token lets the Tables tab load the schema without the page holding the connection URL.
- `src/main/drivers.ts`: `pg` for Postgres, `mysql2` for MySQL/MariaDB, and Node's built-in `node:sqlite` for SQLite. No native modules, so one build works on every platform.

## Develop

```bash
npm install
npm test          # unit tests for the pure helpers
npm run build     # dist/voiden-db-connector.js + dist/voiden-db-connector-main.cjs
npm run zip       # dist/voiden-db-connector.zip
```

Install the zip from Voiden: Extensions → ⋯ → Install from file.

