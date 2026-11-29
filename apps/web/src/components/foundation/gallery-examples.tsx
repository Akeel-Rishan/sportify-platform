'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import {
  Alert,
  Badge,
  EmptyState,
  ErrorState,
  LoadingIndicator,
  Panel,
  Skeleton,
} from '../ui/feedback';
import { Checkbox, FormField, RadioGroup, Select, TextArea, TextInput } from '../ui/form';

const subscribe = () => () => {};
const isInteractive = () => true;
const isServerRender = () => false;

export function ExampleForm() {
  const interactive = useSyncExternalStore(subscribe, isInteractive, isServerRender);
  const [invalid, setInvalid] = useState(false);
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState('');
  const name = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (invalid) name.current?.focus();
    else if (accepted) result.current?.focus();
  }, [invalid, accepted]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = name.current?.value.trim();
    setInvalid(!value);
    setAccepted(value ?? '');
  }

  return (
    <Panel>
      <h2>Example form</h2>
      <form
        className="example-form"
        noValidate
        onSubmit={submit}
        onReset={() => {
          setInvalid(false);
          setVisible(false);
          setAccepted('');
        }}
      >
        <fieldset
          className="example-form__fields"
          disabled={!interactive}
          aria-label="Example form"
        >
          <FormField
            label="Example name"
            hint="Use an invented name for this example."
            error={invalid ? 'Enter an example name.' : undefined}
            required
            requirementLabel="Required"
          >
            {(control) => (
              <TextInput
                {...control}
                ref={name}
                autoComplete="off"
                maxLength={80}
                onChange={() => {
                  if (invalid) setInvalid(false);
                  if (accepted) setAccepted('');
                }}
              />
            )}
          </FormField>
          <FormField
            label="Sample password"
            hint="Use sample text only. It is discarded when the page closes."
            requirementLabel="Optional"
          >
            {(control) => (
              <div className="input-action">
                <TextInput
                  {...control}
                  type={visible ? 'text' : 'password'}
                  autoComplete="new-password"
                />
                <Button
                  variant="secondary"
                  size="compact"
                  aria-controls={control.id}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? 'Hide sample password' : 'Show sample password'}
                </Button>
              </div>
            )}
          </FormField>
          <FormField label="Sport">
            {(control) => (
              <Select {...control}>
                <option value="badminton">Badminton</option>
                <option value="futsal">Futsal</option>
              </Select>
            )}
          </FormField>
          <RadioGroup
            name="display-example"
            legend="Display preference"
            defaultValue="comfortable"
            options={[
              { value: 'comfortable', label: 'Comfortable' },
              { value: 'compact', label: 'Compact' },
            ]}
          />
          <Checkbox label="Include example notes" defaultChecked />
          <FormField label="Notes" requirementLabel="Optional">
            {(control) => <TextArea {...control} />}
          </FormField>
          <div className="cluster">
            <Button type="submit">Validate example</Button>
            <Button type="reset" variant="secondary">
              Clear
            </Button>
          </div>
        </fieldset>
        {accepted && (
          <div ref={result} tabIndex={-1}>
            <Alert tone="success" title={`Example accepted for ${accepted}.`} />
          </div>
        )}
      </form>
    </Panel>
  );
}

export function ExampleControls() {
  return (
    <Panel>
      <h2>Controls</h2>
      <div className="cluster">
        <Dialog trigger="Open dialog" title="Example dialog" closeLabel="Close">
          <p>
            This is a modal. The page behind it is inactive until you close it. You can also press
            Escape.
          </p>
        </Dialog>
        <Dialog
          variant="destructive"
          trigger="Destructive example"
          title="Destructive example"
          closeLabel="Cancel"
        >
          <p>
            Try the controls and feedback states with demonstration data. Nothing is submitted to
            the API.
          </p>
        </Dialog>
        <Button disabled variant="secondary">
          Unavailable action
        </Button>
        <Button loading>Checking example</Button>
      </div>
    </Panel>
  );
}

const sampleStatuses = [
  ['success', 'Success'],
  ['warning', 'Warning'],
  ['danger', 'Error'],
  ['info', 'Information'],
] as const;

export function ExampleFeedback() {
  const [retried, setRetried] = useState(false);
  const retryResult = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (retried) retryResult.current?.focus();
  }, [retried]);
  return (
    <Panel>
      <h2>Feedback states</h2>
      <div className="feedback-examples">
        <div className="cluster">
          {sampleStatuses.map(([tone, label]) => (
            <Badge tone={tone} key={tone}>
              {label}
            </Badge>
          ))}
        </div>
        <Alert tone="warning" title="Warning">
          Review your entries before continuing.
        </Alert>
        <div aria-busy="true">
          <Skeleton />
        </div>
        <LoadingIndicator label="Loading example" />
        <EmptyState title="No example items">
          Items appear here when this demo has a result.
        </EmptyState>
        {!retried ? (
          <ErrorState
            title="Example could not load"
            action={
              <Button variant="secondary" onClick={() => setRetried(true)}>
                Try again
              </Button>
            }
          >
            Try the demonstration again.
          </ErrorState>
        ) : (
          <div ref={retryResult} tabIndex={-1}>
            <Alert tone="success" title="Example reloaded" />
          </div>
        )}
      </div>
    </Panel>
  );
}
