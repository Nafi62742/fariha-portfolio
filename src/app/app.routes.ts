import { Routes } from '@angular/router';

import { AppRoutes } from '@core/constants/app-routes';
import { HomeComponent } from '@pages/home/home';

export const routes: Routes = [
  { path: AppRoutes.HOME, component: HomeComponent, title: 'Fariha Hassan | Technical & Project Coordination' },
  {
    path: AppRoutes.PROJECT_DETAILS,
    loadComponent: () => import('@pages/project-details/project-details').then((m) => m.ProjectDetailsComponent)
  },
  {
    path: AppRoutes.PUBLICATION_DETAILS,
    loadComponent: () => import('@pages/publication-details/publication-details').then((m) => m.PublicationDetailsComponent)
  },
  { path: '**', redirectTo: AppRoutes.HOME }
];
