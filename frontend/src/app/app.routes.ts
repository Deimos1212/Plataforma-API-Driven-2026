import { LoginComponent } from './pages/login/login';
import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { UsersComponent } from './pages/users/users';

export const routes: Routes = [

  {
  path: 'users',
  component: UsersComponent,
  canActivate: [authGuard]
},
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  }

];