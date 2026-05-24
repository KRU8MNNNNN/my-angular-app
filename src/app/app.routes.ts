import { Routes } from '@angular/router';

import { AuthGuard } from './guards/auth-guard';
import { GuestGuard } from './guards/guest-guard-guard';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home),
  },

  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About),
  },

  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact),
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products').then(m => m.Products),
  },

  {
    path: 'details/:id',
    loadComponent: () =>
      import('./pages/details/details').then(m => m.Details),
  },

  {
    path: 'signin',
    loadComponent: () =>
      import('./pages/signin/signin').then(m => m.Signin),
    canActivate: [GuestGuard],
  },

  {
    path: 'signup',
    loadComponent: () =>
      import('./pages/signup/signup').then(m => m.Signup),
    canActivate: [GuestGuard],
  },

  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart/cart').then(m => m.Cart),
    canActivate: [AuthGuard],
  },

  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout/checkout').then(m => m.Checkout),
    canActivate: [AuthGuard],
  },

  {
    path: 'user',
    loadComponent: () =>
      import('./pages/user/user').then(m => m.User),
    canActivate: [AuthGuard],
  },

  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then(m => m.NotFound),
  },

];