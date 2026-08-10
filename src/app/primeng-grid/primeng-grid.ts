import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ColumnSpec } from '../data/columns';
import { formatCell } from '../data/format';
import { GridDataService, ROWS_PER_PAGE } from '../data/grid-data.service';
import { GridRow } from '../data/rows';

@Component({
  selector: 'app-primeng-grid',
  imports: [TableModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-table
      [value]="rows"
      [columns]="columns"
      [paginator]="true"
      [rows]="rowsPerPage"
      [rowsPerPageOptions]="[25, 50, 100]"
      [scrollable]="true"
      scrollHeight="flex"
      [virtualScroll]="false"
      [reorderableColumns]="true"
      dataKey="id"
      styleClass="p-datatable-sm"
      [tableStyle]="{ 'min-width': tableMinWidth + 'px' }"
      currentPageReportTemplate="{first} – {last} of {totalRecords}"
      [showCurrentPageReport]="true"
    >
      <ng-template #header let-cols>
        <tr>
          @for (col of cols; track col.field) {
            <th
              [pSortableColumn]="col.field"
              pReorderableColumn
              [pReorderableColumnDisabled]="col.field === 'id'"
              pFrozenColumn
              [frozen]="col.field === 'id'"
              [style.min-width.px]="col.width"
              [style.max-width.px]="col.width"
            >
              {{ col.header }}
              <p-sortIcon [field]="col.field" />
            </th>
          }
        </tr>
      </ng-template>

      <ng-template #body let-row let-cols="columns">
        <tr>
          @for (col of cols; track col.field) {
            <td
              pFrozenColumn
              [frozen]="col.field === 'id'"
              [style.min-width.px]="col.width"
              [style.max-width.px]="col.width"
              class="cell"
            >
              {{ format(row[col.field], col.type) }}
            </td>
          }
        </tr>
      </ng-template>
    </p-table>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
        min-height: 0;
      }

      .cell {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
  ],
})
export class PrimengGrid {
  private readonly data = inject(GridDataService);

  /** A copy: p-table reorders this array in place, and the service's is shared with the AG Grid route. */
  readonly columns: ColumnSpec[] = [...this.data.columns];
  readonly rows: GridRow[] = this.data.rows;
  readonly rowsPerPage = ROWS_PER_PAGE;
  readonly tableMinWidth = this.columns.reduce((sum, c) => sum + c.width, 0);

  readonly format = formatCell;
}
