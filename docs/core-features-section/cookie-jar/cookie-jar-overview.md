---
id: cookie-jar-overview
title: Cookie Jar
sidebar_label: Overview
---

# Cookie Jar

The cookie jar stores the cookies a server sends and returns them on later requests. You log in once, and the rest of your requests are logged in too. There's no script to write and no header to copy.

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later), not in the stable release yet. It may change before it ships.
:::

:::tip New to it?
Follow [Getting started](./cookie-jar-getting-started.md). It takes a few minutes and needs no setup.
:::

---

## How a login works

1. You send the login request.
2. The server answers with a `Set-Cookie: session=abc123` header.
3. Voiden stores the cookie in the jar.
4. You send another request to the same server.
5. Voiden adds `Cookie: session=abc123` to it.

---

## What you get

- **On by default.** Nothing to set up.
- **Automatic.** Cookies from responses are stored, including the ones a server sets during a redirect. Matching cookies are added to later requests.
- **Per project and per environment.** Each project has its own cookies, and each environment inside it keeps a separate set. A login on `dev` is never sent to `prod`. See [Environments](#environments).
- **Persistent.** Cookies survive an app restart. A cookie with no expiry stays until you clear it. A browser would drop it when it closes.
- **Under your control.** Look at, add, edit and delete cookies on the [Cookies tab](./cookie-jar-managing-cookies.md), override them for a [single request](./cookie-jar-per-request.md), or turn the jar off.
- **Scriptable.** Read and change cookies with [`voiden.cookies`](./cookie-jar-scripts.md).
- **Shared with the runner.** The app and [`voiden-runner`](./cookie-jar-command-line.md) use the same cookies.

### What it applies to

The cookie jar works for **HTTP requests**, which means REST and GraphQL. It doesn't apply to WebSocket, gRPC or protocols added by plugins.

---

## Environments

Each environment has its own cookies. If you select `dev`, log in, and then switch to `prod`, the Cookies tab for `prod` has no `dev` cookie. Switch back to `dev` and the cookie is still there.

This means a dev login can't be sent to prod by accident. If no environment is selected, the Cookies tab reads **No environment**.

---

## Words you'll see

| Word | Meaning |
| --- | --- |
| **Cookie** | A small `name=value` pair that a server asks the client to keep and send back, such as `session=abc123`. |
| **Set-Cookie** | The response header a server uses to create, change or delete a cookie. |
| **Cookie** (header) | The request header that carries cookies back to the server. |
| **Cookie jar** | The place Voiden keeps cookies. It decides which ones go with each request. |
| **Domain** | The server a cookie belongs to, such as `httpbin.org`. A cookie is never sent to an unrelated server. |
| **Environment** | The set of settings you have selected, such as `dev` or `prod`. Each one has its own cookies. |
| **Session cookie** | A cookie with no expiry date. A browser drops it when closed. Voiden keeps it until you clear it. |
| **Redirect** | A response that says "go to this other address". Logins often set the cookie on a redirect. |

---

## Where to go next

- [Getting started](./cookie-jar-getting-started.md): log in, call another endpoint and see the stored cookie.
- [Managing cookies](./cookie-jar-managing-cookies.md): the Cookies tab.
- [Controlling cookies per request](./cookie-jar-per-request.md): override a value or turn the jar off.
- [Cookies in scripts](./cookie-jar-scripts.md): `voiden.cookies`.
- [Cookies on the command line](./cookie-jar-command-line.md): `voiden-runner`.
- [How cookies are matched and stored](./cookie-jar-how-it-works.md): the rules, the file and the security notes.
- [Troubleshooting](./cookie-jar-troubleshooting.md): when a cookie isn't sent.
