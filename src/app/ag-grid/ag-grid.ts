import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  ModuleRegistry,
  Theme,
  ValueFormatterParams,
  themeQuartz,
} from 'ag-grid-community';
import { ColumnSpec } from '../data/columns';
import { formatCell } from '../data/format';
import { GridDataService, ROWS_PER_PAGE } from '../data/grid-data.service';
import { GridRow } from '../data/rows';

ModuleRegistry.registerModules([AllCommunityModule]);

const FILTER_BY_TYPE: Partial<Record<ColumnSpec['type'], string>> = {
  int: 'agNumberColumnFilter',
  float: 'agNumberColumnFilter',
  currency: 'agNumberColumnFilter',
  percent: 'agNumberColumnFilter',
  date: 'agDateColumnFilter',
  datetime: 'agDateColumnFilter',
};

/**
 * Pinned explicitly rather than left to AG Grid's inference: an inferred
 * `boolean` column renders a checkbox and skips the shared valueFormatter,
 * which would make the two grids show different things for the same data.
 */
const CELL_DATA_TYPE: Partial<Record<ColumnSpec['type'], string>> = {
  int: 'number',
  float: 'number',
  currency: 'number',
  percent: 'number',
  date: 'date',
  datetime: 'date',
};

@Component({
  selector: 'app-ag-grid',
  imports: [AgGridAngular],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ag-grid-angular
      class="grid"
      [theme]="theme"
      [columnDefs]="columnDefs"
      [rowData]="rows"
      [defaultColDef]="defaultColDef"
      [pagination]="true"
      [paginationPageSize]="rowsPerPage"
      [paginationPageSizeSelector]="[25, 50, 100]"
      [suppressDragLeaveHidesColumns]="true"
    />
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
        min-height: 0;
      }

      .grid {
        display: block;
        height: 100%;
      }
    `,
  ],
})
export class AgGrid {
  private readonly data = inject(GridDataService);

  readonly rows: GridRow[] = this.data.rows;
  readonly rowsPerPage = ROWS_PER_PAGE;
  readonly theme: Theme = themeQuartz;

  readonly defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    suppressMovable: false,
    minWidth: 90,
  };

  readonly columnDefs: ColDef[] = this.data.columns.map((col) => ({
    field: col.field,
    headerName: col.header,
    width: col.width,
    pinned: col.field === 'id' ? ('left' as const) : undefined,
    // Matches PrimeNG, where the frozen ID column is excluded from reordering.
    suppressMovable: col.field === 'id',
    lockPosition: col.field === 'id' ? ('left' as const) : undefined,
    cellDataType: CELL_DATA_TYPE[col.type] ?? 'text',
    filter: FILTER_BY_TYPE[col.type] ?? 'agTextColumnFilter',
    valueFormatter: (params: ValueFormatterParams) => formatCell(params.value, col.type),
  }));
}
