import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Баскетбольные турниры · Лицей №5, Ставрополь',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    title: 'Вход · Лицей №5',
    loadComponent: () => import('./pages/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: 'Регистрация · Лицей №5',
    loadComponent: () => import('./pages/auth/register/register').then((m) => m.Register),
  },
  {
    path: 'profile',
    title: 'Профиль · Лицей №5',
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
  },
  { path: '**', redirectTo: '' },
];

