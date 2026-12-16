---
id: cookie-jar-how-it-works
title: How Cookies Are Matched and Stored
sidebar_label: How It Works
---

# How Cookies Are Matched and Stored

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

This page is the reference for which cookies go with which request, and where they're kept.

---

## Matching rules

| Rule | Behavior |
| --- | --- |
| **Domain** | Without a `Domain` attribute, a cookie goes to the exact host only. With one, subdomains get it too. A server can't set cookies for an unrelated domain or for a public suffix such as `com`. |
| **IP address or one-word host** | A `Domain=` that names the host itself is kept, for that host only. |
| **Path** | `/api` matches `/api` and everything below it, but not `/web`. If the server sends no path, it's the folder of the URL that set the cookie. |
| **Expires and Max-Age** | `Max-Age` wins if both are present. A past date or `Max-Age=0` deletes the cookie. |
| **Secure** | Sent over HTTPS only. Localhost addresses are also allowed. |
| **HttpOnly** | Scripts can still read it, because Voiden has no web page. |
| **SameSite** | Matters only when a redirect moves to a different site. `Strict` isn't sent there, `Lax` is sent on `GET` and `HEAD`, and `None` is sent. |
| **Redirects** | Voiden follows up to 20. On a redirect to a different server, `Authorization` and hand-written cookies aren't passed on. |

### Example

A server answers a login with:

```text
Set-Cookie: session=abc123; Domain=example.com; Path=/; Max-Age=3600; Secure; HttpOnly; SameSite=Lax
```

Voiden stores a cookie named `session` that:

- is sent to `example.com` and its subdomains (`Domain`),
- is sent to every address (`Path=/`),
- expires after an hour (`Max-Age=3600`),
- is sent over HTTPS only (`Secure`),
- is still readable by your scripts (`HttpOnly`),
- is sent on a cross-site redirect only for `GET` and `HEAD` requests (`SameSite=Lax`).

---

## Where cookies are stored

Cookies are saved in this file inside your project:

```text
<project>/.voiden/cookies.json
```

:::danger Cookies are stored in plain text
`cookies.json` holds **live login tokens in plain text**. Treat it like a password.

- Voiden keeps it out of Git: the app ignores the `.voiden` folder, and `voiden-runner` adds `cookies.json*` to `.gitignore` if the project has no such rule. Don't commit it, share it, or attach it to a bug report.
- On macOS and Linux only your user can read the file. On Windows it has the same access as the project folder.
:::

The file has three parts:

| Key | What it holds |
| --- | --- |
| `version` | The file format version. |
| `enabled` | The project switch, **Use cookie jar in this project**. |
| `environments` | The cookies, keyed by `profile::environment`, for example `default::dev`. |

You don't need to edit the file by hand. Use the [Cookies tab](./cookie-jar-managing-cookies.md) instead.
