# Security policy

Report vulnerabilities privately through GitHub's "Report a vulnerability"
([Security tab](https://github.com/piyush-gambhir/grafana-cli/security/advisories/new)) rather than a
public issue. You'll get a reply within a week.

## How the CLI handles credentials

- `grafana login` saves the server URL and either a token (service account token or API key) or a
  username and password in `~/.config/grafana-cli/config.yaml` (or
  `$XDG_CONFIG_HOME/grafana-cli/config.yaml`), mode `0600` in a `0700` directory, written atomically
  under a file lock. Secret prompts do not echo.
- Values passed with `--url`/`--token`/`--username`/`--password` or `GRAFANA_URL`/`GRAFANA_TOKEN`/
  `GRAFANA_USERNAME`/`GRAFANA_PASSWORD` are used for that run only and are not written to the config file.
- A token is sent as `Authorization: Bearer`; otherwise basic auth is used. Prefer a service account
  token with the narrowest role that works; revoke it in Grafana to cut off access.
- `--verbose` logs requests with the `Authorization`, `Cookie` and `Set-Cookie` headers replaced by
  `[REDACTED]`.
- `grafana update` verifies the SHA-256 checksum of the downloaded release.
- `grafana report-bug` files public GitHub issues. It scrubs tokens, emails, URLs, hosts, IPs, ids,
  long numbers, names and quoted text, removes the values you passed (dashboard UIDs, names) from
  error text, keeps only command words and flag names, and never includes your server, dashboards or
  credentials. Turn it off with `NO_BUG_REPORTS=1` or `GRAFANA_NO_BUG_REPORTS=1`.

## CodeQL build assertion triage (2026-10-29)

`web/scripts/check-llms.mjs` checks whether built documentation contains the
expected absolute docs URL. Its `full.includes(...)` assertion is a content
smoke test, not a URL authorization or sanitization check. It does not fetch that
URL or authorize a host. The `js/incomplete-url-substring-sanitization` finding
is a false positive in this build assertion. Any future network allowlist must
parse URLs and compare their origin explicitly.
