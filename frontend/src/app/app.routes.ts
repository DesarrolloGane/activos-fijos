import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./modules/login/pages/login-page/login-page').then(
        m => m.LoginPageComponent
      )
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./modules/home/pages/home-page/home-page').then(
        m => m.HomePageComponent
      )
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
