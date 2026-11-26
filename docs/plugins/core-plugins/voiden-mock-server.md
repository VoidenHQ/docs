---
id: voiden-mock-server
title: Mock Server
sidebar_label: Mock Server
---

# Mock Server

The **Mock Server** core plugin runs a local HTTP server from inside Voiden. You define routes (a method and path, and what to answer with), point your app, client or tests at it, and watch the requests that hit it.

**Type:** Core Plugin &nbsp;·&nbsp; **Version:** 0.1.0 &nbsp;·&nbsp; **Requires:** Voiden 2.3.0 or later

:::caution Beta
Mock Server is in beta. It serves static responses for now.
:::

:::tip Looking for how to use it?
Defining routes, starting the server and calling it from a request are covered in the guide: [Mock Server](../../core-features-section/voiden-blocks/mock-server.md) under Voiden Blocks.
:::

---

## Features

- Start and stop a local mock HTTP server from Voiden (default `http://127.0.0.1:4010`).
- Routes with a method (or `ANY`), a path, a status code, response headers, a body and a delay.
- Path patterns with `:params` and trailing `*` wildcards. The first matching route wins.
- Routes saved in `voiden-mocks.json` at the project root, so you can commit and share them.
- Route edits apply live while the server runs, and so do hand edits to the file.
- An optional response delay to test slow backends and timeouts.
- CORS headers and automatic preflight handling for browser frontends.
- An optional LAN mode, so a phone or VM can reach the mock.
- A request log with headers, body, matched route and timing, plus a button to add a route straight from an unmatched request.

---

## What it adds to Voiden

| Where | What |
| --- | --- |
| **Left sidebar** | A **Mock Server** tab to start and stop the server, edit routes and view the request log. |
| **Command palette** | **Mock Server: Start**, **Mock Server: Stop** and **Mock Server: Copy URL**. |
| **Project root** | A `voiden-mocks.json` file holding your routes and settings. |

The server runs in Voiden's main process. Stopping it, disabling the plugin or quitting Voiden always frees the port.

---

## Limits

- Only one mock server runs at a time.
- Responses are static. Responses from saved requests or an OpenAPI spec, and templated or dynamic responses, aren't supported yet.
- Status codes run from 200 to 599, and a delay can be up to 120000 ms.
