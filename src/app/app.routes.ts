import { inject } from '@angular/core';
import { Routes } from '@angular/router';

import { AppRoutes } from '@core/constants/app-routes';
import { PortfolioService } from '@core/services/portfolio.service';
import { TranslateService } from '@core/services/translate.service';
import { HomeComponent } from '@pages/home/home';

export const routes: Routes = [
  {
    path: AppRoutes.HOME,
    component: HomeComponent,
    title: () => inject(TranslateService).t('meta.home_title', { name: inject(PortfolioService).getProfile().name })
  },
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
