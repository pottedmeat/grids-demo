export type ColumnType =
  | 'string'
  | 'text'
  | 'int'
  | 'float'
  | 'currency'
  | 'percent'
  | 'bool'
  | 'date'
  | 'datetime'
  | 'enum'
  | 'email'
  | 'phone'
  | 'url'
  | 'uuid';

export interface ColumnSpec {
  field: string;
  header: string;
  type: ColumnType;
  /** Allowed values, only for `enum` columns. */
  options?: string[];
  width: number;
}

const STATUS = ['Active', 'Pending', 'Suspended', 'Closed', 'Draft'];
const PRIORITY = ['Low', 'Medium', 'High', 'Critical'];
const REGION = ['North America', 'EMEA', 'APAC', 'LATAM'];
const TIER = ['Bronze', 'Silver', 'Gold', 'Platinum'];
const CURRENCY_CODE = ['USD', 'EUR', 'GBP', 'JPY', 'AUD'];

/**
 * The cycle both grids' columns are generated from. 14 distinct types, so the
 * 170 columns end up with a repeating but well-mixed spread of data types.
 */
const CYCLE: Array<Omit<ColumnSpec, 'field' | 'header'>> = [
  { type: 'string', width: 150 },
  { type: 'int', width: 110 },
  { type: 'currency', width: 130 },
  { type: 'enum', options: STATUS, width: 130 },
  { type: 'date', width: 130 },
  { type: 'bool', width: 100 },
  { type: 'float', width: 120 },
  { type: 'enum', options: PRIORITY, width: 120 },
  { type: 'percent', width: 110 },
  { type: 'email', width: 220 },
  { type: 'datetime', width: 180 },
  { type: 'enum', options: REGION, width: 150 },
  { type: 'phone', width: 150 },
  { type: 'text', width: 280 },
  { type: 'enum', options: TIER, width: 120 },
  { type: 'url', width: 240 },
  { type: 'uuid', width: 300 },
  { type: 'enum', options: CURRENCY_CODE, width: 110 },
];

const LABELS: Record<ColumnType, string> = {
  string: 'Name',
  text: 'Notes',
  int: 'Count',
  float: 'Score',
  currency: 'Amount',
  percent: 'Rate',
  bool: 'Flag',
  date: 'Date',
  datetime: 'Timestamp',
  enum: 'Category',
  email: 'Email',
  phone: 'Phone',
  url: 'Link',
  uuid: 'Ref',
};

export const TOTAL_COLUMNS = 170;

function buildColumns(): ColumnSpec[] {
  const cols: ColumnSpec[] = [
    { field: 'id', header: 'ID', type: 'int', width: 90 },
    { field: 'accountName', header: 'Account Name', type: 'string', width: 200 },
    { field: 'status', header: 'Status', type: 'enum', options: STATUS, width: 130 },
  ];

  for (let i = cols.length; i < TOTAL_COLUMNS; i++) {
    const spec = CYCLE[i % CYCLE.length];
    const n = i + 1;
    cols.push({
      ...spec,
      field: `col${n}`,
      header: `${LABELS[spec.type]} ${n}`,
    });
  }

  return cols;
}

export const COLUMNS: ColumnSpec[] = buildColumns();
