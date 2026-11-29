type Decimal = string | bigint;

function preciseValue(value: Decimal): bigint | `${number}` {
  if (typeof value === 'bigint') return value;
  if (!/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value))
    throw new RangeError('Expected a decimal string or bigint.');
  return value as `${number}`;
}

export function formatNumber(value: Decimal, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat('en', options).format(preciseValue(value));
}

export function formatCurrency(value: Decimal, currency: string) {
  return formatNumber(value, { style: 'currency', currency });
}

export function formatDateTime(instant: Date, timeZone: string) {
  if (!timeZone) throw new RangeError('A time zone is required.');
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone,
  }).format(instant);
}

export function formatLocalDate(localDate: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(localDate)) throw new RangeError('Expected a calendar date.');
  const calendar = new Date(localDate + 'T00:00:00Z');
  if (!Number.isFinite(calendar.getTime()) || calendar.toISOString().slice(0, 10) !== localDate)
    throw new RangeError('Invalid calendar date.');
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(calendar);
}

export function formatMinutes(minutes: Decimal) {
  return formatNumber(minutes, { style: 'unit', unit: 'minute', unitDisplay: 'long' });
}
