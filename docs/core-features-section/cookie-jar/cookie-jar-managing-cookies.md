---
id: cookie-jar-managing-cookies
title: Managing Cookies
sidebar_label: Managing Cookies
---

# Managing Cookies

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

The **Cookies tab** shows every cookie the jar holds for the selected environment, and lets you add, edit and delete them.

To open it, click the cookie icon (**Cookies**) at the top, next to the environment selector.

---

## The Cookies tab

![The Cookies tab with the environment, project switch, search, Add cookie and Clear all](/img/cookie-jar/cookies-tab-controls.png)

| On screen | What it does |
| --- | --- |
| **Environment: _name_** | Whose cookies you're looking at. It reads **No environment** if none is selected. |
| **Use cookie jar in this project** | The project-wide on/off switch. See [Turn the jar off](#turn-the-jar-off). |
| **Search by domain or name** | Filters the list. It doesn't search values. |
| **Add cookie** | Creates a cookie by hand. |
| **Clear all** | Deletes every cookie of this environment. Click twice to confirm ("Click again to delete N"). |
| **Clear domain** | Deletes all cookies of that domain. It doesn't ask first. |
| **Pencil** and **trash** | Edit or delete one cookie. Delete doesn't ask first. |

:::warning Clear all ignores the search
**Clear all** deletes every cookie of the environment, even when the search box is filtering the list. If you only want to remove the ones you can see, use **Clear domain** or the trash icon instead.
:::

---

## Add or edit a cookie

1. Click **Add cookie**.
2. Fill in the form:

| Field | What to enter |
| --- | --- |
| **Domain** | The server the cookie belongs to. `api.example.com` means that host only. `.example.com` (with a leading dot) includes all subdomains. A scheme or port you type here is removed. |
| **Path** | Which addresses get the cookie. `/` is everything. `/api` is `/api` and anything under it. |
| **Name** | The name half of `name=value`. Required. |
| **Value** | The value half. |
| **Secure (HTTPS only)** | Send the cookie only over `https://`. Localhost addresses are also allowed. |

3. Click **Save cookie**, or **Cancel** to close the form.

![The Add cookie form filled in with httpbin.org, lang and en](/img/cookie-jar/add-cookie-form.png)

A name and a domain are required. If one is missing, you'll see `A cookie needs a name and a domain.`

A cookie you add by hand behaves like one the server sent. For example, add domain `httpbin.org`, name `lang`, value `en`, and send a request to `https://httpbin.org/cookies`. `lang` appears in the response.

:::note
The form has no expiry field. When you edit a cookie, its expiry, HttpOnly and SameSite settings are kept.
:::

---

## Read the labels

Under each cookie you'll see labels that describe how it behaves.

![Cookies with their labels: Path, Session, Includes subdomains, Secure, HttpOnly and SameSite](/img/cookie-jar/cookie-labels.png)

| Label | Meaning |
| --- | --- |
| `Path …` | Which addresses get the cookie. |
| `Expires …` or `Session` | When the cookie dies: a date, or `Session` if it has no expiry. |
| `Includes subdomains` | The cookie is also sent to subdomains of its domain. Without it, only the exact host gets it. |
| `Secure` | Sent over HTTPS only. |
| `HttpOnly` | In a browser, page code can't read this cookie. Voiden has no web page, so your scripts can still read it. |
| `SameSite …` | Matters only when a redirect moves to a different site. See [How cookies are matched](./cookie-jar-how-it-works.md#matching-rules). |

---

## Turn the jar off

Switch off **Use cookie jar in this project** to stop the jar for the whole project. The tab then reads:

> The cookie jar is off. Requests and scripts neither use stored cookies nor save new ones.

![The Cookies tab with the cookie jar switched off](/img/cookie-jar/jar-off-banner.png)

You can still view, add, edit and delete cookies while it's off. Switch it back on when you want requests to use them again.

To turn the jar off for a single request instead, see [Controlling cookies per request](./cookie-jar-per-request.md).

---

## Empty states

| You see | Because |
| --- | --- |
| No cookies yet. They appear here when a response sets one. | The environment has no cookies. |
| No cookie matches the search. | The search box filters everything out. |
| Open a project to see its cookies. | No project is open. Cookies are saved inside a project. |

---

## One set per environment

Each environment keeps its own cookies. Select your `dev` environment and send a login, then select `prod` and open the Cookies tab. `prod` has no `dev` cookie. Switch back to `dev` and the cookie is still there.
