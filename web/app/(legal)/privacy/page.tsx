import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy practices for Grafana CLI, an independent, unofficial open-source command-line tool for Grafana.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <>
          Grafana CLI (the <code>grafana</code> command-line tool) is an open-source
          program that runs entirely on your own computer. It does <strong>not</strong>{' '}
          collect, transmit, or store your personal data on any server operated by
          the maintainer.
        </>
      }
    >
      <section>
        <h2>1. No data collection</h2>
        <p>
          The CLI runs locally on your machine. The maintainer operates <strong>no
          backend servers</strong> and receives <strong>no data</strong> from your use
          of the tool. There is no analytics, no telemetry, no tracking, and no
          advertising. The one exception is a bug report you (or an agent you run) choose to file with{' '}
        <code>grafana report-bug</code>, described under Network connections.
        </p>
      </section>

      <section>
        <h2>2. Credentials &amp; local storage</h2>
        <p>
          Any credentials you provide, such as Grafana service account tokens,
          compatible API tokens, usernames, or passwords, are stored{' '}
          <strong>only on your device</strong>, in a local configuration file in your
          home directory (typically <code>~/.config/grafana-cli/config.yaml</code>,
          created with owner-only <code>0600</code> permissions). They are never sent
          to the maintainer or any third party. To support <code>grafana report-bug</code>, the CLI also keeps{' '}
        <code>last-failure.json</code> (the last failed command, values removed and error scrubbed) and{' '}
        <code>reports.json</code> (when reports were filed, to limit them to five a day) next to its
        configuration, readable only by you.
        </p>
      </section>

      <section>
        <h2>3. Network connections</h2>
        <p>The CLI makes outbound network requests only to:</p>
        <ul>
          <li>
            <strong>Your Grafana instance</strong>, the server you configure, to
            perform the actions you explicitly request.
          </li>
          <li>
            <strong>GitHub (github.com)</strong>, to check whether a newer release
            of the CLI is available: at most once a day and only in an interactive
            terminal, and whenever you run <code>grafana update</code>, which also
            downloads the release from there. Set{' '}
            <code>GRAFANA_NO_UPDATE_NOTIFIER=1</code> to turn off the background check.
            These requests contain no personal data.
          </li>
          <li>
            <strong>GitHub</strong>, only when you (or an agent you run) use{' '}
            <code>grafana report-bug</code>: it files a bug report as a public issue on{' '}
            <code>piyush-gambhir/grafana-cli</code> through your own GitHub CLI (<code>gh</code>), or prints
            a link for you to open. The report holds the CLI version, operating system, auth method and the
            last failed command with every value removed; tokens, emails, URLs, hosts, ids, names and
            quoted text are scrubbed from the error and from what you write. Preview it with{' '}
            <code>--dry-run</code>, or turn reporting off with <code>NO_BUG_REPORTS=1</code> or{' '}
            <code>GRAFANA_NO_BUG_REPORTS=1</code>.
          </li>
        </ul>
        <p>The maintainer is not a party to, and cannot observe, these connections, except the bug reports you choose to file.</p>
      </section>

      <section>
        <h2>4. Data you access through the tool</h2>
        <p>
          When authenticated, the CLI reads and writes data in your Grafana instance
          using the permissions you grant, solely to execute the commands you run.
          That data is shown in your terminal (or written to files you specify) and
          is <strong>not</strong> retained, copied, or transmitted anywhere by the
          maintainer.
        </p>
      </section>

      <section>
        <h2>5. Third parties</h2>
        <p>
          The maintainer does not sell, rent, or share any data. The tool integrates
          no third-party analytics or tracking SDKs. Your use of Grafana is governed
          by that service provider&apos;s own privacy policy.
        </p>
      </section>

      <section>
        <h2>6. Children</h2>
        <p>This tool is a developer utility and is not directed at children under 13.</p>
      </section>

      <section>
        <h2>7. Changes to this policy</h2>
        <p>Any changes will be posted on this page with an updated effective date.</p>
      </section>

      <section>
        <h2>8. Contact</h2>
        <p>
          Questions about this policy? Contact <strong>Piyush Gambhir</strong> at{' '}
          <a href="mailto:developer.piyushgambhir@gmail.com">
            developer.piyushgambhir@gmail.com
          </a>
          , or see the <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
