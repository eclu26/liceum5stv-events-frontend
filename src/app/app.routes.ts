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
  {
    path: 'tournaments',
    title: 'Турниры · Лицей №5',
    loadComponent: () => import('./pages/tournaments/tournaments').then((m) => m.Tournaments),
  },
  {
    path: 'tournaments/create',
    title: 'Создать турнир · Лицей №5',
    loadComponent: () => import('./pages/tournament-create/tournament-create').then((m) => m.TournamentCreate),
  },
  {
    path: 'tournaments/:id',
    title: 'Турнир · Лицей №5',
    loadComponent: () => import('./pages/tournament-details/tournament-details').then((m) => m.TournamentDetails),
  },
  {
    path: 'teams',
    title: 'Команды · Лицей №5',
    loadComponent: () => import('./pages/teams/teams').then((m) => m.Teams),
  },
  {
    path: 'teams/create',
    title: 'Создать команду · Лицей №5',
    loadComponent: () => import('./pages/team-create/team-create').then((m) => m.TeamCreate),
  },
  {
    path: 'teams/:id',
    title: 'Команда · Лицей №5',
    loadComponent: () => import('./pages/team-details/team-details').then((m) => m.TeamDetails),
  },
  {
    path: 'users/:id',
    title: 'Пользователь · Лицей №5',
    loadComponent: () => import('./pages/user-details/user-details').then((m) => m.UserDetails),
  },
  { path: '**', redirectTo: '' },
];

