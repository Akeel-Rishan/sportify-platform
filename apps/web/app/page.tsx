import { FoundationShell } from '../src/components/foundation/shell';
import { LinkButton } from '../src/components/ui/button';
import { Alert, Panel } from '../src/components/ui/feedback';
import { isDevelopment } from '../src/config/env';

const workspace = [
  ['Web', 'Next.js renders this foundation.'],
  ['API', 'The separate API owns business rules and access checks.'],
  ['Worker', 'Background processing runs separately from the web application.'],
];

export default function FoundationPage() {
  return (
    <FoundationShell>
      <section className="foundation-hero">
        <div className="foundation-hero__copy">
          <h1>Development Foundation</h1>
          <p className="lead">
            A sports booking and operations platform for independent indoor venues in Sri Lanka.
          </p>
          <div className="cluster">
            {isDevelopment && <LinkButton href="/foundation">Open component gallery</LinkButton>}
            <LinkButton href="#workspace" variant={isDevelopment ? 'secondary' : 'primary'}>
              View workspace
            </LinkButton>
          </div>
        </div>
        <div className="court-board" aria-hidden="true">
          <div className="court">
            <span className="court__circle" />
            <span className="court__key court__key--start" />
            <span className="court__key court__key--end" />
          </div>
        </div>
      </section>
      <section id="workspace" className="workspace" aria-labelledby="workspace-title">
        <div>
          <h2 id="workspace-title">Workspace overview</h2>
          <p className="muted">The web, API and worker run as separate applications.</p>
        </div>
        <Panel>
          <dl className="workspace-list">
            {workspace.map(([title, body]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </section>
      <Alert title="Development preview">
        This page uses no business data. Public account access and registration are disabled.
      </Alert>
    </FoundationShell>
  );
}
