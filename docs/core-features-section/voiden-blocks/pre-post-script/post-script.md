---
  id: post-script
  title: Post Script
  sidebar_label: Post Script Blocks
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


The **Post Script** block lets you run custom logic **after a response is received**.

It executes locally inside Voiden in an isolated environment. Use it to validate responses, extract values, store runtime variables, or write logs.

Voiden supports **JavaScript**, **Python**, and **Shell (bash)**.

For a full reference of what you can do inside a script, see the [Voiden Scripting](/docs/plugins/core-plugins/voiden-scripting).

---

## How to Insert

1. In your Voiden file, type `/post_script` and press **Enter**.

    ![post-script](/img/voiden-blocks/post-scripts.png)

2. Add your script logic inside the block.

    ![post-done](/img/voiden-blocks/post-done.png)

3. Run the request with **Cmd + Enter** (Mac) or **Ctrl + Enter** (Windows/Linux).

    ![post-script-done](/img/voiden-blocks/post-script-done.png)

4. View response and assertions in the **Response panel** and logs in the **Script Logs**.

---

## What You Can Access

Inside a Post Script, the `voiden.response` object is read-only:

| Property | Description |
|---|---|
| `voiden.response.status` | HTTP status code |
| `voiden.response.statusText` | Status text (e.g. `"OK"`) |
| `voiden.response.headers` | Response headers |
| `voiden.response.body` | Response body |
| `voiden.response.time` | Response time in ms |
| `voiden.response.size` | Response size in bytes |

---

## Examples

The following are a few common examples of what you can do inside a Post Script. Since scripts run in a full Node.js, Python, or bash process, you're not limited to these — you can write any logic you need.

## Reading the Response

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    const status = voiden.response.status;

    voiden.assert(status, "==", 200, "Status should be 200");
    voiden.log("Response received successfully");
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    status = voiden.response.status

    voiden.assert_(status, "==", 200, "Status should be 200")
    voiden.log("Response received successfully")
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    status=$(voiden.response.status)

    voiden.assert "$status" "==" "200" "Status should be 200"
    voiden.log "Response received successfully"
    ```
  </TabItem>
</Tabs>

---

## Variables

Runtime variables let you extract values from a response and carry them forward into other requests. This is useful for chaining requests — for example, storing a token or ID returned by one endpoint and using it in the next.

### Store a value

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    await voiden.variables.set("lastStatus", voiden.response.status);
    await voiden.variables.set("authToken", voiden.response.body.token);
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.variables.set("lastStatus", voiden.response.status)
    voiden.variables.set("authToken", voiden.response.body.token)
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.variables.set "lastStatus" "$(voiden.response.status)"
    voiden.variables.set "authToken" "$(voiden.response.body)"
    ```
  </TabItem>
</Tabs>

### Read a value back

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    const token = await voiden.variables.get("authToken");
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    token = voiden.variables.get("authToken")
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    token=$(voiden.variables.get "authToken")
    ```
  </TabItem>
</Tabs>


### Remove a value

<Tabs>
  <TabItem value="js" label="JavaScript" default>
    ```js
    voiden.variables.unset("authToken");   // remove one
    voiden.variables.clear();               // remove all
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    voiden.variables.unset("authToken")   # remove one
    voiden.variables.clear()             # remove all
    ```
  </TabItem>
  <TabItem value="sh" label="Shell">
    ```bash
    voiden.variables.unset "authToken"   # remove one
    voiden.variables.clear                  # remove all
    ```
  </TabItem>
</Tabs>

- `unset` removes one variable and does nothing if it doesn't exist. It needs a name: in JavaScript and Python, calling it with no name throws an error, and the script editor warns about it.
- `clear` removes **all** the runtime variables the script can see: the active environment's variables plus the global ones. It never edits your environment files or other environments' variables.
- If a name exists in both the global runtime and the active environment, `unset` removes it from both, so the global value can't show up in its place.
- A removed variable is also removed from the saved runtime variables, so it stays gone on later requests and later runs. A request that still uses `{{process.name}}` isn't sent, and stops with an "unresolved runtime variable" error.

See [Runtime Variables](../../variables/runtime-variables.md#removing-runtime-variables) for the full rules.

---

## Summary

Post Scripts give you full control over the response after it is received. Use them to assert status codes, extract values into runtime variables, log response details, or chain data across multiple requests.
