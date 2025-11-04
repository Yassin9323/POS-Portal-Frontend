import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'eod',
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'batch-tracking',
        loadComponent: () => import('./features/tracking/components/batch-tracking/batch-tracking.component').then(m => m.BatchTrackingComponent)
      },
      {
        path: 'reporting',
        loadComponent: () => import('./features/reports/components/reporting/reporting.component').then(m => m.ReportingComponent)
      },
      {
        path: 'batches/active',
        loadComponent: () => import('./features/batches/components/active-batches/active-batches.component').then(m => m.ActiveBatchesComponent)
      },
      {
        path: 'batches/closed',
        loadComponent: () => import('./features/batches/components/closed-batches/closed-batches.component').then(m => m.ClosedBatchesComponent)
      },
      {
        path: 'batches/failed',
        loadComponent: () => import('./features/batches/components/failed-batches/failed-batches.component').then(m => m.FailedBatchesComponent)
      },
      {
        path: 'batches/total',
        loadComponent: () => import('./features/batches/components/total-batches/total-batches.component').then(m => m.TotalBatchesComponent)
      },
      {
        path: 'merchants',
        loadComponent: () => import('./features/merchants/components/total-merchants/total-merchants.component').then(m => m.TotalMerchantsComponent)
      },
      {
        path: 'terminals',
        loadComponent: () => import('./features/terminals/components/total-terminals/total-terminals.component').then(m => m.TotalTerminalsComponent)
      },
      {
        path: 'reports/technical-errors',
        loadComponent: () => import('./features/reports/components/technical-errors/technical-errors.component').then(m => m.TechnicalErrorsComponent)
      },
      {
        path: 'reports/non-reconciled',
        loadComponent: () => import('./features/reports/components/non-reconciled/non-reconciled.component').then(m => m.NonReconciledComponent)
      },
      {
        path: 'transactions/:batchId',
        loadComponent: () => import('./features/tracking/components/batch-transactions/batch-transactions.component').then(m => m.BatchTransactionsComponent)
      },
      {
        path: 'transactions/batch-upload',
        loadComponent: () => import('./features/transactions/components/batch-upload/batch-upload.component').then(m => m.BatchUploadComponent)
      },
      {
        path: 'transactions/offline-upload',
        loadComponent: () => import('./features/transactions/components/offline-upload/offline-upload.component').then(m => m.OfflineUploadComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/eod/dashboard'
  }
];
