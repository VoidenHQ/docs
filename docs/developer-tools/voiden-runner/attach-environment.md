---
id: attach-environment
title: Attach an Environment
sidebar_label: Attach an Environment
sidebar_position: 5
---

The runner resolves environment variables from four sources, applied in this order — later sources override earlier ones:

1. **System environment** — variables already in your shell
2. **A plain `.env` file** (`-e` / `--env`) **or a project env profile** (`--profile`) — pick one, not both
3. **`--environment`** — scopes a profile down to one named environment inside it
4. **Inline overrides** — set with `--env-var`

`--env` and `--profile` are two different, mutually exclusive ways to point at variables — combining them is a usage error, not a silent priority order.

---

## Load a Plain `.env` File

Use `-e` (or `--env`) to pass a standard `.env` file — for something outside your project's profile setup entirely, like a CI-provided secrets path:

```bash
voiden-runner run auth.void -e .env.staging
```

```bash
voiden-runner run auth.void --env .env.production
```

A typical `.env` file:

```env
BASE_URL=https://staging.api.example.com
API_KEY=sk-staging-abc123
TIMEOUT=5000
```

Variables defined here are available in your `.void` files as `{{BASE_URL}}`, `{{API_KEY}}`, and so on.

:::tip Absolute paths work too

```bash
voiden-runner run auth.void --env /Users/jane/envs/production.env
```

:::

:::note --env is plain-dotenv only
`--env` only accepts a `KEY=VALUE` `.env` file. Passing it a `.yaml`/`.yml` path errors — a real profile is always a *pair* of files (`env-<profile>-public.yaml` + `-private.yaml`, merged), which a single `--env` path can't represent. Use `--profile` for that instead. `--environment` also only applies with `--profile` — a plain `.env` file has no named-environment concept to scope to.
:::

---

## Use a Project Env Profile

If your project already uses Voiden's [Advanced Environment Configuration](/docs/getting-started-section/advanced-environment-config) (`.voiden/env-<profile>-public.yaml` + `-private.yaml`), reach it from the CLI with `--profile` instead of pointing `--env` at a raw file path — the same profile system the MCP `select_environment` tool exposes to an agent:

```bash
voiden-runner run auth.void --profile staging
```

Bare `--profile` (no name) means the `"default"` profile:

```bash
voiden-runner run auth.void --profile
```

Both `-public.yaml` and `-private.yaml` for that profile are always merged together — there's no way to load just one.

If a profile has no YAML at all, `--profile <name>` falls back to that profile's legacy `.env*` file(s) instead of erroring.

### Scoping to one named environment

A profile's YAML can define multiple named environments (including nested ones, e.g. `staging.eu`). Use `--environment` to pick just one instead of merging every environment in the profile together:

```bash
voiden-runner run auth.void --profile staging --environment staging.eu
```

Omit `--environment` to use the profile's whole flattened tree.

---

## Inline variable overrides

Use `--env-var` to set or override a single variable at runtime. The flag is repeatable:

```bash
voiden-runner run auth.void --env-var BASE_URL=https://api.example.com
```

```bash
voiden-runner run auth.void \
  --env-var BASE_URL=https://api.example.com \
  --env-var TIMEOUT=5000 \
  --env-var USER_ID=42
```

---

## Combining a file or profile with inline overrides

Load a base environment and override specific values for the current run — `--env-var` always wins, whether the base came from `--env` or `--profile`:

```bash
voiden-runner run ./api-tests \
  --env .env.staging \
  --env-var TIMEOUT=5000
```

```bash
voiden-runner run ./api-tests \
  --profile staging \
  --env-var TIMEOUT=5000
```

---

## Injecting secrets in CI

Never commit secrets to version control. If your CI system already injects a secret into the process environment under the same variable name used in the `.void` file, the runner resolves it directly.

```bash
# API_KEY is already set by the CI secret store.
voiden-runner run ./api-tests --fail-on-error
```

Use inline overrides for non-secret values. Expanding a secret into an `--env-var KEY=$VALUE` argument can expose it in process arguments or shell tracing. Keep full request/response reports and flags such as `--show-req` out of shared CI logs when they may contain credentials. An environment file or profile can override inherited variables, so avoid redefining the same secret in a committed profile.

:::warning Keep secrets out of committed files
Use `.env.example` for documentation and `.env.local` (gitignored) for actual values. Environment variables still need normal process and secret-store protections.
:::

### Example: assert a protected read-only request

For a browser infrastructure workspace, create a `.void` request that checks its usage API before deciding whether a test run is needed. For example, [Cloudbrowser's scoped REST tokens](https://cloudbrowser.tv/docs/api-tokens) support a read-only `rest:read` credential.

- Method: `GET`
- URL: `https://cloudbrowser.tv/api/v1/usage`
- Header: `Authorization` with value `Bearer {{CLOUDBROWSER_API_TOKEN}}`
- Assertion: `status` equals `200`

Configure the CI secret store to export `CLOUDBROWSER_API_TOKEN`, then run:

```bash
voiden-runner run usage.void --no-session --fail-on-error
```

A valid read-only credential should pass the status assertion; an invalid or revoked credential should fail it. The request reads usage without launching a browser. Use an expiring token for the intended workspace and revoke temporary verification credentials when finished.
