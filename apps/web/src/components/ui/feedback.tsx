import { useId, type ComponentProps, type ReactNode } from 'react';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge tone--${tone}`}>{children}</span>;
}

export function Alert({
  tone = 'info',
  title,
  children,
  announcement,
}: {
  tone?: Exclude<Tone, 'neutral'>;
  title: string;
  children?: ReactNode;
  announcement?: 'polite' | 'assertive';
}) {
  const role =
    announcement === 'assertive' ? 'alert' : announcement === 'polite' ? 'status' : undefined;
  return (
    <div className={`alert tone--${tone}`} role={role}>
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}

export function Panel({ children, ...props }: Omit<ComponentProps<'div'>, 'className'>) {
  return (
    <div {...props} className="panel">
      {children}
    </div>
  );
}

export function LoadingIndicator({ label }: { label: string }) {
  return (
    <p className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      {label}
    </p>
  );
}

export function Skeleton() {
  return (
    <div className="skeleton" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty-state">
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}

export function ErrorState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <Alert tone="danger" title={title}>
      <p>{children}</p>
      {action}
    </Alert>
  );
}

export function Table({ caption, children }: { caption: string; children: ReactNode }) {
  const captionId = useId();
  return (
    <div className="table-scroll" role="region" aria-labelledby={captionId} tabIndex={0}>
      <table>
        <caption id={captionId}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
