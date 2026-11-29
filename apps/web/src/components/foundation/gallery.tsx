import { formatCurrency, formatDateTime, formatMinutes } from '../../lib/formatting';
import { LinkButton } from '../ui/button';
import { Panel, Table } from '../ui/feedback';
import { ExampleControls, ExampleFeedback, ExampleForm } from './gallery-examples';
import { FoundationShell } from './shell';

const swatches = [
  ['navy', 'Deep navy'],
  ['blue', 'Action blue'],
  ['green', 'Success green'],
  ['neutral', 'Neutral surface'],
] as const;
const fees = [
  { sport: 'Badminton', minutes: '45', amount: '1500.00' },
  { sport: 'Futsal', minutes: '60', amount: '2750.50' },
] as const;
const sampleDate = new Date('2026-10-18T12:30:00Z');

export function FoundationGallery() {
  return (
    <FoundationShell>
      <div className="gallery-header">
        <LinkButton href="/" size="compact" variant="secondary">
          Back to foundation
        </LinkButton>
        <h1>Component gallery</h1>
        <p className="lead">
          Try the controls and feedback states with demonstration data. Nothing is submitted to the
          API.
        </p>
      </div>
      <div className="gallery-content">
        <Panel>
          <h2>Color and typography</h2>
          <div className="gallery-visual">
            <ul className="swatches">
              {swatches.map(([tone, label]) => (
                <li key={tone}>
                  <span className={`swatch swatch--${tone}`} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="type-sample">
              <strong>Clear at every size</strong>
              <p>Names, dates and prices stay readable as labels wrap and content grows.</p>
            </div>
          </div>
        </Panel>
        <div className="gallery-columns">
          <ExampleForm />
          <div className="gallery-content">
            <ExampleControls />
            <ExampleFeedback />
          </div>
        </div>
        <Panel>
          <h2>Example table</h2>
          <Table caption="Sample court fees in LKR">
            <thead>
              <tr>
                <th scope="col">Sport</th>
                <th scope="col">Date and time</th>
                <th scope="col">Duration</th>
                <th scope="col" className="numeric">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {fees.map(({ sport, minutes, amount }) => (
                <tr key={sport}>
                  <th scope="row">{sport}</th>
                  <td>
                    <time dateTime={sampleDate.toISOString()}>
                      {formatDateTime(sampleDate, 'Asia/Colombo')}
                    </time>
                  </td>
                  <td>{formatMinutes(minutes)}</td>
                  <td className="numeric">{formatCurrency(amount, 'LKR')}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>
      </div>
    </FoundationShell>
  );
}
