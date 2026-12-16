---
id: cookie-jar-troubleshooting
title: Cookie Jar Troubleshooting
sidebar_label: Troubleshooting
---

# Cookie Jar Troubleshooting

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

## A cookie isn't being sent

Check these in order:

1. **Is the right environment selected?** Each environment has its own cookies. The Cookies tab shows whose cookies you're looking at.
2. **Is the jar on?** The project switch, **Use cookie jar in this project**, must be on, and the request must not have `cookie_jar` set to `false` in its [options block](./cookie-jar-per-request.md#turn-the-jar-off-for-one-request).
3. **Does the domain match?** `localhost` and `127.0.0.1` are different hosts. `api.example.com` means that host only, while `.example.com` includes subdomains.
4. **Does the path match?** A cookie with path `/api` isn't sent to `/web`.
5. **Is it a `Secure` cookie on an `http://` URL?** Secure cookies are sent over HTTPS only. Localhost addresses are the exception.
6. **Has it expired?** Check the `Expires …` label on the cookie.
7. **On the command line:** are you running from the project folder, with the same environment as the app? See [Cookies on the Command Line](./cookie-jar-command-line.md#good-to-know).

If the request is a WebSocket, gRPC or plugin-added protocol request, the cookie jar doesn't apply. See [What it applies to](./cookie-jar-overview.md#what-it-applies-to).

---

## Error messages

| Message | Cause |
| --- | --- |
| `A cookie needs a name and a domain.` | The Add cookie form was submitted without one of them. |
| `Cannot set cookie "x": "…" is not a valid domain` | The domain can't be read. |
| `Cannot set cookie "x": give a domain or a url` | There's no domain, and no usable request URL to take one from. |
| `Cannot set cookie "x": "…" is not a date` | The `expires` value isn't a date. Use a format such as `2027-12-31T00:00:00Z`. |
| `Cannot set cookie "x": names and values cannot contain ";", …` | A character isn't allowed in a cookie header. Encode it first. |
| `Too many redirects (more than 20)` | The request is stuck in a redirect loop. |

A rejected cookie in a script means none of that script's cookie changes are saved. See [Cookies in Scripts](./cookie-jar-scripts.md#what-a-cookie-can-contain).

---

## My script says `voiden.cookies` is undefined

`voiden.cookies` comes with a new version of the Scripting plugin. An older copy of the plugin doesn't have it, so update the plugin.

---

## Cookies I changed in a script didn't appear

- A **post-response** script runs after the response, so a cookie it sets goes out on the **next** request. Use a pre-request script to include a cookie in the current one.
- If the project switch is off, scripts see no cookies and their changes are dropped without a warning.
