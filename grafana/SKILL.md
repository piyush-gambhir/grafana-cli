---
name: grafana
description: "Guide for driving Grafana from the terminal with the `grafana` CLI. Use whenever the user mentions Grafana dashboards (UIDs, folders, versions, export/import/backup/restore), datasources, running PromQL or LogQL through a datasource, alert rules, contact points, notification policies, silences, mute timings, annotations (e.g. marking a deployment), service accounts and their tokens, teams, users, orgs, snapshots, playlists, library panels, correlations, preferences, or Grafana server admin stats and provisioning reloads."
---

# Grafana CLI: agent guide

The `grafana` binary talks to a Grafana server's HTTP API. Always pass `-o json` when you need to
read the result; informational messages go to stderr.

## Setup check

```bash
grafana user current -o json      # who you are; fails if the URL or credentials are wrong
grafana config view               # active profile and URL (secrets shown as ****)
```

Not logged in? Ask the user to run `grafana login` (it prompts for URL and a token or username and
password, and saves a profile). In CI, set `GRAFANA_URL` and `GRAFANA_TOKEN` (a service account
token), or `GRAFANA_USERNAME` + `GRAFANA_PASSWORD`; no login needed. `GRAFANA_ORG_ID` or `--org-id`
picks the organization. Never print or echo credentials.

Several servers: each login is a profile (`grafana config list-profiles`). Pass `--profile <name>` to
target one; don't run `grafana config use-profile` or `grafana org switch` unless asked (both change
the user's defaults).

## Safety

- Prefer `--read-only` (or `GRAFANA_READ_ONLY=1`) when only reading; it blocks every write before any
  request.
- Deletes (`dashboard delete`, `folder delete`, `datasource delete`, `alert rule delete`,
  `service-account delete` ...) and `alert policy reset` prompt; pass `--confirm` to skip the prompt,
  and only after the user agreed. Under `--no-input` they fail without `--confirm`. Deleting a folder
  deletes its dashboards and alert rules.
- Idempotent retries: `create` commands accept `--if-not-exists`, deletes accept `--if-exists`.
- Unsure if a command writes? `grafana commands resolve -- <args>` reports `effect` without running it.
- `-q` is `--quiet`, not a query shorthand; use `--query`.

## How to refer to things

- Dashboards, folders, datasources and alert rules by UID (stable across instances); find UIDs with
  the `list` commands. Service accounts, users, teams and orgs by numeric id.
- Create and update commands take a JSON or YAML body with `-f <file>` (or `-f -` for stdin), in the
  shape of Grafana's HTTP API.

## Core workflows

```bash
# dashboards
grafana dashboard list --query "checkout" -o json
grafana dashboard list --tag production --folder <folder-uid> -o json
grafana dashboard get <uid> -o json
grafana dashboard export <uid> --output-file dash.json        # backup
grafana dashboard import -f dash.json --folder <folder-uid> --overwrite -m "restore"
grafana dashboard versions <uid> -o json
grafana dashboard restore <uid> 12
grafana folder list -o json

# datasources and queries
grafana datasource list --type prometheus -o json
grafana datasource get <uid> -o json
grafana datasource query <uid> -e 'sum(rate(http_requests_total[5m]))' --last 1h -o json
grafana datasource query <uid> -e '{app="api"} |= "error"' --last 30m --limit 50 -o json

# alerting
grafana alert rule list --folder <folder-uid> -o json
grafana alert rule get <uid> -o json
grafana alert contact-point list -o json
grafana alert policy get -o json
grafana alert silence list -o json
grafana alert silence create -f silence.json

# annotations (e.g. mark a deploy): {"text":"Deployed v1.2.3","tags":["deploy"]}
grafana annotation create -f annotation.json
grafana annotation list --tags deploy --from 2026-12-01T00:00:00Z --limit 20 -o json

# access
grafana service-account list -o json
grafana service-account token create <service-account-id> -f token.json -o json
grafana team list -o json ; grafana user lookup jane@example.com -o json
grafana org current -o json
grafana admin stats -o json                                     # server admin only
```

`datasource query` runs PromQL against Prometheus and LogQL against Loki datasources; times take
RFC3339 or Unix epoch (`--from`/`--to`), or a lookback with `--last`. There is no raw-API command.

## When the CLI itself breaks

If a `grafana` command crashes, returns wrong or missing data, gives an error that doesn't say what to
do, or a feature you need is missing, report it right away (no need to ask):

```bash
grafana report-bug -t "<one line: what broke>" -d "<what you ran, expected, and got>"
```

The last failed command and its error are attached and scrubbed automatically (values you typed, UIDs,
names, numbers, emails, hosts, tokens removed); it prints the issue URL. Reports are **public**:
describe the behavior, never the data. No server, org, dashboard, folder, datasource, team or people
names, and no UIDs or ids in the title or description. Don't report login or permission problems
(401/403), your own invalid input or request bodies, or Grafana outages (HTTP 5xx). If it says bug
reports are turned off (`NO_BUG_REPORTS` or `GRAFANA_NO_BUG_REPORTS`), don't report and don't work
around it.

## Errors

Exit code 1. With `-o json`, stderr is `{"error": "...", "status_code": N}`.

- "URL is required": not logged in; see Setup check.
- 401: bad or expired token. 403: the token's role lacks permission (admin commands need a server
  admin).
- 404: wrong UID or wrong org; check `--org-id`.
- 409 on create: it already exists; use `--if-not-exists` or `update`.

Full reference: `references/commands.md`, or `grafana <command> --help`. Auth details:
`../docs/CREDENTIALS.md`.
