import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'new-case',
    loadComponent: () => import('./pages/new-case/new-case.page').then( m => m.NewCasePage)
  },
  {
    path: 'case-processing/:id',
    loadComponent: () => import('./pages/case-processing/case-processing.page').then( m => m.CaseProcessingPage)
  },
  {
    path: 'cases/:id',
    loadComponent: () => import('./pages/case-details/case-details.page').then( m => m.CaseDetailsPage)
  },
  {
    path: 'cases',
    loadComponent: () => import('./pages/cases/cases.page').then( m => m.CasesPage)
  },
  {
    path: 'testing',
    loadComponent: () => import('./testing/testing.page').then( m => m.TestingPage)
  },
  {
    path: '**',
    redirectTo: 'home',
  }
];
