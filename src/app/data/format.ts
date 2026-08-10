import { ColumnType } from './columns';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });
const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const integer = new Intl.NumberFormat('en-US');
const date = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
const dateTime = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

/**
 * Both grids render through this so the comparison isn't skewed by one of them
 * doing more formatting work than the other.
 */
export function formatCell(value: unknown, type: ColumnType): string {
  if (value === null || value === undefined) return '';

  switch (type) {
    case 'int':
      return integer.format(value as number);
    case 'float':
      return decimal.format(value as number);
    case 'currency':
      return currency.format(value as number);
    case 'percent':
      return percent.format(value as number);
    case 'bool':
      return value ? 'Yes' : 'No';
    case 'date':
      return date.format(value as Date);
    case 'datetime':
      return dateTime.format(value as Date);
    default:
      return String(value);
  }
}
