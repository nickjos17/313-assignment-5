import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { DashboardComponent } from './features/dashboard/dashboard';
import { LoginComponent } from './features/auth/login/login';
import { ProfileComponent } from './features/auth/profile/profile';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard]
  },
  { 
    path: 'transactions', 
    loadComponent: () => import('./features/transactions/transaction-list/transaction-list').then(m => m.TransactionListComponent),
    canActivate: [authGuard] 
  },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];