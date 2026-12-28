export const site = {
  name: 'Grafana CLI',
  binary: 'grafana',
  logo: 'grafana',
  repo: 'piyush-gambhir/grafana-cli',
  tagline: 'Give your agent Grafana',
  description:
    'An independent, unofficial open-source CLI for managing Grafana instances, dashboards, data sources, alerts, and access with scriptable, agent-safe workflows.',
  accent: 'oklch(0.75 0.15 60)',
  accentHex: '#f2943c',
  /** The one bright colour that plays against the accent. It must carry dark text. */
  highlight: 'oklch(0.9 0.18 98)',
  installCommand:
    'curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/grafana-cli/main/install.sh | sh',
  /** Page, link preview and post descriptions for the home page. */
  metadata: {
    description:
      'Independent, unofficial Grafana CLI for Claude Code, OpenAI Codex, Cursor, or shell agents: JSON/YAML, read-only, no-input dashboard/datasource/alert automation.',
    openGraph:
      'Independent, unofficial Grafana CLI for Claude Code, OpenAI Codex, Cursor, or shell agents: JSON/YAML, read-only, no-input dashboard/datasource/alert automation.',
    twitter:
      'Independent, unofficial Grafana CLI for Claude Code, OpenAI Codex, Cursor, or shell agents: JSON/YAML, read-only, no-input dashboard/datasource/alert automation.',
  },
};
