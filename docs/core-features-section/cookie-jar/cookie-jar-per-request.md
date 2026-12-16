---
id: cookie-jar-per-request
title: Controlling Cookies Per Request
sidebar_label: Per Request
---

# Controlling Cookies Per Request

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

Most of the time the jar does its job without help. When one request needs to behave differently, you can override a cookie for that request, or turn the jar off for it.

| Want to | Do this |
| --- | --- |
| Send your own value once | Add a [cookies block](#send-your-own-value-once) |
| Turn the jar off for one request | Set [`cookie_jar` to `false`](#turn-the-jar-off-for-one-request) in an options block |
| Turn the jar off for the project | Switch off **Use cookie jar in this project** on the [Cookies tab](./cookie-jar-managing-cookies.md#turn-the-jar-off) |

---

## Send your own value once

1. In the request, type `/cookies` to insert a cookies table.
2. Add a row, for example `session` = `my-own-value`.
3. Send the request.

The response shows `my-own-value`.

![A cookies table overriding session, and the response showing my-own-value](/img/cookie-jar/cookies-block.png)

**What it means:**

- Your value wins over the jar for the same name, for this request only.
- The stored cookie doesn't change.
- Other stored cookies are still sent.

Remove the table when you're done, and the request goes back to using the stored value.

---

## Turn the jar off for one request

1. In the request, type `/options` to insert an [options block](../voiden-blocks/rest-blocks/options-block.md).
2. Add this row:

| Option | Value |
| --- | --- |
| `cookie_jar` | `false` |

3. Send the request.

For a test server like `https://httpbin.org/cookies`, the response shows `{ "cookies": {} }`.

![An options block with cookie_jar set to false, and an empty cookies response](/img/cookie-jar/options-cookie-jar-false.png)

**What it means:**

- The request sends no stored cookies and saves none.
- The jar itself is untouched.
- Scripts can still use [`voiden.cookies`](./cookie-jar-scripts.md) in that request.

Remove the row afterwards to turn the jar back on for that request.

---

## Turn the jar off for the project

On the Cookies tab, switch off **Use cookie jar in this project**.

- Requests send and save nothing.
- Scripts see no cookies, and any changes they make are dropped **without a warning**.
- Requests sent from scripts with `voiden.sendRequest()` use no cookies either.
- The switch also applies on the command line and to requests run over MCP.
- You can still view and edit cookies on the Cookies tab.

---

## Which one wins?

If a cookies block and the jar both have a value for the same name, the cookies block wins for that request. The stored cookie doesn't change.

:::note
When a request is redirected to a different server, `Authorization` and hand-written cookies aren't passed on. See [How cookies are matched](./cookie-jar-how-it-works.md#matching-rules).
:::
