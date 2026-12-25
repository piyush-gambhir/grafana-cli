import { site } from './site';

/** The words on the home page. */
export const home = {
  lede:
    'Find dashboards, run queries and manage alerts, on Grafana Cloud or your own server.',
  platforms: 'For macOS and Linux.',
  installNote: 'This gets the latest release and puts it on your machine.',
  structuredDescription: site.description,
  keywords: [
    'coding agent',
    'AI agent CLI',
    'agent harness',
    'MCP-free shell integration',
    'terminal automation',
    'grafana automation',
  ],
  coversIntro: 'What you’d otherwise click through Grafana to do.',
  areas: [
    {
      title: 'Dashboards and queries',
      body: 'Search, export, import and restore dashboards. Run PromQL and LogQL through your data sources.',
      href: '/docs/commands/dashboards-data',
    },
    {
      title: 'Alerts',
      body: 'Work with alert rules, contact points, notification policies, silences and mute timings.',
      href: '/docs/commands/alerting',
    },
    {
      title: 'Users and access',
      body: 'Manage organizations, users, teams, service accounts and their tokens.',
      href: '/docs/commands/access',
    },
    {
      title: 'Server settings',
      body: 'Look after snapshots, playlists, preferences and server administration.',
      href: '/docs/commands/administration',
    },
    {
      title: 'Accounts',
      body: 'Use a service account token or a password, and save each server as a profile.',
      href: '/docs/authentication',
    },
  ],
  steps: [
    {
      title: 'Connect',
      body: 'Enter your Grafana address and a service account token.',
      command: 'grafana login',
    },
    {
      title: 'Try it',
      body: 'List your dashboards.',
      command: 'grafana dashboard list',
    },
  ],
};
