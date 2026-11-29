import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button } from './button';
import { Alert, Table } from './feedback';
import { FormField, TextInput } from './form';

describe('native UI primitives', () => {
  it('associates the English label, requirement, help and error', () => {
    const html = renderToStaticMarkup(
      <FormField label="Example name" hint="Use an invented name." error="Enter a name." required>
        {(control) => <TextInput {...control} />}
      </FormField>,
    );
    const id = html.match(/<label for="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain('Example name');
    expect(html).toContain(`aria-describedby="${id}-error ${id}-hint"`);
    expect(html).toContain(`id="${id}-hint"`);
    expect(html).toContain(`id="${id}-error"`);
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('required=""');
  });

  it('keeps the action name while making loading and disabled buttons inoperable', () => {
    const loading = renderToStaticMarkup(<Button loading>Checking example</Button>);
    expect(loading).toContain('type="button"');
    expect(loading).toContain('aria-busy="true"');
    expect(loading).toContain('disabled=""');
    expect(loading).toContain('</span>Checking example</button>');
    const disabled = renderToStaticMarkup(<Button disabled>Unavailable</Button>);
    expect(disabled).toContain('disabled=""');
    expect(disabled).not.toContain('aria-busy');
  });

  it('labels the scroll region with its real table caption and preserves header semantics', () => {
    const html = renderToStaticMarkup(
      <Table caption="Sample fees">
        <thead>
          <tr>
            <th scope="col">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="numeric">LKR 100</td>
          </tr>
        </tbody>
      </Table>,
    );
    const caption = html.match(/<caption id="([^"]+)"/)?.[1];
    expect(caption).toBeTruthy();
    expect(html).toContain(`role="region" aria-labelledby="${caption}" tabindex="0"`);
    expect(html).toContain('<th scope="col">Amount</th>');
  });

  it('preserves Unicode values and renders user-supplied markup as text', () => {
    const name = 'කමල් அருண் <img src=x onerror=alert(1)>';
    const html = renderToStaticMarkup(<Alert title={`Example accepted for ${name}.`} />);
    expect(html).toContain('Example accepted for කමල් அருண்');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(html).not.toContain('<img');
  });
});
