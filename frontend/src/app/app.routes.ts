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
    path: 'inventario/:id',
    loadComponent: () =>
      import('./modules/inventory/pages/inventory-page/inventory-page').then(
        m => m.InventoryPageComponent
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
