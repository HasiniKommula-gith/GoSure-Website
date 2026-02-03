import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'gosure',
    loadChildren: () => import('./gosure-website/gosure-website-module').then(m => m.GosureWebsiteModule)
  },
  { path: '', redirectTo: 'gosure/home', pathMatch: 'full' },
  { path: '**', redirectTo: 'gosure/home' },
   
];