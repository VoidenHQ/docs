---
id: cookie-jar-scripts
title: Cookies in Scripts
sidebar_label: Scripts
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Cookies in Scripts

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

You don't need a script to send cookies, because that's automatic. You only need one to **read** or **change** cookies. The `voiden.cookies` object is available in [pre-request](../voiden-blocks/pre-post-script/pre-script.md) and [post-response](../voiden-blocks/pre-post-script/post-script.md) scripts.

:::caution Needs the updated Scripting plugin
`voiden.cookies` comes with a new version of the Scripting plugin. An older copy of the plugin has no `voiden.cookies`.
:::

---

## Commands

| Call | Meaning |
| --- | --- |
| `get(name)` | The value of a cookie that applies to this request's URL. |
| `get(name, domain)` | The value of a cookie stored for that domain. |
| `get()` | All cookies for this URL, as name/value pairs. JavaScript and Python only. |
| `set(name, value, options)` | Create or replace a cookie. Without a domain, it belongs to this request's host. |
| `clear(name)` | Delete cookies with that name **on every domain**. |
| `clear(name, domain)` | Delete that name on one domain. |
| `clear()` | Delete **all** cookies of the environment. |

### Options for `set`

| Option | Meaning |
| --- | --- |
| `domain` | Which server it belongs to. A domain given this way includes subdomains. |
| `path` | Which addresses get it. Default `/`. |
| `secure` | `true` for HTTPS only. |
| `httpOnly` | Marks the cookie HttpOnly. |
| `expires` | A date such as `2027-12-31T00:00:00Z`. Default: no expiry. |

---

## The same thing in three languages

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    const id = voiden.cookies.get("session");
    voiden.cookies.set("theme", "dark", { domain: "httpbin.org", path: "/" });
    voiden.cookies.clear("theme");
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```python
    id = voiden.cookies.get("session")
    voiden.cookies.set("theme", "dark", domain="httpbin.org", path="/")
    voiden.cookies.clear("theme")
    ```
  </TabItem>
  <TabItem value="sh" label="Shell (macOS and Linux)">
    ```bash
    id="$(voiden.cookies.get session)"
    voiden.cookies.set theme dark httpbin.org    # name value [domain]
    voiden.cookies.clear theme httpbin.org       # [name] [domain]
    ```
  </TabItem>
</Tabs>

- A missing cookie is `undefined` in JavaScript, `None` in Python and empty text in shell.
- Shell's `set` takes a domain, but not `path`, `secure` or `expires`.

---

## Try it

In a request, type `/post-script` and add:

```js
voiden.log("session = " + voiden.cookies.get("session"));
voiden.cookies.set("theme", "dark");
```

The script log shows `session = abc123`.

![A post-response script and its log line session = abc123](/img/cookie-jar/script-log.png)

Send the request a second time and the response also includes `theme`.

**What it means:** a post-response script runs after the response, so `theme` goes out on the **next** send. To include a cookie in the **current** request, set it in a `/pre-script`, which runs before the request is sent.

---

## Requests sent from a script

A request sent with `voiden.sendRequest()` uses the same jar as the request around it. It sends the stored cookies and saves any `Set-Cookie` from its response. A script can log in with `voiden.sendRequest()` and pass the session on to the main request.

- If the calling request has `cookie_jar` set to `false`, its script requests send and save no cookies either.
- If the jar is off for the project, script requests use no cookies.

---

## Removing the Cookie header

`headers.remove("Cookie")` doesn't remove cookies that come from the jar. To stop the jar for a request, set [`cookie_jar` to `false`](./cookie-jar-per-request.md#turn-the-jar-off-for-one-request).

---

## When changes are saved

- Changes are saved after the script finishes.
- A `set` in a pre-request script is included in that same request.
- If the cookie jar is off for the project, scripts see no cookies and their changes are dropped without a warning.

---

## What a cookie can contain

A name or value can't contain:

- `;` or line breaks
- characters outside Latin-1, such as `✓`

A name also can't contain `=`. Encode the value first, for example with `encodeURIComponent`.

:::warning One bad value rejects the whole batch
If one value is rejected, **none** of that script's cookie changes are saved. The script log says why. See [Troubleshooting](./cookie-jar-troubleshooting.md#error-messages) for the messages.
:::
