import { COLUMNS, ColumnSpec } from './columns';

export type GridRow = Record<string, unknown>;

/** Mulberry32 — deterministic so both grids render byte-identical data. */
function makeRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ['Ada', 'Grace', 'Linus', 'Barbara', 'Alan', 'Katherine', 'Dennis', 'Radia', 'Ken', 'Margaret'];
const LAST = ['Lovelace', 'Hopper', 'Torvalds', 'Liskov', 'Turing', 'Johnson', 'Ritchie', 'Perlman', 'Thompson', 'Hamilton'];
const COMPANY = ['Northwind', 'Contoso', 'Initech', 'Umbrella', 'Globex', 'Soylent', 'Hooli', 'Wayne', 'Stark', 'Acme'];
const SUFFIX = ['Holdings', 'Industries', 'Labs', 'Group', 'Partners', 'Systems'];
const WORDS = [
  'renewal', 'escalated', 'contract', 'pending review', 'migrated', 'legacy account',
  'auto-renew enabled', 'quarterly billing', 'flagged for audit', 'net-30 terms',
];

const BASE_DATE = Date.UTC(2020, 0, 1);
const DAY_MS = 86_400_000;

function cellValue(spec: ColumnSpec, rand: () => number, rowIndex: number): unknown {
  switch (spec.type) {
    case 'string':
      return `${FIRST[Math.floor(rand() * FIRST.length)]} ${LAST[Math.floor(rand() * LAST.length)]}`;
    case 'text':
      return `${WORDS[Math.floor(rand() * WORDS.length)]}, ${WORDS[Math.floor(rand() * WORDS.length)]}`;
    case 'int':
      return Math.floor(rand() * 100_000);
    case 'float':
      return Math.round(rand() * 10_000) / 100;
    case 'currency':
      return Math.round(rand() * 5_000_000) / 100;
    case 'percent':
      return Math.round(rand() * 1000) / 1000;
    case 'bool':
      return rand() < 0.5;
    case 'date':
      return new Date(BASE_DATE + Math.floor(rand() * 2000) * DAY_MS);
    case 'datetime':
      return new Date(BASE_DATE + Math.floor(rand() * 2000 * DAY_MS));
    case 'enum':
      return spec.options![Math.floor(rand() * spec.options!.length)];
    case 'email':
      return `${FIRST[Math.floor(rand() * FIRST.length)].toLowerCase()}.${rowIndex}@${COMPANY[
        Math.floor(rand() * COMPANY.length)
      ].toLowerCase()}.com`;
    case 'phone':
      return `+1 (${200 + Math.floor(rand() * 700)}) ${100 + Math.floor(rand() * 900)}-${1000 + Math.floor(rand() * 9000)}`;
    case 'url':
      return `https://${COMPANY[Math.floor(rand() * COMPANY.length)].toLowerCase()}.example.com/a/${rowIndex}`;
    case 'uuid':
      return Array.from({ length: 4 }, () => Math.floor(rand() * 0xffffffff).toString(16).padStart(8, '0')).join('-');
  }
}

export function generateRows(count: number, seed = 42): GridRow[] {
  const rand = makeRandom(seed);
  const rows: GridRow[] = new Array(count);

  for (let r = 0; r < count; r++) {
    const row: GridRow = {};
    for (const spec of COLUMNS) {
      if (spec.field === 'id') {
        row['id'] = r + 1;
      } else if (spec.field === 'accountName') {
        row['accountName'] = `${COMPANY[Math.floor(rand() * COMPANY.length)]} ${SUFFIX[Math.floor(rand() * SUFFIX.length)]}`;
      } else {
        row[spec.field] = cellValue(spec, rand, r + 1);
      }
    }
    rows[r] = row;
  }

  return rows;
}
