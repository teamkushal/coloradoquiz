import { Routes } from '@angular/router';

// The quiz and news pages set their own title once their content has loaded.
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Colorado Quiz',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
  },
  { path: 'home', pathMatch: 'full', redirectTo: '' },
  {
    path: 'blog/key-industries',
    title: 'Key Industries | Colorado Quiz',
    loadComponent: () =>
      import('./key-industries/key-industries.component').then((m) => m.KeyIndustriesComponent),
  },
  {
    path: 'news',
    loadComponent: () => import('./news/news.component').then((m) => m.NewsComponent),
  },
  {
    path: 'news/:title',
    loadComponent: () => import('./news/news.component').then((m) => m.NewsComponent),
  },
  {
    path: 'quiz',
    loadComponent: () => import('./quiz/quiz.component').then((m) => m.QuizComponent),
  },
  {
    path: 'quiz/:title',
    loadComponent: () => import('./quiz/quiz.component').then((m) => m.QuizComponent),
  },
  {
    path: 'playground',
    title: 'Playground | Colorado Quiz',
    loadComponent: () =>
      import('./playground/playground.component').then((m) => m.PlaygroundComponent),
  },
  {
    path: '**',
    title: 'Page not found | Colorado Quiz',
    loadComponent: () => import('./not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
