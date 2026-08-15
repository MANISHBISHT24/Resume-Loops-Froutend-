import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'documents',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/documents/documents.component').then(m => m.DocumentsComponent)
  },
  {
    path: 'documents/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/document-editor/document-editor.component').then(
        m => m.DocumentEditorComponent
      )
  },
  {
    path: 'templates',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/templates/templates.component').then(m => m.TemplatesComponent)
  },
  {
    path: 'applications',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/applications/applications.component').then(
        m => m.ApplicationsComponent
      )
  },
  {
    path: 'shared-links',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/shared-links/shared-links.component').then(
        m => m.SharedLinksComponent
      )
  },
  { path: '**', redirectTo: 'dashboard' }
];
