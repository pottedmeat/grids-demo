# 170-column grid comparison: PrimeNG v21 vs AG Grid

A single Angular 21 app with two routes, each rendering the **same** 2,000-row ×
170-column dataset, paginated at **25 rows per page**:

| Route      | Grid                                |
| ---------- | ----------------------------------- |
| `/primeng` | PrimeNG v21 `p-table` (Aura theme)   |
| `/ag-grid` | AG Grid Community v36 (Quartz theme) |

## Run

```bash
npm install
npm start          # http://localhost:4200
```

## Deploy (Netlify)

`netlify.toml` holds the whole configuration — connect the repo in the Netlify
dashboard ("Add new site" → "Import an existing project") and it needs no
further setup. Or from the CLI:

```bash
npm run build
npx netlify-cli deploy --prod    # first run prompts to link/create the site
```

| Setting     | Value                     |
| ----------- | ------------------------- |
| Build       | `npm run build`           |
| Publish     | `dist/grids-demo/browser` |
| Node        | 22                        |

The one rule that matters: the SPA redirect (`/* → /index.html`, **status 200**).
Without it Netlify 404s on `/primeng` and `/ag-grid`, since only `/` exists as a
file. Status 200 rather than 301 so the URL is preserved and the router can read
it. Hashed JS/CSS get immutable caching; `index.html` is set to revalidate so a
new deploy is picked up immediately.

## Shared data layer

Both grids read from the same sources, so the comparison isn't skewed by one
side doing more work than the other:

- `src/app/data/columns.ts` — the 170 `ColumnSpec`s. Three fixed lead columns
  (`id`, `accountName`, `status`) followed by a repeating 18-entry cycle over 14
  data types: `string`, `text`, `int`, `float`, `currency`, `percent`, `bool`,
  `date`, `datetime`, `enum`, `email`, `phone`, `url`, `uuid`.
- `src/app/data/rows.ts` — a seeded (mulberry32) generator, so both grids show
  byte-identical data across reloads.
- `src/app/data/format.ts` — one `formatCell(value, type)` used by PrimeNG's
  template and AG Grid's `valueFormatter`.
- `src/app/data/grid-data.service.ts` — root-provided, generated once and shared
  by both routes. `ROW_COUNT = 2000`, `ROWS_PER_PAGE = 25`.

## Per-grid configuration

Both grids pin/freeze the `ID` column on the left, sort and paginate client-side,
scroll horizontally across the full 26,670px of column width, and support
drag-and-drop column reordering from the header.

- **PrimeNG** — `[paginator]="true"` with `[rows]="25"`, `[scrollable]="true"`,
  `scrollHeight="flex"`, dynamic columns via `[columns]`, and `pFrozenColumn` on
  the ID cells.
- **AG Grid** — `[pagination]="true"` with `[paginationPageSize]="25"`,
  `pinned: 'left'` on ID, per-type filters (number/date/text), and an explicit
  `cellDataType` per column. That last part matters: left to inference, AG Grid
  types the boolean columns as `boolean` and renders checkboxes, skipping the
  shared `valueFormatter` — the two grids would then disagree on the same value.

### Column reordering

Drag a column header sideways in either grid. The frozen/pinned `ID` column is
excluded from reordering in both, so it can't be dragged away from the left edge
or have another column dropped in front of it.

- **PrimeNG** — `[reorderableColumns]="true"` plus `pReorderableColumn` on every
  `th`, with `[pReorderableColumnDisabled]` set for ID. The directive has to be
  on *every* header, including the disabled one: `p-table` derives the drag and
  drop indices by counting siblings that carry the `preorderablecolumn`
  attribute, then uses those indices against the `columns` array — omit it
  anywhere and every column after that point reorders to the wrong slot.
- **AG Grid** — moving is on by default; ID gets `suppressMovable: true` and
  `lockPosition: 'left'`. `[suppressDragLeaveHidesColumns]="true"` stops a header
  dragged out of the grid from silently disappearing.

Order is per-component and resets on reload. `PrimengGrid` holds a **copy** of
the service's column array, because `p-table` reorders the bound array in place
and the service's copy is shared with the AG Grid route.

Row virtualization is left at each library's default: AG Grid virtualizes rows
and columns; PrimeNG renders all 25 × 170 cells of the page. That difference is
part of what the comparison shows.
