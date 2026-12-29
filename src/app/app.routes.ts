import { Routes } from '@angular/router';
import { EventDetails } from './events/event-details';
import { EventList } from './events/event-list';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'events' },
  { path: 'events', component: EventList, title: 'Événements | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Détail de l’événement | EventHub' },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((module) => module.About),
    title: 'À propos | EventHub',
  },
  { path: '**', component: NotFound, title: 'Page introuvable | EventHub' },
];
