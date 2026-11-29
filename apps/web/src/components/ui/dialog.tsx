'use client';

import { useId, useRef, type ComponentProps, type ReactNode } from 'react';
import { Button } from './button';

export function Dialog({
  trigger,
  title,
  closeLabel,
  children,
  variant = 'secondary',
}: {
  trigger: string;
  title: string;
  closeLabel: string;
  children: ReactNode;
  variant?: ComponentProps<typeof Button>['variant'];
}) {
  const titleId = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        variant={variant}
        ref={triggerRef}
        aria-haspopup="dialog"
        onClick={() => {
          modal.current?.showModal();
          closeRef.current?.focus();
        }}
      >
        {trigger}
      </Button>
      <dialog ref={modal} aria-labelledby={titleId} onClose={() => triggerRef.current?.focus()}>
        <div className="dialog-content">
          <h2 id={titleId}>{title}</h2>
          <div>{children}</div>
          <Button ref={closeRef} onClick={() => modal.current?.close()}>
            {closeLabel}
          </Button>
        </div>
      </dialog>
    </>
  );
}
