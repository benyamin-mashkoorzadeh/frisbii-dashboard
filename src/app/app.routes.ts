import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'customers',
        pathMatch: 'full'
    },
    {
        path: 'customers',
        loadComponent: () =>
            import('./features/customers/pages/customer-list/customer-list')
                .then(m => m.CustomerList)
    },
    {
        path: 'customers/:handle',
        loadComponent: () =>
            import('./features/customers/pages/customer-detail/customer-detail')
                .then(m => m.CustomerDetail)
    },
    {
  path: '**',
  loadComponent: () =>
    import('./features/not-found/not-found/not-found').then(
      m => m.NotFound
    )
}
];
