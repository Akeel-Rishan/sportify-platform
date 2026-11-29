import { useId, type ComponentProps, type ReactNode } from 'react';

type ControlProps = {
  id: string;
  required?: boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
};

export function FormField({
  label,
  hint,
  error,
  required,
  requirementLabel,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requirementLabel?: string;
  children: (control: ControlProps) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {requirementLabel && <span className="form-field__requirement"> ({requirementLabel})</span>}
      </label>
      {hint && (
        <p className="form-field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {children({
        id,
        required,
        'aria-describedby': [errorId, hintId].filter(Boolean).join(' ') || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {error && (
        <p className="form-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  type = 'text',
  ...props
}: Omit<ComponentProps<'input'>, 'className' | 'type'> & {
  type?: 'text' | 'password' | 'email' | 'search' | 'tel';
}) {
  return <input {...props} type={type} className="control" />;
}

export function TextArea(props: Omit<ComponentProps<'textarea'>, 'className'>) {
  return <textarea rows={3} {...props} className="control control--area" />;
}

export function Select(props: Omit<ComponentProps<'select'>, 'className'>) {
  return <select {...props} className="control" />;
}

export function Checkbox({
  label,
  ...props
}: Omit<ComponentProps<'input'>, 'type' | 'className'> & { label: string }) {
  return (
    <label className="choice">
      <input {...props} type="checkbox" />
      {label}
    </label>
  );
}

export function RadioGroup({
  name,
  legend,
  options,
  defaultValue,
  disabled,
  required,
}: {
  name: string;
  legend: string;
  options: readonly { value: string; label: string }[];
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
}) {
  return (
    <fieldset className="choices" disabled={disabled}>
      <legend>{legend}</legend>
      <div className="cluster">
        {options.map(({ value, label }) => (
          <label className="choice" key={value}>
            <input
              type="radio"
              name={name}
              value={value}
              defaultChecked={value === defaultValue}
              required={required}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
