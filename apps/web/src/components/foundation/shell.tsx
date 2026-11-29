import Link from 'next/link';
import type { ReactNode } from 'react';

export function FoundationShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="masthead">
        <div className="container masthead__inner">
          <Link className="wordmark" href="/" prefetch={false}>
            <span className="wordmark__mark" aria-hidden="true" />
            SPORTIFY
          </Link>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="container">
        {children}
      </main>
      <footer className="container foundation-footer">
        <span>SPORTIFY</span>
      </footer>
    </>
  );
}
