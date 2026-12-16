import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';
import { Register } from './features/auth/register/register';
import { Login } from './features/auth/login/login';
import { Inventory } from './features/inventory/inventory';
import { Categories } from './features/categories/categories';
import { Spaces } from './features/spaces/spaces';
import { ShoppingList } from './features/shopping-list/shopping-list';
import { History } from './features/history/history';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    canActivate: [authGuard],
  },
  {
    path: 'inventario',
    component: Inventory,
    canActivate: [authGuard],
  },
  {
    path: 'categorias',
    component: Categories,
    canActivate: [authGuard],
  },
  {
    path: 'registro',
    component: Register,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'espacios',
    component: Spaces,
    canActivate: [authGuard],
  },
  {
    path: 'lista-compras',
    component: ShoppingList,
    canActivate: [authGuard],
  },
  {
    path: 'historial',
    component: History,
    canActivate: [authGuard],
  },
];
