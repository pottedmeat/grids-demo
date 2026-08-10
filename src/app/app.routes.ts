import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'primeng' },
  {
    path: 'primeng',
    title: 'PrimeNG Table',
    loadComponent: () => import('./primeng-grid/primeng-grid').then((m) => m.PrimengGrid),
  },
  {
    path: 'ag-grid',
    title: 'AG Grid',
    loadComponent: () => import('./ag-grid/ag-grid').then((m) => m.AgGrid),
  },
];
