---
id: cookie-jar-getting-started
title: Getting Started with the Cookie Jar
sidebar_label: Getting Started
---

# Getting Started with the Cookie Jar

In a few minutes you'll log in once, call a second endpoint without adding anything, and see the stored cookie.

The examples use [httpbin.org](https://httpbin.org), a public test server. Its `/cookies/set` endpoint plays the role of a login, and `/cookies` shows which cookies it received.

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later), not in the stable release yet. It may change before it ships.
:::

---

## Step 1: Log in

1. Open a project and create a file named `login.void`.
2. Type `/endpoint`, choose **GET** and enter this URL:

```text
https://httpbin.org/cookies/set?session=abc123
```

3. Send it with **Cmd+Enter** (**Ctrl+Enter** on Windows and Linux).

You should see:

```json
{ "cookies": { "session": "abc123" } }
```

**What happened:** the server sent `Set-Cookie` together with a redirect. Voiden stored the cookie, followed the redirect, and sent the cookie to the new address.

---

## Step 2: Call another endpoint

Create `me.void` with a **GET** request to this URL, then send it:

```text
https://httpbin.org/cookies
```

The response still shows `session: abc123`.

**What happened:** the URL has the same domain as the stored cookie, so Voiden added it. You wrote no header and no script.

---

## Step 3: Look at the stored cookies

Click the cookie icon (**Cookies**) at the top, next to the environment selector.

![The cookie icon at the top, next to the environment selector](/img/cookie-jar/cookies-button.png)

The Cookies tab shows `session` under `httpbin.org`, with `Path /`, `Session` and `Secure` below its value.

![The Cookies tab showing the session cookie under httpbin.org](/img/cookie-jar/cookies-tab.png)

**What it means:** `Path /` says the cookie goes to every address on that server. `Session` says it has no expiry date, so Voiden keeps it until you clear it. `Secure` says it is sent over HTTPS only.

---

## What's next

You've seen the whole loop: a response sets a cookie, Voiden stores it, and the next request sends it. From here:

- [Add, edit and delete cookies](./cookie-jar-managing-cookies.md) by hand.
- [Override a cookie for one request](./cookie-jar-per-request.md), or turn the jar off.
- [Read and change cookies from a script](./cookie-jar-scripts.md).
- [Run your files from the command line](./cookie-jar-command-line.md) with the same cookies.
