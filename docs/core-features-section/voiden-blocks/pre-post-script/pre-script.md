---
  id: pre-script
  title: Pre Script
  sidebar_label: Pre Script Blocks
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The **Pre Script** block lets you run custom logic **before a request is sent**.

It executes locally inside Voiden — not on the API endpoint — in an isolated environment. Use it to dynamically prepare the request: generate tokens, update headers, set variables, or add conditional logic.

Voiden supports **JavaScript**, **Python**, and **Shell (bash)**.

For a full reference of what you can do inside a script, see the [Voiden Scripting](/docs/plugins/core-plugins/voiden-scripting).

---

## How to Insert

1. In your Voiden file, type `/pre_script` and press **Enter**.

    ![pre-script](/img/voiden-blocks/pre-script.png)

2. Add your script logic inside the block.

    ![pre-done](/img/voiden-blocks/pre-done.png)

3. Run the request with **Cmd + Enter** (Mac) or **Ctrl + Enter** (Windows/Linux).

    ![pre-script-done](/img/voiden-blocks/pre-script-done.png)

4. View response and assertions in the **Response panel** and logs in the **Script Logs**.

---

## What You Can Access

Inside a Pre Script, the `voiden.request` object is fully writable:

| Property | Description |
|---|---|
| `voiden.request.url` | Request URL |
| `voiden.request.method` | HTTP method |
| `voiden.request.headers` | Request headers |
| `voiden.request.body` | Request body |
| `voiden.request.queryParams` | Query parameters |
| `voiden.request.pathParams` | Path parameters |

---

## Examples

The following are a few common examples of what you can do inside a Pre Script. Since scripts run in a full Node.js, Python, or bash process, you're not limited to these — you can write any logic you need.

## Override a Header

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.request.headers = [{ key: "Authorization", value: "Bearer token" }];
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.request.headers = [{"key": "Authorization", "value": "Bearer token"}]
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.request.headers.push "Authorization" "Bearer token"
    ```
  </TabItem>
</Tabs>

## Extend Headers Without Overriding

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.request.headers.push({ key: "X-Trace", value: "abc" });
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.request.headers.push({"key": "X-Trace", "value": "abc"})
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.request.headers.push "X-Trace" "abc"
    ```
  </TabItem>
</Tabs>

## Remove a Header

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.request.headers.remove("X-Debug");
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.request.headers.remove("X-Debug")
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.request.headers.remove "X-Debug"
    ```
  </TabItem>
</Tabs>

- The name isn't case-sensitive, and every header with that name is removed. It does nothing if there's no such header.
- It also removes headers Voiden adds by itself, such as `User-Agent`, `Accept`, `Accept-Language`, `Accept-Encoding`, and the `Content-Type` that comes from the body.
- The HTTP client fills in `User-Agent`, `Accept`, `Accept-Language` and `Accept-Encoding` on its own when they're missing, so those are sent with an **empty value** instead of being left out.
- Cookies from the [cookie jar](../../cookie-jar/cookie-jar-overview.md) aren't affected. To keep cookies off a request, set [`cookie_jar` to `false`](../../cookie-jar/cookie-jar-per-request.md#turn-the-jar-off-for-one-request).
- If the script adds the header again after removing it, the new header is sent.

:::note Needs Scripting plugin 1.2.0 or later
`unset`, `clear` and `headers.remove` come with version 1.2.0 of the Scripting plugin. An older copy doesn't have them.
:::

---

## Modify the Request Body

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.request.body = { name: "Voiden" };
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    # Python — all keys and string values must use double quotes
    voiden.request.body = {"name": "Voiden"}
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.request.body '{"name":"Voiden"}'
    ```
  </TabItem>
</Tabs>

---

## Canceling the Request

You can stop the request from being sent entirely:

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.cancel();
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.cancel()
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.cancel
    ```
  </TabItem>
</Tabs>

---

## Summary

Pre Scripts give you full control over the request before it is sent. Use them to inject auth tokens, transform payloads, add tracing headers, or conditionally cancel requests based on runtime state.
