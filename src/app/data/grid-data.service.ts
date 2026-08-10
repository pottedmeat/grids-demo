import { Injectable } from '@angular/core';
import { COLUMNS, ColumnSpec } from './columns';
import { GridRow, generateRows } from './rows';

export const ROW_COUNT = 5000;
export const ROWS_PER_PAGE = 25;

/** Generated once and shared, so switching grids compares like for like. */
@Injectable({ providedIn: 'root' })
export class GridDataService {
  readonly columns: ColumnSpec[] = COLUMNS;
  readonly rows: GridRow[] = generateRows(ROW_COUNT);
}
