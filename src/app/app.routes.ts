import { Routes } from '@angular/router';
import { findCaseStudy } from './data/case-studies';
import { findLiveApp } from './data/apps';

const SUFFIX = 'Andy Yeung, Full Stack Software Engineer';

export const routes: Routes = [
  {
    path: '',
    title: SUFFIX,
    loadComponent: () => import('./pages/board/board').then((m) => m.BoardPage),
  },
  {
    path: 'work/:slug',
    title: (route) => {
      const study = findCaseStudy(route.paramMap.get('slug') ?? undefined);
      return study ? `${study.title} · ${SUFFIX}` : `Not found · ${SUFFIX}`;
    },
    loadComponent: () => import('./pages/case-study/case-study').then((m) => m.CaseStudyPage),
  },
  {
    path: 'apps/:slug',
    title: (route) => {
      const app = findLiveApp(route.paramMap.get('slug') ?? undefined);
      return app ? `${app.name} · ${SUFFIX}` : `Not found · ${SUFFIX}`;
    },
    loadComponent: () => import('./pages/app-detail/app-detail').then((m) => m.AppDetailPage),
  },
  {
    path: 'resume',
    title: `Resume · ${SUFFIX}`,
    loadComponent: () => import('./pages/resume/resume').then((m) => m.ResumePage),
  },
  // Old routes from the previous site.
  { path: 'home', redirectTo: '' },
  { path: 'projects', redirectTo: '' },
  {
    path: '**',
    title: `Not found · ${SUFFIX}`,
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
