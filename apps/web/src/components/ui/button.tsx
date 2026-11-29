import Link from 'next/link';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary' | 'destructive';
type Size = 'standard' | 'compact';
type Appearance = { variant?: Variant; size?: Size };

function classes({ variant = 'primary', size = 'standard' }: Appearance) {
  return `button button--${variant} button--${size}`;
}

type ButtonProps = Omit<ComponentProps<'button'>, 'className'> & Appearance & { loading?: boolean };

export function Button({
  variant,
  size,
  loading = false,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={classes({ variant, size })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function LinkButton({
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof Link>, 'className'> & Appearance) {
  return <Link prefetch={false} {...props} className={classes({ variant, size })} />;
}
