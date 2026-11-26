---
id: mock-server
title: Mock Server
sidebar_label: Mock Server
---

# Mock Server

A mock server answers requests with responses you define, so you can build and test against an API that doesn't exist yet, is down, or costs money to call. In Voiden you define the routes once, start the server with a click, and send requests to it like any other API.

:::caution Beta
Mock Server is in beta (v0.1.0). It serves **static** responses for now. See [What's not included yet](#whats-not-included-yet).
:::

:::info Where do I define it?
Unlike the blocks you drop into a `.void` file, the mock server is defined in the **Mock Server tab in the left sidebar**. Your routes are saved in a `voiden-mocks.json` file in the project, and you call the server from your requests like any other API. The plugin behind it is described under [Core Plugins → Mock Server](../../plugins/core-plugins/voiden-mock-server.md).
:::

---

## Define a mock server

1. Open a project. The mock server saves its routes inside the project, so it needs one.
2. Open the **Mock Server** tab in the left sidebar.

<img src="/img/voiden-blocks/mock-server/mock-server-sidebar.png" alt="Mock Server tab in the left sidebar" style={{maxHeight: '680px', width: 'auto', maxWidth: '100%', borderRadius: '12px'}} />

3. Click **Add route**.
4. Fill in the route:

| Field | What to enter |
| --- | --- |
| **Name** | Optional label, such as `Get user`. |
| **Method** | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` or `ANY`. `HEAD` requests fall back to `GET` routes. |
| **Path** | Exact (`/users`), a named segment (`/users/:id`) or a trailing wildcard (`/files/*`). The query string and a trailing slash are ignored. |
| **Status** | Any status from 200 to 599. `204`, `304` and `HEAD` responses are sent without a body. |
| **Response headers** | Sent exactly as you write them, such as `Content-Type: application/json`. |
| **Response body** | Sent exactly as you write it. For example: `{ "id": 1, "name": "Ada" }`. |
| **Delay** | Milliseconds to wait before responding, up to 120000. Handy for testing slow backends and timeouts. |

<img src="/img/voiden-blocks/mock-server/mock-server-route.png" alt="Editing a mock route" style={{maxHeight: '680px', width: 'auto', maxWidth: '100%', borderRadius: '12px'}} />

5. Click **Start**. The server listens on `http://127.0.0.1:4010` by default. Click the URL to copy it.

<img src="/img/voiden-blocks/mock-server/mock-server-live.png" alt="Mock server running with its URL" style={{width: '40%', borderRadius: "12px"}} />

You can also run **Mock Server: Start**, **Mock Server: Stop** and **Mock Server: Copy URL** from the command palette.

### Which route answers?

Routes are checked **top to bottom, and the first enabled match wins**. Put specific routes above catch-alls, and reorder them with the move up and move down buttons. You can also duplicate a route or turn one off without deleting it.

A request that matches nothing gets a `404` with a JSON hint. Every response from the mock carries an `X-Voiden-Mock` header, set to `matched` or `unmatched`, so you can always tell it apart from a real backend.

---

## Use it

### From a Voiden request

Create a request and set its [Endpoint block](./rest-blocks/endpoint-block.md) to the mock server:

```http
GET http://127.0.0.1:4010/users/42
```

Send it and you get the response you defined for `GET /users/:id`. To switch between the mock and the real API without editing every request, keep the base URL in a [variable](../variables/overview.md), such as `{{baseUrl}}`, and point it at `http://127.0.0.1:4010` in your mock environment.

<img src="/img/voiden-blocks/mock-server/mock-server-response.png" alt="Response from the mock server in Voiden" style={{width: '90%', borderRadius: "12px"}} />

### From your app or tests

Point your frontend, client or test suite at `http://127.0.0.1:4010` instead of the real API. With **CORS** on (the default), browser apps can call it without extra setup.

### From a phone or VM

Turn on **LAN** in the server settings, then use your computer's network address and the port, such as `http://192.168.1.20:4010`. The sidebar shows the network URLs while the server runs.

:::tip
Turn on **LAN** only on networks you trust. Anyone on the network can call the mock while it runs.
:::

---

## Watch the requests

The **Requests** panel lists everything that reaches the server, with the request headers and body, the route that matched and how long it took. Click **Clear requests** to empty it.

<img src="/img/voiden-blocks/mock-server/mock-server-requests.png" alt="Requests panel with a logged request" style={{maxHeight: '680px', width: 'auto', maxWidth: '100%', borderRadius: '12px'}} />

Got a `404` for a path you meant to mock? Use the button on that log entry to turn the request into a new route.

---

## Server settings

Open **Server settings** (the sliders icon in the Server header) to change:

| Setting | What it does |
| --- | --- |
| **Port** | Defaults to `4010`. A port change applies after you click **Restart**. |
| **Access** | **This machine** (`127.0.0.1`, the default) or **LAN**, which listens on all network interfaces. Changing it also needs a **Restart**. |
| **CORS for browser apps** | On by default. Adds `Access-Control-Allow-*` headers and answers browser preflight `OPTIONS` requests. A route that explicitly matches `OPTIONS` overrides this. |

<img src="/img/voiden-blocks/mock-server/mock-server-settings.png" alt="Mock server settings" style={{width: '45%', borderRadius: "12px"}} />

---

## Share your mocks with the team

Routes and settings are saved in `voiden-mocks.json` at the **project root**. It isn't inside `.voiden/`, because that folder is ignored by Git, and this file is meant to be **committed and shared**.

```json
{
  "port": 4010,
  "host": "127.0.0.1",
  "cors": true,
  "routes": [
    {
      "id": "r_get_user",
      "name": "Get user",
      "enabled": true,
      "method": "GET",
      "path": "/users/:id",
      "status": 200,
      "headers": { "Content-Type": "application/json" },
      "body": "{ \"id\": 1, \"name\": \"Ada\" }",
      "delayMs": 0
    }
  ]
}
```

You can edit the file by hand. While the server runs, saved changes to it (from the editor, a `git checkout`, and so on) are applied right away. In a hand-written file, `body` can also be a JSON object, `headers` can be a list of `{ "key", "value" }` pairs, and missing fields get defaults.

---

## Good to know

- Only **one** mock server runs at a time. It keeps serving the project it was started from until you stop it, and the panel tells you if that's a different project from the one you have open.
- Stopping the server, disabling the plugin or quitting Voiden always frees the port.

---

## What's not included yet

- Serving responses from saved responses or an OpenAPI spec
- Templated or dynamic responses
