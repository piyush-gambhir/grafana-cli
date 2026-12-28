import { Bell, History, ScrollText } from 'lucide-react';
import { site } from './site';

/** The words on the home page. */
export const home = {
  heading: 'Run Grafana from your terminal',
  intro:
    'Read logs, check alerts and restore dashboards, or let your coding agent do it.',
  /** Tabs of the demo, in the order of the sessions in demo.json. */
  examples: [
    { title: 'Restore', icon: History },
    { title: 'Logs', icon: ScrollText },
    { title: 'Alerts', icon: Bell },
  ],
  /** The social card's description. */
  lede:
    'Your agent can find dashboards, read metrics and logs, and look after alerts, on Grafana Cloud or your own server.',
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
  agent: {
    service: 'Grafana',
    skillPath: 'grafana/SKILL.md',
    skillCommand: 'npx skills add piyush-gambhir/grafana-cli@grafana',
    loginCommand: 'grafana login',
    checkCommand: 'grafana user current -o json',
    resolveCommand: 'grafana commands resolve -- dashboard delete checkout',
    envPrefix: 'GRAFANA',
    reads: ['dashboard list', 'alert rule list'],
    writes: ['dashboard restore', 'dashboard delete'],
  },
  cards: {
    title: 'Every card is one command',
    body: 'Pick one to copy the command behind it.',
  },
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
  signIn: {
    title: 'Sign in',
    body: 'Enter your Grafana address and a service account token.',
    command: 'grafana login',
  },
};
