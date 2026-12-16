---
id: cookie-jar-command-line
title: Cookies on the Command Line
sidebar_label: Command Line
---

# Cookies on the Command Line

:::caution Beta only
The cookie jar is only available in the Voiden beta (2.5.1-beta.1 and later).
:::

[`voiden-runner`](../../developer-tools/voiden-runner/command-options.md) uses the same cookie jar as the app. A login in one file carries into the next, and the cookies are saved in the project, so the app and the command line share them.

:::caution Needs a recent runner
Cookie support needs a runner release that includes the cookie jar. An older `voiden-runner` doesn't send or save cookies.
:::

---

## Run it

Run from the project folder, and list the login file first:

```bash
cd /path/to/your/project
voiden-runner run login.void me.void --verbose
```

Both requests pass, and the script log line appears under `me.void`. `--verbose` only makes script logs visible.

---

## Options

| Command | Cookies |
| --- | --- |
| `voiden-runner run login.void me.void` | Carried between files and saved. |
| `… --profile --environment dev` | Uses the cookies of the `dev` environment. |
| `… --env path/to/file.env` | Kept per env file. |
| `… --no-cookies` | Nothing is stored or sent. |
| `… --no-session` | Nothing is loaded or saved. Each file starts empty. |
| `… --verbose` | Shows script logs. |

See [Command Options](../../developer-tools/voiden-runner/command-options.md) for every option, and [Attach an Environment](../../developer-tools/voiden-runner/attach-environment.md) for `--profile` and `--environment`.

---

## Good to know

- The **project switch** and `cookie_jar: false` apply on the command line too.
- Cookies are read from the **folder you run from**, not from the folder of the `.void` file. Run `voiden-runner` from the project folder.
- Use the same environment as the app if you want the same cookies. With `--profile --environment dev`, the runner uses the `dev` cookies the app has.
- A [cookies block](./cookie-jar-per-request.md#send-your-own-value-once) is read by the runner. A block with an unresolved variable fails the request, the same as in the app.
- If the project has no `.gitignore` rule for it, the runner adds `cookies.json*` to the project's `.gitignore`, so the cookie file stays out of Git.
- Requests sent from scripts with `voiden.sendRequest()` use the same cookies as the file they run in, and follow `--no-cookies` and the project switch.
- `follow_redirects: false` is ignored on the command line. This is an older limitation.
